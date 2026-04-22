package com.liushukov.tutor_bff.service.llm;

import com.liushukov.tutor_bff.dto.Chat;
import com.liushukov.tutor_bff.dto.ModelResponse;

public interface LlmService {

  ModelResponse call(String message, Chat chat);
}
