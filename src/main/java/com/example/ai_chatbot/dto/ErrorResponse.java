package com.example.ai_chatbot.dto;

public record ErrorResponse(
        int status,
        String error,
        String message
) {
}
