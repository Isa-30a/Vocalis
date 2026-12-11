-- Local-only demo lyrics for "A Jesús", the team's name for Danilo Montero's
-- "Aquel que nos amó" / "Es Jesús". Applied by `npm run db:local`, never by
-- `npm run db:seed`.
UPDATE songs
SET artist = 'Danilo Montero'
WHERE id = 'a-jesus' AND artist = 'Desconocido';

UPDATE songs
SET lyrics = 'Aquel que nos amó,
testigo fiel,
exaltaré
al que es principio y fin,
al gran Yo Soy.
Adoraré.

Aquel que nos amó,
testigo fiel,
exaltaré
al que es principio y fin,
al gran Yo Soy.
Adoraré.

A Jesús, mi Señor,
resplandor de la gloria de Dios.
A Jesús, mi gran Rey,
alabanza y honra daré.

Aquel que nos amó,
testigo fiel,
exaltaré
al que es principio y fin,
al gran Yo Soy.
Adoraré.

Aquel que nos amó,
testigo fiel,
exaltaré
al que es principio y fin,
al gran Yo Soy.
Adoraré.

A Jesús, mi Señor,
resplandor de la gloria de Dios.
A Jesús, mi gran Rey,
alabanza y honra daré.

A Jesús, mi Señor,
resplandor de la gloria de Dios.
A Jesús, mi gran Rey,
alabanza y honra daré.

Siempre te amaré,
siempre te adoraré,
siempre te cantaré,
siempre te exaltaré.

Al que nos salvó,
al que nos limpió de nuestros pecados,
al único y sabio Dios,
sea toda la alabanza, las riquezas,
el honor y la sabiduría
por los siglos de los siglos.

A Jesús, mi Señor,
resplandor de la gloria de Dios.
A Jesús, mi gran Rey,
alabanza y honra daré.

A Jesús, mi Señor,
resplandor de la gloria de Dios.
A Jesús, mi gran Rey,
alabanza y honra daré.
Alabanza y honra daré.
Alabanza y honra daré.

Oh, aleluya.'
WHERE id = 'a-jesus'
  AND (lyrics IS NULL OR lyrics LIKE 'A Jesús, mi Salvador,%');
