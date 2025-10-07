package com.message.microservice_msg.repository;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.message.microservice_msg.entity.ChatMessage;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    List<ChatMessage> findByRoomIdOrderByTimestampAsc(String roomId);
    List<ChatMessage> findBySenderOrderByTimestampAsc(String sender);
    

    @Query("SELECT DISTINCT m.roomId FROM ChatMessage m")
    List<String> findDistinctRooms();
}