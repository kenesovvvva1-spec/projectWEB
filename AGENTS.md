## TAMYR architecture
- Keep the supported TanStack Start shell and use separate content routes; this preserves typed navigation and live preview.
- Centralize translated content and local progress in src/features/heritage; the explicitly offline brief requires versioned localStorage, not a service.
- Keep progress rewards in pure functions and persist only after hydration; this prevents duplicate rewards and SSR inconsistencies.
