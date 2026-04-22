import { apiRequest } from "./base";

export type Chat = {
  id: string;
  title: string;
  platform: string;
  model: string;
};

export type ChatCreateDto = {
  title: string;
  platform: string;
  model: string;
};

export type HistoryEntry = {
  prompt: string;
  role: "USER" | "ASSISTANT";
};

export type HistoryCreateDto = {
  message: string;
}

export const chatApi = {
  getAll: (): Promise<Chat[]> => {
    return apiRequest<Chat[]>("/chat/all");
  },
  
  create: (data: ChatCreateDto): Promise<Chat> => {
    return apiRequest<Chat>("/chat", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
  
  delete: (id: string): Promise<void> => {
    return apiRequest<void>(`/chat/${id}`, { 
      method: "DELETE" 
    });
  },
  
  getHistory: (chatId: string): Promise<HistoryEntry[]> => {
    return apiRequest<HistoryEntry[]>(`/chat/${chatId}`);
  },

  addHistory: (chatId: string, data: HistoryCreateDto): Promise<HistoryEntry[]> => {
    return apiRequest<HistoryEntry[]>(`/chat/${chatId}/add-context`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }
};
