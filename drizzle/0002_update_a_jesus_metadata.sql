UPDATE `songs`
SET
  `title` = 'Aquel que nos amó (A Jesús)',
  `artist` = 'Danilo Montero',
  `updated_at` = (unixepoch() * 1000)
WHERE `id` = 'a-jesus';
