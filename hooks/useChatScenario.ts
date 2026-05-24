"use client";

import { useState, useCallback } from "react";
import { type ChatMessage } from "@/types/chat";
import { SCENARIO_TREE } from "@/lib/constants";

const createMessage = (
  role: ChatMessage["role"],
  content: string,
  choices?: string[],
  isCtaToContact?: boolean
): ChatMessage => ({
  id: Math.random().toString(36).slice(2),
  role,
  content,
  timestamp: new Date(),
  choices,
  isCtaToContact,
});

export function useChatScenario() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentNodeId, setCurrentNodeId] = useState<string>("start");
  const [isStarted, setIsStarted] = useState(false);

  const start = useCallback(() => {
    if (isStarted) return;
    const node = SCENARIO_TREE["start"];
    setIsStarted(true);
    setMessages([
      createMessage(
        "bot",
        node.message,
        node.choices?.map((c) => c.label)
      ),
    ]);
    setCurrentNodeId("start");
  }, [isStarted]);

  const selectChoice = useCallback(
    (choiceLabel: string) => {
      const currentNode = SCENARIO_TREE[currentNodeId];
      const choice = currentNode.choices?.find((c) => c.label === choiceLabel);
      if (!choice) return;

      const nextNode = SCENARIO_TREE[choice.next];
      if (!nextNode) return;

      setMessages((prev) => [
        ...prev,
        createMessage("user", choiceLabel),
        createMessage(
          "bot",
          nextNode.message,
          nextNode.choices?.map((c) => c.label),
          nextNode.isCtaToContact
        ),
      ]);
      setCurrentNodeId(choice.next);
    },
    [currentNodeId]
  );

  const reset = useCallback(() => {
    setMessages([]);
    setCurrentNodeId("start");
    setIsStarted(false);
  }, []);

  const lastMessage = messages[messages.length - 1];
  const isEnd = lastMessage?.isCtaToContact === true;

  return { messages, start, selectChoice, reset, isEnd };
}
