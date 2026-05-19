package com.smartspend.backend.dto;

public class WasteAlertResponse {

    private String alertType;
    private String message;
    private String severity;

    public WasteAlertResponse() {
    }

    public WasteAlertResponse(String alertType, String message, String severity) {
        this.alertType = alertType;
        this.message = message;
        this.severity = severity;
    }

    public String getAlertType() {
        return alertType;
    }

    public void setAlertType(String alertType) {
        this.alertType = alertType;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }
}