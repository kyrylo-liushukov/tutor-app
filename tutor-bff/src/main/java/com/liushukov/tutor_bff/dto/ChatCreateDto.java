package com.liushukov.tutor_bff.dto;

import com.liushukov.tutor_bff.service.llm.client.ClientPlatform;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;

@Builder
public record ChatCreateDto(
    @NotBlank(message = "Title must not be blank")
    String title,
    @NotNull(message = "Platform must not be null")
    ClientPlatform platform,
    @NotBlank(message = "Model must not be blank")
    String model
) {

}
