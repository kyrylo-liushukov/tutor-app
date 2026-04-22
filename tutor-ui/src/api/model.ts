import { apiRequest } from "./base";

export type ModelRequest = {
  message: string;
  chatId: string;
};

export type ModelResponse = {
  response: string; 
};

export type PlatformsResponse = Record<string, string[]>;

export const modelApi = {
  call: (message: string, chatId: string): Promise<ModelResponse> => {
    return apiRequest<ModelResponse>("/model/call", {
      method: "POST",
      body: JSON.stringify({ message, chatId } satisfies ModelRequest),
    });
  },
  
  getPlatforms: (): Promise<PlatformsResponse> => {
    return apiRequest<PlatformsResponse>("/model/all");
  }
};
