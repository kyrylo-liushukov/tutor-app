package com.liushukov.tutor_bff.controller.advice;

import java.time.Instant;
import lombok.Builder;

@Builder
public record ErrorResponse(
    String message,
    Instant timestamp
) {

}
