import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiImage } from 'react-icons/fi';
import ImagePreview from '../components/ImagePreview/ImagePreview';
import { createImagePreview } from '../utils/formatters';
import { useToast } from '../hooks/useToast';

/**
 * Full-page version of the create-post flow, reachable at /create.
 * The same flow is also available inline via CreatePostModal from the
 * navbar/sidebar "+" icon.
 */
export default function CreatePost() {
  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [caption, setCaption] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleFileChange = (event) => {
    const selected = event.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreviewUrl(createImagePreview(selected));
  };

  const handleSubmit = async () => {
    if (!file) return;
    setIsSubmitting(true);
    // TODO: build FormData and call postsApi.createPost(formData)
    await new Promise((resolve) => setTimeout(resolve, 600));
    setIsSubmitting(false);
    showToast('Post shared successfully', 'success');
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <h1 className="mb-6 text-xl font-semibold text-ink">Create new post</h1>

      {!previewUrl ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-hairline bg-surface px-6 py-20">
          <FiImage size={56} className="text-ink-faint" />
          <p className="text-sm text-ink-soft">Drag photos here, or select from your device</p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white hover:bg-brand-blue-hover"
          >
            Select from computer
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      ) : (
        <div className="flex flex-col gap-4 rounded-lg border border-hairline bg-surface p-4">
          <ImagePreview src={previewUrl} onRemove={() => setPreviewUrl(null)} className="aspect-square w-full" />
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a caption…"
            rows={4}
            maxLength={2200}
            className="w-full resize-none rounded-lg border border-hairline p-3 text-sm text-ink placeholder:text-ink-faint focus:border-ink-faint focus:outline-none"
          />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full rounded-lg bg-brand-blue py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-hover disabled:opacity-60"
          >
            {isSubmitting ? 'Sharing…' : 'Share'}
          </button>
        </div>
      )}
    </div>
  );
}
