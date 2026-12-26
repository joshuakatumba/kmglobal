import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs) => twMerge(clsx(inputs));
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// storage that never throws (private browsing can block it)
export const store = {
  get(key) { try { return sessionStorage.getItem(key) ?? ''; } catch { return ''; } },
  set(key, value) { try { value ? sessionStorage.setItem(key, value) : sessionStorage.removeItem(key); } catch { /* not saved */ } },
};
