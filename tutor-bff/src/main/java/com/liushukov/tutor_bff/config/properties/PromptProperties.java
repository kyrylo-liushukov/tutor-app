package com.liushukov.tutor_bff.config.properties;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "llm.prompt")
public record PromptProperties(
    String instructions,
    String currentPrompt,
    String historyInstructions
) {

}
