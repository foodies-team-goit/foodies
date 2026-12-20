import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { useAppSelector } from '@/hooks/redux-hooks';
import { useScrollRestoration } from '@/hooks/use-scroll-restoration';
import { selectAuthUser, selectIsLoggedIn } from '@/redux/auth/auth-selectors';
import { Loader } from '@/components/loader/loader';
import Header from '@/components/shared-layout/header/header';
import Footer from '@/components/shared-layout/footer/footer';

import css from './shared-layout.module.css';

export function SharedLayout() {
  const isLoggedIn = useAppSelector(selectIsLoggedIn);
  const user = useAppSelector(selectAuthUser);
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';

  useScrollRestoration();

  return (
    <div className={css.wrapper}>
      <Header
        variant={isHomePage ? 'dark' : 'light'}
        isAuthenticated={isLoggedIn}
        user={user ?? undefined}
      />

      <main>
        <Suspense fallback={<Loader className={clsx('container', css.pageLoader)} />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
