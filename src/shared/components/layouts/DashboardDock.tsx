"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  getSectionItems,
  HIDDEN_SIDEBAR_ITEMS_SETTING_KEY,
  HIDDEN_SIDEBAR_SECTIONS_SETTING_KEY,
  normalizeHiddenSidebarItems,
  normalizeHiddenSidebarSections,
  SIDEBAR_SECTIONS,
  SIDEBAR_SETTINGS_UPDATED_EVENT,
} from "@/shared/constants/sidebarVisibility";
import { usePinnedSidebarItems } from "@/shared/hooks/usePinnedSidebarItems";
import { getActiveSidebarHref } from "@/shared/utils/sidebarRouteMatch";

// Use the same route catalog and visibility rules as the full menu. Private,
// external and feature-gated destinations stay in the menu that resolves them.
const destinations = SIDEBAR_SECTIONS.filter((section) => section.visibility !== "debug").flatMap(
  (section) =>
    getSectionItems(section)
      .filter((item) => !item.external && !item.featureFlagKey && item.href.startsWith("/"))
      .map((item) => ({ ...item, section: section.id }))
);
const defaults = ["providers", "combos", "analytics", "settings-general"];

export function dockItems(
  pins: ReadonlySet<string>,
  hidden: readonly string[],
  sections: readonly string[]
) {
  const ids = new Set(["home", ...pins, ...defaults]);
  return Array.from(ids)
    .flatMap((id) => {
      const item = destinations.find((entry) => entry.id === id);
      if (!item || (!pins.has(id) && (hidden.includes(id) || sections.includes(item.section))))
        return [];
      return [item];
    })
    .slice(0, 5);
}

export default function DashboardDock() {
  const t = useTranslations("sidebar");
  const pathname = usePathname();
  const { pinnedItems } = usePinnedSidebarItems();
  const [hidden, setHidden] = useState<string[]>([]);
  const [sections, setSections] = useState<string[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    const updatedByEvent = new Set<string>();
    function apply(settings: Record<string, unknown>, fromEvent: boolean) {
      if (
        HIDDEN_SIDEBAR_ITEMS_SETTING_KEY in settings &&
        (fromEvent || !updatedByEvent.has(HIDDEN_SIDEBAR_ITEMS_SETTING_KEY))
      ) {
        if (fromEvent) updatedByEvent.add(HIDDEN_SIDEBAR_ITEMS_SETTING_KEY);
        setHidden(normalizeHiddenSidebarItems(settings[HIDDEN_SIDEBAR_ITEMS_SETTING_KEY]));
      }
      if (
        HIDDEN_SIDEBAR_SECTIONS_SETTING_KEY in settings &&
        (fromEvent || !updatedByEvent.has(HIDDEN_SIDEBAR_SECTIONS_SETTING_KEY))
      ) {
        if (fromEvent) updatedByEvent.add(HIDDEN_SIDEBAR_SECTIONS_SETTING_KEY);
        setSections(normalizeHiddenSidebarSections(settings[HIDDEN_SIDEBAR_SECTIONS_SETTING_KEY]));
      }
    }
    const update = (event: Event) => apply((event as CustomEvent).detail ?? {}, true);
    window.addEventListener(SIDEBAR_SETTINGS_UPDATED_EVENT, update);
    fetch("/api/settings", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : {}))
      .then((settings) => apply(settings ?? {}, false))
      .catch(() => {
        /* Keep the default shortcuts while settings are unavailable. */
      });
    return () => {
      controller.abort();
      window.removeEventListener(SIDEBAR_SETTINGS_UPDATED_EVENT, update);
    };
  }, []);

  const items = dockItems(pinnedItems, hidden, sections);
  const current = getActiveSidebarHref(pathname, items);
  if (!items.length) return null;

  return (
    <nav className="f5-navbar route-dock" aria-label={t("mainNavigation")}>
      {items.map((item) => {
        const label =
          item.id === "settings-general"
            ? t("settings")
            : t.has(item.i18nKey)
              ? t(item.i18nKey)
              : (item.labelFallback ?? item.id);
        const active =
          current === item.href ||
          (item.id === "settings-general" &&
            pathname?.startsWith("/dashboard/settings/") &&
            !current);
        return (
          <Link
            key={item.id}
            href={item.href}
            prefetch={false}
            className="f5-navbar__item"
            aria-label={label}
            aria-current={active ? "page" : undefined}
          >
            <span className="f5-navbar__label" aria-hidden="true">
              {label}
            </span>
            <span className="f5-icon" aria-hidden="true">
              {item.id === "settings-general" ? "settings" : item.icon}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
