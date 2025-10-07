package com.message.microservice_msg.controller;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.message.microservice_msg.entity.ChatMessage;
import com.message.microservice_msg.repository.ChatMessageRepository;
import com.message.microservice_msg.service.ChatService;

// CONTROLEUR REST (pour l'historique)
@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "http://localhost:3000")
public class ChatRestController {

    @Autowired
    private ChatMessageRepository messageRepository;

    @Autowired
    private ChatService chatService;

    // Récupérer l'historique d'une room
    @GetMapping("/rooms/{roomId}/messages")
    public ResponseEntity<List<ChatMessage>> getRoomMessages(@PathVariable String roomId) {
        List<ChatMessage> messages = chatService.getRoomMessagesDecrypted(roomId);
        return ResponseEntity.ok(messages);
    }

    // Lister les rooms disponibles
    // a changer en fonction du nombre de user
    @GetMapping("/rooms")
    public ResponseEntity<List<String>> getRooms() {
        List<String> rooms = messageRepository.findDistinctRooms();
        return ResponseEntity.ok(rooms);
    }

    // Get my user messages
    @GetMapping("/users/{username}/messages")
    public ResponseEntity<List<ChatMessage>> getUserMessages(@PathVariable String username) {
        List<ChatMessage> messages = chatService.getUserMessagesDecrypted(username);
        return ResponseEntity.ok(messages);
    }


    // Communication test width other service
    @GetMapping("/test")
    public String getMicroserviceMsg() {
        return "Hello Microservice MESSAGE";
    }


}
