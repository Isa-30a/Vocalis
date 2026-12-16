# Song detail

Selecting a song in the catalog opens `/dashboard/canciones/[id]`. The route
lives under the authenticated dashboard, so `proxy.ts` and the dashboard layout
both require a session.

## Data

- `getSongDetail(id)` returns the song, its director keys, its lyrics, the last
  time the team sang it and the latest edit log entry. It is wrapped in React
  `cache` so the page and `generateMetadata` share one request.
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

- Header: back link, edit button, title, artist, original key, duration, the
  home-version badge and the latest “Editado por … · fecha” line when an edit
  exists.
- Lyrics card: renders labelled sections, repeat badges and compact
  references while preserving line breaks and wrapping long lines.
- Last-sung card: date, whether it came from a manual override or a setlist,
  and the service label when available.
- Director keys card: every director with their key and optional context.

On mobile the sections stack; on large screens lyrics use the main column and
the last-sung and director cards share the side column.

## Editing

- The **Editar** button opens `/dashboard/canciones/[id]/editar`.
- Any signed-in member can edit title, artist, duration, original key, home
  version, lyrics and the manual last-sung date.
- Leaving the manual date empty clears the override and falls back to the last
  past setlist.
- Every change goes through `features/canciones/actions.ts`, which re-checks
  the session, validates the form with `songFormSchema` from
  `features/canciones/schema.ts` and writes a `song_edit_log` row with the
  actor name, email, id, action and changed fields.
- A successful save revalidates the catalog and detail routes, redirects back
  to the song page with `?saved=1`, and shows a toast that cleans the query
  parameter and dismisses itself after a few seconds.
- The edit form also notifies through toasts when there are no changes
  (info), when validation fails (error) or when a server error occurs.
- The lyrics card switches between **Editar** and **Vista previa**. The preview
  uses the same renderer as the detail page and shows a format badge when
  sections or repeat markers are detected; the textarea stays mounted while
  hidden so switching modes never discards the lyrics.
- The automatic last-sung date stays visible while a manual date is entered.

## YouTube

- **Buscar en YouTube** always opens a search for the song title and artist
  (`Desconocido` is omitted).
- The church-channel button opens the channel configured in
  `features/canciones/config.ts`. Set `CHURCH_YOUTUBE_URL` to override it.

## Current scope

Song fields, lyrics and the manual last-sung date are editable. Director keys
and creating new directors remain for the next slice; the edit log already
records every song update.
