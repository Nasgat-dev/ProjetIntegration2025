package com.message.microservice_msg.config;


import com.message.microservice_msg.entity.ChatMessage;
import com.message.microservice_msg.entity.MessageType;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectedEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

//  GESTION DES ÉVÉNEMENTS WEBSOCKET
@Component
public class WebSocketEventListener {

    private static final Logger logger = LoggerFactory.getLogger(WebSocketEventListener.class);

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @EventListener
    public void handleWebSocketConnectListener(SessionConnectedEvent event) {
        logger.info("Nouvelle connexion WebSocket: {}", event.getMessage());
    }

    @EventListener
    public void handleWebSocketDisconnectListener(SessionDisconnectEvent event) {
        logger.info("Déconnexion WebSocket: {}", event.getSessionId());

        StompHeaderAccessor headerAccessor = StompHeaderAccessor.wrap(event.getMessage());
        // There in need to call microservice for giving me the username
        String username = (String) headerAccessor.getSessionAttributes().get("username");
        String roomId = (String) headerAccessor.getSessionAttributes().get("roomId");

        if (username != null && roomId != null) {
            ChatMessage leaveMessage = new ChatMessage();
            leaveMessage.setType(MessageType.LEAVE);
            leaveMessage.setSender(username);
            leaveMessage.setRoomId(roomId);
            leaveMessage.setContent(username + " a quitté la conversation");

            messagingTemplate.convertAndSend("/topic/room." + roomId, leaveMessage);
        }
    }
}
