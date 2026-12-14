import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { authApi } from '../../services/auth.api';
import { usersApi } from '../../services/users.api';
import { AuthResponse, AuthUser, LoginPayload, RegisterPayload } from '../../types/api.types';
import { extractApiErrorMessage } from '../../utils/error-message';
import { tokenStorage } from '../../utils/token-storage';
import type { ProfileError } from '../profile/profile-operations';
import type { RootState } from '../store';

export const registerUser = createAsyncThunk<
  AuthResponse,
  RegisterPayload,
  { rejectValue: string }
>('auth/register', async (payload, { rejectWithValue }) => {
  try {
    const response = await authApi.register(payload);
    tokenStorage.set(response.token);
    return response;
  } catch (error) {
    return rejectWithValue(extractApiErrorMessage(error, 'Registration failed'));
  }
});

export const loginUser = createAsyncThunk<AuthResponse, LoginPayload, { rejectValue: string }>(
  'auth/login',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await authApi.login(payload);
      tokenStorage.set(response.token);
      return response;
    } catch (error) {
      return rejectWithValue(extractApiErrorMessage(error, 'Sign in failed'));
    }
  },
);

export const logoutUser = createAsyncThunk<void, void>('auth/logout', async () => {
  try {
    await authApi.logout();
  } finally {
    // Always clear client session regardless of backend response (per Frontend TZ)
    tokenStorage.clear();
  }
});

export const fetchCurrentUser = createAsyncThunk<
  AuthUser,
  void,
  { rejectValue: ProfileError; state: RootState }
>(
  'auth/fetchCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      const { id, name, email, avatar } = await usersApi.getCurrent();
      return { id, name, email, avatar };
    } catch (error) {
      return rejectWithValue({
        message: extractApiErrorMessage(error, 'Failed to load current user'),
        status: axios.isAxiosError(error) ? error.response?.status : undefined,
      });
    }
  },
  {
    // Runs only with a stored token, and never twice at once.
    condition: (_, { getState }) => {
      const { token, isRefreshing } = getState().auth;
      return Boolean(token) && !isRefreshing;
    },
  },
);
