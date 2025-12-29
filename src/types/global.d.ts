// Global type declarations for cross-platform compatibility
declare global {
  interface Window {
    confirm: (message?: string) => boolean;
  }
}

export {};
