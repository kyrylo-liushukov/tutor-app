package com.liushukov.tutor_bff.repository.history;

import com.liushukov.tutor_bff.config.properties.RedisProperties;
import com.liushukov.tutor_bff.dto.HistoryEntry;
import java.util.concurrent.TimeUnit;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;

@Repository
@RequiredArgsConstructor
public class RedisHistoryRepository implements HistoryRepository {

  private static final String KEY_PREFIX = "history:%s";

  private final RedisTemplate<String, HistoryEntry> redisTemplate;
  private final RedisProperties redisProperties;

  @Override
  public List<HistoryEntry> getHistory(String chatId) {
    List<HistoryEntry> entries = redisTemplate.opsForList().range(KEY_PREFIX.formatted(chatId), 0, -1);
    if (entries == null || entries.isEmpty()) {
      return new ArrayList<>();
    }
    return new ArrayList<>(entries);
  }

  @Override
  public void addEntries(String chatId, List<HistoryEntry> entries) {
    redisTemplate.opsForList().rightPushAll(KEY_PREFIX.formatted(chatId), entries);
    redisTemplate.expire(KEY_PREFIX.formatted(chatId), redisProperties.historyTtl(), TimeUnit.MINUTES);
  }

  @Override
  public void deleteById(String id) {
    redisTemplate.delete(KEY_PREFIX.formatted(id));
  }
}
