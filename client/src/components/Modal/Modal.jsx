import { useRef } from 'react';
import { FiX } from 'react-icons/fi';
import { useClickOutside } from '../../hooks/useClickOutside';

/**
 * Generic modal shell. Compose it with any content via `children`.
 * Pass `title` for a header bar, or omit it for a bare content modal (e.g. image viewers).
 */
export default function Modal({ isOpen, onClose, title, children, maxWidthClass = 'max-w-md' }) {
  const contentRef = useRef(null);
  useClickOutside(contentRef, () => {
    if (isOpen) onClose();
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-4">
      <div ref={contentRef} className={`w-full ${maxWidthClass} rounded-xl bg-surface shadow-2xl`}>
        {title && (
          <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
            <h2 className="text-base font-semibold text-ink">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="text-ink-soft hover:text-ink"
            >
              <FiX size={20} />
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
