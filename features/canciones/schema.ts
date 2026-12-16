import { z } from "zod";
import {
  getKeySymbol,
  parseDateInput,
  parseSongDurationInput,
  UNKNOWN_ARTIST,
} from "./catalog";
import { KEY_MODES } from "./types";

const titleSchema = z
  .string()
  .trim()
  .min(1, "El título es obligatorio.")
  .max(200, "El título no puede superar 200 caracteres.");

const artistSchema = z
  .string()
  .trim()
  .max(200, "El artista no puede superar 200 caracteres.")
  .transform((value) => value || UNKNOWN_ARTIST);

const durationSchema = z
  .string()
  .trim()
  .refine((value) => parseSongDurationInput(value) !== null, {
    message: "Usa el formato m:ss, por ejemplo 4:30.",
  })
  .transform((value) => parseSongDurationInput(value) ?? 0);

const keyNoteSchema = z
  .string()
  .trim()
  .refine((value) => value === "" || getKeySymbol(value) !== null, {
    message: "Selecciona un tono válido.",
  })
  .transform((value) => value || null);

const keyModeSchema = z.enum(KEY_MODES);

const lyricsSchema = z
  .string()
  .trim()
  .max(50_000, "La letra es demasiado larga.")
  .transform((value) => value || null);

const lastSungDateSchema = z
  .string()
  .trim()
  .refine((value) => parseDateInput(value).valid, {
    message: "La fecha no es válida.",
  })
  .transform((value) => {
    const parsed = parseDateInput(value);

    return parsed.valid ? parsed.timestamp : null;
  });

export const songFormSchema = z
  .object({
    title: titleSchema,
    artist: artistSchema,
    duration: durationSchema,
    originalKeyNote: keyNoteSchema,
    originalKeyMode: keyModeSchema,
    hasHomeVersion: z.boolean(),
    lyrics: lyricsSchema,
    lastSungDate: lastSungDateSchema,
  })
  .transform((data) => {
    const originalKeySymbol = data.originalKeyNote
      ? getKeySymbol(data.originalKeyNote)
      : null;

    return {
      title: data.title,
      artist: data.artist,
      durationSeconds: data.duration,
      originalKeyNote: data.originalKeyNote,
      originalKeySymbol,
      originalKeyMode: data.originalKeyNote ? data.originalKeyMode : null,
      hasHomeVersion: data.hasHomeVersion,
      lyrics: data.lyrics,
      lastSungOverrideAt: data.lastSungDate,
    };
  });
