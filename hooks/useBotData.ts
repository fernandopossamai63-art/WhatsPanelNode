import { useState } from "react";

export interface Conversation {
  id: string;
  name: string;
  phone: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
}

export interface Message {
  id: string;
  text: string;
  timestamp: string;
  isSent: boolean;
  status: "sent" | "delivered" | "read";
}

export interface ResponseTemplate {
  id: string;
  trigger: string;
  response: string;
  type: "Texto" | "Botões" | "Lista";
  enabled: boolean;
}

export interface LogEntry {
  id: string;
  contact: string;
  message: string;
  timestamp: string;
  direction: "sent" | "received";
  status: "success" | "error";
}

export function useBotData() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "1",
      name: "João Silva",
      phone: "+5511999887766",
      lastMessage: "Obrigado pelas informações!",
      timestamp: "14:30",
      unreadCount: 0,
    },
    {
      id: "2",
      name: "Maria Santos",
      phone: "+5511988776655",
      lastMessage: "Qual o horário de funcionamento?",
      timestamp: "13:45",
      unreadCount: 2,
    },
    {
      id: "3",
      name: "Pedro Costa",
      phone: "+5511977665544",
      lastMessage: "Oi",
      timestamp: "12:20",
      unreadCount: 1,
    },
  ]);

  const [messages, setMessages] = useState<{ [conversationId: string]: Message[] }>({
    "1": [
      {
        id: "1",
        text: "Olá! Como posso ajudar?",
        timestamp: "14:28",
        isSent: true,
        status: "read",
      },
      {
        id: "2",
        text: "Preciso de informações sobre os produtos",
        timestamp: "14:29",
        isSent: false,
        status: "read",
      },
      {
        id: "3",
        text: "Claro! Temos diversos produtos disponíveis. Você pode ver nosso catálogo em nosso site.",
        timestamp: "14:29",
        isSent: true,
        status: "read",
      },
      {
        id: "4",
        text: "Obrigado pelas informações!",
        timestamp: "14:30",
        isSent: false,
        status: "read",
      },
    ],
  });

  const [templates, setTemplates] = useState<ResponseTemplate[]>([
    {
      id: "1",
      trigger: "oi",
      response: "Olá! Bem-vindo ao nosso atendimento. Como posso ajudar você hoje?",
      type: "Texto",
      enabled: true,
    },
    {
      id: "2",
      trigger: "horário",
      response: "Nosso horário de funcionamento é de segunda a sexta, das 9h às 18h.",
      type: "Texto",
      enabled: true,
    },
    {
      id: "3",
      trigger: "cardápio",
      response: "Veja nosso cardápio completo:",
      type: "Lista",
      enabled: true,
    },
    {
      id: "4",
      trigger: "contato",
      response: "Entre em contato conosco:",
      type: "Botões",
      enabled: false,
    },
  ]);

  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: "1",
      contact: "João Silva",
      message: "Obrigado pelas informações!",
      timestamp: "14:30",
      direction: "received",
      status: "success",
    },
    {
      id: "2",
      contact: "João Silva",
      message: "Claro! Temos diversos produtos disponíveis...",
      timestamp: "14:29",
      direction: "sent",
      status: "success",
    },
    {
      id: "3",
      contact: "Maria Santos",
      message: "Qual o horário de funcionamento?",
      timestamp: "13:45",
      direction: "received",
      status: "success",
    },
    {
      id: "4",
      contact: "Maria Santos",
      message: "Nosso horário de funcionamento é...",
      timestamp: "13:45",
      direction: "sent",
      status: "success",
    },
    {
      id: "5",
      contact: "Pedro Costa",
      message: "Oi",
      timestamp: "12:20",
      direction: "received",
      status: "success",
    },
  ]);

  const [botStatus, setBotStatus] = useState({
    isActive: true,
    autoReply: true,
    messageDelay: 2,
  });

  const addConversation = (conversation: Conversation) => {
    setConversations((prev) => [conversation, ...prev]);
  };

  const updateConversation = (id: string, updates: Partial<Conversation>) => {
    setConversations((prev) =>
      prev.map((conv) => (conv.id === id ? { ...conv, ...updates } : conv))
    );
  };

  const addMessage = (conversationId: string, message: Message) => {
    setMessages((prev) => ({
      ...prev,
      [conversationId]: [...(prev[conversationId] || []), message],
    }));
  };

  const addTemplate = (template: ResponseTemplate) => {
    setTemplates((prev) => [template, ...prev]);
  };

  const updateTemplate = (id: string, updates: Partial<ResponseTemplate>) => {
    setTemplates((prev) =>
      prev.map((tmpl) => (tmpl.id === id ? { ...tmpl, ...updates } : tmpl))
    );
  };

  const deleteTemplate = (id: string) => {
    setTemplates((prev) => prev.filter((tmpl) => tmpl.id !== id));
  };

  const addLog = (log: LogEntry) => {
    setLogs((prev) => [log, ...prev]);
  };

  const clearLogs = () => {
    setLogs([]);
  };

  const updateBotStatus = (updates: Partial<typeof botStatus>) => {
    setBotStatus((prev) => ({ ...prev, ...updates }));
  };

  return {
    conversations,
    messages,
    templates,
    logs,
    botStatus,
    addConversation,
    updateConversation,
    addMessage,
    addTemplate,
    updateTemplate,
    deleteTemplate,
    addLog,
    clearLogs,
    updateBotStatus,
  };
}
