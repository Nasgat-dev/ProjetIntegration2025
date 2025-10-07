import axios from "axios";

export interface Message {
  id: number;
  content: string;
  sender: string;
  roomId: string;
  type: string;
  timestamp: string;
}

export async function getMessagesByUsername(username: string) {
  try {
    const response = await axios.get(
      `http://localhost:8081/api/chat/users/${username}/messages`
    );
    return response.data;
  } catch (error) {
    console.error("Failed to fetch messages from chat service:", error);
    return [];
  }
}
