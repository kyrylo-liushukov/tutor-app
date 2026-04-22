package com.liushukov.tutor_bff.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Builder;

@Builder(toBuilder = true)
public record ModelRequest(
    @NotBlank(message = "Message must not be blank")
    String message,
    @NotBlank(message = "Chat id must not be blank")
    String chatId
) {

}
