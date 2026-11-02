/**
 * The conversation viewer's text size, in percent of the normal size: the
 * steps the B- and B+ buttons walk through and the setting offers
 * (benefit.chats.textSize).
 */
export const TEXT_SIZES = [90, 100, 115, 130, 150] as const;

export const DEFAULT_TEXT_SIZE = 100;

/** A size from settings.json or from a page: one of the steps, else the default. */
export function cleanTextSize(value: unknown): number {
  const n = typeof value === "string" && value.trim() ? Number(value) : value;
  return typeof n === "number" && (TEXT_SIZES as readonly number[]).includes(n) ? n : DEFAULT_TEXT_SIZE;
}
