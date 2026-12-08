import React, { useState } from 'react';
import { MessagesSquare, Send, UserPlus, X } from 'lucide-react';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';
import { trackConversionEvent } from '../../utils/analytics';
import { isValidTenDigitPhone, submitToWeb3Forms } from '../../utils/web3forms';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  mode?: 'gemini' | 'faq-fallback';
}

const QUICK_TOPICS = [
  'Residential Solar',
  'Commercial Solar',
  'On-Grid vs Hybrid',
  'PM Surya Ghar',
  'Installation Process',
  'Maintenance & Warranty',
];

export function ChatbotWidget({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { getWhatsappHref } = useSiteSettings();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Hello! Welcome to Satya Solar Solution Lucknow. Ask about Residential, Commercial, Industrial, or Agricultural solar, On-Grid/Off-Grid/Hybrid systems, PM Surya Ghar, or request a callback.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Optional Lead Capture in Chatbot
  const [showLeadCapture, setShowLeadCapture] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadCategory, setLeadCategory] = useState('Residential');
  const [leadStatus, setLeadStatus] = useState('');

  if (!isOpen) return null;

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    trackConversionEvent('chatbot_enquiry', { topic: trimmed.slice(0, 40) });

    try {
      const res = await fetch('/api/v1/chatbot/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            sender: 'bot',
            text: data.message || 'Unable to reach assistant right now. Please WhatsApp +91 9889285285.',
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `b-${Date.now()}`,
            sender: 'bot',
            text: data.reply,
            mode: data.mode,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'bot',
          text: 'Network error. Please call or WhatsApp +91 9889285285.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const submitChatbotLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadStatus('');
    if (leadName.trim().length < 2 || !isValidTenDigitPhone(leadPhone)) {
      setLeadStatus('Please enter a valid name and 10-digit mobile number.');
      return;
    }

    try {
      const [web3Result, dbResult] = await Promise.all([
        submitToWeb3Forms({
          name: leadName,
          phone: leadPhone,
          customerCategory: leadCategory,
          subject: `Quick Solar Chat Callback Request - ${leadName.trim()}`,
          message: `Callback requested via Quick Solar Chat widget.\nName: ${leadName.trim()}\nMobile: ${leadPhone.trim()}\nCategory: ${leadCategory}`,
        }),
        fetch('/api/v1/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: leadName,
            phone: leadPhone,
            customerCategory: leadCategory,
            interestedSolution: 'Chatbot Consultation Request',
            enquirySource: 'chatbot',
            message: 'Submitted via website chatbot lead form',
          }),
        })
          .then(async (res) => {
            const d = await res.json().catch(() => ({}));
            return { ok: Boolean(res.ok && d.ok), message: d.message as string | undefined };
          })
          .catch(() => ({ ok: false, message: undefined })),
      ]);

      if (!web3Result.ok && !dbResult.ok) {
        setLeadStatus(web3Result.message || dbResult.message || 'Please enter valid name and 10-digit mobile number.');
        return;
      }

      setLeadStatus('Callback requested! Our Lucknow team will reach out shortly.');
      setLeadName('');
      setLeadPhone('');
      setShowLeadCapture(false);
    } catch {
      setLeadStatus('Could not submit right now. Please call +91 9889285285.');
    }
  };

  return (
    <div
      role="dialog"
      aria-label="Satya Solar Solution Assistant"
      className="fixed bottom-16 sm:bottom-20 right-3 sm:right-4 z-50 w-[calc(100vw-1.5rem)] max-w-sm rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[72dvh]"
    >
      {/* Header */}
      <div className="bg-[#164059] dark:bg-[#111827] text-white px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MessagesSquare className="w-5 h-5 text-[#FBD40B]" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold leading-none">Satya Solar Solution Assistant</p>
            <p className="text-[11px] text-slate-300 mt-0.5">Solar Guidance & Site Visit Desk</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chatbot"
          className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-white dark:bg-[#1F2937]">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-[#FBD40B] text-[#111827] font-medium'
                  : 'bg-white dark:bg-[#263244] text-[#164059] dark:text-[#F9FAFB] border border-slate-200 dark:border-slate-700'
              }`}
            >
              <p className="whitespace-pre-line">{m.text}</p>
              {m.mode ? (
                <p className="mt-1 text-[10px] text-[#64748B] dark:text-slate-400">
                  {m.mode === 'gemini' ? 'AI Assistant' : 'FAQ Knowledge Assistant'}
                </p>
              ) : null}
            </div>
          </div>
        ))}
        {loading ? (
          <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">Thinking...</p>
        ) : null}
      </div>

      {/* Quick Topics & Actions */}
      <div className="px-3 py-2 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-[#263244] space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {QUICK_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => void sendMessage(topic)}
              className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-[#EAF5EE] dark:bg-[#1F2937] text-[#217B3F] dark:text-[#63A838] hover:bg-[#FDE45C]/40 cursor-pointer transition-colors"
            >
              {topic}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px]">
          <button
            type="button"
            onClick={() => setShowLeadCapture((p) => !p)}
            className="inline-flex items-center gap-1 font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Request Callback</span>
          </button>
          <a
            href={getWhatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent('whatsapp_click', { location: 'chatbot' })}
            className="inline-flex items-center gap-1 font-semibold text-[#164059] dark:text-[#FDE45C] hover:underline"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#1FA855]" />
            <span>WhatsApp Handoff</span>
          </a>
        </div>

        {showLeadCapture ? (
          <form onSubmit={submitChatbotLead} className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700">
            <input
              type="text"
              required
              placeholder="Your Name"
              value={leadName}
              onChange={(e) => setLeadName(e.target.value)}
              className="w-full rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-2.5 py-1.5 text-xs text-[#164059] dark:text-white"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <input
                type="tel"
                required
                placeholder="Mobile Number"
                value={leadPhone}
                onChange={(e) => setLeadPhone(e.target.value)}
                className="rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-2.5 py-1.5 text-xs text-[#164059] dark:text-white"
              />
              <select
                value={leadCategory}
                onChange={(e) => setLeadCategory(e.target.value)}
                className="rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-2 py-1.5 text-xs text-[#164059] dark:text-white"
              >
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Industrial">Industrial</option>
                <option value="Agricultural">Agricultural</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full py-1.5 rounded-md bg-[#217B3F] text-white text-xs font-semibold hover:bg-[#175E2E] cursor-pointer"
            >
              Submit Callback Request
            </button>
          </form>
        ) : null}

        {leadStatus ? (
          <p className="text-[11px] font-medium text-[#217B3F] dark:text-[#63A838]">{leadStatus}</p>
        ) : null}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendMessage(input);
        }}
        className="p-2.5 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-[#263244] flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about solar..."
          aria-label="Ask Satya Solar Solution assistant"
          className="flex-1 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-3 py-2 text-xs text-[#164059] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FBD40B]"
        />
        <button
          type="submit"
          disabled={loading}
          aria-label="Send message"
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#FBD40B] hover:bg-[#E5BE00] text-[#111827] cursor-pointer disabled:opacity-50"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
