package com.liushukov.tutor_bff.controller;

import com.liushukov.tutor_bff.config.properties.ModelProperties;
import com.liushukov.tutor_bff.dto.Chat;
import com.liushukov.tutor_bff.dto.ModelRequest;
import com.liushukov.tutor_bff.dto.ModelResponse;
import com.liushukov.tutor_bff.exception.ServiceException;
import com.liushukov.tutor_bff.service.chat.ChatService;
import com.liushukov.tutor_bff.service.llm.LlmService;
import com.liushukov.tutor_bff.service.llm.client.ClientPlatform;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/model")
@RequiredArgsConstructor
public class ModelController {

  private final ModelProperties modelProperties;
  private final LlmService llmService;
  private final ChatService chatService;

  @PostMapping("/call")
  public ModelResponse chat(@RequestBody ModelRequest request) {
    Optional<Chat> chat = chatService.findById(request.chatId());
    if (chat.isEmpty()) {
      throw ServiceException.notFound("Chat with id=%s has been deleted :(".formatted(request.chatId()));
    }
    return llmService.call(request.message(), chat.get());
  }

  @GetMapping("/all")
  public Map<ClientPlatform, List<String>> getPlatforms() {
    return Map.of(ClientPlatform.OLLAMA, modelProperties.ollamaModels());
  }
}
