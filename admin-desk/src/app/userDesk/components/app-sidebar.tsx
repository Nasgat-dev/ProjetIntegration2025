// src/app/userDesk/components/app-sidebar.tsx
"use client";

import { useEffect, useState } from "react";
import { getAllUsers } from "@/app/service/userService";
import { User } from "@/app/adminDesk/types/user";
import { logout } from "@/app/login/components/login";

interface Props {
  onSelectUser: (user: User) => void;
  currentUserId: string;
  service: string;
}

export default function AppSidebar({
  onSelectUser,
  currentUserId,
  service,
}: Props) {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    async function fetchUsers() {
      const allUsers = await getAllUsers();
      const filtered = allUsers.filter(
        (user) =>
          user.service === service && String(user.id_user) !== currentUserId
      );
      setUsers(filtered);
    }

    fetchUsers();
  }, [service, currentUserId]);

  return (
    <div>
      <button
        onClick={() => logout()}
        className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 mb-4"
      >
        Se déconnecter
      </button>

      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id_user}>
            <button
              onClick={() => onSelectUser(user)}
              className="w-full text-left p-2 bg-gray-100 hover:bg-gray-200 rounded"
            >
              {user.username}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
