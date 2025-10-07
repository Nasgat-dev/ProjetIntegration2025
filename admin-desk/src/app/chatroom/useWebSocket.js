// HOOK WEBSOCKET - hooks/useWebSocket.js
import { useEffect, useState, useRef } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

export const useWebSocket = (serverUrl = 'http://localhost:8081') => {
  const [stompClient, setStompClient] = useState(null);
  const [connected, setConnected] = useState(false);
  const subscriptionsRef = useRef(new Map());
  const clientRef = useRef(null);

  useEffect(() => {
    // Configuration du client STOMP
    const client = new Client({
      // Utiliser SockJS comme transport
      webSocketFactory: () => new SockJS(`${serverUrl}/ws`),
      
      onConnect: (frame) => {
        console.log('Connecté au serveur WebSocket:', frame);
        setConnected(true);
        setStompClient(client);
      },
      
      onDisconnect: (frame) => {
        console.log('Déconnecté du serveur:', frame);
        setConnected(false);
        setStompClient(null);
      },
      
      onStompError: (frame) => {
        console.error('Erreur STOMP:', frame);
        setConnected(false);
      },
      
      // Reconnexion automatique
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      
      // Debug (à désactiver en production)
      debug: (str) => {
        console.log('STOMP: ' + str);
      }
    });

    clientRef.current = client;
    
    // Activer la connexion
    client.activate();

    // Cleanup
    return () => {
      if (client) {
        client.deactivate();
      }
    };
  }, [serverUrl]);

  const subscribe = (destination, callback) => {
    if (stompClient && connected) {
      const subscription = stompClient.subscribe(destination, callback);
      subscriptionsRef.current.set(destination, subscription);
      return subscription;
    }
  };

  const unsubscribe = (destination) => {
    const subscription = subscriptionsRef.current.get(destination);
    if (subscription) {
      subscription.unsubscribe();
      subscriptionsRef.current.delete(destination);
    }
  };

  const sendMessage = (destination, message) => {
    if (stompClient && connected) {
      stompClient.publish({
        destination: destination,
        body: JSON.stringify(message)
      });
    }
  };

  return {
    connected,
    subscribe,
    unsubscribe,
    sendMessage,
    client: stompClient
  };
};