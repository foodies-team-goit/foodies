import { lazy, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthModals } from './components/auth-modals/auth-modals';
import { PrivateRoute } from './components/private-route/private-route';
import { SharedLayout } from './components/shared-layout/shared-layout';
import { useAppDispatch } from './hooks/redux-hooks';
import { fetchCurrentUser } from './redux/auth/auth-operations';

const HomePage = lazy(() => import('./pages/home-page'));
const RecipePage = lazy(() => import('./pages/recipe-page'));
const AddRecipePage = lazy(() => import('./pages/add-recipe-page'));
const UserPage = lazy(() => import('./pages/user-page'));

const ROUTER_BASENAME = import.meta.env.VITE_BASE_PATH || '/';

export function App() {
  const dispatch = useAppDispatch();

  // Only the token survives a page reload: load its user. The thunk skips the call
  // without a token or while a request is in flight (StrictMode runs effects twice).
  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  return (
    <BrowserRouter basename={ROUTER_BASENAME}>
      <Toaster position="top-right" />
      <AuthModals />
      <Routes>
        <Route path="/" element={<SharedLayout />}>
          <Route index element={<HomePage />} />
          <Route path="recipe/:id" element={<RecipePage />} />
          <Route
            path="recipe/add"
            element={
              <PrivateRoute>
                <AddRecipePage />
              </PrivateRoute>
            }
          />
          <Route
            path="user/:id"
            element={
              <PrivateRoute>
                <UserPage />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
