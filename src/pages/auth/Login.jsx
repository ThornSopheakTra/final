import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../context/ToastContext';

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const toast = useToast();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to={location.state?.from || '/'} replace />;

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form);
    } catch (err) {
      toast.error(err.userMessage || 'Sign in failed. Check your email and password.');
      setLoading(false);
    }
  };

  return (
    <>
      <h1>Sign in</h1>
      <p className="lead">Use the account issued by your administrator.</p>
      <form onSubmit={submit}>
        <Input label="Email" name="email" type="email" value={form.email} onChange={change} autoComplete="email" required />
        <Input label="Password" name="password" type="password" value={form.password} onChange={change} autoComplete="current-password" required />
        <Button type="submit" loading={loading} className="btn-block">Sign in</Button>
      </form>
      <p className="auth-links"><Link to="/forgot-password">Forgot your password?</Link></p>
    </>
  );
}
