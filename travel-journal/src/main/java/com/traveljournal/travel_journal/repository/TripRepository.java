package com.traveljournal.travel_journal.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.traveljournal.travel_journal.model.Trip;

@Repository
public interface TripRepository extends JpaRepository<Trip, Long> {
}
