import type { RootState } from '@/redux/store';

export const selectProfile = (state: RootState) => state.profile.user;
export const selectProfileLoading = (state: RootState) => state.profile.isLoading;
export const selectAvatarUploading = (state: RootState) => state.profile.isAvatarUploading;
export const selectFollowPendingIds = (state: RootState) => state.profile.followPendingIds;
