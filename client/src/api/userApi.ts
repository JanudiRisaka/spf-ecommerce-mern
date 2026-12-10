import { apiUrl } from '@/lib/api';
// ----------------- START OF CORRECTED userApi.ts -----------------
// client/src/api/userApi.ts
import axios from 'axios';
import { User } from '@/types';
import { PasswordChangeData } from '@/types'; // Ensure this import matches your types file
const API_URL = apiUrl('/api/v1/users');

// --- For Admin Panel ---
export const getUsers = async (token: string): Promise<User[]> => {
  try {
    const response = await axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.users || [];
  } catch (error) {
    console.error("Failed to fetch users:", error);
    throw error;
  }
};

export const deleteUser = async (userId: string, token: string): Promise<void> => {
  try {
    console.log("Deleting user with ID:", userId);
    await axios.delete(`${API_URL}/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch (error) {
    console.error("Failed to delete user:", error);
    throw error;
  }
};

export const deleteMyAccount = async (token: string): Promise<void> => {
  try {
    await axios.delete(`${API_URL}/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch (error) {
    console.error("Failed to delete own account:", error);
    throw error;
  }
}


// --- For User Profile Page (for the currently logged-in user) ---
export const getMyProfile = async (token: string): Promise<User> => {
  try {
    // This calls GET /api/v1/users/profile
    const response = await axios.get(`${API_URL}/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.user;
  } catch (error) {
    console.error("Failed to fetch user profile:", error);
    throw error;
  }
};

export const updateMyProfile = async (profileData: Partial<User>, token: string): Promise<User> => {
  try {
    // This calls PUT /api/v1/users/profile
    const response = await axios.put(`${API_URL}/profile`, profileData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.user;
  } catch (error) {
    console.error("Failed to update user profile:", error);
    throw error;
  }
};

export const onChangePassword = async (
  { currentPassword, newPassword }: PasswordChangeData,
  token: string
): Promise<void> => {
  const response = await fetch(`${API_URL}/change-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`, // ✅ send token
    },
    body: JSON.stringify({ currentPassword, newPassword }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(response.status < 500 && errorData?.message
      ? errorData.message
      : 'Your password could not be changed. Please try again.');
  }
};


// ----------------- END OF CORRECTED userApi.ts -----------------