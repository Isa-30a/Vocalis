-- Local-only demo lyrics for "Aquel que nos amó (A Jesús)" by Danilo Montero.
-- Applied by `npm run db:local`, never by `npm run db:seed`.
UPDATE songs
SET lyrics = '[Verso] (x2)
Aquel que nos amó,
testigo fiel,
exaltaré
al que es principio y fin,
al gran Yo Soy.
Adoraré.

[Coro]
A Jesús, mi Señor,
resplandor de la gloria de Dios.
A Jesús, mi gran Rey,
alabanza y honra daré.

[Verso] (repetir x2)
[Coro] (repetir x2)

[Puente]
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

[Coro] (repetir x2)

[Final]
Alabanza y honra daré.
Alabanza y honra daré.
Oh, aleluya.'
WHERE id = 'a-jesus'
  AND (lyrics IS NULL OR lyrics LIKE 'Aquel que nos amó,%');
