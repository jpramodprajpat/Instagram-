import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', username: '', password: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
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
      // TODO: replace with authApi.register(formData)
      await register(formData);
      showToast('Account created!', 'success');
      navigate('/');
    } catch {
      showToast('Unable to create your account. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col items-center gap-4 border border-hairline bg-surface px-10 py-10">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">Instagram</h1>
        <p className="text-center text-base font-medium text-ink-faint">
          Sign up to see photos and videos from your friends.
        </p>

        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-2">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
            className="w-full rounded-md border border-hairline bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-faint focus:border-ink-faint focus:outline-none"
          />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full name"
            required
            className="w-full rounded-md border border-hairline bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-faint focus:border-ink-faint focus:outline-none"
          />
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
            {isSubmitting ? 'Signing up…' : 'Sign up'}
          </button>
        </form>
      </div>

      <div className="border border-hairline bg-surface py-4 text-center text-sm">
        Have an account?{' '}
        <Link to="/login" className="font-semibold text-brand-blue">
          Log in
        </Link>
      </div>
    </div>
  );
}
