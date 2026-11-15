import { useSyncExternalStore } from 'react';

type DocumentTheme = 'light' | 'dark';

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => {
    observer.disconnect();
  };
}

function getSnapshot(): DocumentTheme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function getServerSnapshot(): DocumentTheme {
  return 'light';
}

/** Follows the `.dark` class on `<html>`. */
function useDocumentTheme(): DocumentTheme {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export { useDocumentTheme };
