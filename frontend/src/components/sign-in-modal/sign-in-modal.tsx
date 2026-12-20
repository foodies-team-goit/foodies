import { lazy, Suspense, useId } from 'react';
import styles from '../auth-form/auth-form.module.css';
import { Modal } from '@/components/modal/modal';
import { Loader } from '@/components/loader';

const SignInForm = lazy(() =>
  import('@/components/sign-in-modal/sign-in-form').then((m) => ({
    default: m.SignInForm,
  })),
);

interface SignInModalProps {
  onClose: () => void;
  onSwitchToSignUp?: () => void;
}

export function SignInModal({ onClose, onSwitchToSignUp }: SignInModalProps) {
  const titleId = useId();

  return (
    <Modal onClose={onClose} titleId={titleId} closeLabel="Close sign in dialog">
      <h2 id={titleId} className={styles.title}>
        Sign in
      </h2>
      <Suspense
        fallback={<Loader className={styles.formLoader} label="Loading sign in form..." />}
      >
        <SignInForm onSwitchToSignUp={onSwitchToSignUp} />
      </Suspense>
    </Modal>
  );
}
