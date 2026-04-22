package com.liushukov.tutor_bff.service.llm.client;

import org.springframework.ai.chat.prompt.Prompt;

public interface LlmClient {

  boolean canProcess(ClientPlatform platform, String model);

  String chat(Prompt prompt, String model);
}
