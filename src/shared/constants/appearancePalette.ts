/**
 * Appearance palettes (Settings → Appearance → Color palette).
 *
 * The original palette identifiers are retained for stored preferences.
 * framework5.css maps Editions to Framework5 orange and Classic to lime.
 * The absence of data-ci-appearance selects Classic.
 *
 * The choice is persisted next to the theme in the `theme` store (src/store/themeStore.ts) and
 * applied before paint by THEME_BOOT_SCRIPT (src/shared/utils/themeBootScript.ts). The server
 * renders the default attribute on `<html>` (src/app/layout.tsx), so a page without JS, or a
 * visitor with nothing stored, already gets Editions.
 */

export const APPEARANCE_PALETTES = ["editions", "classic"] as const;

export type AppearancePalette = (typeof APPEARANCE_PALETTES)[number];

export const DEFAULT_APPEARANCE_PALETTE: AppearancePalette = "editions";

/** The kit's opt-in attribute and the value that selects Editions. */
export const APPEARANCE_ATTRIBUTE = "data-ci-appearance";
export const EDITIONS_APPEARANCE_VALUE = "editions";

export function isAppearancePalette(value: unknown): value is AppearancePalette {
  return typeof value === "string" && (APPEARANCE_PALETTES as readonly string[]).includes(value);
}

/** Anything that is not an explicit, known choice resolves to the default (Editions). */
export function normalizeAppearancePalette(value: unknown): AppearancePalette {
  return isAppearancePalette(value) ? value : DEFAULT_APPEARANCE_PALETTE;
}
