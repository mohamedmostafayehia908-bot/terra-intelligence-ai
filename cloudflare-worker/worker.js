/**
 * Terra Intelligence AI — Cloudflare Worker Gemini Gateway
 *
 * Environment Variables / Secrets required in Cloudflare Dashboard:
 *   - env.GATEWAY_TOKEN  (Secret): Bearer token expected in Authorization header
 *   - env.GEMINI_API_KEY (Secret): Google AI Studio Gemini API key
 *   - env.GEMINI_MODEL   (Optional Var): Default model ("gemini-2.5-flash" or "gemini-2.5-pro")
 */

const DEFAULT_MODEL = "gemini-2.5-flash";
const ALLOWED_MODELS = new Set(["gemini-2.5-flash", "gemini-2.5-pro"]);

const LANGUAGE_DIRECTIVES = {
  en: "Respond exclusively in clear, professional English.",
  ar: "Respond exclusively in Arabic. Support both Modern Standard Arabic and Egyptian Arabic (ar-EG) agricultural/environmental terminology naturally (e.g., فدان, قيراط, ري بالتنقيط, ملوحة التربة) while maintaining scientific accuracy.",
  fr: "Respond exclusively in clear, professional French.",
  es: "Respond exclusively in clear, professional Spanish.",
  de: "Respond exclusively in clear, professional German.",
  tr: "Respond exclusively in clear, professional Turkish.",
  pt: "Respond exclusively in clear, professional Portuguese.",
  zh: "Respond exclusively in clear, professional Simplified Chinese.",
};

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
    },
  });
}

function constantTimeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed" }, 405);
    }

    // 1. Validate gateway configuration & bearer token
    const expectedToken = (env.GATEWAY_TOKEN || "").trim();
    if (!expectedToken) {
      return jsonResponse({ error: "Gateway authentication token is not configured" }, 500);
    }

    const authHeader = request.headers.get("Authorization") || "";
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    const providedToken = match ? match[1].trim() : "";

    if (!providedToken || !constantTimeEqual(providedToken, expectedToken)) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }

    // 2. Validate Gemini API key
    const geminiKey = (env.GEMINI_API_KEY || "").trim();
    if (!geminiKey) {
      return jsonResponse({ error: "Upstream GEMINI_API_KEY is not configured" }, 500);
    }

    // 3. Parse & validate standardized request payload
    let payload;
    try {
      payload = await request.json();
    } catch {
      return jsonResponse({ error: "Invalid JSON request body" }, 400);
    }

    const messages = payload?.messages;
    if (!Array.isArray(messages) || messages.length === 0) {
      return jsonResponse({ error: "Field 'messages' must be a non-empty array" }, 400);
    }

    const language = typeof payload.language === "string" && LANGUAGE_DIRECTIVES[payload.language]
      ? payload.language
      : "en";
    const langRule = LANGUAGE_DIRECTIVES[language];

    const baseInstruction = typeof payload.system_instruction === "string"
      ? payload.system_instruction.trim()
      : "";
    const fullSystemInstruction = baseInstruction
      ? `${baseInstruction}\n\n[MANDATORY LANGUAGE RULE]: ${langRule}`
      : `[MANDATORY LANGUAGE RULE]: ${langRule}`;

    const requestedModel = typeof payload.model === "string" ? payload.model.trim() : "";
    const envModel = typeof env.GEMINI_MODEL === "string" ? env.GEMINI_MODEL.trim() : "";
    const model = ALLOWED_MODELS.has(requestedModel)
      ? requestedModel
      : ALLOWED_MODELS.has(envModel)
      ? envModel
      : DEFAULT_MODEL;

    const temperature =
      typeof payload.temperature === "number" && payload.temperature >= 0 && payload.temperature <= 2
        ? payload.temperature
        : 0.4;
    const jsonMode = Boolean(payload.json_mode);

    // 4. Convert standardized messages to Gemini contents format
    const contents = messages
      .filter((m) => m && typeof m.content === "string" && m.content.trim().length > 0)
      .map((m) => ({
        role: m.role === "assistant" || m.role === "model" ? "model" : "user",
        parts: [{ text: m.content }],
      }));

    if (contents.length === 0) {
      return jsonResponse({ error: "No valid message content provided" }, 400);
    }

    const generationConfig = {
      temperature,
      maxOutputTokens: 2048,
    };
    if (jsonMode) {
      generationConfig.responseMimeType = "application/json";
    }

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(geminiKey)}`;

    const geminiBody = {
      system_instruction: {
        parts: [{ text: fullSystemInstruction }],
      },
      contents,
      generationConfig,
    };

    // 5. Call Google Gemini API
    let upstreamResp;
    try {
      upstreamResp = await fetch(geminiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(geminiBody),
      });
    } catch (err) {
      return jsonResponse(
        { error: "Failed to reach upstream Gemini API", detail: String(err?.message || err) },
        502
      );
    }

    let upstreamData;
    try {
      upstreamData = await upstreamResp.json();
    } catch {
      return jsonResponse(
        { error: "Upstream Gemini API returned non-JSON response" },
        upstreamResp.ok ? 502 : upstreamResp.status
      );
    }

    if (!upstreamResp.ok) {
      const status = upstreamResp.status === 429 ? 429 : upstreamResp.status >= 500 ? 502 : upstreamResp.status;
      return jsonResponse(
        {
          error: "Upstream Gemini API error",
          status: upstreamResp.status,
          detail: upstreamData?.error?.message || "Unknown upstream error",
        },
        status
      );
    }

    const candidate = upstreamData?.candidates?.[0];
    const parts = candidate?.content?.parts || [];
    const reply = parts
      .map((p) => (typeof p?.text === "string" ? p.text : ""))
      .join("\n")
      .trim();

    if (!reply) {
      const finishReason = candidate?.finishReason || "EMPTY_RESPONSE";
      return jsonResponse(
        {
          error: "Gemini returned an empty response",
          detail: `finishReason=${finishReason}`,
        },
        502
      );
    }

    const usageMeta = upstreamData?.usageMetadata || {};
    return jsonResponse({
      reply,
      model,
      usage: {
        prompt_tokens: usageMeta.promptTokenCount ?? 0,
        completion_tokens: usageMeta.candidatesTokenCount ?? 0,
        total_tokens: usageMeta.totalTokenCount ?? 0,
      },
    });
  },
};
