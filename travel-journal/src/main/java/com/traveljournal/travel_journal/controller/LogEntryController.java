package com.traveljournal.travel_journal.controller;

import com.traveljournal.travel_journal.model.LogEntry;
import com.traveljournal.travel_journal.model.Trip;
import com.traveljournal.travel_journal.repository.LogEntryRepository;
import com.traveljournal.travel_journal.repository.TripRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trips/{tripId}/logs")
@CrossOrigin(origins = "*")
public class LogEntryController {

    private final LogEntryRepository logRepo;
    private final TripRepository tripRepo;

    public LogEntryController(LogEntryRepository logRepo, TripRepository tripRepo) {
        this.logRepo = logRepo;
        this.tripRepo = tripRepo;
    }

    @GetMapping
    public List<LogEntry> getLogs(@PathVariable Long tripId) {
        return logRepo.findByTripId(tripId);
    }

    @PostMapping
    public LogEntry addLog(@PathVariable Long tripId, @RequestBody LogEntry log) {
        Trip trip = tripRepo.findById(tripId)
                .orElseThrow(() -> new RuntimeException("Trip not found"));
        log.setTrip(trip);
        return logRepo.save(log);
    }

    @PutMapping("/{logId}")
    public LogEntry updateLog(@PathVariable Long logId, @RequestBody LogEntry updatedLog) {
        LogEntry log = logRepo.findById(logId)
                .orElseThrow(() -> new RuntimeException("Log not found"));
        log.setTitle(updatedLog.getTitle());
        log.setContent(updatedLog.getContent());
        log.setDate(updatedLog.getDate());
        return logRepo.save(log);
    }

    @DeleteMapping("/{logId}")
    public void deleteLog(@PathVariable Long logId) {
        LogEntry log = logRepo.findById(logId)
                .orElseThrow(() -> new RuntimeException("Log not found"));
        logRepo.delete(log);
    }
}
