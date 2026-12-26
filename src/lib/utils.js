import { clsx } from 'clsx';

export const cn = (...inputs) => clsx(inputs);
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// phones and small tablets get a lighter version of the 3D scenes
export const isSmall = () => Math.max(innerWidth, innerHeight) < 1000 || (matchMedia('(pointer: coarse)').matches && Math.min(innerWidth, innerHeight) < 600);

// true when the visitor has asked their phone to save data: the still images are used instead of 3D and p5.js
export const saveData = () => Boolean(navigator.connection?.saveData);

// storage that never throws (private browsing can block it)
export const store = {
  get(key) { try { return sessionStorage.getItem(key) ?? ''; } catch { return ''; } },
  set(key, value) { try { value ? sessionStorage.setItem(key, value) : sessionStorage.removeItem(key); } catch { /* not saved */ } },
};
