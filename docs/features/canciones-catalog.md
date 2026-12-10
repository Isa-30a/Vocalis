# Songs catalog

The catalog lives at `/dashboard/canciones`. It lists every song with its
original artist, its original key and the key each director uses. The page is
protected by `proxy.ts` and re-checks the session before querying D1.

## Data

- `getSongs()` returns the catalog ordered by title.
- `getMembers()` provides director names, initials and avatar tones.
- Filtering runs in the browser because the catalog is small (about 127 rows).
- `features/canciones/catalog.ts` holds the pure helpers: accent-insensitive
  search, alphabetical grouping, date/duration formatting and the YouTube
  search URL.
- `getSongDetail()` reads the lyrics, the derived last-sung date and the
  director keys for the detail page.

## Layout

- The dashboard layout owns the header and bottom tabs through
  `DashboardShell`; the catalog page only renders its content.
- **Mobile:** fixed bottom tabs, a filter card above the list, alphabetical
  sticky letter headers and single-column rows. Letter headers are transparent
  until they stick, then get a white rounded background. Rows show the original
  key.
- **Tablet and desktop:** navigation moves to the header, the shell widens to
  `max-w-6xl`, and each row adds a visible director column with avatars and
  names.
- Selecting a row opens `/dashboard/canciones/[id]` with the full song detail:
  lyrics, the last time the team sang it and every director's key.

## UI components

The catalog uses the daisyUI design system directly: `card` for surfaces,
`input` for search, `select` for filters, `btn` for chips and actions, `badge`
for keys and `skeleton` for the loading state. The existing `Avatar` and
`KeyBadge` primitives are reused where they fit.

## Filters

- Search by title, artist or director. Accents are ignored.
- Artist and key selects narrow the list; the key filter matches a song's
  original key or any director's key.
- **Limpiar filtros** resets every control.

## Accessibility

- Each row is a link to the song detail; the accessible name includes the title,
  artist and director names.
- Filter chips use `aria-pressed` and the result count uses `aria-live`.
- Avatars are decorative; director names are announced through visually hidden
  text.
- Interactive controls are at least 36–44 px tall, and the bottom navigation
  respects `env(safe-area-inset-bottom)`.
