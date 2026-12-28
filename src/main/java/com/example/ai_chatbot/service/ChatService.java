package com.example.ai_chatbot.service;

import com.example.ai_chatbot.exception.AiServiceException;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.session.SessionService;

import org.springframework.stereotype.Service;

@Service
public class ChatService {

    private final ChatClient chatClient;

    public ChatService(
            ChatClient.Builder builder,
            SessionService sessionService) {

        this.chatClient = builder
                .defaultAdvisors(
                    org.springframework.ai.session.advisor.SessionAdvisors.builder(sessionService).build()
                )
                .build();
    }

    public String generateResponse(
            String conversationId,
            String message) {

        try {

            String response = chatClient.prompt()
                    .user(message)
                    .advisors(
                        org.springframework.ai.session.advisor.SessionAdvisors.session(conversationId)
                    )
                    .call()
                    .content();

            if (response == null || response.isBlank()) {
                throw new AiServiceException(
                        "AI returned an empty response", null);
            }

            return response;

        } catch (AiServiceException exception) {

            throw exception;

        } catch (RuntimeException exception) {

            throw new AiServiceException(
                    "AI service is currently unavailable",
                    exception
            );
        }
    }
}