import { ciTokens } from "@omniroute/ui-kit/tokens";
import type { AppearancePalette } from "@/shared/constants/appearancePalette";

// Mirror --f5-bg from the local Framework5 tokens. The light theme keeps
// the original palette-specific canvas. See pwa-theme-colors.test.ts.
const FRAMEWORK5_BACKGROUND = "#0f0f11";
export const EDITIONS_PAGE_BACKGROUND = {
  light: "#f3f1e9",
  dark: FRAMEWORK5_BACKGROUND,
} as const;

export const CLASSIC_PAGE_BACKGROUND = {
  light: ciTokens.color.neutral[25],
  dark: FRAMEWORK5_BACKGROUND,
} as const;

/** Browser-chrome colour (live `theme-color`) per palette and light/dark mode. */
export const PAGE_BACKGROUND_BY_PALETTE: Record<
  AppearancePalette,
  { readonly light: string; readonly dark: string }
> = {
  editions: EDITIONS_PAGE_BACKGROUND,
  classic: CLASSIC_PAGE_BACKGROUND,
};

/**
 * Server-rendered browser-chrome / PWA colours (viewport `theme-color`, web manifest). Metadata
 * can't read the visitor's stored palette (it lives in localStorage), so they are the default
 * palette (Editions); the live `theme-color` is then switched to the stored palette by
 * THEME_BOOT_SCRIPT before paint and by the theme store afterwards (src/shared/utils/themeColorMeta.ts).
 * The installed-PWA manifest stays Editions: it is fetched once per install, without the preference.
 */
export const PWA_THEME_COLORS = EDITIONS_PAGE_BACKGROUND;
