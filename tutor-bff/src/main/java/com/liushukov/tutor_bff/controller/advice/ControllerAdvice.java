package com.liushukov.tutor_bff.controller.advice;

import com.liushukov.tutor_bff.exception.ServiceException;
import java.time.Instant;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class ControllerAdvice {

  @ExceptionHandler(ServiceException.class)
  public ResponseEntity<ErrorResponse> handleIllegalArgumentException(ServiceException e) {
    return ResponseEntity.status(e.getStatus()).body(buildErrorResponse(e.getMessage()));
  }

  @ExceptionHandler(Exception.class)
  public ResponseEntity<ErrorResponse> internalError(Exception e) {
    return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(buildErrorResponse(e.getMessage()));
  }

  private ErrorResponse buildErrorResponse(String message) {
    return ErrorResponse.builder()
        .message(message)
        .timestamp(Instant.now())
        .build();
  }
}
