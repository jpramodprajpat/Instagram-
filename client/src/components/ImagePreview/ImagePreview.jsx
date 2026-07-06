import { FiX } from 'react-icons/fi';

/**
 * Shows a preview of a locally selected image before upload, with an
 * optional remove button. `src` is expected to be an object URL created
 * via utils/formatters.js `createImagePreview`.
 */
export default function ImagePreview({ src, alt = 'Selected image preview', onRemove, className = '' }) {
  if (!src) return null;

  return (
    <div className={`relative overflow-hidden rounded-lg bg-canvas ${className}`}>
      <img src={src} alt={alt} className="h-full w-full object-cover" />
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove selected image"
          className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
        >
          <FiX size={16} />
        </button>
      )}
    </div>
  );
}
