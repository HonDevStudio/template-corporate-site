export type MessageRole = "user" | "bot";

export type ChatMessage = {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  choices?: string[];
  isCtaToContact?: boolean;
};

export type ScenarioNode = {
  message: string;
  choices?: Array<{
    label: string;
    next: string;
  }>;
  isEnd?: boolean;
  isCtaToContact?: boolean;
};

export type ScenarioTree = Record<string, ScenarioNode>;
