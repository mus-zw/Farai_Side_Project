import { useEffect } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthPanel from '../../components/fitness/AuthPanel';
import { useFitnessAuth } from '../../components/fitness/FitnessAuthProvider';

/** Sign in or create an account. Optional: the app works fully on this device without one. */
export default function AuthPage() {
  const { status } = useFitnessAuth();
  const navigate = useNavigate();
  const from = (useLocation().state as { from?: string } | null)?.from;
  const back = from && from.startsWith('/fitness') && !from.startsWith('/fitness/auth') ? from : '/fitness';

  // Signing in (or up) returns to where the visitor came from.
  useEffect(() => {
    if (status === 'signedIn') navigate(back, { replace: true });
  }, [status, back, navigate]);

  if (status === 'disabled') return <Navigate to="/fitness/profile" replace />;

  return (
    <div className="mx-auto max-w-[420px] space-y-4" data-testid="auth-page">
      <section className="f-card space-y-3">
        <div>
          <h2 className="f-h">Sign in to Fitness Hub</h2>
          <p className="f-small mt-1">Sign in or create an account to back up your log and use it on other devices. Your data stays on this device either way.</p>
        </div>
        {status === 'loading' ? <p className="f-small">Checking sign-in…</p> : <AuthPanel />}
      </section>
      <Link to={back} className="f-btn w-full" style={{ minHeight: 44 }} data-testid="auth-skip">
        Continue on this device
      </Link>
      <p className="f-small text-center">
        <Link to="/fitness/profile" className="f-accent hover:underline" data-testid="auth-profile">
          Profile &amp; targets
        </Link>
      </p>
    </div>
  );
}
