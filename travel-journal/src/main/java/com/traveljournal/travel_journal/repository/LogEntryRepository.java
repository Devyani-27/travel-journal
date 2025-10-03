package com.traveljournal.travel_journal.repository;

import com.traveljournal.travel_journal.model.LogEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LogEntryRepository extends JpaRepository<LogEntry, Long> {
    List<LogEntry> findByTripId(Long tripId);
}
