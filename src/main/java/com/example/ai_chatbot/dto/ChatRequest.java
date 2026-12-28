package com.example.ai_chatbot.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ChatRequest(

        @NotBlank(message = "Conversation ID cannot be empty")
        String conversationId,

        @NotBlank(message = "Message cannot be empty")
        @Size(
            max = 2000,
            message = "Message must not exceed 2000 characters"
        )
        String message

) {
}