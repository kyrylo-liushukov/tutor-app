package com.liushukov.tutor_bff.service.history;

import com.liushukov.tutor_bff.dto.HistoryEntry;
import com.liushukov.tutor_bff.repository.history.HistoryRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@Slf4j
@RequiredArgsConstructor
public class HistoryServiceImpl implements HistoryService {

  private final HistoryRepository historyRepository;

  @Override
  public List<HistoryEntry> getHistory(String chatId) {
    return historyRepository.getHistory(chatId);
  }

  @Override
  public void addEntries(String chatId, List<HistoryEntry> entries) {
    historyRepository.addEntries(chatId, entries);
    log.info("Added context: {}", entries);
  }
}
