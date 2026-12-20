import { RootState } from '@/redux/store';

export const selectAuthUser = (state: RootState) => state.auth.user;
export const selectAuthToken = (state: RootState) => state.auth.token;
export const selectIsLoggedIn = (state: RootState) => state.auth.isLoggedIn;
export const selectAuthLoading = (state: RootState) => state.auth.isLoading;
export const selectAuthRefreshFailed = (state: RootState) => state.auth.refreshFailed;
export const selectAuthError = (state: RootState) => state.auth.error;
