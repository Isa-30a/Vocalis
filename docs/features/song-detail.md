# Song detail

Selecting a song in the catalog opens `/dashboard/canciones/[id]`. The route
lives under the authenticated dashboard, so `proxy.ts` and the dashboard layout
both require a session.

## Data

- `getSongDetail(id)` returns the song, its director keys, its lyrics and the
  last time the team sang it. It is wrapped in React `cache` so the page and
  `generateMetadata` share one request.
- Lyrics come from `songs.lyrics`. Empty or whitespace-only values render an
  empty state.
- The last-sung date uses `songs.last_sung_override_at` when present. Otherwise
  it is the most recent `setlists.service_at` in the past for a setlist that
  contains the song.
- Unknown IDs render the route-level `not-found.tsx`.

## Lyrics format

`features/canciones/lyrics.ts` parses a light markup before rendering:

- `[Verso]`, `[Coro]`, `[Puente]`, etc. start a labelled section.
- `[Coro] (x2)` or `[Coro] x2` shows the section once with a repeat badge.
- `[Coro] (repetir)` or `[Coro] (repetir x2)` renders a compact reference that
  links back to the last section with the same label.
- Text without headers still renders as plain lyrics, so older values keep
  working.

Example:

```text
[Verso] (x2)
Aquel que nos amó...

[Coro]
A Jesús, mi Señor...

[Verso] (repetir x2)
[Coro] (repetir x2)
```

## Layout

- Header: back link, title, artist, original key, duration and the
  home-version badge.
- Lyrics card: renders labelled sections, repeat badges and compact
  references while preserving line breaks and wrapping long lines.
- Last-sung card: date, whether it came from a manual override or a setlist,
  and the service label when available.
- Director keys card: every director with their key and optional context.

On mobile the sections stack; on large screens lyrics use the main column and
the last-sung and director cards share the side column.

## YouTube

- **Buscar en YouTube** always opens a search for the song title and artist
  (`Desconocido` is omitted).
- The church-channel button opens the channel configured in
  `features/canciones/config.ts`. Set `CHURCH_YOUTUBE_URL` to override it.

## Current scope

This first slice is read-only. Editing song fields, lyrics, last-sung dates and
director keys, plus the edit log, arrive in the next slices.
