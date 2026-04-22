package com.liushukov.tutor_bff.config.logging;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.jspecify.annotations.Nullable;
import org.springframework.stereotype.Component;
import org.springframework.util.StopWatch;
import org.springframework.web.servlet.HandlerInterceptor;
import org.springframework.web.servlet.ModelAndView;

@Component
@Slf4j
public class LoggingInterceptor implements HandlerInterceptor {

  private static final String STOP_WATCH_ATTRIBUTE = "STOP_WATCH_ATTRIBUTE";

  @Override
  public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler)
      throws Exception {
    StopWatch stopWatch = new StopWatch();
    stopWatch.start();
    request.setAttribute(STOP_WATCH_ATTRIBUTE, stopWatch);
    log.info("Incoming Request: Method = {}, URI = {}", request.getMethod(), request.getRequestURI());
    return HandlerInterceptor.super.preHandle(request, response, handler);
  }

  @Override
  public void postHandle(HttpServletRequest request, HttpServletResponse response, Object handler,
      @Nullable ModelAndView modelAndView) throws Exception {
    StopWatch stopWatch = (StopWatch) request.getAttribute(STOP_WATCH_ATTRIBUTE);
    stopWatch.stop();
    log.info("Outgoing Response: Status = {}, Time = {} ms", response.getStatus(), stopWatch.getTotalTimeMillis());
    HandlerInterceptor.super.postHandle(request, response, handler, modelAndView);
  }
}
