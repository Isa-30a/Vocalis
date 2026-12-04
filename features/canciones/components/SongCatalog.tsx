"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { AudioLines, ListFilter, Search, X } from "lucide-react";
import type { Member } from "@features/equipo/types";
import { Avatar } from "@ui/AvatarStack";
import type { Song } from "../types";
import {
  getArtistLabel,
  getArtists,
  getCatalogKeys,
  getDirectors,
  getSongDirectors,
  getSongKey,
  groupSongsByLetter,
  normalizeSearch,
  songHasKeyVariation,
  songMatchesSearch,
  UNKNOWN_ARTIST,
} from "../catalog";
import { SongRow } from "./SongRow";

type SongCatalogProps = {
  songs: Song[];
  members: Member[];
};

export function SongCatalog({ songs, members }: SongCatalogProps) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [directorId, setDirectorId] = useState<string | null>(null);
  const [artist, setArtist] = useState("all");
  const [keyNote, setKeyNote] = useState("all");
  const [onlyVariations, setOnlyVariations] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const memberById = useMemo(
    () => new Map(members.map((member) => [member.id, member])),
    [members],
  );

  const directors = useMemo(
    () => getDirectors(songs, memberById),
    [songs, memberById],
  );
  const artists = useMemo(() => getArtists(songs), [songs]);
  const keys = useMemo(() => getCatalogKeys(songs), [songs]);
  const songDirectors = useMemo(
    () =>
      new Map(
        songs.map((song) => [song.id, getSongDirectors(song, memberById)]),
      ),
    [songs, memberById],
  );

  const activeDirector =
    directors.find((director) => director.id === directorId) ?? null;
  const knownArtistCount = artists.filter(
    (currentArtist) => currentArtist !== UNKNOWN_ARTIST,
  ).length;

  const normalizedQuery = normalizeSearch(deferredQuery);
  const filteredSongs = useMemo(
    () =>
      songs.filter((song) => {
        if (!songMatchesSearch(song, normalizedQuery, memberById)) {
          return false;
        }

        if (artist !== "all" && song.artist !== artist) {
          return false;
        }

        if (
          keyNote !== "all" &&
          getSongKey(song, directorId)?.note !== keyNote
        ) {
          return false;
        }

        if (onlyVariations && !songHasKeyVariation(song, directorId)) {
          return false;
        }

        return true;
      }),
    [
      songs,
      normalizedQuery,
      memberById,
      artist,
      keyNote,
      directorId,
      onlyVariations,
    ],
  );

  const groups = useMemo(
    () => groupSongsByLetter(filteredSongs),
    [filteredSongs],
  );

  const hasFilters =
    query.trim().length > 0 ||
    artist !== "all" ||
    keyNote !== "all" ||
    onlyVariations;

  function clearFilters() {
    setQuery("");
    setDirectorId(null);
    setArtist("all");
    setKeyNote("all");
    setOnlyVariations(false);
    setExpandedId(null);
  }

  function toggleSong(songId: string) {
    setExpandedId((current) => (current === songId ? null : songId));
  }

  return (
    <section aria-labelledby="catalog-title">
      <div className="pt-8 sm:pt-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
          Biblioteca
        </p>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h1
            id="catalog-title"
            className="text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Canciones
          </h1>
          <p className="text-xs text-base-content/55">
            {songs.length} canciones · {knownArtistCount} artistas ·{" "}
            {directors.length} directores
          </p>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-base-content/60 sm:text-base">
          Cada canción con su artista, su tono original y el tono que usa cada
          director.
        </p>
      </div>

      <div className="mt-5 rounded-3xl border border-base-300 bg-base-100 p-4 shadow-sm sm:p-5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-base-content/40"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar canción o artista"
            aria-label="Buscar canción, artista o director"
            autoComplete="off"
            spellCheck={false}
            className="h-11 w-full rounded-2xl border border-base-300 bg-base-200 pl-10 pr-10 text-base text-base-content placeholder:text-base-content/40 focus:border-primary focus:bg-base-100 [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Limpiar búsqueda"
              className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-base-content/45 transition hover:bg-base-200 hover:text-base-content"
            >
              <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-base-content/45">
          Comparar con
        </p>

        <div className="relative mt-1.5">
          <div
            role="group"
            aria-label="Comparar el tono original con un director"
            className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <button
              type="button"
              aria-pressed={directorId === null}
              onClick={() => setDirectorId(null)}
              className={[
                "inline-flex h-10 shrink-0 items-center rounded-full border px-3 text-xs font-semibold transition",
                directorId === null
                  ? "border-primary bg-primary text-primary-content"
                  : "border-base-300 bg-base-100 text-base-content/60 hover:border-primary/40 hover:text-base-content",
              ].join(" ")}
            >
              Original
            </button>

            {directors.map((director) => {
              const active = director.id === directorId;

              return (
                <button
                  key={director.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDirectorId(active ? null : director.id)}
                  title={`Ver las canciones con el tono de ${director.name}`}
                  className={[
                    "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-2.5 text-xs font-semibold transition",
                    active
                      ? "border-primary bg-primary text-primary-content"
                      : "border-base-300 bg-base-100 text-base-content/60 hover:border-primary/40 hover:text-base-content",
                  ].join(" ")}
                >
                  <Avatar member={director} size="xs" />
                  {director.name.split(" ")[0]}
                </button>
              );
            })}
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-base-100 to-transparent sm:hidden"
          />
        </div>

        <p className="mt-1.5 text-[11px] text-base-content/55">
          {activeDirector ? (
            <>
              Comparando el tono original con el de {activeDirector.name}.{" "}
              <button
                type="button"
                onClick={() => setDirectorId(null)}
                className="font-semibold text-primary hover:underline hover:underline-offset-2"
              >
                Volver al original
              </button>
            </>
          ) : (
            "Tono original de cada canción. Elige un director para comparar."
          )}
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <label className="sr-only" htmlFor="catalog-artist">
            Filtrar por artista
          </label>
          <select
            id="catalog-artist"
            value={artist}
            onChange={(event) => setArtist(event.target.value)}
            className="col-span-2 h-11 w-full max-w-full rounded-full border border-base-300 bg-base-100 px-3 pr-8 text-sm font-medium text-base-content/70 focus:border-primary sm:col-span-1 sm:w-auto"
          >
            <option value="all">Todos los artistas</option>
            {artists.map((currentArtist) => (
              <option key={currentArtist} value={currentArtist}>
                {getArtistLabel(currentArtist)}
              </option>
            ))}
          </select>

          <label className="sr-only" htmlFor="catalog-key">
            Filtrar por tono
          </label>
          <select
            id="catalog-key"
            value={keyNote}
            onChange={(event) => setKeyNote(event.target.value)}
            className="h-11 w-full max-w-full rounded-full border border-base-300 bg-base-100 px-2.5 pr-6 text-sm font-medium text-base-content/70 focus:border-primary sm:w-auto sm:px-3 sm:pr-8"
          >
            <option value="all">Todos los tonos</option>
            {keys.map((key) => (
              <option key={key.note} value={key.note}>
                {key.note} ({key.symbol})
              </option>
            ))}
          </select>

          <button
            type="button"
            aria-pressed={onlyVariations}
            aria-label={
              activeDirector
                ? `Mostrar solo canciones donde ${activeDirector.name} cambia el tono`
                : "Mostrar solo canciones con cambios de tono"
            }
            title={
              activeDirector
                ? `Solo canciones donde ${activeDirector.name} cambia el tono`
                : "Solo canciones donde algún director cambia el tono"
            }
            onClick={() => setOnlyVariations((current) => !current)}
            className={[
              "inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border px-4 text-sm font-semibold transition sm:w-auto",
              onlyVariations
                ? "border-primary bg-primary/10 text-primary"
                : "border-base-300 bg-base-100 text-base-content/60 hover:border-primary/40 hover:text-base-content",
            ].join(" ")}
          >
            <AudioLines
              className="h-4 w-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            Cambia tono
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <p aria-live="polite" className="text-xs text-base-content/55">
            {hasFilters
              ? `${filteredSongs.length} de ${songs.length} canciones`
              : `${songs.length} canciones`}
          </p>
          {hasFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex min-h-9 items-center gap-1 px-1 text-xs font-semibold text-primary transition hover:text-secondary"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              Limpiar filtros
            </button>
          ) : null}
        </div>
      </div>

      {filteredSongs.length === 0 ? (
        <div className="mt-5 rounded-3xl border border-dashed border-base-300 bg-base-100/70 px-6 py-12 text-center">
          <ListFilter
            className="mx-auto h-8 w-8 text-base-content/30"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-semibold">No encontramos canciones</p>
          <p className="mt-1 text-xs text-base-content/55">
            Prueba con otro título, artista, director o tono.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="btn btn-primary mt-4 rounded-full"
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {groups.map(({ letter, songs: groupSongs }) => (
            <section
              key={letter}
              aria-labelledby={`catalog-letter-${letter}`}
            >
              <h2
                id={`catalog-letter-${letter}`}
                className="sticky top-0 z-10 flex items-center justify-between bg-base-200 px-1 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-base-content/45"
              >
                <span>{letter}</span>
                <span className="font-mono text-[10px] font-normal normal-case tracking-normal text-base-content/45">
                  {groupSongs.length}
                </span>
              </h2>
              <ul className="mt-1 overflow-hidden rounded-3xl border border-base-300 bg-base-100 shadow-sm">
                {groupSongs.map((song) => (
                  <SongRow
                    key={song.id}
                    song={song}
                    directors={songDirectors.get(song.id) ?? []}
                    activeDirector={activeDirector}
                    expanded={expandedId === song.id}
                    onToggle={() => toggleSong(song.id)}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </section>
  );
}
