// src/app/userDesk/components/userDeskClient.tsx
"use client";
import { User } from "@/app/adminDesk/types/user";
import { useState } from "react";
import ChatRoom from "@/app/chatroom/components/chatRoom";
import AppSidebar from "./app-sidebar"; // update if default export

export default function UserDeskClient({
  currentUser,
}: {
  currentUser: { id_user: string; username: string; service: string };
}) {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const roomId =
    selectedUser && currentUser
      ? [selectedUser.id_user, currentUser.id_user].sort().join("-")
      : "";

  return (
    <div className="flex h-screen">
      <div className="w-1/3 border-r p-4">
        <h2 className="text-xl font-bold mb-4">
          Utilisateurs du service {currentUser.service}
        </h2>
        <AppSidebar
          onSelectUser={setSelectedUser}
          currentUserId={currentUser.id_user}
          service={currentUser.service}
        />
      </div>

      <div className="flex-1 p-4">
        {selectedUser ? (
          <ChatRoom
            roomId={roomId}
            username={currentUser.username}
            onLeave={() => setSelectedUser(null)}
          />
        ) : (
          <p className="text-gray-500">
            Sélectionnez un utilisateur pour commencer une conversation.
          </p>
        )}
      </div>
    </div>
  );
}
