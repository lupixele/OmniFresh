// @vitest-environment jsdom
import React from "react";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import EndpointWidget from "@/app/(dashboard)/home/EndpointWidget";
import Button from "@/shared/components/Button";
import DashboardDock, { dockItems } from "@/shared/components/layouts/DashboardDock";
import { copyToClipboard } from "@/shared/utils/clipboard";
import { SIDEBAR_SETTINGS_UPDATED_EVENT } from "@/shared/constants/sidebarVisibility";

vi.mock("next/navigation", () => ({
  usePathname: () => "/dashboard/providers/example",
}));
vi.mock("@/shared/utils/clipboard", () => ({ copyToClipboard: vi.fn() }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Framework5 dashboard", () => {
  it("uses the deployed endpoint and reports copy failures", async () => {
    vi.mocked(copyToClipboard).mockResolvedValueOnce(true).mockResolvedValueOnce(false);
    const view = render(<EndpointWidget />);
    const copy = view.getByRole("button");
    fireEvent.click(copy);
    await view.findByText("Copied!");
    expect(copyToClipboard).toHaveBeenCalledWith(window.location.origin + "/v1");
    fireEvent.click(copy);
    expect(await view.findByRole("alert")).toBeTruthy();
    expect(view.queryByText("Copied!")).toBeNull();
  });

  it("prioritises pins and excludes invalid, duplicate and preset-hidden shortcuts", () => {
    const items = dockItems(
      new Set(["nonexistent", "combos", "api-manager"]),
      ["providers", "combos"],
      ["analytics"]
    );
    expect(items.map((item) => item.id)).toEqual([
      "home",
      "combos",
      "api-manager",
      "settings-general",
    ]);
    expect(dockItems(new Set(["quota", "api-manager", "endpoints"]), [], [])).toHaveLength(5);
  });

  it("marks a provider detail page active and updates on a settings change", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}")));
    const view = render(<DashboardDock />);
    expect(view.container.querySelector('[aria-current="page"]')?.getAttribute("href")).toBe(
      "/dashboard/providers"
    );
    fireEvent(
      window,
      new CustomEvent(SIDEBAR_SETTINGS_UPDATED_EVENT, {
        detail: { hiddenSidebarItems: ["providers"] },
      })
    );
    expect(view.container.querySelector('[href="/dashboard/providers"]')).toBeNull();
  });

  it("ignores stale initial settings response after a newer sidebar settings event", async () => {
    let resolveFetch!: (response: Response) => void;
    vi.stubGlobal(
      "fetch",
      vi.fn().mockReturnValue(
        new Promise<Response>((resolve) => {
          resolveFetch = resolve;
        })
      )
    );
    const view = render(<DashboardDock />);
    expect(view.container.querySelector('[href="/dashboard/providers"]')).toBeTruthy();
    fireEvent(
      window,
      new CustomEvent(SIDEBAR_SETTINGS_UPDATED_EVENT, {
        detail: { hiddenSidebarItems: ["providers"] },
      })
    );
    expect(view.container.querySelector('[href="/dashboard/providers"]')).toBeNull();
    await act(async () => {
      resolveFetch(new Response(JSON.stringify({ hiddenSidebarItems: [] })));
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(view.container.querySelector('[href="/dashboard/providers"]')).toBeNull();
  });

  it("keeps primary action names and the disabled loading state", () => {
    const click = vi.fn();
    const view = render(
      <Button icon="add" onClick={click}>
        Add provider
      </Button>
    );
    const button = view.getByRole("button", { name: "Add provider" });
    expect(button.querySelector(".f5-btn__icon")).toBeTruthy();
    fireEvent.click(button);
    view.rerender(
      <Button icon="add" loading onClick={click}>
        Add provider
      </Button>
    );
    fireEvent.click(button);
    expect(click).toHaveBeenCalledTimes(1);
    expect(button.querySelector(".f5-btn__icon")).toBeNull();
  });
});
