import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { createImagePreview } from '../utils/formatters';

export default function EditProfile() {
  const { user, updateUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [avatarPreview, setAvatarPreview] = useState(user?.avatar);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    username: user?.username || '',
    bio: user?.bio || '',
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setAvatarPreview(createImagePreview(file));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    // TODO: build FormData (with avatar file) and call usersApi.updateProfile
    await new Promise((resolve) => setTimeout(resolve, 500));
    updateUser({ ...formData, avatar: avatarPreview });
    setIsSaving(false);
    showToast('Profile updated', 'success');
    navigate(`/profile/${formData.username}`);
  };

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-6 px-4 py-8">
      <h1 className="text-xl font-semibold text-ink">Edit profile</h1>

      <div className="flex items-center gap-4 border-b border-hairline pb-6">
        <img src={avatarPreview} alt="Your avatar" className="h-16 w-16 rounded-full object-cover" />
        <div>
          <p className="text-sm font-semibold text-ink">{formData.username}</p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-sm font-semibold text-brand-blue"
          >
            Change photo
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatarChange}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <label className="flex flex-col gap-1.5 text-sm text-ink">
          Name
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="rounded-md border border-hairline px-3 py-2 focus:border-ink-faint focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm text-ink">
          Username
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="rounded-md border border-hairline px-3 py-2 focus:border-ink-faint focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm text-ink">
          Bio
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows={3}
            maxLength={150}
            className="resize-none rounded-md border border-hairline px-3 py-2 focus:border-ink-faint focus:outline-none"
          />
          <span className="self-end text-xs text-ink-faint">{formData.bio.length}/150</span>
        </label>

        <button
          type="submit"
          disabled={isSaving}
          className="w-full rounded-lg bg-brand-blue py-2 text-sm font-semibold text-white hover:bg-brand-blue-hover disabled:opacity-60 sm:w-40 sm:self-start"
        >
          {isSaving ? 'Saving…' : 'Submit'}
        </button>
      </form>
    </div>
  );
}
