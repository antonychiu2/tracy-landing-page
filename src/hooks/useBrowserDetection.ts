import { useState, useEffect } from 'react';

export const detectSafari = (): boolean => {
  if (typeof window === 'undefined') return false;

  const ua = window.navigator.userAgent.toLowerCase();
  const isSafari = ua.indexOf('safari') !== -1 &&
                   ua.indexOf('chrome') === -1 &&
                   ua.indexOf('chromium') === -1 &&
                   ua.indexOf('android') === -1;

  return isSafari;
};

export const useIsSafari = (): boolean => {
  const [isSafari, setIsSafari] = useState(false);

  useEffect(() => {
    setIsSafari(detectSafari());
  }, []);

  return isSafari;
};
