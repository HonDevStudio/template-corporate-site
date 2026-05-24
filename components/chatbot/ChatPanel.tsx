"use client";

import { useEffect, useRef } from "react";
import { X, RotateCcw } from "lucide-react";
import { ChatMessage } from "./ChatMessage";
import { useChatScenario } from "@/hooks/useChatScenario";

type Props = {
  onClose: () => void;
};

export function ChatPanel({ onClose }: Props) {
  const { messages, start, selectChoice, reset, isEnd } = useChatScenario();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    start();
  }, [start]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      onClose();
    }
  };

  const lastMessage = messages[messages.length - 1];
  const choices = !isEnd ? lastMessage?.choices : undefined;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-zinc-950 rounded-t-2xl">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-zinc-400 animate-pulse" />
          <span className="text-white text-sm font-semibold">不動産相談窓口</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={reset}
            className="text-zinc-500 hover:text-white transition-colors p-1 rounded"
            title="リセット"
          >
            <RotateCcw size={14} />
          </button>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-white transition-colors p-1 rounded"
            aria-label="閉じる"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-white"
      >
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
      </div>

      {/* Choices or CTA */}
      <div className="border-t border-zinc-100 bg-zinc-50 p-3 rounded-b-2xl">
        {isEnd ? (
          <button
            onClick={scrollToContact}
            className="w-full py-3 bg-zinc-950 hover:bg-zinc-800 text-white text-sm font-semibold rounded-xl transition-colors"
          >
            お問い合わせフォームへ →
          </button>
        ) : choices && choices.length > 0 ? (
          <div className="flex flex-col gap-2">
            {choices.map((choice) => (
              <button
                key={choice}
                onClick={() => selectChoice(choice)}
                className="w-full py-2.5 px-4 bg-white border border-zinc-200 hover:border-zinc-700 hover:bg-zinc-50 text-zinc-900 text-sm rounded-xl transition-colors text-left"
              >
                {choice}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-center text-xs text-zinc-400 py-1">
            上の選択肢から選んでください
          </p>
        )}
      </div>
    </div>
  );
}
