import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { authService } from '../../services/authService';
import { useToast } from '../../context/ToastContext';

export default function ForgotPassword() {
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authService.forgotPassword(email);
      setSent(true);
    } catch (err) {
      toast.error(err.userMessage || 'The request failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1>Reset your password</h1>
      {sent ? (
        <p className="lead">If an account exists for {email}, a reset link has been sent.</p>
      ) : (
        <>
          <p className="lead">Enter your work email to receive a reset link.</p>
          <form onSubmit={submit}>
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
            <Button type="submit" loading={loading} className="btn-block">Send reset link</Button>
          </form>
        </>
      )}
      <p className="auth-links"><Link to="/login">Back to sign in</Link></p>
    </>
  );
}
