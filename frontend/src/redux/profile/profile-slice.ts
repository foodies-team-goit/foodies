import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ProfileCounter, UserProfile } from '../../types/user.types';
import { fetchProfile, followUser, unfollowUser, updateAvatar } from './profile-operations';

export interface ProfileState {
  user: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  currentRequestId: string | null;
  isAvatarUploading: boolean;
  /** Ids of users with a follow or unfollow request in flight. */
  followPendingIds: string[];
}

const initialState: ProfileState = {
  user: null,
  isLoading: false,
  error: null,
  currentRequestId: null,
  isAvatarUploading: false,
  followPendingIds: [],
};

function applyFollowChange(state: ProfileState, id: string, delta: 1 | -1) {
  const user = state.user;
  if (!user) return;
  if (user.id === id) {
    user.isFollowing = delta === 1;
    user.counts.followers = Math.max(0, user.counts.followers + delta);
  } else if (user.counts.following !== undefined) {
    user.counts.following = Math.max(0, user.counts.following + delta);
  }
}

function startFollowRequest(state: ProfileState, id: string) {
  if (!state.followPendingIds.includes(id)) state.followPendingIds.push(id);
}

function endFollowRequest(state: ProfileState, id: string) {
  state.followPendingIds = state.followPendingIds.filter((pendingId) => pendingId !== id);
}

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    adjustCounter(state, action: PayloadAction<{ field: ProfileCounter; delta: number }>) {
      const counts = state.user?.counts;
      if (!counts) return;
      const current = counts[action.payload.field];
      if (current === undefined) return;
      counts[action.payload.field] = Math.max(0, current + action.payload.delta);
    },
    resetProfile() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state, action) => {
        state.isLoading = true;
        state.error = null;
        state.currentRequestId = action.meta.requestId;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;
        state.isLoading = false;
        state.user = action.payload;
        state.currentRequestId = null;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;
        state.isLoading = false;
        state.error = action.payload?.message ?? 'Failed to load profile';
        state.currentRequestId = null;
      })
      .addCase(updateAvatar.pending, (state) => {
        state.isAvatarUploading = true;
      })
      .addCase(updateAvatar.fulfilled, (state, action) => {
        state.isAvatarUploading = false;
        if (state.user) state.user.avatar = action.payload.avatar;
      })
      .addCase(updateAvatar.rejected, (state) => {
        state.isAvatarUploading = false;
      })
      .addCase(followUser.pending, (state, action) => {
        startFollowRequest(state, action.meta.arg);
      })
      .addCase(followUser.fulfilled, (state, action) => {
        endFollowRequest(state, action.meta.arg);
        applyFollowChange(state, action.payload, 1);
      })
      .addCase(followUser.rejected, (state, action) => {
        endFollowRequest(state, action.meta.arg);
      })
      .addCase(unfollowUser.pending, (state, action) => {
        startFollowRequest(state, action.meta.arg);
      })
      .addCase(unfollowUser.fulfilled, (state, action) => {
        endFollowRequest(state, action.meta.arg);
        applyFollowChange(state, action.payload, -1);
      })
      .addCase(unfollowUser.rejected, (state, action) => {
        endFollowRequest(state, action.meta.arg);
      });
  },
});

export const { adjustCounter, resetProfile } = profileSlice.actions;
export const profileReducer = profileSlice.reducer;
