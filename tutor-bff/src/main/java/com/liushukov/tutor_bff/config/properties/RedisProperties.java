package com.liushukov.tutor_bff.config.properties;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "redis")
public record RedisProperties(
    long chatTtl,
    long historyTtl
) {

}
