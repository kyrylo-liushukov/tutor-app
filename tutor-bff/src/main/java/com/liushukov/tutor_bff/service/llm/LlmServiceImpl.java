package com.liushukov.tutor_bff.service.llm;

import com.liushukov.tutor_bff.config.properties.PromptProperties;
import com.liushukov.tutor_bff.dto.Chat;
import com.liushukov.tutor_bff.dto.ModelResponse;
import com.liushukov.tutor_bff.dto.HistoryEntry;
import com.liushukov.tutor_bff.dto.HistoryEntry.Role;
import com.liushukov.tutor_bff.exception.ServiceException;
import com.liushukov.tutor_bff.service.history.HistoryService;
import com.liushukov.tutor_bff.service.llm.client.LlmClient;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.stereotype.Service;

@Service
@Slf4j
@RequiredArgsConstructor
public class LlmServiceImpl implements LlmService {

  private final List<LlmClient> llmClients;
  private final PromptProperties properties;
  private final HistoryService historyService;

  @Override
  public ModelResponse call(String message, Chat chat) {
    log.info("Request: {}", message);
    List<HistoryEntry> currentHistory = historyService.getHistory(chat.id());
    StringBuilder historyPrompt = new StringBuilder(properties.historyInstructions());
    currentHistory.forEach(entry -> historyPrompt.append(entry.toString()));
    Prompt prompt = new Prompt(String.valueOf(List.of(
        properties.instructions(),
        historyPrompt.toString(),
        properties.currentPrompt().concat(message)
    )));
    String response = llmClients.stream()
        .filter(platform -> platform.canProcess(chat.platform(), chat.model()))
        .findFirst()
        .map(platform -> sanitizeMessage(platform.chat(prompt, chat.model())))
        .orElseThrow(() -> ServiceException.badRequest("No matching platforms that can process the request"));
    HistoryEntry userEntry = new HistoryEntry(sanitizeMessage(message), Role.USER);
    HistoryEntry assistantEntry = new HistoryEntry(response, Role.ASSISTANT);
    historyService.addEntries(chat.id(), List.of(userEntry, assistantEntry));
    log.info("Response: {}", response);
    return ModelResponse.builder()
        .response(response)
        .build();
  }

  private String sanitizeMessage(String message) {
    return message.replaceAll("```[\\s\\S]*?```", "")
        .replaceAll("[\\*_#`]", "")
        .replaceAll("[\\r\\n]+", " ")
        .replaceAll("[\\\\\\/<>|]", "")
        .replaceAll("\\s{2,}", " ")
        .trim();
  }
}
