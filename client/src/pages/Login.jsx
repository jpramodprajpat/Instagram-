import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';

export default function Login() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      // TODO: replace with authApi.login(formData)
      await login(formData);
      navigate('/');
    } catch {
      showToast('Unable to log in. Please check your credentials.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col items-center gap-6 border border-hairline bg-surface px-10 py-10">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">Instagram</h1>

        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-2">
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Username"
            required
            className="w-full rounded-md border border-hairline bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-faint focus:border-ink-faint focus:outline-none"
          />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            required
            className="w-full rounded-md border border-hairline bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-faint focus:border-ink-faint focus:outline-none"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-full rounded-lg bg-brand-blue py-1.5 text-sm font-semibold text-white hover:bg-brand-blue-hover disabled:opacity-60"
          >
            {isSubmitting ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        <div className="flex w-full items-center gap-3">
          <div className="h-px flex-1 bg-hairline" />
          <span className="text-xs font-semibold text-ink-faint">OR</span>
          <div className="h-px flex-1 bg-hairline" />
        </div>

        <button type="button" className="text-sm text-ink-soft hover:text-ink">
          Forgot password?
        </button>
      </div>

      <div className="border border-hairline bg-surface py-4 text-center text-sm">
        Don&apos;t have an account?{' '}
        <Link to="/register" className="font-semibold text-brand-blue">
          Sign up
        </Link>
      </div>
    </div>
  );
}
