import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Trash2, Sparkles } from 'lucide-react';
import { getAssistantReply, SUGGESTED_QUESTIONS } from '../../services/aiAssistantService';

export default function AIStudyAssistant({ lang, theme, onAskQuestion }) {
  const { panelStyle, subStyle, innerRowStyle, mutedText, darkMode } = theme;
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading, open]);

  const t = {
    title: 'EduBharat AI Study Companion',
    placeholder: lang === 'hi' ? 'अपना प्रश्न यहां टाइप करें...' : 'Type your doubt here...',
    suggested: lang === 'hi' ? 'सुझाए गए प्रश्न' : 'Suggested questions',
    clear: lang === 'hi' ? 'बातचीत साफ़ करें' : 'Clear conversation',
    empty: lang === 'hi'
      ? 'पढ़ाई के दौरान कोई शंका है? मुझसे नीचे कुछ भी पूछें।'
      : 'Have a doubt while studying? Ask me anything below.',
  };

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setMessages((prev) => [...prev, { role: 'user', text: trimmed, id: `u-${Date.now()}` }]);
    setInput('');
    setLoading(true);
    onAskQuestion?.(trimmed);
    const reply = await getAssistantReply(trimmed);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'bot', text: reply, id: `b-${Date.now()}` }]);
      setLoading(false);
    }, 450);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        style={{ backgroundColor: 'var(--edb-forest)' }}
        className="edb-fab fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full flex items-center justify-center text-[#FFF8E9]"
        aria-label={t.title}
      >
        {open ? <X className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
      </button>

      {open && (
        <div
          style={panelStyle}
          className="fixed bottom-24 right-5 z-40 w-[90vw] max-w-sm h-[480px] rounded-3xl border-2 shadow-2xl flex flex-col overflow-hidden"
        >
          <div
            style={{ backgroundColor: 'var(--edb-forest)', color: '#F6EBD5' }}
            className="p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" style={{ color: 'var(--edb-gold-light)' }} />
              <h3 className="font-serif text-sm font-bold">{t.title}</h3>
            </div>
            <button type="button" onClick={() => setMessages([])} title={t.clear}>
              <Trash2 className="w-4 h-4 opacity-80 hover:opacity-100" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-3.5 space-y-2.5 text-xs">
            {messages.length === 0 && (
              <p style={{ color: mutedText }} className="font-semibold text-center mt-4">
                {t.empty}
              </p>
            )}
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`${m.role === 'user' ? 'edb-chat-bubble-user' : 'edb-chat-bubble-bot'} max-w-[85%] p-2.5 rounded-2xl font-semibold leading-relaxed`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="edb-chat-bubble-bot px-3 py-2.5 rounded-2xl flex gap-1">
                  <span className="edb-typing-dot w-1.5 h-1.5 rounded-full bg-current" style={{ animationDelay: '0s' }} />
                  <span className="edb-typing-dot w-1.5 h-1.5 rounded-full bg-current" style={{ animationDelay: '0.15s' }} />
                  <span className="edb-typing-dot w-1.5 h-1.5 rounded-full bg-current" style={{ animationDelay: '0.3s' }} />
                </div>
              </div>
            )}
          </div>

          {messages.length === 0 && (
            <div className="px-3.5 pb-2 space-y-1.5">
              <div style={{ color: mutedText }} className="font-bold text-[11px]">
                {t.suggested}
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                {SUGGESTED_QUESTIONS.slice(0, 4).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    style={innerRowStyle}
                    className="px-2.5 py-1 rounded-full border text-[10px] font-semibold text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div style={subStyle} className="p-2.5 flex items-center gap-2 border-t">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
              placeholder={t.placeholder}
              style={innerRowStyle}
              className="flex-1 p-2 rounded-xl border text-xs"
            />
            <button
              type="button"
              onClick={() => sendMessage(input)}
              disabled={loading}
              style={{ backgroundColor: 'var(--edb-terracotta)' }}
              className="p-2 rounded-xl text-[#FFF8E9] disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
