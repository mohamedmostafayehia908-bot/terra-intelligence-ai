'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/stores/appStore';
import { aiApi } from '@/services/api';
import {
  Bot,
  Send,
  Sparkles,
  User as UserIcon,
  Loader2,
  ArrowUpRight,
  Trash2,
  Square,
  Wrench,
} from 'lucide-react';
import toast from 'react-hot-toast';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

interface SuggestedAction {
  label: string;
  href: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  provider?: string;
  mode?: string;
  tools_called?: string[];
  suggested_actions?: SuggestedAction[];
  timestamp?: string;
}

interface ChatInterfaceProps {
  compact?: boolean;
  onActionClick?: () => void;
}

const getInitialGreeting = (language: string, locationName: string, lat: string, lon: string): string => {
  if (language === 'ar') {
    return (
      `أهلاً بك! أنا **مرشد تيرا الذكي (Terra AI Guide)**، مستشارك الشخصي في الزراعة والطاقة النظيفة ودراسات الجدوى.\n` +
      `أنا أعمل حالياً بناءً على بيانات موقع **${locationName}** (خط عرض: ${lat}، خط طول: ${lon}).\n` +
      `تقدر تسألني بالعربي أو باللهجة المصرية عن: أفضل محصول لأرضك، تكلفة الطاقة الشمسية، توفير مياه الري، أو تصميم مشروع متكامل خطوة بخطوة!`
    );
  }
  if (language === 'fr') {
    return (
      `Bonjour ! Je suis **Terra AI Guide**, votre assistant environnemental et agricole.\n` +
      `Connecté aux données de **${locationName}** (${lat}, ${lon}). Comment puis-je vous aider aujourd'hui ?`
    );
  }
  if (language === 'es') {
    return (
      `¡Hola! Soy **Terra AI Guide**, su asistente de inteligencia ambiental y agrícola.\n` +
      `Conectado a los datos de **${locationName}** (${lat}, ${lon}). ¿En qué puedo ayudarle hoy?`
    );
  }
  return (
    `Hello! I am **Terra AI Guide**, your environmental intelligence and project companion. ` +
    `I am grounded in the climatological observations for **${locationName}** ` +
    `(Latitude: ${lat}, Longitude: ${lon}). ` +
    `Ask me anything about solar energy, crop suitability, water saving, or designing a complete project!`
  );
};

const getQuickPrompts = (language: string): string[] => {
  if (language === 'ar') {
    return [
      'عندي 5 فدان وعايز ازرعهم واعمل طاقة شمسية، أبدأ إزاي؟',
      'إيه أفضل المحاصيل المناسبة للمناخ والتربة هنا؟',
      'احسب احتياج الري بالتنقيط لتوفير المياه',
      'ما هي جدوى محطة طاقة شمسية في هذا الموقع؟',
    ];
  }
  if (language === 'fr') {
    return [
      'Évaluer le potentiel solaire photovoltaïque',
      'Recommander les meilleures cultures pour ce climat',
      'Calculer les besoins en irrigation goutte-à-goutte',
    ];
  }
  if (language === 'es') {
    return [
      'Evaluar el potencial solar fotovoltaico',
      'Recomendar cultivos óptimos para este clima',
      'Calcular demanda de riego por goteo inteligente',
    ];
  }
  return [
    'Analyze agricultural suitability & solar potential for this location',
    'Compare solar and wind energy yields here',
    'Explain the difference between NDVI and EVI',
    'Help me design a sustainable farm business model',
  ];
};

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ compact = false, onActionClick }) => {
  const pathname = usePathname();
  const { selectedLocation, language, hydrated } = useAppStore();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiStatus, setAiStatus] = useState<{
    online_configured: boolean;
    status_code?: string;
    provider: string;
    model: string;
  } | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const hasLoadedStorageRef = useRef(false);

  const locName = selectedLocation?.display_name || (language === 'ar' ? 'الموقع المختار' : 'your selected site');
  const latStr = selectedLocation?.latitude?.toFixed(4) || '30.0444';
  const lonStr = selectedLocation?.longitude?.toFixed(4) || '31.2357';

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: getInitialGreeting('en', 'Cairo, Egypt (Default Demo Site)', '30.0444', '31.2357'),
      provider: 'Terra AI Guide',
      suggested_actions: [
        { label: 'Open Project Studio', href: '/studio' },
        { label: 'Explore Living Earth', href: '/map' },
      ],
    },
  ]);

  useEffect(() => {
    aiApi.status().then((res) => setAiStatus(res.data)).catch(() => {});
  }, []);

  // Restore saved chat history or localize default greeting once hydrated
  useEffect(() => {
    if (!hydrated) return;
    if (!hasLoadedStorageRef.current) {
      hasLoadedStorageRef.current = true;
      try {
        const saved = localStorage.getItem('terra_ai_chat_history');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setMessages(parsed);
            return;
          }
        }
      } catch {}
    }

    // Update initial greeting if user hasn't started chatting yet
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].role === 'assistant') {
        return [
          {
            role: 'assistant',
            content: getInitialGreeting(language, locName, latStr, lonStr),
            provider: 'Terra AI Guide',
            suggested_actions: [
              { label: language === 'ar' ? 'فتح استوديو المشاريع' : 'Open Project Studio', href: '/studio' },
              { label: language === 'ar' ? 'استكشاف الأرض الحية' : 'Explore Living Earth', href: '/map' },
            ],
          },
        ];
      }
      return prev;
    });
  }, [hydrated, language, locName, latStr, lonStr]);

  // Persist chat history
  useEffect(() => {
    if (!hydrated) return;
    try {
      if (messages.length > 1) {
        localStorage.setItem('terra_ai_chat_history', JSON.stringify(messages.slice(-20)));
      }
    } catch {}
  }, [messages, hydrated]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setLoading(false);
    }
  };

  const handleClear = () => {
    handleStop();
    const fresh: Message[] = [
      {
        role: 'assistant',
        content: getInitialGreeting(language, locName, latStr, lonStr),
        provider: 'Terra AI Guide',
        suggested_actions: [
          { label: language === 'ar' ? 'فتح استوديو المشاريع' : 'Open Project Studio', href: '/studio' },
          { label: language === 'ar' ? 'استكشاف الأرض الحية' : 'Explore Living Earth', href: '/map' },
        ],
      },
    ];
    setMessages(fresh);
    try {
      localStorage.removeItem('terra_ai_chat_history');
    } catch {}
  };

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || loading) return;

    const userMessage: Message = { role: 'user', content: text };
    const updatedHistory = messages.map((m) => ({ role: m.role, content: m.content }));
    setMessages((prev) => [...prev, userMessage, { role: 'assistant', content: '', provider: 'Connecting...' }]);
    setInput('');
    setLoading(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('terra_token') : null;
      const resp = await fetch(`${API_BASE}/api/v1/ai/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && token !== 'demo_token_terra_intelligence_2026' ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          message: text,
          latitude: selectedLocation?.latitude,
          longitude: selectedLocation?.longitude,
          language,
          history: updatedHistory.slice(-14),
          page_context: pathname || '/',
        }),
        signal: controller.signal,
      });

      if (!resp.ok || !resp.body) {
        throw new Error(`HTTP ${resp.status}`);
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmedLine = line.trim();
          if (!trimmedLine.startsWith('data:')) continue;
          try {
            const evt = JSON.parse(trimmedLine.slice(5).trim());
            if (evt.type === 'meta') {
              setMessages((prev) => {
                const copy = [...prev];
                const last = copy[copy.length - 1];
                if (last && last.role === 'assistant') {
                  last.provider = evt.model ? `${evt.provider} (${evt.model})` : evt.provider;
                  last.mode = evt.mode;
                }
                return copy;
              });
            } else if (evt.type === 'chunk') {
              setMessages((prev) => {
                const copy = [...prev];
                const last = copy[copy.length - 1];
                if (last && last.role === 'assistant') {
                  last.content += evt.text || '';
                }
                return copy;
              });
            } else if (evt.type === 'done') {
              setMessages((prev) => {
                const copy = [...prev];
                const last = copy[copy.length - 1];
                if (last && last.role === 'assistant') {
                  last.tools_called = evt.tools_called || [];
                }
                return copy;
              });
            }
          } catch {}
        }
      }
    } catch (err: any) {
      if (err?.name === 'AbortError') {
        setMessages((prev) => {
          const copy = [...prev];
          const last = copy[copy.length - 1];
          if (last && last.role === 'assistant' && !last.content) {
            last.content = language === 'ar' ? 'تم إيقاف الاستجابة.' : 'Response generation stopped.';
          }
          return copy;
        });
      } else {
        // Non-streaming fallback attempt
        try {
          const res = await aiApi.chat(
            text,
            selectedLocation?.latitude,
            selectedLocation?.longitude,
            language,
            updatedHistory.slice(-14),
            pathname || '/'
          );
          setMessages((prev) => {
            const copy = [...prev];
            copy[copy.length - 1] = {
              role: 'assistant',
              content: res.data.response || 'No response received.',
              provider: res.data.provider_used,
              mode: res.data.mode,
              tools_called: res.data.tools_called || [],
              suggested_actions: res.data.suggested_actions || [],
            };
            return copy;
          });
        } catch {
          toast.error(language === 'ar' ? 'تعذر الاتصال بمساعد تيرا حالياً' : 'AI consultation request failed');
          setMessages((prev) => {
            const copy = [...prev];
            copy[copy.length - 1] = {
              role: 'assistant',
              content:
                language === 'ar'
                  ? 'عذراً، تعذر الاتصال بخادم الذكاء الاصطناعي حالياً. تأكد من تشغيل الخادم الخلفي.'
                  : 'Unable to reach Terra AI backend service. Please verify the backend server is running.',
            };
            return copy;
          });
        }
      }
    } finally {
      abortControllerRef.current = null;
      setLoading(false);
    }
  };

  const quickPrompts = getQuickPrompts(language);

  return (
    <div
      className={`flex flex-col ${
        compact ? 'h-[520px]' : 'h-[650px]'
      } bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl shadow-sm overflow-hidden`}
    >
      {/* Chat Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-dark-border bg-slate-50 dark:bg-dark-surface">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2 flex-wrap">
              <span>{language === 'ar' ? 'مرشد تيرا الذكي' : 'Terra AI Guide'}</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              {aiStatus && (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    aiStatus.online_configured
                      ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                      : 'bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300'
                  }`}
                >
                  {aiStatus.online_configured
                    ? `Online (${aiStatus.model})`
                    : language === 'ar'
                    ? 'وضع احتياطي (بدون مفتاح API)'
                    : 'Offline Fallback (API Key Required)'}
                </span>
              )}
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {language === 'ar'
                ? 'محادثة ذكية مرتبطة بالموقع الجغرافي والبيانات العلمية'
                : 'Grounded in location physics & scientific datasets'}
            </p>
          </div>
        </div>

        <button
          onClick={handleClear}
          title={language === 'ar' ? 'بدء محادثة جديدة' : 'New conversation'}
          className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 p-5 overflow-y-auto space-y-4">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.role === 'assistant' && (
              <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 flex items-center justify-center text-emerald-700 dark:text-emerald-400 flex-shrink-0 mt-0.5">
                <Bot className="w-4 h-4" />
              </div>
            )}
            <div
              className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                m.role === 'user'
                  ? 'bg-emerald-600 text-white font-medium'
                  : 'bg-slate-100 dark:bg-dark-surface text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="whitespace-pre-wrap">
                {m.content || (loading && idx === messages.length - 1 ? '...' : '')}
              </div>

              {/* Tools Called Badge */}
              {m.tools_called && m.tools_called.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {m.tools_called.map((tool, tIdx) => (
                    <span
                      key={tIdx}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-[10px] font-mono text-slate-600 dark:text-slate-300"
                    >
                      <Wrench className="w-2.5 h-2.5" />
                      {tool}
                    </span>
                  ))}
                </div>
              )}

              {/* Suggested Action Pills */}
              {m.suggested_actions && m.suggested_actions.length > 0 && (
                <div className="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-slate-700/70 flex flex-wrap gap-2">
                  {m.suggested_actions.map((act, aIdx) => (
                    <Link
                      key={aIdx}
                      href={act.href}
                      onClick={onActionClick}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600/10 hover:bg-emerald-600 text-emerald-700 dark:text-emerald-300 hover:text-white font-semibold text-[11px] border border-emerald-500/30 transition-all"
                    >
                      <span>{act.label}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </Link>
                  ))}
                </div>
              )}

              {m.provider && (
                <div className="mt-2 text-[10px] opacity-60 font-mono">
                  {m.provider}
                </div>
              )}
            </div>
            {m.role === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 flex-shrink-0 mt-0.5">
                <UserIcon className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center justify-between text-xs text-slate-400 italic">
            <div className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
              <span>
                {language === 'ar'
                  ? 'مرشد تيرا يقوم بصياغة الإجابة...'
                  : 'Terra AI is generating response...'}
              </span>
            </div>
            <button
              type="button"
              onClick={handleStop}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-[11px] font-bold not-italic cursor-pointer"
            >
              <Square className="w-3 h-3 fill-current" />
              <span>{language === 'ar' ? 'إيقاف' : 'Stop'}</span>
            </button>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Bar */}
      <div className="px-5 py-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 overflow-x-auto bg-slate-50/50 dark:bg-dark-surface/50">
        <span className="text-[11px] text-slate-400 font-semibold uppercase flex-shrink-0">
          {language === 'ar' ? 'مقترحات:' : 'Suggestions:'}
        </span>
        {quickPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p)}
            disabled={loading}
            className="flex-shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-slate-200/60 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/60 hover:text-emerald-700 transition-colors cursor-pointer disabled:opacity-50"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <div className="p-4 border-t border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              language === 'ar'
                ? 'اسأل مرشد تيرا عن الزراعة، الطاقة الشمسية، المياه، أو تصميم مشروع...'
                : 'Ask Terra AI anything about crops, solar energy, climate, or projects...'
            }
            className="flex-1 px-4 py-2.5 bg-slate-100 dark:bg-dark-surface text-xs rounded-xl border border-slate-200 dark:border-dark-border focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white disabled:opacity-50 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4 rtl:rotate-180" />
          </button>
        </form>
      </div>
    </div>
  );
};
