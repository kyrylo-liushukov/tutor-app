package com.liushukov.tutor_bff.dto;

import com.liushukov.tutor_bff.service.llm.client.ClientPlatform;
import lombok.Builder;

@Builder
public record Chat(
    String id,
    String title,
    ClientPlatform platform,
    String model
) {

}
