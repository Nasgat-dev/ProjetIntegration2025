package com.message.microservice_msg.controller;


import com.message.microservice_msg.entity.ChatMessage;
import com.message.microservice_msg.entity.MessageType;
import com.message.microservice_msg.repository.ChatMessageRepository;
import com.message.microservice_msg.service.EncryptionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;


// CONTROLEUR WEBSOCKET
@Controller
public class ChatController {

    //private static final Logger logger = LoggerFactory.getLogger(ChatController.class);

    @Autowired
    private ChatMessageRepository messageRepository;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @Autowired
    private EncryptionService encryptionService;

    // Envoyer un message dans une room
    @MessageMapping("/chat.send")
    public void sendMessage(@Payload ChatMessage message) {
        try {
            // Crypter le contenu avant sauvegarde
            String encryptedContent = encryptionService.encrypt(message.getContent());
            message.setEncryptedContent(encryptedContent);

            // Sauvegarder en base
            ChatMessage savedMessage = messageRepository.save(message);

            // Décrypter pour diffusion temps réel
            savedMessage.setContent(encryptionService.decrypt(savedMessage.getEncryptedContent()));

            // Diffuser à tous les abonnés de la room
            messagingTemplate.convertAndSend(
                    "/topic/room." + message.getRoomId(),
                    savedMessage
            );
        } catch (Exception e) {

            //logger.error("Erreur de traitement message crypté", e);
        }
    }

    // Utilisateur rejoint une room
    @MessageMapping("/chat.join")
    public void joinRoom(@Payload ChatMessage message) {
        message.setType(MessageType.JOIN);
        message.setContent(message.getSender() + " a rejoint la conversation");

        // Sauvegarder
        ChatMessage savedMessage = messageRepository.save(message);

        //Diffusion
        messagingTemplate.convertAndSend(
                "/topic/room." + message.getRoomId(),
                savedMessage
        );
    }

    // Utilisateur quitte une room
    @MessageMapping("/chat.leave")
    public void leaveRoom(@Payload ChatMessage message) {
        message.setType(MessageType.LEAVE);
        message.setContent(message.getSender() + " a quitté la conversation");

        // Sauvegarde
        ChatMessage savedMessage = messageRepository.save(message);

        messagingTemplate.convertAndSend(
                "/topic/room." + message.getRoomId(),
                savedMessage
        );
    }

    // Notification de frappe
    @MessageMapping("/chat.typing")
    public void typing(@Payload ChatMessage message) {
        message.setType(MessageType.TYPING);

        // Diffuser sans sauvegarder
        messagingTemplate.convertAndSend(
                "/topic/room." + message.getRoomId(),
                message
        );
    }
}
