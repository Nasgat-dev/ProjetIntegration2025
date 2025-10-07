//  PAGE PRINCIPALE - page.js
'use client';
import { useState } from 'react';
import ChatRoom from './components/chatRoom';

export default function Home() {
  // hooks d'état pour gérer la connexion à une room
  const [joined, setJoined] = useState(false);
  const [roomId, setRoomId] = useState('');
  const [username, setUsername] = useState('');
  // Rejoindre une room
  const handleJoin = (e) => {
    e.preventDefault();
    if (roomId.trim() && username.trim()) {
      setJoined(true);
    }
  };
  // Quitter la room
  const handleLeave = () => {
    setJoined(false);
    setRoomId('');
    setUsername('');
  };
  // Afficher le chat si connecté, sinon le formulaire de connexion
  if (joined) {
    return (
      <div className="min-h-screen bg-gray-100 py-8">
        <ChatRoom 
          roomId={roomId} 
          username={username} 
          onLeave={handleLeave} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-bold text-center mb-6">
          Rejoindre un Chat
        </h1>
        
        <form onSubmit={handleJoin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Nom utilisateur
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Votre nom..."
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">
              ID de la room
            </label>
            <input
              type="text"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              placeholder="Ex: general, dev, random..."
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 font-medium"
          >
            Rejoindre le chat
          </button>
        </form>
      </div>
    </div>
  );
}
