package com.traveljournal.travel_journal.service;

import com.traveljournal.travel_journal.model.LogEntry;
import com.traveljournal.travel_journal.model.Trip;
import com.traveljournal.travel_journal.repository.LogEntryRepository;
import com.traveljournal.travel_journal.repository.TripRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LogEntryService {

    private final LogEntryRepository logRepo;
    private final TripRepository tripRepo;

    public LogEntryService(LogEntryRepository logRepo, TripRepository tripRepo) {
        this.logRepo = logRepo;
        this.tripRepo = tripRepo;
    }

    public List<LogEntry> getLogsByTrip(Long tripId) {
        return logRepo.findByTripId(tripId);
    }

    public LogEntry createLog(Long tripId, LogEntry log) {
        Trip trip = tripRepo.findById(tripId)
                .orElseThrow(() -> new RuntimeException("Trip not found with id " + tripId));
        log.setTrip(trip);
        return logRepo.save(log);
    }

    public LogEntry updateLog(Long logId, LogEntry updatedLog) {
        LogEntry log = logRepo.findById(logId)
                .orElseThrow(() -> new RuntimeException("Log not found with id " + logId));
        log.setTitle(updatedLog.getTitle());
        log.setContent(updatedLog.getContent());
        log.setDate(updatedLog.getDate());
        return logRepo.save(log);
    }

    public void deleteLog(Long logId) {
        LogEntry log = logRepo.findById(logId)
                .orElseThrow(() -> new RuntimeException("Log not found with id " + logId));
        logRepo.delete(log);
    }
}

