package com.smartspend.backend.dto;

public class AuthResponse {

    private String message;
    private Long userId;
    private String fullName;
    private String email;
    private String phone;

    public AuthResponse() {
    }

    public AuthResponse(String message, Long userId, String fullName, String email, String phone) {
        this.message = message;
        this.userId = userId;
        this.fullName = fullName;
        this.email = email;
        this.phone = phone;
    }

    public String getMessage() {
        return message;
    }

    public Long getUserId() {
        return userId;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getPhone() {
        return phone;
    }
}