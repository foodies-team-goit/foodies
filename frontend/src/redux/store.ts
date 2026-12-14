import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { authReducer } from '@/redux/auth/auth-slice';
import { catalogReducer } from '@/redux/catalog/catalog-slice';
import { uiReducer } from '@/redux/ui/ui-slice';
import { profileReducer } from '@/redux/profile/profile-slice';

const rootReducer = combineReducers({
  auth: authReducer,
  catalog: catalogReducer,
  ui: uiReducer,
  profile: profileReducer,
  // Phase 1 slices (team backlog):
  // recipes: recipesReducer,
  // user: userReducer,
});

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
