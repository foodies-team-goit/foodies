import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import clsx from 'clsx';

import { useBodyScrollLock } from '@/hooks/use-body-scroll-lock';
import Logo from '@/components/logo';
import Nav from '@/components/shared-layout/nav';
import UserBar from '@/components/shared-layout/user-bar';
import AuthBar from '@/components/shared-layout/auth-bar';
import { Icon } from '@/components/icon/icon';
import css from './header.module.css';
import { HeroPicture } from '@/components/hero/hero-picture';

export interface UserData {
  id: string;
  name: string;
  avatar?: string | null;
}

interface HeaderProps {
  variant?: 'dark' | 'light';
  isAuthenticated: boolean;
  user?: UserData;
}

const Header = ({ variant = 'light', isAuthenticated, user }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useBodyScrollLock(isMobileMenuOpen);

  return (
    <header className={clsx(css.header, css[variant])}>
      <nav className={clsx('container', css.headerNav)} aria-label="Primary navigation">
        <Logo variant={variant === 'dark' ? 'light' : 'dark'} />

        <div className={css.desktopNav}>
          <Nav variant={variant} />
        </div>

        <div className={css.rightGroup}>
          {/* With a stored token the user may still be loading: show neither bar until then. */}
          {isAuthenticated && user ? <UserBar user={user} /> : !isAuthenticated && <AuthBar />}

          {isAuthenticated && (
            <button
              type="button"
              className={css.burgerBtn}
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Icon name="icon-burger" width={28} height={28} />
            </button>
          )}
        </div>
      </nav>

      {isAuthenticated && (
        <div
          className={clsx(css.mobileMenu, isMobileMenuOpen && css.isOpen)}
          aria-hidden={!isMobileMenuOpen}
        >
          <div className={clsx('container', css.mobileMenuInner)}>
            <div className={css.mobileMenuHeader}>
              <Logo variant="light" onClick={() => setIsMobileMenuOpen(false)} />

              <button
                type="button"
                className={css.closeBtn}
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <Icon name="icon-close" width={28} height={28} />
              </button>
            </div>

            <div className={css.mobileMenuBody}>
              <Nav variant="dark" isMobile onNavigate={() => setIsMobileMenuOpen(false)} />

              {isMobileMenuOpen && (
                <div className={css.mobileImages} aria-hidden="true">
                  <HeroPicture
                    name="dessert"
                    className={css.mobileImageSm}
                    loading="lazy"
                  />
                  <HeroPicture
                    name="beef"
                    className={css.mobileImageLg}
                    loading="lazy"
                  />
                </div>
              )}
              </div>
            </div>
        </div>
      )}
    </header>
  );
};

export default Header;
