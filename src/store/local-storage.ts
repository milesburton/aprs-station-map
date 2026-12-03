import type { Storage } from 'redux-persist'

// redux-persist's own `lib/storage` is CommonJS; Vite 8's production build
// hands back the module wrapper instead of its default export, so the app
// crashed on `getItem is not a function`. This adapter avoids the interop.
export const createLocalStorage = (
  backing: () => globalThis.Storage = () => window.localStorage
): Storage => ({
  getItem: (key: string) => Promise.resolve(backing().getItem(key)),
  setItem: (key: string, value: string) => Promise.resolve(backing().setItem(key, value)),
  removeItem: (key: string) => Promise.resolve(backing().removeItem(key)),
})
