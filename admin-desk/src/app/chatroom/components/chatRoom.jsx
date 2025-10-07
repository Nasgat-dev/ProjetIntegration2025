//  COMPOSANT CHAT - components/chatRoom.jsx
import { useState, useEffect, useRef } from 'react';
import { useWebSocket } from '../useWebSocket';
import axios from 'axios';

const ChatRoom = ({ roomId, username, onLeave }) => {
  const { connected, subscribe, unsubscribe, sendMessage } = useWebSocket();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [typingUsers, setTypingUsers] = useState(new Set());
  const messagesEndRef = useRef(null);

  // Charger l'historique des messages
  const API_URL =` ${process.env.NEXT_PUBLIC_API_URL_MSG}/api/chat/rooms`;
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/${roomId}/messages`
        )
        setMessages(response.data);
      } catch (error) {
        console.error('Erreur chargement historique:', error);
      }
    };

    loadHistory();
  }, [roomId]);
  
  // S'abonner aux messages de la room
  useEffect(() => {
    if (!connected) return;

    const destination = `/topic/room.${roomId}`;
    
    subscribe(destination, (message) => {
      const chatMessage = JSON.parse(message.body);
      
      if (chatMessage.type === 'TYPING') {
        handleTypingMessage(chatMessage);
      } else {
        setMessages(prev => [...prev, chatMessage]);
      }
    });

    // Notifier l'arrivée
    sendMessage('/app/chat.join', {
      sender: username,
      roomId: roomId,
      content: '',
      type: 'JOIN'
    });

    return () => {
      unsubscribe(destination);
    };
  }, [connected, roomId, username]);

  // Scroll automatique
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleTypingMessage = (message) => {
    if (message.sender === username) return;

    setTypingUsers(prev => {
      const newSet = new Set(prev);
      newSet.add(message.sender);
      
      // Supprimer après 3 secondes
      setTimeout(() => {
        setTypingUsers(current => {
          const updated = new Set(current);
          updated.delete(message.sender);
          return updated;
        });
      }, 3000);
      
      return newSet;
    });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !connected) return;

    sendMessage('/app/chat.send', {
      content: newMessage.trim(),
      sender: username,
      roomId: roomId,
      type: 'CHAT'
    });

    setNewMessage('');
  };

  const handleTyping = () => {
    if (connected) {
      sendMessage('/app/chat.typing', {
        sender: username,
        roomId: roomId,
        type: 'TYPING'
      });
    }
  };

  const handleLeaveRoom = () => {
    if (connected) {
      sendMessage('/app/chat.leave', {
        sender: username,
        roomId: roomId,
        type: 'LEAVE'
      });
    }
    onLeave();
  };

  if (!connected) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
          <p>Connexion au serveur...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="bg-blue-500 text-white p-4 rounded-t-lg flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold">Room: {roomId}</h2>
          <p className="text-sm opacity-75">{username}</p>
        </div>
        <button
          onClick={handleLeaveRoom}
          className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm"
        >
          Quitter
        </button>
      </div>

      {/* Messages */}
      <div className="h-96 overflow-y-auto p-4 bg-gray-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`mb-3 ${
              message.type === 'JOIN' || message.type === 'LEAVE'
                ? 'text-center text-gray-500 text-sm'
                : ''
            }`}
          >
            {message.type === 'CHAT' ? (
              <div
                className={`max-w-xs p-3 rounded-lg ${
                  message.sender === username
                    ? 'bg-blue-500 text-white ml-auto'
                    : 'bg-white border'
                }`}
              >
                <div className="font-semibold text-xs mb-1 opacity-75">
                  {message.sender === username ? 'Vous' : message.sender}
                </div>
                <div>{message.content}</div>
                <div className="text-xs opacity-50 mt-1">
                  {new Date(message.timestamp).toLocaleTimeString()}
                </div>
              </div>
            ) : (
              <div className="italic">{message.content}</div>
            )}
          </div>
        ))}
        
        {typingUsers.size > 0 && (
          <div className="text-gray-500 text-sm italic">
            {Array.from(typingUsers).join(', ')} 
            {typingUsers.size === 1 ? ' tape' : ' tapent'}...
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="p-4 border-t">
        <div className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => {
              setNewMessage(e.target.value);
              handleTyping();
            }}
            placeholder="Tapez votre message..."
            className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
            maxLength={500}
          />
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            Envoyer
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatRoom;