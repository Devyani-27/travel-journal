package com.traveljournal.travel_journal.service;

import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.traveljournal.travel_journal.model.User;
import com.traveljournal.travel_journal.repository.UserRepository;
import com.traveljournal.travel_journal.security.JwtTokenProvider;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private JwtTokenProvider jwtProvider;

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    // Register user
    public Map<String, String> register(User user) {
        // Check if email already exists
        if (userRepo.findByEmail(user.getEmail()).isPresent()) {
            throw new UserAlreadyExistsException("Email already in use");
        }

        // Encode password and save user
        user.setPassword(encoder.encode(user.getPassword()));
        userRepo.save(user);

        // Generate JWT token
        String token = jwtProvider.generateToken(user.getEmail());
        return Map.of("token", token);
    }

    // Login user
    public Map<String, String> login(String email, String password) {
        Optional<User> userOpt = userRepo.findByEmail(email);

        if (userOpt.isEmpty()) {
            throw new InvalidCredentialsException("Invalid credentials");
        }

        User user = userOpt.get();

        // Verify password
        if (!encoder.matches(password, user.getPassword())) {
            throw new InvalidCredentialsException("Invalid credentials");
        }

        // Generate JWT token
        String token = jwtProvider.generateToken(email);
        return Map.of("token", token);
    }

    // Custom exceptions
    public static class UserAlreadyExistsException extends RuntimeException {
        public UserAlreadyExistsException(String message) {
            super(message);
        }
    }

    public static class InvalidCredentialsException extends RuntimeException {
        public InvalidCredentialsException(String message) {
            super(message);
        }
    }
}
