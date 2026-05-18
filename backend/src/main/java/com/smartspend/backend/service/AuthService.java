package com.smartspend.backend.service;

import com.smartspend.backend.dto.LoginRequest;
import com.smartspend.backend.dto.SignupRequest;
import com.smartspend.backend.entity.User;
import com.smartspend.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public String signup(SignupRequest signupRequest) {

        if (userRepository.existsByEmail(signupRequest.getEmail())) {
            return "Email already registered";
        }

        User user = new User(
                signupRequest.getFullName(),
                signupRequest.getEmail(),
                signupRequest.getPassword(),
                signupRequest.getPhone());

        userRepository.save(user);

        return "Signup successful";
    }

    public String login(LoginRequest loginRequest) {

        Optional<User> userOptional = userRepository.findByEmail(loginRequest.getEmail());

        if (userOptional.isEmpty()) {
            return "User not found";
        }

        User user = userOptional.get();

        if (!user.getPassword().equals(loginRequest.getPassword())) {
            return "Invalid password";
        }

        return "Login successful";
    }
}
