import axios from "axios";
import { User } from "../adminDesk/types/user";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/users`;
const API_B = "http://user:8080/login";

// GET ALL USERS

export async function getAllUsers(): Promise<User[]> {
  try {
    const response = await axios.get<User[]>(API_URL);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch User:", error);
    return [];
  }
}

// GET USER BY ID

export async function getUserById(id_user: number): Promise<User | null> {
  try {
    const response = await axios.get(`${API_URL}/${id_user}`);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch user:", error);
    return null;
  }
}

// GET BY NAME

export async function getByName(user: { username: string; password: string }) {
  try {
    const response = await axios.post(API_B, user, {
      withCredentials: true,
      headers: {
        "Content-type": "application/json",
      },
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return { success: false, error: "Invalid username or password" };
    }
    return { success: false, error: "Server error" };
  }
}

// GET LIST OF USERS OF A SERVICE

export async function getUsersByService(service: string): Promise<User[]> {
  try {
    const response = await axios.get(`${API_URL}/service/${service}`);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch users by service:", error);
    return [];
  }
}

// CREATE A NEW USER

// id_user and created_at are auto_created in Spring boot so don't need them in our user
// Omit exclude id_user and created_at from our user to match with dataForm

export type UserInput = Omit<User, "id_user" | "created_at">;
export async function addUser(user: UserInput) {
  try {
    const response = await axios.post(API_URL, user, {
      withCredentials: true,
      headers: {
        "Content-type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.error("error in submit user", error);
    return [];
  }
}

//UPDATE AN USER

export type UserUpdated = Omit<User, "created_at">;
export async function updateUser(user: UserUpdated) {
  try {
    const response = await axios.patch(`${API_URL}/${user.id_user}`, user, {
      withCredentials: true,
      headers: {
        "Content-type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.error("error in submit user", error);
    return [];
  }
}

//DELETE AN USER

export async function deleteUser(id_user: number): Promise<void> {
  try {
    const response = await axios.delete(`${API_URL}/${id_user}`);
  } catch (error) {
    console.error("Failed to delete User:", error);
  }
}
