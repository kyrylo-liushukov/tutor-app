package com.liushukov.tutor_bff.dto;

public record HistoryEntry(
    String prompt,
    Role role
) {

  public enum Role {

    USER,
    ASSISTANT
  }

  @Override
  public String toString() {
    return String.format("%s: %s\n", role, prompt);
  }
}
