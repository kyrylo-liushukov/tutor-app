package com.liushukov.tutor_bff.repository.chat;

import com.liushukov.tutor_bff.dto.ChatCreateDto;
import com.liushukov.tutor_bff.dto.Chat;

import java.util.List;
import java.util.Optional;

public interface ChatRepository {

  Chat save(ChatCreateDto chat);

  Optional<Chat> findById(String id);

  List<Chat> findAll();

  void deleteById(String id);
}
