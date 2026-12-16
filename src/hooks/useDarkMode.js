import { useEffect, useState } from 'react';

/**
 * Reactively tracks `<html data-theme="dark|light">` so inline 3D styles
 * update immediately alongside Tailwind `dark:` utilities when toggled.
 */
export default function useDarkMode() {
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.dataset.theme === 'dark'
      : true
  );

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setIsDark(root.dataset.theme === 'dark');
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  return isDark;
}
