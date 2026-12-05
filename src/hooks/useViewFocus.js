import { useEffect } from 'react';

export function useViewFocus(selector = '[data-view-heading]') {
  useEffect(() => {
    const focusHeading = window.setTimeout(() => {
      document.querySelector(selector)?.focus({ preventScroll: true });
    }, 0);

    return () => window.clearTimeout(focusHeading);
  }, [selector]);
}
