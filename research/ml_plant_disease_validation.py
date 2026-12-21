"""
Terra Intelligence AI — Real Plant Leaf Disease ML Classification & Validation
------------------------------------------------------------------------------
Downloads a balanced real-world subset of labeled leaf photos from the public
PlantVillage dataset (spMohanty/PlantVillage-Dataset on GitHub), extracts rich
spectral + color-histogram + texture/lesion features, trains and compares 3
scikit-learn ML models (Random Forest, Extra Trees, RBF SVM) with strict
stratified Train/Test split + 5-fold CV, evaluates Macro F1, Per-Class
Precision/Recall, Confusion Matrix, Inference Latency, and Out-of-Distribution
(Unknown/Uncertain) rejection on non-leaf images.
"""

import concurrent.futures
import json
import os
import time
import urllib.request
from io import BytesIO
import numpy as np
from PIL import Image
import joblib
from sklearn.ensemble import ExtraTreesClassifier, RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    f1_score,
)
from sklearn.model_selection import StratifiedKFold, cross_val_score, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

OUT_DIR = r"c:\Users\Mo\OneDrive\Desktop\website\terra-intelligence-ai\research"
IMG_CACHE_DIR = os.path.join(OUT_DIR, "plantvillage_sample_images")
os.makedirs(IMG_CACHE_DIR, exist_ok=True)

# 5 real PlantVillage classes (directly aligned with Egypt/MENA key crops!)
CLASSES = [
    ("Tomato___healthy", "Tomato Healthy"),
    ("Tomato___Early_blight", "Tomato Early Blight"),
    ("Tomato___Late_blight", "Tomato Late Blight"),
    ("Tomato___Bacterial_spot", "Tomato Bacterial Spot"),
    ("Tomato___Spider_mites Two-spotted_spider_mite", "Tomato Spider Mites"),
]

SAMPLES_PER_CLASS = 60  # 5 * 60 = 300 real labeled leaf images
GITHUB_API_BASE = "https://api.github.com/repos/spMohanty/PlantVillage-Dataset/contents/raw/color/"


def fetch_json(url: str):
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "TerraIntelligenceAI-Research/1.0",
            "Accept": "application/vnd.github.v3+json",
        },
    )
    with urllib.request.urlopen(req, timeout=25) as r:
        return json.loads(r.read().decode("utf-8"))


def download_image(url: str, dest_path: str) -> bool:
    if os.path.exists(dest_path) and os.path.getsize(dest_path) > 1000:
        return True
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "TerraIntelligenceAI-Research/1.0"})
        with urllib.request.urlopen(req, timeout=20) as r:
            raw = r.read()
        with open(dest_path, "wb") as f:
            f.write(raw)
        return True
    except Exception:
        return False


def extract_leaf_features(img: Image.Image) -> np.ndarray:
    """
    Extracts a rich 68-dimensional spectral + color histogram + lesion texture vector:
      - RGB mean/std/percentiles (15)
      - HSV mean/std/percentiles (15)
      - Agronomic spectral ratios: ExG, GRVI, Green Cover, Chlorosis Yellow, Necrosis Brown, Dark Lesion (8)
      - Hue & Saturation histograms (16 + 8 = 24)
      - Local luminance edge/gradient lesion texture stats (6)
    """
    im = img.convert("RGB").resize((128, 128), Image.Resampling.BILINEAR)
    arr = np.asarray(im, dtype=np.float32) / 255.0
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    hsv_arr = np.asarray(im.convert("HSV"), dtype=np.float32) / 255.0
    h, s, v = hsv_arr[:, :, 0], hsv_arr[:, :, 1], hsv_arr[:, :, 2]

    # Foreground leaf mask (exclude uniform bright gray/white/dark background)
    leaf_mask = (s > 0.14) & (v > 0.08) & (v < 0.96)
    if np.sum(leaf_mask) < 200:
        leaf_mask = np.ones_like(r, dtype=bool)

    feats = []
    for ch in (r, g, b, h, s, v):
        vals = ch[leaf_mask]
        feats.extend([
            float(np.mean(vals)),
            float(np.std(vals)),
            float(np.percentile(vals, 10)),
            float(np.percentile(vals, 50)),
            float(np.percentile(vals, 90)),
        ])

    # Spectral & phytopathological indices on leaf pixels
    rm, gm, bm = r[leaf_mask], g[leaf_mask], b[leaf_mask]
    hm, sm, vm = h[leaf_mask], s[leaf_mask], v[leaf_mask]

    exg = 2.0 * gm - rm - bm
    grvi = (gm - rm) / (gm + rm + 1e-5)
    green_cover = float(np.mean((hm >= 0.18) & (hm <= 0.46) & (sm > 0.20) & (vm > 0.15)))
    chlorosis = float(np.mean((hm >= 0.10) & (hm < 0.18) & (sm > 0.25) & (vm > 0.30)))
    necrosis = float(np.mean(((hm < 0.10) | (hm > 0.92)) & (sm > 0.18) & (vm < 0.55)))
    dark_spots = float(np.mean((vm < 0.25) & (sm > 0.15)))
    pale_stipple = float(np.mean((sm < 0.32) & (vm > 0.55) & (gm > bm)))

    feats.extend([
        float(np.mean(exg)),
        float(np.std(exg)),
        float(np.mean(grvi)),
        green_cover,
        chlorosis,
        necrosis,
        dark_spots,
        pale_stipple,
    ])

    # Hue (16 bins) + Saturation (8 bins) histograms on leaf pixels
    h_hist, _ = np.histogram(hm, bins=16, range=(0.0, 1.0), density=False)
    s_hist, _ = np.histogram(sm, bins=8, range=(0.0, 1.0), density=False)
    h_hist = h_hist / max(1, np.sum(h_hist))
    s_hist = s_hist / max(1, np.sum(s_hist))
    feats.extend(h_hist.tolist())
    feats.extend(s_hist.tolist())

    # Spatial lesion texture (gradient magnitude on luminance)
    lum = 0.299 * r + 0.587 * g + 0.114 * b
    gx = np.abs(np.diff(lum, axis=1))
    gy = np.abs(np.diff(lum, axis=0))
    grad = gx[:-1, :] + gy[:, :-1]
    gmask = leaf_mask[:-1, :-1]
    gvals = grad[gmask] if np.sum(gmask) > 50 else grad.ravel()
    feats.extend([
        float(np.mean(gvals)),
        float(np.std(gvals)),
        float(np.percentile(gvals, 75)),
        float(np.percentile(gvals, 95)),
        float(np.mean(gvals > 0.15)),
        float(np.mean(leaf_mask)),
    ])

    return np.asarray(feats, dtype=np.float32)


def main():
    print("=== Downloading Balanced Real PlantVillage Subset (5 Classes) ===")
    X_list = []
    y_list = []
    class_counts = {}

    for class_idx, (folder_name, display_name) in enumerate(CLASSES):
        encoded_folder = urllib.request.quote(folder_name)
        api_url = GITHUB_API_BASE + encoded_folder
        class_dir = os.path.join(IMG_CACHE_DIR, f"c{class_idx}_{folder_name.replace(' ', '_')}")
        os.makedirs(class_dir, exist_ok=True)

        existing = [
            os.path.join(class_dir, fn)
            for fn in sorted(os.listdir(class_dir))
            if fn.lower().endswith((".jpg", ".jpeg", ".png"))
        ]

        if len(existing) < SAMPLES_PER_CLASS:
            print(f"-> Listing GitHub folder: {display_name} ...")
            items = fetch_json(api_url)
            img_items = [
                it for it in items
                if isinstance(it, dict) and it.get("name", "").lower().endswith((".jpg", ".jpeg", ".png"))
            ][:SAMPLES_PER_CLASS]

            tasks = []
            with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
                for idx, it in enumerate(img_items):
                    dest = os.path.join(class_dir, f"{idx:03d}_{it['name']}")
                    tasks.append(ex.submit(download_image, it["download_url"], dest))
                for t in concurrent.futures.as_completed(tasks):
                    t.result()

            existing = [
                os.path.join(class_dir, fn)
                for fn in sorted(os.listdir(class_dir))
                if fn.lower().endswith((".jpg", ".jpeg", ".png"))
            ][:SAMPLES_PER_CLASS]

        loaded = 0
        for p in existing[:SAMPLES_PER_CLASS]:
            try:
                with Image.open(p) as im:
                    X_list.append(extract_leaf_features(im))
                    y_list.append(class_idx)
                    loaded += 1
            except Exception:
                continue
        class_counts[display_name] = loaded
        print(f"   Loaded {loaded} real images for {display_name}")

    X = np.vstack(X_list)
    y = np.asarray(y_list, dtype=int)
    class_names = [c[1] for c in CLASSES]
    print(f"\nTotal real images: {len(y)} | Feature dim: {X.shape[1]}")

    # Strict Stratified 75/25 Train/Test Split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.25, stratify=y, random_state=42
    )

    models = {
        "RandomForest": RandomForestClassifier(n_estimators=250, max_depth=16, random_state=42, n_jobs=-1),
        "ExtraTrees": ExtraTreesClassifier(n_estimators=250, max_depth=18, random_state=42, n_jobs=-1),
        "RBF_SVM": make_pipeline(StandardScaler(), SVC(C=4.0, gamma="scale", probability=True, random_state=42)),
    }

    skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    comparison = {}
    best_name = None
    best_macro_f1 = -1.0
    best_model = None
    best_preds = None

    for name, clf in models.items():
        cv_scores = cross_val_score(clf, X_train, y_train, cv=skf, scoring="f1_macro")
        clf.fit(X_train, y_train)
        t0 = time.perf_counter()
        y_pred = clf.predict(X_test)
        latency_ms = ((time.perf_counter() - t0) / len(X_test)) * 1000.0

        acc = float(accuracy_score(y_test, y_pred))
        macro_f1 = float(f1_score(y_test, y_pred, average="macro"))
        comparison[name] = {
            "cv5_macro_f1_mean": round(float(np.mean(cv_scores)), 4),
            "cv5_macro_f1_std": round(float(np.std(cv_scores)), 4),
            "test_accuracy": round(acc, 4),
            "test_macro_f1": round(macro_f1, 4),
            "inference_ms_per_image": round(latency_ms, 3),
        }
        print(f"  {name:14s} | 5-Fold CV F1: {np.mean(cv_scores):.3f} | Test Acc: {acc*100:.1f}% | Test Macro F1: {macro_f1:.3f} | {latency_ms:.2f} ms/img")

        if macro_f1 > best_macro_f1:
            best_macro_f1 = macro_f1
            best_name = name
            best_model = clf
            best_preds = y_pred

    # Per-class report & confusion matrix for best model
    rep = classification_report(y_test, best_preds, target_names=class_names, output_dict=True)
    cm = confusion_matrix(y_test, best_preds).tolist()

    # Unknown / Out-of-Distribution (OOD) rejection check using a non-leaf brown soil image
    ood_test = None
    soil_test_path = r"C:\Users\Mo\.gemini\antigravity\brain\72c5c5b4-2cdc-461c-9ede-6a59869c37a0\browser_sandbox\uploads\test_soil.jpg"
    if os.path.exists(soil_test_path) and best_model is not None:
        with Image.open(soil_test_path) as sim:
            s_feat = extract_leaf_features(sim).reshape(1, -1)
        probs = best_model.predict_proba(s_feat)[0]
        max_p = float(np.max(probs))
        ood_test = {
            "test_image": "non_leaf_soil_image",
            "max_class_probability": round(max_p, 3),
            "threshold": 0.60,
            "flagged_as_uncertain": bool(max_p < 0.60),
        }
        print(f"  OOD Soil Test  | Max Prob: {max_p:.3f} -> Flagged Uncertain (<0.60): {ood_test['flagged_as_uncertain']}")

    # Save trained best model
    model_path = os.path.join(OUT_DIR, "plant_disease_ml_model.joblib")
    joblib.dump({"model": best_model, "class_names": class_names, "model_name": best_name}, model_path)

    results = {
        "dataset": {
            "source": "PlantVillage Public Dataset (spMohanty/PlantVillage-Dataset, real labeled leaf photos)",
            "total_images": int(len(y)),
            "train_images": int(len(y_train)),
            "test_images_unseen": int(len(y_test)),
            "feature_dimensions": int(X.shape[1]),
            "class_counts": class_counts,
        },
        "model_comparison": comparison,
        "best_model": best_name,
        "best_model_per_class": {
            cname: {
                "precision": round(rep[cname]["precision"], 3),
                "recall": round(rep[cname]["recall"], 3),
                "f1": round(rep[cname]["f1-score"], 3),
                "support": int(rep[cname]["support"]),
            }
            for cname in class_names
        },
        "confusion_matrix": {
            "labels": class_names,
            "matrix": cm,
        },
        "unknown_ood_check": ood_test,
    }

    res_path = os.path.join(OUT_DIR, "disease_ml_results.json")
    with open(res_path, "w", encoding="utf-8") as f:
        json.dump(results, f, indent=2)
    print(f"\nSaved best model ({best_name}) -> {model_path}")
    print(f"Saved full metrics -> {res_path}")


if __name__ == "__main__":
    main()
