import { useEffect } from 'react';

/**
 * Calls `handler` when a click occurs outside the referenced element.
 * Used by Modal, dropdown menus, etc.
 */
export function useClickOutside(ref, handler) {
  useEffect(() => {
    function listener(event) {
      if (!ref.current || ref.current.contains(event.target)) return;
      handler(event);
    }
    document.addEventListener('mousedown', listener);
    return () => document.removeEventListener('mousedown', listener);
  }, [ref, handler]);
}
