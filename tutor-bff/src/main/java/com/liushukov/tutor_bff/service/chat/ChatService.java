package com.liushukov.tutor_bff.service.chat;

import com.liushukov.tutor_bff.dto.Chat;
import com.liushukov.tutor_bff.dto.ChatCreateDto;
import java.util.List;
import java.util.Optional;

public interface ChatService {

  Chat save(ChatCreateDto chatDto);

  Optional<Chat> findById(String id);

  List<Chat> findAll();

  void deleteById(String id);
}
