import { useEffect, useRef } from 'react';
import { track } from './tracking';

export function useVisitTracking(onSavedName) {
  const sent = useRef(false);

  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    const savedName = window.localStorage.getItem('kviz_name') || '';
    if (savedName) onSavedName(savedName);
    if (window.sessionStorage.getItem('kviz_visit_sent')) return;
    window.sessionStorage.setItem('kviz_visit_sent', '1');
    track({
      type: 'visit',
      path: window.location.pathname,
      referrer: document.referrer || null,
      name: savedName || null,
    });
  }, [onSavedName]);
}
