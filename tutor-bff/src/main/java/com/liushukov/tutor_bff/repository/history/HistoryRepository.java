package com.liushukov.tutor_bff.repository.history;

import com.liushukov.tutor_bff.dto.HistoryEntry;
import java.util.List;

public interface HistoryRepository {

  List<HistoryEntry> getHistory(String chatId);

  void addEntries(String chatId, List<HistoryEntry> entries);

  void deleteById(String id);
}
