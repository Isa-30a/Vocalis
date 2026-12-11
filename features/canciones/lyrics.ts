export type LyricSectionBlock = {
  kind: "section";
  id: string;
  label: string;
  repeat: number;
  lines: string[];
};

export type LyricReferenceBlock = {
  kind: "reference";
  label: string;
  repeat: number;
  targetId: string | null;
};

export type LyricTextBlock = {
  kind: "text";
  lines: string[];
};

export type LyricBlock =
  | LyricSectionBlock
  | LyricReferenceBlock
  | LyricTextBlock;

type SectionHeader = {
  label: string;
  mode: "section" | "reference";
  repeat: number;
};

function normalizeLabel(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function parseRepeatCount(value: string | undefined): number {
  if (!value) {
    return 1;
  }

  const parsed = Number.parseInt(value, 10);

  return Number.isFinite(parsed) && parsed > 1 ? parsed : 1;
}

function parseMarker(
  raw: string,
): Pick<SectionHeader, "mode" | "repeat"> | null {
  const normalized = raw
    .replace(/[()]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

  if (!normalized) {
    return { mode: "section", repeat: 1 };
  }

  const referenceMatch = normalized.match(
    /^(?:repetir|repite)(?:\s+(?:x(\d+)|(\d+)x))?$/,
  );

  if (referenceMatch) {
    return {
      mode: "reference",
      repeat: parseRepeatCount(referenceMatch[1] ?? referenceMatch[2]),
    };
  }

  const repeatMatch = normalized.match(/^(?:x(\d+)|(\d+)x)$/);

  if (repeatMatch) {
    return {
      mode: "section",
      repeat: parseRepeatCount(repeatMatch[1] ?? repeatMatch[2]),
    };
  }

  return null;
}

function parseHeader(line: string): SectionHeader | null {
  const match = line.trim().match(/^\[([^\]]+)\](.*)$/);

  if (!match) {
    return null;
  }

  const label = match[1].trim();

  if (!label) {
    return null;
  }

  const marker = parseMarker(match[2]);

  return marker ? { label, ...marker } : null;
}

function trimBlankLines(lines: string[]): string[] {
  let start = 0;
  let end = lines.length;

  while (start < end && lines[start].trim() === "") {
    start += 1;
  }

  while (end > start && lines[end - 1].trim() === "") {
    end -= 1;
  }

  return lines.slice(start, end);
}

export function parseLyrics(lyrics: string): LyricBlock[] {
  const lines = lyrics.replace(/\r\n/g, "\n").split("\n");
  const blocks: LyricBlock[] = [];
  const lastSectionByLabel = new Map<string, string>();
  let pendingText: string[] = [];
  let sectionIndex = 0;

  function flushText() {
    const textLines = trimBlankLines(pendingText);

    if (textLines.length > 0) {
      blocks.push({ kind: "text", lines: textLines });
    }

    pendingText = [];
  }

  for (let index = 0; index < lines.length; index += 1) {
    const header = parseHeader(lines[index]);

    if (!header) {
      pendingText.push(lines[index]);
      continue;
    }

    flushText();

    const content: string[] = [];
    let nextIndex = index + 1;

    while (nextIndex < lines.length && !parseHeader(lines[nextIndex])) {
      content.push(lines[nextIndex]);
      nextIndex += 1;
    }

    const sectionLines = trimBlankLines(content);
    const labelKey = normalizeLabel(header.label);
    const targetId = lastSectionByLabel.get(labelKey) ?? null;

    if (sectionLines.length === 0) {
      blocks.push({
        kind: "reference",
        label: header.label,
        repeat: header.repeat,
        targetId,
      });
    } else {
      const id = `lyrics-section-${sectionIndex}`;
      sectionIndex += 1;
      blocks.push({
        kind: "section",
        id,
        label: header.label,
        repeat: header.repeat,
        lines: sectionLines,
      });
      lastSectionByLabel.set(labelKey, id);
    }

    index = nextIndex - 1;
  }

  flushText();

  return blocks;
}
