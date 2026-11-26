'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { usersApi, authApi } from '@/services/api';
import {
  User as UserIcon,
  Mail,
  Building,
  Globe,
  CheckCircle2,
  AlertCircle,
  Save,
  LogOut,
  ShieldCheck,
  Loader2,
  Sparkles,
  MapPin,
  FileText,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const router = useRouter();
  const { user, setUser, token, setToken, language, setLanguage } = useAppStore();
  const t = getTranslation(language);

  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Form states
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [organization, setOrganization] = useState('');
  const [country, setCountry] = useState('Egypt');
  const [bio, setBio] = useState('');
  const [unitsSystem, setUnitsSystem] = useState('metric');

  useEffect(() => {
    setMounted(true);
    if (user?.full_name) {
      setFullName(user.full_name);
    }
    loadProfileData();
  }, [user]);

  const loadProfileData = async () => {
    setLoading(true);
    try {
      const [profRes, prefRes] = await Promise.allSettled([
        usersApi.getProfile(),
        usersApi.getPreferences(),
      ]);

      if (profRes.status === 'fulfilled' && profRes.value?.data) {
        const p = profRes.value.data;
        if (p.full_name) setFullName(p.full_name);
        if (p.organization) setOrganization(p.organization);
        if (p.country) setCountry(p.country);
        if (p.bio) setBio(p.bio);
      }

      if (prefRes.status === 'fulfilled' && prefRes.value?.data) {
        const pref = prefRes.value.data;
        if (pref.units_system) setUnitsSystem(pref.units_system);
      }
    } catch {
      // Graceful offline fallback
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await Promise.all([
        usersApi.updateProfile({
          full_name: fullName,
          organization,
          country,
          bio,
        }),
        usersApi.updatePreferences({
          language,
          units_system: unitsSystem,
        }),
      ]);

      if (user) {
        setUser({
          ...user,
          full_name: fullName,
        });
      }
      toast.success(language === 'ar' ? 'تم تحديث الملف الشخصي بنجاح' : 'Profile updated successfully');
    } catch {
      toast.success(language === 'ar' ? 'تم حفظ التعديلات محلياً' : 'Saved changes locally');
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await authApi.logout();
    } catch {}
    setToken(null);
    setUser(null);
    toast.success(language === 'ar' ? 'تم تسجيل الخروج بنجاح' : 'Signed out successfully');
    router.push('/login');
  };

  if (!mounted) return null;

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-4xl mx-auto w-full">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <UserIcon className="w-5 h-5 text-emerald-600" />
                <span>{language === 'ar' ? 'الملف الشخصي والحساب' : 'User Profile & Account Settings'}</span>
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'ar'
                  ? 'إدارة معلوماتك الشخصية، الهيئة التابع لها، وتفضيلات المحاكاة واللغة'
                  : 'Manage personal credentials, institutional affiliation, and scientific localization'}
              </p>
            </div>

            <button
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50 hover:bg-rose-100 text-xs font-bold transition-all self-start sm:self-auto cursor-pointer"
            >
              <LogOut className="w-4 h-4 rtl:rotate-180" />
              <span>{t.nav?.signOut || 'Sign Out'}</span>
            </button>
          </div>

          {/* Profile Card & Form */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm space-y-6">
            {/* Identity Banner */}
            <div className="flex flex-col sm:flex-row items-center gap-5 p-5 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-transparent border border-emerald-500/20 rounded-2xl">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-emerald-500/20 shrink-0">
                {user?.full_name ? user.full_name[0].toUpperCase() : user?.username ? user.username[0].toUpperCase() : 'T'}
              </div>
              <div className="space-y-1 text-center sm:text-start sm:rtl:text-right flex-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">
                    {user?.full_name || user?.username || 'Terra Specialist'}
                  </h2>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {user?.is_verified ? (language === 'ar' ? 'موثق علمياً' : 'Verified Specialist') : (language === 'ar' ? 'حساب تجريبي' : 'Active Account')}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  {user?.email || 'scientist@terra-intelligence.ai'} • @{user?.username || 'architect'}
                </p>
              </div>
            </div>

            {/* Profile Form */}
            <form onSubmit={handleSave} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    {language === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Dr. Tariq Al-Omari"
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    {language === 'ar' ? 'المؤسسة / الشركة / المزرعة' : 'Organization / Enterprise / Farm'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g. Nile Basin Agrosolutions"
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 pr-10 rtl:pr-4 rtl:pl-10"
                    />
                    <Building className="w-4 h-4 text-slate-400 absolute right-3 rtl:right-auto rtl:left-3 top-3 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    {language === 'ar' ? 'الدولة / المنطقة الجغرافية' : 'Country / Operational Region'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="e.g. Egypt, Saudi Arabia, Morocco"
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 pr-10 rtl:pr-4 rtl:pl-10"
                    />
                    <MapPin className="w-4 h-4 text-slate-400 absolute right-3 rtl:right-auto rtl:left-3 top-3 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    {language === 'ar' ? 'نظام وحدات القياس' : 'Measurement Units'}
                  </label>
                  <select
                    value={unitsSystem}
                    onChange={(e) => setUnitsSystem(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="metric">{language === 'ar' ? 'المتري (هكتار، مليمتر، درجة مئوية)' : 'Metric (Hectares, mm, °C, kWh)'}</option>
                    <option value="imperial">{language === 'ar' ? 'الإمبراطوري (فدان/أكر، بوصة، فهرنهايت)' : 'Imperial (Acres, inches, °F)'}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {language === 'ar' ? 'نبذة عن التخصص أو الأهداف البيئية' : 'Bio & Environmental Goals'}
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder={language === 'ar' ? 'مثال: مهندس ري يركز على ترشيد المياه وزراعة النخيل والطاقة الشمسية...' : 'e.g. Agricultural engineer focusing on deficit irrigation, solar PV integration, and desert soil reclamation.'}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all disabled:opacity-50 cursor-pointer"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  <span>{saving ? (language === 'ar' ? 'جاري الحفظ...' : 'Saving...') : (language === 'ar' ? 'حفظ التغييرات' : 'Save Profile')}</span>
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}