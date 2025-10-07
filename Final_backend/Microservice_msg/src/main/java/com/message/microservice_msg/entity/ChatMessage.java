package com.message.microservice_msg.entity;


import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "messages")
public class ChatMessage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Contenu crypté en base
    @Column(length = 2000)
    private String encryptedContent;

    @Column(nullable = false)
    private String sender;

    @Column(nullable = false)
    private String roomId;

    @Enumerated(EnumType.STRING)
    private MessageType type;

    @Column(nullable = false)
    private LocalDateTime timestamp;

    // Champ transient pour le contenu décrypté
    @Transient
    private String content;

    // Constructeurs
    public ChatMessage() {
        this.timestamp = LocalDateTime.now();
    }

    public ChatMessage(String content, String sender, String roomId, MessageType type) {
        this.content = content;
        this.sender = sender;
        this.roomId = roomId;
        this.type = type;
        this.timestamp = LocalDateTime.now();
    }

    // Getters et Setters
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public String getEncryptedContent() { return encryptedContent; }
    public void setEncryptedContent(String encryptedContent) { this.encryptedContent = encryptedContent; }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSender() { return sender; }
    public void setSender(String sender) { this.sender = sender; }

    public String getRoomId() { return roomId; }
    public void setRoomId(String roomId) { this.roomId = roomId; }

    public MessageType getType() { return type; }
    public void setType(MessageType type) { this.type = type; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}

