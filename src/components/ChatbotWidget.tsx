import { FormEvent, useEffect, useRef, useState } from "react";
import { Loader2, MessageCircle, MessageSquare, Send, X } from "lucide-react";
import { CONTACT_INFO, Lang, UI_COPY } from "../data/translations";

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
}

interface ChatbotWidgetProps {
  lang: Lang;
}

export function ChatbotWidget({ lang }: ChatbotWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      text: UI_COPY.chatbot.welcome[lang],
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const copy = UI_COPY.chatbot;

  // Update the initial welcome message if user hasn't started chatting yet
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === "welcome") {
        return [{ id: "welcome", role: "model", text: copy.welcome[lang] }];
      }
      return prev;
    });
  }, [lang, copy.welcome]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  async function sendMessage(textToSend: string) {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setErrorText(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const nextHistory = messages
      .filter((m) => m.id !== "welcome")
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          lang,
          history: nextHistory,
        }),
      });

      const payload = await response.json();
      if (!response.ok || typeof payload?.reply !== "string") {
        setErrorText(
          typeof payload?.error === "string"
            ? payload.error
            : "Не удалось получить ответ. Попробуйте ещё раз."
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: "model",
          text: payload.reply,
        },
      ]);
    } catch {
      setErrorText("Ошибка соединения с сервером.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="h-12 px-5 inline-flex items-center gap-2.5 bg-[#0A0A0B] text-white border border-[#C5A059] hover:bg-[#141416] rounded-xl shadow-xl transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap"
        >
          <MessageSquare className="w-4 h-4 text-[#C5A059]" />
          <span className="text-xs font-semibold tracking-wide">
            {copy.buttonLabel[lang]}
          </span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label={copy.title[lang]}
          className="w-[calc(100vw-2rem)] sm:w-[390px] bg-[#0A0A0B] text-zinc-100 border border-zinc-800 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[78vh]"
        >
          {/* Chat Header */}
          <div className="px-4 py-3.5 bg-[#141416] border-b border-zinc-800 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {copy.title[lang]}
              </p>
              <p className="text-xs text-zinc-400 truncate">{copy.subtitle[lang]}</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close Chat"
              className="p-1.5 text-zinc-400 hover:text-white rounded-md transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Feed */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3.5 min-h-[240px] max-h-[360px]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-xl text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-[#C5A059] text-zinc-950 font-medium"
                      : "bg-[#141416] border border-zinc-800 text-zinc-200"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="px-3.5 py-2.5 rounded-xl bg-[#141416] border border-zinc-800 text-zinc-400 inline-flex items-center gap-2 text-xs">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C5A059]" />
                  <span>...</span>
                </div>
              </div>
            )}

            {errorText && (
              <div
                role="alert"
                className="p-3 text-xs text-red-300 bg-red-950/50 border border-red-900 rounded-lg"
              >
                {errorText}
              </div>
            )}
          </div>

          {/* Quick Prompt Suggestions when fresh */}
          {messages.length <= 2 && !isLoading && (
            <div className="px-4 pb-3 flex flex-wrap gap-1.5">
              {copy.quickPrompts[lang].map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="text-left text-xs px-2.5 py-1.5 bg-[#141416] hover:bg-zinc-800 text-zinc-300 border border-zinc-800 rounded-md transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={handleFormSubmit}
            className="p-3 bg-[#141416] border-t border-zinc-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={copy.placeholder[lang]}
              className="flex-1 min-w-0 px-3 py-2 text-sm bg-[#0A0A0B] border border-zinc-800 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#C5A059]"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="p-2.5 bg-[#C5A059] hover:bg-[#D4B06A] disabled:opacity-50 text-zinc-950 rounded-lg transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Direct WhatsApp Shortcut */}
          <div className="px-4 py-2 bg-[#060607] border-t border-zinc-900 flex items-center justify-between text-xs">
            <span className="font-mono tabular-nums text-zinc-500">
              {CONTACT_INFO.whatsappDisplay}
            </span>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#C5A059] hover:underline font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{copy.whatsappLink[lang]}</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
