package com.liushukov.tutor_bff.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record HistoryCreateDto(
    @NotBlank(message = "Message must not be blank")
    @Size(min = 20, message = "Message must contain at least 20 chars")
    String message
) {

}
