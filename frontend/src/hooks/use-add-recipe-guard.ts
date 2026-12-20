import type { MouseEvent } from 'react';
import { selectIsLoggedIn } from '@/redux/auth/auth-selectors';
import { openAuthModal } from '@/redux/ui/ui-slice';
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks';

/** Click handler for "Add recipe" links: a guest gets the Sign in modal instead of the page. */
export function useAddRecipeGuard() {
  const dispatch = useAppDispatch();
  const isLoggedIn = useAppSelector(selectIsLoggedIn);

  return (event: MouseEvent) => {
    if (isLoggedIn) return;
    event.preventDefault();
    dispatch(openAuthModal('signIn'));
  };
}
