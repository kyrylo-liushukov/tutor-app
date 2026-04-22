package com.liushukov.tutor_bff.repository.chat;

import com.liushukov.tutor_bff.config.properties.RedisProperties;
import com.liushukov.tutor_bff.dto.ChatCreateDto;
import com.liushukov.tutor_bff.dto.Chat;
import com.liushukov.tutor_bff.repository.history.HistoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

@Repository
@RequiredArgsConstructor
public class RedisChatRepository implements ChatRepository {

  private static final String KEY_PATTERN = "chat:%s";
  private static final String ALL_CHATS_KEY = "chat:ids";

  private final RedisTemplate<String, Chat> redisTemplate;
  private final StringRedisTemplate stringRedisTemplate;
  private final RedisProperties redisProperties;
  private final HistoryRepository historyRepository;

  @Override
  public Chat save(ChatCreateDto chat) {
    String id = UUID.randomUUID().toString();
    Chat chatDto = Chat.builder()
        .id(id)
        .title(chat.title())
        .model(chat.model())
        .platform(chat.platform())
        .build();
    redisTemplate.opsForValue().set(KEY_PATTERN.formatted(id), chatDto, redisProperties.chatTtl(), TimeUnit.MINUTES);
    stringRedisTemplate.opsForSet().add(ALL_CHATS_KEY, id);
    return chatDto;
  }

  @Override
  public Optional<Chat> findById(String id) {
    return Optional.ofNullable(redisTemplate.opsForValue().get(KEY_PATTERN.formatted(id)));
  }

  @Override
  public List<Chat> findAll() {
    Set<String> ids = stringRedisTemplate.opsForSet().members(ALL_CHATS_KEY);
    if (ids == null) {
      return List.of();
    }
    return ids.stream()
        .map(this::findById)
        .flatMap(Optional::stream)
        .toList();
  }

  @Transactional
  @Override
  public void deleteById(String id) {
    redisTemplate.delete(KEY_PATTERN.formatted(id));
    stringRedisTemplate.opsForSet().remove(ALL_CHATS_KEY, id);
    historyRepository.deleteById(id);
  }
}
