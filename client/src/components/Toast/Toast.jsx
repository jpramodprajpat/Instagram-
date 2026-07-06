import { FiCheckCircle, FiAlertCircle, FiInfo, FiX } from 'react-icons/fi';

const ICONS = {
  success: <FiCheckCircle className="text-green-600" size={18} />,
  error: <FiAlertCircle className="text-brand-red" size={18} />,
  info: <FiInfo className="text-brand-blue" size={18} />,
};

export default function Toast({ message, type = 'info', onClose }) {
  return (
    <div
      role="alert"
      className="flex items-center gap-2 rounded-lg border border-hairline bg-surface px-4 py-3 text-sm text-ink shadow-lg animate-[fadeIn_0.15s_ease-out]"
    >
      {ICONS[type] || ICONS.info}
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="ml-2 text-ink-faint hover:text-ink"
      >
        <FiX size={16} />
      </button>
    </div>
  );
}
