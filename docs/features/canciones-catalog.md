# Songs catalog

The catalog lives at `/dashboard/canciones`. It lists every song with its
original artist, its original key and the key each director uses. The page is
protected by `proxy.ts` and re-checks the session before querying D1.

## Data

- `getSongs()` returns the catalog ordered by title.
- `getMembers()` provides director names, initials and avatar tones.
- Filtering runs in the browser because the catalog is small (about 127 rows).
- `features/canciones/catalog.ts` holds the pure helpers: accent-insensitive
  search, key comparison, alphabetical grouping and formatting.

## Layout

- **Mobile:** fixed bottom tabs, a filter card above the list, alphabetical
  sticky letter headers and single-column rows. Tapping a row expands its
  detail panel.
- **Tablet and desktop:** navigation moves to the header, the shell widens to
  `max-w-6xl`, and each row adds a visible director column with avatars, names
  and the key variation badge.

## Filters

- Search by title, artist or director. Accents are ignored.
- Director chips switch the key column between the original key and that
  director's key.
- Artist and key selects narrow the list.
- **Tono varía** keeps songs where a director's key differs from the original.
- **Limpiar filtros** resets every control and the expanded row.

## Accessibility

- Rows are buttons with `aria-expanded` and `aria-controls`; the panel is a
  labelled region.
- Filter chips use `aria-pressed` and the result count uses `aria-live`.
- Avatars are decorative; director names are announced through visually hidden
  text.
- Interactive controls are at least 36–44 px tall, and the bottom navigation
  respects `env(safe-area-inset-bottom)`.
