-- Local-only demo data. Applied by `npm run db:local`, never by `npm run db:seed`.
-- Gives the dashboard a current setlist during development.
INSERT INTO setlists (id, title, service_label, director_id, service_at, created_at)
VALUES (
  'domingo-demo',
  'Setlist de este domingo',
  'Domingo · 10:00',
  'orlando-paredes',
  (unixepoch() * 1000),
  (unixepoch() * 1000)
)
ON CONFLICT(id) DO NOTHING;

INSERT INTO setlist_items (setlist_id, position, song_id, director_id, key_note, key_symbol, key_mode)
SELECT 'domingo-demo', 1, song_id, director_id, key_note, key_symbol, key_mode
FROM song_director_keys
WHERE song_id = 'a-jesus' AND director_id = 'orlando-paredes'
ON CONFLICT(setlist_id, position) DO NOTHING;

INSERT INTO setlist_items (setlist_id, position, song_id, director_id, key_note, key_symbol, key_mode)
SELECT 'domingo-demo', 2, song_id, director_id, key_note, key_symbol, key_mode
FROM song_director_keys
WHERE song_id = 'adorar' AND director_id = 'orlando-paredes'
ON CONFLICT(setlist_id, position) DO NOTHING;

INSERT INTO setlist_items (setlist_id, position, song_id, director_id, key_note, key_symbol, key_mode)
SELECT 'domingo-demo', 3, song_id, director_id, key_note, key_symbol, key_mode
FROM song_director_keys
WHERE song_id = 'creo-en-ti' AND director_id = 'orlando-paredes'
ON CONFLICT(setlist_id, position) DO NOTHING;

INSERT INTO setlist_items (setlist_id, position, song_id, director_id, key_note, key_symbol, key_mode)
SELECT 'domingo-demo', 4, song_id, director_id, key_note, key_symbol, key_mode
FROM song_director_keys
WHERE song_id = 'dios-de-lo-imposible' AND director_id = 'orlando-paredes'
ON CONFLICT(setlist_id, position) DO NOTHING;

INSERT INTO setlist_items (setlist_id, position, song_id, director_id, key_note, key_symbol, key_mode)
SELECT 'domingo-demo', 5, song_id, director_id, key_note, key_symbol, key_mode
FROM song_director_keys
WHERE song_id = 'el-deseado' AND director_id = 'orlando-paredes'
ON CONFLICT(setlist_id, position) DO NOTHING;
