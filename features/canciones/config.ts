const DEFAULT_CHURCH_YOUTUBE_URL =
  "https://www.youtube.com/@centrocristianonuevavida9723";

export const CHURCH_YOUTUBE_URL =
  process.env.CHURCH_YOUTUBE_URL?.trim() || DEFAULT_CHURCH_YOUTUBE_URL;
