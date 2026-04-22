package com.liushukov.tutor_bff.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

@Getter
public class ServiceException extends RuntimeException {

  private final HttpStatus status;

  public ServiceException(HttpStatus status, String message) {
    super(message);
    this.status = status;
  }

  public static ServiceException badRequest(String message) {
    return new ServiceException(HttpStatus.BAD_REQUEST, message);
  }

  public static ServiceException notFound(String message) {
    return new ServiceException(HttpStatus.NOT_FOUND, message);
  }

  public static ServiceException internalError(String message) {
    return new ServiceException(HttpStatus.INTERNAL_SERVER_ERROR, message);
  }
}
