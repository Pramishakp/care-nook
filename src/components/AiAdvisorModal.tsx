import React, { useState, useRef, useEffect } from 'react';
import { MaterialIcon } from './AppPrimitives';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

interface AiAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_PROMPTS = [
  "What helps with dry, frizzy hair in winter?",
  "How often should I oil my scalp for hair growth?",
  "Give me a soothing DIY oat mask for sensitive skin",
  "Why is consistency key for skin barrier repair?",
];

export const AiAdvisorModal: React.FC<AiAdvisorModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: "Hello! I'm your Care Nook AI Care Expert. Ask me anything about your skin routines, hair health, DIY apothecary recipes, or seasonal care tips!",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages]);

  if (!isOpen) return null;

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || loading) return;

    const userMsg: Message = { role: 'user', text };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (!textToSend) setInput('');
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: nextMessages.slice(0, -1),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to get AI response');
      }

      setMessages([...nextMessages, { role: 'assistant', text: data.text }]);
    } catch (err: any) {
      setError(err.message || 'Network error');
      setMessages([
        ...nextMessages,
        {
          role: 'assistant',
          text: `Sorry, I couldn't reach the AI service right now. (${err.message || 'Please check your connection or API key in Settings > Secrets'})`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-[540px] h-[85vh] max-h-[700px] bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-[24px] shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-light-primary/10 dark:bg-dark-primary/20 flex items-center justify-center text-light-primary dark:text-dark-primary">
              <MaterialIcon name="auto_awesome" className="text-[22px]" />
            </div>
            <div>
              <h2 className="font-headline text-[18px] font-bold text-light-on-surface dark:text-dark-on-surface">
                Care Nook AI Expert
              </h2>
              <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Powered by Gemini · Skincare &amp; Hair Care Advisor
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-highest transition-colors"
          >
            <MaterialIcon name="close" className="text-[20px]" />
          </button>
        </div>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-6 flex flex-col gap-4 bg-light-surface-container-low/50 dark:bg-dark-surface-container-low/30">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-3 max-w-[85%] ${
                m.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-[14px] font-bold ${
                  m.role === 'user'
                    ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                    : 'bg-light-primary/10 dark:bg-dark-primary/20 text-light-primary dark:text-dark-primary'
                }`}
              >
                {m.role === 'user' ? 'You' : 'AI'}
              </div>
              <div
                className={`p-3.5 rounded-[16px] text-[15px] leading-[22px] whitespace-pre-wrap ${
                  m.role === 'user'
                    ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary rounded-tr-xs'
                    : 'bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface rounded-tl-xs shadow-xs'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 mr-auto max-w-[85%] items-center">
              <div className="w-8 h-8 rounded-full bg-light-primary/10 dark:bg-dark-primary/20 flex items-center justify-center text-light-primary dark:text-dark-primary">
                AI
              </div>
              <div className="p-3.5 bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] rounded-tl-xs text-light-on-surface-variant dark:text-dark-on-surface-variant text-[14px] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary animate-ping"></span>
                <span>Synthesizing care advice...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts */}
        {messages.length <= 2 && (
          <div className="px-4 py-2.5 bg-light-surface dark:bg-dark-surface border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((prompt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSend(prompt)}
                className="text-[12px] px-3 py-1.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors text-left"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Input Bar */}
        <div className="p-4 bg-light-surface dark:bg-dark-surface border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about skin rituals, DIY masks, scalp care..."
            className="flex-1 min-h-[46px] px-4 rounded-[16px] bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[15px] focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
          />
          <button
            type="button"
            disabled={!input.trim() || loading}
            onClick={() => handleSend()}
            className="min-h-[46px] px-5 rounded-[16px] bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-bold text-[15px] disabled:opacity-50 hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-xs"
          >
            <span>Ask</span>
            <MaterialIcon name="send" className="text-[18px]" />
          </button>
        </div>
      </div>
    </div>
  );
};
