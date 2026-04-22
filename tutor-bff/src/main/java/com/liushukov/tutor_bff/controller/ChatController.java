package com.liushukov.tutor_bff.controller;

import com.liushukov.tutor_bff.dto.Chat;
import com.liushukov.tutor_bff.dto.ChatCreateDto;
import com.liushukov.tutor_bff.dto.HistoryCreateDto;
import com.liushukov.tutor_bff.dto.HistoryEntry;
import com.liushukov.tutor_bff.dto.HistoryEntry.Role;
import com.liushukov.tutor_bff.exception.ServiceException;
import com.liushukov.tutor_bff.service.chat.ChatService;
import com.liushukov.tutor_bff.service.history.HistoryService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(path = "/chat")
@RequiredArgsConstructor
public class ChatController {

  private final ChatService chatService;
  private final HistoryService historyService;

  @GetMapping("/{chatId}")
  public List<HistoryEntry> history(@PathVariable String chatId) {
    return historyService.getHistory(chatId);
  }

  @PostMapping("/{chatId}/add-context")
  public List<HistoryEntry> addHistory(@PathVariable String chatId, @Valid @RequestBody HistoryCreateDto dto) {
    Optional<Chat> chat = chatService.findById(chatId);
    if (chat.isEmpty()) {
      throw ServiceException.notFound("Chat=%s is not found".formatted(chatId));
    }
    historyService.addEntries(chat.get().id(), List.of(new HistoryEntry(dto.message(), Role.USER)));
    return historyService.getHistory(chat.get().id());
  }

  @GetMapping("/all")
  public List<Chat> all() {
    return chatService.findAll();
  }

  @PostMapping
  public ResponseEntity<Chat> create(@Valid @RequestBody ChatCreateDto chatDto) {
    return ResponseEntity.status(HttpStatus.CREATED).body(chatService.save(chatDto));
  }

  @DeleteMapping("/{chatId}")
  public ResponseEntity<Void> delete(@PathVariable String chatId) {
    Optional<Chat> chat = chatService.findById(chatId);
    if (chat.isEmpty()) {
      throw ServiceException.notFound("Chat=%s has been already deleted".formatted(chatId));
    }
    chatService.deleteById(chatId);
    return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
  }
}
