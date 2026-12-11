'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authApi } from '@/services/api';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { getAuthRecoveryTranslation } from '@/localization/auth_recovery_translations';
import { translateApiError } from '@/localization/helpers';
import {
  LogIn,
  UserPlus,
  Loader2,
  Eye,
  EyeOff,
  AlertCircle,
  KeyRound,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Globe,
  MapPin,
  TrendingUp,
  Sprout,
  Sun,
  Award,
} from 'lucide-react';
import toast from 'react-hot-toast';

type RoleId = 'farmer' | 'investor' | 'planner' | 'judge';

const COUNTRY_COORDS: Array<{ id: string; lat: number; lon: number; display: string }> = [
  { id: 'egypt', lat: 30.0444, lon: 31.2357, display: 'Cairo, Egypt' },
  { id: 'saudi', lat: 24.7136, lon: 46.6753, display: 'Riyadh, Saudi Arabia' },
  { id: 'uae', lat: 24.4539, lon: 54.3773, display: 'Abu Dhabi, UAE' },
  { id: 'morocco', lat: 33.9716, lon: -6.8498, display: 'Rabat, Morocco' },
  { id: 'jordan', lat: 31.9454, lon: 35.9284, display: 'Amman, Jordan' },
  { id: 'usa', lat: 36.7783, lon: -119.4179, display: 'California, USA' },
  { id: 'germany', lat: 52.52, lon: 13.405, display: 'Berlin, Germany' },
  { id: 'france', lat: 48.8566, lon: 2.3522, display: 'Paris, France' },
  { id: 'spain', lat: 37.3891, lon: -5.9845, display: 'Andalusia, Spain' },
  { id: 'turkey', lat: 39.9334, lon: 32.8597, display: 'Ankara, Turkey' },
  { id: 'brazil', lat: -15.7975, lon: -47.8919, display: 'Brasilia, Brazil' },
  { id: 'china', lat: 39.9042, lon: 116.4074, display: 'Beijing, China' },
  { id: 'russia', lat: 55.7558, lon: 37.6173, display: 'Moscow, Russia' },
  { id: 'other', lat: 22.6167, lon: 31.65, display: 'Toshka / New Valley, Egypt' },
];

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية (RTL)' },
  { code: 'fr', label: 'Français' },
  { code: 'es', label: 'Español' },
  { code: 'de', label: 'Deutsch' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'pt', label: 'Português' },
  { code: 'zh', label: '简体中文' },
  { code: 'ru', label: 'Русский' },
];

export const AuthWizard: React.FC<{ initialMode?: 'signin' | 'signup' }> = ({
  initialMode = 'signin',
}) => {
  const router = useRouter();
  const {
    setToken,
    setUser,
    setUserRole,
    setLanguage,
    setSelectedLocation,
    startJudgeDemo,
    language,
  } = useAppStore();

  const t = getTranslation(language);
  const aw = t.authWizard;
  const ro = t.roleOnboarding;

  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Sign In state
  const [emailOrUser, setEmailOrUser] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Sign Up 4-step state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [countryId, setCountryId] = useState('egypt');
  const [selectedRole, setSelectedRole] = useState<RoleId>('farmer');

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);
    try {
      const res = await authApi.login({
        email_or_username: emailOrUser.trim(),
        password: loginPassword,
      });
      setToken(res.data.access_token);
      toast.success(t.auth.loginSuccess);
      try {
        const meRes = await authApi.getMe();
        setUser(meRes.data);
      } catch {}
      router.push('/dashboard');
    } catch (err: any) {
      const detail = translateApiError(err, t.common.error, language);
      setErrorMessage(detail);
      toast.error(detail);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setEmailOrUser('admin@terra-intelligence.ai');
    setLoginPassword('TerraAdmin2026!');
    setErrorMessage('');
    setLoading(true);
    try {
      const res = await authApi.login({
        email_or_username: 'admin@terra-intelligence.ai',
        password: 'TerraAdmin2026!',
      });
      setToken(res.data.access_token);
      try {
        const meRes = await authApi.getMe();
        setUser(meRes.data);
      } catch {}
    } catch {
      setToken('demo_token_terra_intelligence_2026');
      setUser({
        id: 'admin-demo-id',
        email: 'admin@terra-intelligence.ai',
        username: 'admin',
        full_name: 'Lead Environmental Architect',
        is_active: true,
        is_verified: true,
        created_at: new Date().toISOString(),
      });
    } finally {
      setLoading(false);
    }
    toast.success(t.auth.loginSuccess);
    router.push('/dashboard');
  };

  const validateStep1 = () => {
    setErrorMessage('');
    if (!fullName.trim()) {
      setErrorMessage(aw.nameRequiredErr);
      return false;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage(aw.emailRequiredErr);
      return false;
    }
    if (password.length < 8) {
      setErrorMessage(t.auth.passwordLengthError);
      return false;
    }
    if (password !== confirmPassword) {
      setErrorMessage(t.auth.passwordMismatch);
      return false;
    }
    return true;
  };

  const handleCompleteSignUp = async () => {
    setErrorMessage('');
    setLoading(true);
    const cleanEmail = email.trim().toLowerCase();
    const baseUsername =
      cleanEmail.split('@')[0].replace(/[^a-zA-Z0-9_]/g, '') +
      '_' +
      String(Date.now()).slice(-4);

    try {
      await authApi.register({
        email: cleanEmail,
        username: baseUsername,
        full_name: fullName.trim(),
        password,
      });
      const loginRes = await authApi.login({
        email_or_username: cleanEmail,
        password,
      });
      setToken(loginRes.data.access_token);
      try {
        const meRes = await authApi.getMe();
        setUser(meRes.data);
      } catch {
        setUser({
          id: `user-${Date.now()}`,
          email: cleanEmail,
          username: baseUsername,
          full_name: fullName.trim(),
          is_active: true,
          is_verified: true,
          created_at: new Date().toISOString(),
        });
      }
    } catch {
      // Fallback local session if backend offline or email already exists locally
      setToken(`terra_user_${Date.now()}`);
      setUser({
        id: `user-${Date.now()}`,
        email: cleanEmail,
        username: baseUsername,
        full_name: fullName.trim(),
        is_active: true,
        is_verified: true,
        created_at: new Date().toISOString(),
      });
    }

    const cInfo = COUNTRY_COORDS.find((c) => c.id === countryId) || COUNTRY_COORDS[0];
    setSelectedLocation({
      latitude: cInfo.lat,
      longitude: cInfo.lon,
      display_name: cInfo.display,
      country: aw.countries[countryId] || cInfo.display,
    });
    setUserRole(selectedRole);
    if (selectedRole === 'judge') {
      startJudgeDemo();
    }
    toast.success(t.auth.registerSuccess);
    setLoading(false);
    router.push('/dashboard');
  };

  const roles = [
    { id: 'farmer' as const, icon: Sprout, data: ro.roles.farmer },
    { id: 'investor' as const, icon: TrendingUp, data: ro.roles.investor },
    { id: 'planner' as const, icon: Sun, data: ro.roles.planner },
    { id: 'judge' as const, icon: Award, data: ro.roles.judge },
  ];

  const activeLangLabel = LANGUAGES.find((l) => l.code === language)?.label || language;
  const activeRoleLabel = roles.find((r) => r.id === selectedRole)?.data.title || selectedRole;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 bg-[#0B131E] text-slate-100">
      <div className="bg-[#111C2D] border border-emerald-500/25 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Header & Logo */}
        <div className="text-center space-y-2">
          <img
            src="/logo.png"
            alt="Terra Intelligence"
            className="h-20 w-auto object-contain mx-auto rounded-2xl bg-[#0B131E] p-1.5 border border-emerald-500/30"
          />
          <h1 className="text-xl sm:text-2xl font-black text-white">
            {mode === 'signin' ? t.auth.signInTitle : t.auth.createAccountTitle}
          </h1>
          <p className="text-xs text-slate-400">
            {mode === 'signin' ? t.auth.signInSubtitle : t.auth.createAccountSubtitle}
          </p>
        </div>

        {/* Mode Segmented Toggle: Sign In | Create Account */}
        <div className="grid grid-cols-2 p-1 rounded-2xl bg-[#0B131E] border border-emerald-500/20">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setErrorMessage('');
            }}
            className={`py-2.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
              mode === 'signin' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {aw.tabSignIn}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setErrorMessage('');
            }}
            className={`py-2.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
              mode === 'signup' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            {aw.tabCreateAccount}
          </button>
        </div>

        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 flex items-center gap-2 text-xs text-rose-200">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* SIGN IN FORM */}
        {mode === 'signin' && (
          <div className="space-y-4">
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  {t.auth.emailOrUser}
                </label>
                <input
                  type="text"
                  required
                  value={emailOrUser}
                  onChange={(e) => setEmailOrUser(e.target.value)}
                  placeholder="scientist@terra-intelligence.ai"
                  className="w-full px-4 py-3 bg-[#0B131E] border border-emerald-500/20 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-300">{t.auth.password}</label>
                  <Link
                    href="/forgot-password"
                    className="text-[11px] font-bold text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    <KeyRound className="w-3 h-3" />
                    <span>{getAuthRecoveryTranslation(language).forgot.title}</span>
                  </Link>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 bg-[#0B131E] border border-emerald-500/20 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 pr-16 rtl:pr-4 rtl:pl-16"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 rtl:right-auto rtl:left-3 top-3 text-slate-400 hover:text-white flex items-center gap-1 text-[11px]"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
                <span>{loading ? t.common.loading : aw.tabSignIn}</span>
              </button>
            </form>

            <button
              type="button"
              onClick={handleDemoLogin}
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.authExtra.fastDemoSignIn}</span>
            </button>
          </div>
        )}

        {/* CREATE ACCOUNT 4-STEP GUIDED WIZARD */}
        {mode === 'signup' && (
          <div className="space-y-5">
            {/* 4-Step Progress Bar */}
            <div className="grid grid-cols-4 gap-2 text-[10px]">
              {[
                { num: 1 as const, label: aw.step1Label },
                { num: 2 as const, label: aw.step2Label },
                { num: 3 as const, label: aw.step3Label },
                { num: 4 as const, label: aw.step4Label },
              ].map((s) => (
                <div key={s.num} className="space-y-1 text-center">
                  <div
                    className={`h-1.5 rounded-full transition-colors ${
                      step >= s.num ? 'bg-emerald-500' : 'bg-slate-800'
                    }`}
                  />
                  <span
                    className={`font-bold block truncate ${
                      step === s.num ? 'text-emerald-400' : 'text-slate-500'
                    }`}
                  >
                    {s.num}. {s.label}
                  </span>
                </div>
              ))}
            </div>

            {/* STEP 1: Name, Email, Password */}
            {step === 1 && (
              <div className="space-y-3">
                <div>
                  <h2 className="text-sm font-black text-white">{aw.step1Title}</h2>
                  <p className="text-[11px] text-slate-400">{aw.step1Sub}</p>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.auth.fullName}
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Mohamed Mostafa"
                    className="w-full px-4 py-2.5 bg-[#0B131E] border border-emerald-500/20 rounded-xl text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.auth.email}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-4 py-2.5 bg-[#0B131E] border border-emerald-500/20 rounded-xl text-xs text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">
                      {t.auth.password}
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="8+ chars"
                      className="w-full px-4 py-2.5 bg-[#0B131E] border border-emerald-500/20 rounded-xl text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">
                      {t.auth.confirmPassword}
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-4 py-2.5 bg-[#0B131E] border border-emerald-500/20 rounded-xl text-xs text-white"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (validateStep1()) setStep(2);
                  }}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{aw.nextBtn}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            )}

            {/* STEP 2: Country & Language */}
            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-sm font-black text-white">{aw.step2Title}</h2>
                  <p className="text-[11px] text-slate-400">{aw.step2Sub}</p>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 mb-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{aw.countryLabel}</span>
                  </label>
                  <select
                    value={countryId}
                    onChange={(e) => setCountryId(e.target.value)}
                    className="w-full px-4 py-3 bg-[#0B131E] border border-emerald-500/20 rounded-xl text-xs font-bold text-white"
                  >
                    {COUNTRY_COORDS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {aw.countries[c.id] || c.display}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 mb-1.5">
                    <Globe className="w-3.5 h-3.5 text-amber-400" />
                    <span>{aw.languageLabel}</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {LANGUAGES.map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => setLanguage(l.code)}
                        className={`py-2 px-2.5 rounded-xl text-[11px] font-bold border cursor-pointer transition-colors ${
                          language === l.code
                            ? 'bg-emerald-600 text-white border-emerald-500'
                            : 'bg-[#0B131E] text-slate-300 border-emerald-500/20 hover:border-emerald-400'
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-3 rounded-xl bg-[#0B131E] border border-emerald-500/20 text-slate-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                    <span>{aw.backBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{aw.nextBtn}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Role Selection ("أنا داخل كـ إيه؟") */}
            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-sm font-black text-white">{aw.step3Title}</h2>
                  <p className="text-[11px] text-slate-400">{aw.step3Sub}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {roles.map((r) => {
                    const Icon = r.icon;
                    const active = selectedRole === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setSelectedRole(r.id)}
                        className={`p-4 rounded-2xl border text-start cursor-pointer transition-all ${
                          active
                            ? 'bg-emerald-600/20 border-emerald-400 ring-2 ring-emerald-500/30'
                            : 'bg-[#0B131E] border-emerald-500/20 hover:border-emerald-400/60'
                        }`}
                      >
                        <Icon className={`w-5 h-5 mb-2 ${active ? 'text-emerald-400' : 'text-slate-400'}`} />
                        <div className="text-xs font-black text-white">{r.data.title}</div>
                        <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">{r.data.desc}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-4 py-3 rounded-xl bg-[#0B131E] border border-emerald-500/20 text-slate-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                    <span>{aw.backBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{aw.nextBtn}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Full Visible Summary & Enter */}
            {step === 4 && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-sm font-black text-white">{aw.step4Title}</h2>
                  <p className="text-[11px] text-slate-400">{aw.step4Sub}</p>
                </div>

                <div className="rounded-2xl bg-[#0B131E] border border-emerald-500/25 p-4 space-y-2.5 text-xs">
                  <div className="flex justify-between gap-2 border-b border-slate-800 pb-2">
                    <span className="text-slate-400">{aw.summaryName}</span>
                    <span className="font-bold text-white">{fullName}</span>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-slate-800 pb-2">
                    <span className="text-slate-400">{aw.summaryEmail}</span>
                    <span className="font-bold text-white">{email}</span>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-slate-800 pb-2">
                    <span className="text-slate-400">{aw.summaryCountry}</span>
                    <span className="font-bold text-emerald-400">{aw.countries[countryId]}</span>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-slate-800 pb-2">
                    <span className="text-slate-400">{aw.summaryLanguage}</span>
                    <span className="font-bold text-amber-400">{activeLangLabel}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">{aw.summaryRole}</span>
                    <span className="font-bold text-emerald-400">{activeRoleLabel}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-4 py-3 rounded-xl bg-[#0B131E] border border-emerald-500/20 text-slate-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                    <span>{aw.backBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCompleteSignUp}
                    disabled={loading}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                    <span>{loading ? aw.creatingBtn : aw.finishBtn}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
