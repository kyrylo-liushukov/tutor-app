package com.liushukov.tutor_bff.config;

import com.liushukov.tutor_bff.dto.Chat;
import com.liushukov.tutor_bff.dto.HistoryEntry;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.serializer.JacksonJsonRedisSerializer;
import org.springframework.data.redis.serializer.RedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;
import tools.jackson.databind.ObjectMapper;

@Configuration
public class RedisConfig {

  @Bean
  public RedisTemplate<String, Chat> redisChatTemplate(RedisConnectionFactory factory) {
    RedisTemplate<String, Chat> template = new RedisTemplate<>();
    template.setConnectionFactory(factory);
    ObjectMapper redisObjectMapper = new ObjectMapper();
    RedisSerializer<Chat> serializer = new JacksonJsonRedisSerializer<>(redisObjectMapper, Chat.class);
    template.setValueSerializer(serializer);
    template.setKeySerializer(new StringRedisSerializer());
    template.setEnableTransactionSupport(true);
    template.afterPropertiesSet();
    return template;
  }

  @Bean
  public RedisTemplate<String, HistoryEntry> redisHistoryTemplate(RedisConnectionFactory factory) {
    RedisTemplate<String, HistoryEntry> template = new RedisTemplate<>();
    template.setConnectionFactory(factory);
    ObjectMapper redisObjectMapper = new ObjectMapper();
    RedisSerializer<HistoryEntry> serializer = new JacksonJsonRedisSerializer<>(redisObjectMapper, HistoryEntry.class);
    template.setValueSerializer(serializer);
    template.setKeySerializer(new StringRedisSerializer());
    template.afterPropertiesSet();
    return template;
  }

  @Bean
  public StringRedisTemplate stringRedisTemplate(RedisConnectionFactory factory) {
    return new StringRedisTemplate(factory);
  }
}
