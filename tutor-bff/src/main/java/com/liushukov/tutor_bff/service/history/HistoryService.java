package com.liushukov.tutor_bff.service.history;

import com.liushukov.tutor_bff.dto.HistoryEntry;
import java.util.List;

public interface HistoryService {

  List<HistoryEntry> getHistory(String chatId);

  void addEntries(String chatId, List<HistoryEntry> entries);
}
