package com.liushukov.tutor_bff.service.chat;

import com.liushukov.tutor_bff.dto.Chat;
import com.liushukov.tutor_bff.dto.ChatCreateDto;
import com.liushukov.tutor_bff.repository.chat.ChatRepository;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class ChatServiceImpl implements ChatService {

  private final ChatRepository chatRepository;

  @Override
  public Chat save(ChatCreateDto chatDto) {
    Chat chat = chatRepository.save(chatDto);
    log.info("Created chat: {}", chat);
    return chat;
  }

  @Override
  public Optional<Chat> findById(String id) {
    Optional<Chat> chat = chatRepository.findById(id);
    log.info("Retrieved chat: {}", chat);
    return chat;
  }

  @Override
  public List<Chat> findAll() {
    List<Chat> chatList = chatRepository.findAll();
    log.info("Retrieved chats, size: {}", chatList.size());
    return chatList;
  }

  @Override
  public void deleteById(String id) {
    chatRepository.deleteById(id);
    log.info("Deleted chat with id: {}", id);
  }
}
