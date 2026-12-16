"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import type { ZodError } from "zod";
import { getDb } from "@/db";
import { songEditLog, songs } from "@/db/schema";
import { songFormSchema } from "./schema";
import { getSessionUser } from "@/lib/session";
import { getDisplayName } from "@/lib/user";
import type { FormActionState } from "./form-state";
import { getSongDetail } from "./queries";

// FormData.get returns string | File | null; text inputs only accept strings.
function readFormText(formData: FormData, name: string): string {
  const value = formData.get(name);

  return typeof value === "string" ? value : "";
}

function result(
  state: Omit<FormActionState, "responseId">,
): FormActionState {
  return { ...state, responseId: crypto.randomUUID() };
}

function toFieldErrors(error: ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};

  for (const issue of error.issues) {
    const field = issue.path[0];

    if (typeof field === "string" && !fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
  }

  return fieldErrors;
}

export async function updateSongAction(
  songId: string,
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  const user = await getSessionUser();

  if (!user) {
    return result({
      status: "error",
      message: "Tu sesión expiró. Vuelve a iniciar sesión.",
    });
  }

  const song = await getSongDetail(songId);

  if (!song) {
    return result({
      status: "error",
      message: "La canción ya no existe.",
    });
  }

  const parsed = songFormSchema.safeParse({
    title: readFormText(formData, "title"),
    artist: readFormText(formData, "artist"),
    duration: readFormText(formData, "duration"),
    originalKeyNote: readFormText(formData, "originalKeyNote"),
    originalKeyMode: readFormText(formData, "originalKeyMode") || "major",
    hasHomeVersion: formData.get("hasHomeVersion") === "on",
    lyrics: readFormText(formData, "lyrics"),
    lastSungDate: readFormText(formData, "lastSungDate"),
  });

  if (!parsed.success) {
    return result({
      status: "error",
      message: "Revisa los campos marcados.",
      fieldErrors: toFieldErrors(parsed.error),
    });
  }

  const data = parsed.data;
  const changedFields: string[] = [];

  if (data.title !== song.title) {
    changedFields.push("title");
  }

  if (data.artist !== song.artist) {
    changedFields.push("artist");
  }

  if (data.durationSeconds !== song.durationSeconds) {
    changedFields.push("duration");
  }

  if (
    data.originalKeyNote !== (song.originalKey?.note ?? null) ||
    data.originalKeySymbol !== (song.originalKey?.symbol ?? null) ||
    data.originalKeyMode !== (song.originalKey?.mode ?? null)
  ) {
    changedFields.push("originalKey");
  }

  if (data.hasHomeVersion !== song.hasHomeVersion) {
    changedFields.push("hasHomeVersion");
  }

  if (data.lyrics !== song.lyrics) {
    changedFields.push("lyrics");
  }

  if (data.lastSungOverrideAt !== song.lastSungOverrideAt) {
    changedFields.push("lastSungOverrideAt");
  }

  if (changedFields.length === 0) {
    return result({
      status: "info",
      message: "No hay cambios para guardar.",
    });
  }

  const db = getDb();
  const updatedAt = new Date();

  try {
    await db.batch([
      db
        .update(songs)
        .set({
          title: data.title,
          artist: data.artist,
          durationSeconds: data.durationSeconds,
          originalKeyNote: data.originalKeyNote,
          originalKeySymbol: data.originalKeySymbol,
          originalKeyMode: data.originalKeyMode,
          hasHomeVersion: data.hasHomeVersion,
          lyrics: data.lyrics,
          lastSungOverrideAt:
            data.lastSungOverrideAt === null
              ? null
              : new Date(data.lastSungOverrideAt),
          updatedAt,
        })
        .where(eq(songs.id, songId)),
      db.insert(songEditLog).values({
        songId,
        actorId: user.id ?? null,
        actorName: getDisplayName(user),
        actorEmail: user.email?.trim() || null,
        action: "song.updated",
        details: JSON.stringify({ fields: changedFields }),
      }),
    ]);
  } catch {
    return result({
      status: "error",
      message: "No se pudieron guardar los cambios. Inténtalo de nuevo.",
    });
  }

  revalidatePath(`/dashboard/canciones/${songId}`);
  revalidatePath("/dashboard/canciones");
  redirect(`/dashboard/canciones/${songId}?saved=1`);
}
