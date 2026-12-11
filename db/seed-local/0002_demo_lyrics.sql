-- Local-only demo lyrics. Applied by `npm run db:local`, never by `npm run db:seed`.
-- Gives the song detail page a visible lyrics example during development.
UPDATE songs
SET lyrics = 'A Jesús, mi Salvador,
mi esperanza y mi canción.
En la cruz mostró su amor,
hoy le canto con pasión.

Coro:
Gloria a ti, Señor,
gloria a ti, mi Rey.
Todo lo que soy
te lo entrego hoy.

A Jesús, mi Salvador,
quiero siempre caminar.
Con su gracia y su perdón,
nueva vida puedo hallar.'
WHERE id = 'a-jesus' AND lyrics IS NULL;
