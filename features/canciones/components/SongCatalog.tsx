"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { ListFilter, Search, X } from "lucide-react";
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

        return true;
      }),
    [songs, normalizedQuery, memberById, artist, keyNote, directorId],
  );

  const groups = useMemo(
    () => groupSongsByLetter(filteredSongs),
    [filteredSongs],
  );

  const hasFilters =
    query.trim().length > 0 || artist !== "all" || keyNote !== "all";

  function clearFilters() {
    setQuery("");
    setDirectorId(null);
    setArtist("all");
    setKeyNote("all");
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

      <div className="card mt-5 border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body gap-0 p-4 sm:p-5">
          <label className="input flex h-11 w-full items-center gap-2 rounded-2xl border-base-300 bg-base-200 px-3">
            <Search
              className="h-4 w-4 opacity-50"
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
              className="grow bg-transparent text-base focus:outline-none [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Limpiar búsqueda"
                className="btn btn-ghost btn-xs btn-circle"
              >
                <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            ) : null}
          </label>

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
                "btn btn-sm h-10 min-h-10 shrink-0 rounded-full",
                directorId === null
                  ? "btn-primary"
                  : "border-base-300 bg-base-100 text-base-content/60 hover:border-base-content/20 hover:bg-base-200",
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
                    "btn btn-sm h-10 min-h-10 shrink-0 gap-1.5 rounded-full px-2.5",
                    active
                      ? "btn-primary"
                      : "border-base-300 bg-base-100 text-base-content/60 hover:border-base-content/20 hover:bg-base-200",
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
                className="link link-primary font-semibold"
              >
                Volver al original
              </button>
            </>
          ) : (
            "Tono original de cada canción. Elige un director para comparar."
          )}
        </p>

        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          <label className="sr-only" htmlFor="catalog-artist">
            Filtrar por artista
          </label>
          <select
            id="catalog-artist"
            value={artist}
            onChange={(event) => setArtist(event.target.value)}
            className="select h-11 w-full rounded-full border-base-300 bg-base-100 text-sm font-medium sm:w-auto"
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
            className="select h-11 w-full rounded-full border-base-300 bg-base-100 text-sm font-medium sm:w-auto"
          >
            <option value="all">Todos los tonos</option>
            {keys.map((key) => (
              <option key={key.note} value={key.note}>
                {key.note} ({key.symbol})
              </option>
            ))}
          </select>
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
              className="btn btn-ghost btn-sm gap-1 px-2 text-primary"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              Limpiar filtros
            </button>
          ) : null}
        </div>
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
              <div className="card mt-1 overflow-hidden border border-base-300 bg-base-100 shadow-sm">
                <ul>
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
              </div>
            </section>
          ))}
        </div>
      )}
    </section>
  );
}
