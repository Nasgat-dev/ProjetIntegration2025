package com.message.microservice_msg.service;


import java.util.List;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.message.microservice_msg.entity.ChatMessage;
import com.message.microservice_msg.repository.ChatMessageRepository;

@Service
public class ChatService {
    private static final Logger logger = LoggerFactory.getLogger(ChatService.class);

    @Autowired
    private ChatMessageRepository messageRepository;

    @Autowired
    private EncryptionService encryptionService;

    public List<ChatMessage> getRoomMessagesDecrypted(String roomId) {
        logger.info("📋 Service: Récupération messages pour room: {}", roomId);

        List<ChatMessage> messages = messageRepository.findByRoomIdOrderByTimestampAsc(roomId);

        return messages.stream()
                .map(this::decryptMessage)
                .collect(Collectors.toList());
    }

    private ChatMessage decryptMessage(ChatMessage message) {
        try {
            if (message.getEncryptedContent() != null && !message.getEncryptedContent().isEmpty()) {
                // Décrypter le contenu
                String decryptedContent = encryptionService.decrypt(message.getEncryptedContent());
                message.setContent(decryptedContent);
            } else {
                // Gérer les messages système
                message.setContent(generateSystemMessageContent(message));
            }

        } catch (Exception e) {
            logger.error("Erreur décryptage message {}: {}", message.getId(), e.getMessage());
            message.setContent("[Message corrompu - ID: " + message.getId() + "]");
        }

        return message;
    }

    private String generateSystemMessageContent(ChatMessage message) {
        return switch (message.getType()) {
            case JOIN -> message.getSender() + " a rejoint la conversation";
            case LEAVE -> message.getSender() + " a quitté la conversation";
            case TYPING -> message.getSender() + " tape...";
            default -> "[Message système]";
        };
    }

    public List<ChatMessage> getUserMessagesDecrypted(String username) {
        List<ChatMessage> messages = messageRepository.findBySenderOrderByTimestampAsc(username);
        return messages.stream()
                    .map(this::decryptMessage)
                    .collect(Collectors.toList());
    }


}
