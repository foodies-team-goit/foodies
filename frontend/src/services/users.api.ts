import type { UserProfile } from '@/types/user.types';
import { apiClient } from '@/services/api-client';

/** Shape returned by GET /users/current and GET /users/:id (counts are flat fields). */
interface UserProfileResponse {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  recipesCount: number;
  followersCount: number;
  favoritesCount?: number;
  followingCount?: number;
  isFollowing?: boolean;
}

const toUserProfile = ({
  recipesCount,
  followersCount,
  favoritesCount,
  followingCount,
  ...user
}: UserProfileResponse): UserProfile => ({
  ...user,
  counts: {
    recipes: recipesCount,
    followers: followersCount,
    ...(favoritesCount !== undefined && { favorites: favoritesCount }),
    ...(followingCount !== undefined && { following: followingCount }),
  },
});

export interface UsersApi {
  getCurrent(signal?: AbortSignal): Promise<UserProfile>;
  getById(id: string, signal?: AbortSignal): Promise<UserProfile>;
  updateAvatar(file: File): Promise<{ avatar: string }>;
}

export const usersApi: UsersApi = {
  async getCurrent(signal) {
    const { data } = await apiClient.get<UserProfileResponse>('/users/current', { signal });
    return toUserProfile(data);
  },

  async getById(id, signal) {
    const { data } = await apiClient.get<UserProfileResponse>(`/users/${id}`, { signal });
    return toUserProfile(data);
  },

  async updateAvatar(file) {
    const formData = new FormData();
    formData.append('avatar', file);
    const { data } = await apiClient.patch<{ avatar: string }>('/users/avatars', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },
};
