import { lazy, Suspense, useId } from 'react';
import styles from '../auth-form/auth-form.module.css';
import { Modal } from '@/components/modal/modal';
import { Loader } from '@/components/loader';

const SignUpForm = lazy(() =>
  import('@/components/sign-up-modal/sign-up-form').then((m) => ({
    default: m.SignUpForm,
  })),
);

interface SignUpModalProps {
  onClose: () => void;
  onSwitchToSignIn?: () => void;
}

export function SignUpModal({ onClose, onSwitchToSignIn }: SignUpModalProps) {
  const titleId = useId();

  return (
    <Modal onClose={onClose} titleId={titleId} closeLabel="Close sign up dialog">
      <h2 id={titleId} className={styles.title}>
        Sign up
      </h2>
      <Suspense
        fallback={<Loader className={styles.formLoader} label="Loading sign up form..." />}
      >
        <SignUpForm onSwitchToSignIn={onSwitchToSignIn} />
      </Suspense>
    </Modal>
  );
}
