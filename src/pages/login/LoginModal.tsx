import { IonLoading } from '@ionic/react';
import { Redirect, useHistory } from 'react-router-dom';
import { FormEvent, useRef, useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase';
import { useAuth } from '../../auth';
import { clearAuthAttempts, getAuthRetryAfter, recordAuthAttempt } from '../../utils/AuthRateLimit';
import '../home/AuthForms.css';

const LOGIN_WINDOW = 60_000;

const LoginModal: React.FC = () => {
  const { loggedIn } = useAuth();
  const history = useHistory();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const emailInput = useRef<HTMLInputElement>(null);
  const passwordInput = useRef<HTMLInputElement>(null);

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    const submittedEmail = emailInput.current?.value.trim() || '';
    const submittedPassword = passwordInput.current?.value || '';
    if (!submittedEmail || !submittedPassword) {
      setErrorMessage('Enter your email and password.');
      return;
    }
    const retryAfter = getAuthRetryAfter('login', 5, LOGIN_WINDOW);
    if (retryAfter) {
      setErrorMessage(`Too many attempts. Please wait ${retryAfter} seconds and try again.`);
      return;
    }

    try {
      setLoading(true);
      setErrorMessage('');
      recordAuthAttempt('login', LOGIN_WINDOW);
      await signInWithEmailAndPassword(auth, submittedEmail, submittedPassword);
      clearAuthAttempts('login');
    } catch (error: any) {
      console.error('Firebase login failed', error?.code || error);
      setErrorMessage('Login was not successful. Check your details or reset your password.');
    } finally {
      setLoading(false);
    }
  };

  if (loggedIn) return <Redirect to="/my/training" />;

  return (
    <form className="auth-form" onSubmit={handleLogin}>
      <div className="auth-form__intro"><span>Welcome back</span><h2>Continue your progress</h2><p>Your training data remains on this device.</p></div>
      <label className="auth-native-field"><span>Email</span><input ref={emailInput} name="email" type="email" autoComplete="email" inputMode="email" required /></label>
      <label className="auth-native-field"><span>Password</span><input ref={passwordInput} name="password" type="password" autoComplete="current-password" required /></label>
      <button type="button" className="auth-text-action" onClick={() => history.push('/pw-recovery')}>Forgot password?</button>
      {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}
      <button type="submit" className="auth-submit" disabled={loading}>{loading ? 'Signing in…' : 'Log in'}</button>
      <IonLoading isOpen={loading} message="Signing you in…" />
    </form>
  );
};

export default LoginModal;
