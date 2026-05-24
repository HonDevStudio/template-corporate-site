"use client";

import { type ChatMessage as ChatMessageType } from "@/types/chat";
import { cn } from "@/lib/utils";

type Props = {
  message: ChatMessageType;
};

export function ChatMessage({ message }: Props) {
  const isBot = message.role === "bot";

  return (
    <div className={cn("flex", isBot ? "justify-start" : "justify-end")}>
      {isBot && (
        <div className="w-7 h-7 rounded-full bg-zinc-950 flex items-center justify-center flex-shrink-0 mr-2 mt-0.5">
          <span className="text-white text-xs font-bold">L</span>
        </div>
      )}
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line",
          isBot
            ? "bg-zinc-100 text-zinc-900 rounded-tl-sm"
            : "bg-zinc-950 text-white rounded-tr-sm"
        )}
      >
        {message.content}
      </div>
    </div>
  );
}
