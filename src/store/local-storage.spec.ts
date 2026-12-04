import { describe, expect, it } from 'vitest'
import { createLocalStorage } from './local-storage'

const memory = () => {
  const data = new Map<string, string>()
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
  } as unknown as Storage
}

describe('createLocalStorage', () => {
  it('round-trips values as promises, as redux-persist expects', async () => {
    const backing = memory()
    const storage = createLocalStorage(() => backing)
    await storage.setItem('k', 'v')
    await expect(storage.getItem('k')).resolves.toBe('v')
    await storage.removeItem('k')
    await expect(storage.getItem('k')).resolves.toBeNull()
  })
})
