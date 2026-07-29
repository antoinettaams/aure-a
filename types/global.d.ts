export {};

declare global {
  interface Window {
    // Meta (Facebook) Pixel — injecté dans app/layout.tsx.
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}
