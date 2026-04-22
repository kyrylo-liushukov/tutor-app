package com.liushukov.tutor_bff.service.llm.client;

import com.liushukov.tutor_bff.config.properties.ModelProperties;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.ollama.OllamaChatModel;
import org.springframework.ai.ollama.api.OllamaChatOptions;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class OllamaClientService implements LlmClient {

  private final ModelProperties properties;
  private final OllamaChatModel chatModel;

  @Override
  public boolean canProcess(ClientPlatform platform, String model) {
    return ClientPlatform.OLLAMA == platform && properties.ollamaModels().contains(model);
  }

  @Override
  public String chat(Prompt prompt, String model) {
    OllamaChatOptions chatOptions = OllamaChatOptions.builder()
        .model(model)
        .build();
    Prompt promptWithOptions = new Prompt(prompt.getInstructions(), chatOptions);
    return chatModel.call(promptWithOptions)
        .getResult()
        .getOutput()
        .getText();
  }
}
