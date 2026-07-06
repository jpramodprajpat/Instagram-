import Modal from './Modal';

/**
 * Confirmation dialog for destructive or important actions
 * (delete post, unfollow, logout, discard changes, etc.)
 */
export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  description,
  confirmLabel = 'Confirm',
  isDanger = true,
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidthClass="max-w-sm">
      <div className="px-6 py-8 text-center">
        <h2 className="text-base font-semibold text-ink">{title}</h2>
        {description && <p className="mt-2 text-sm text-ink-soft">{description}</p>}
      </div>
      <div className="flex flex-col border-t border-hairline">
        <button
          type="button"
          onClick={onConfirm}
          className={`border-b border-hairline py-3 text-sm font-semibold ${
            isDanger ? 'text-brand-red' : 'text-brand-blue'
          } hover:bg-canvas`}
        >
          {confirmLabel}
        </button>
        <button type="button" onClick={onClose} className="py-3 text-sm text-ink hover:bg-canvas">
          Cancel
        </button>
      </div>
    </Modal>
  );
}
