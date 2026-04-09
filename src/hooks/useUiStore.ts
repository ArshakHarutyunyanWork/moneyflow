import { useSyncExternalStore } from 'react'
import type { UiState } from '../store/uiStore'
import { uiStore } from '../store/uiStore'

/** Subscribe to @tanstack/store `Store` (not an atom) from React. */
export function useUiStore<T>(selector: (state: UiState) => T): T {
  return useSyncExternalStore(
    (onChange) => uiStore.subscribe(() => onChange()),
    () => selector(uiStore.state),
    () => selector(uiStore.state),
  )
}
