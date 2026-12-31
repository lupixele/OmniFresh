"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { withBasePath } from "@/shared/utils/basePath";
import { copyToClipboard } from "@/shared/utils/clipboard";

const subscribe = () => () => {};
const localPath = () => withBasePath("/v1");
const endpoint = () => window.location.origin + localPath();

// An abstract fan of routes. No diagram labels or artificial traffic data.
function RouteLines() {
  return (
    <svg
      className="route-lines"
      aria-hidden="true"
      viewBox="0 0 520 100"
      preserveAspectRatio="none"
      fill="none"
    >
      {Array.from({ length: 13 }, (_, i) => {
        const y = 2 + i * 8;
        const focus = i === 4;
        return (
          <path
            key={i}
            d={`M-5 ${y} H60 C140 ${y} 155 50 235 50 S375 ${y} 462 ${y} H525`}
            stroke={focus ? "var(--f5-accent)" : "currentColor"}
            strokeWidth={focus ? 2.5 : 1.25}
            opacity={focus ? 1 : 0.34}
          />
        );
      })}
      {[64, 235, 462].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={i === 1 ? 50 : 34}
          r={i === 1 ? 9 : 5}
          fill="var(--f5-accent)"
          stroke="var(--f5-surface-inset)"
          strokeWidth={3}
        />
      ))}
    </svg>
  );
}

export default function EndpointWidget() {
  const t = useTranslations("common");
  const ts = useTranslations("sidebar");
  const url = useSyncExternalStore(subscribe, endpoint, localPath);
  const [copied, setCopied] = useState<boolean | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    const success = await copyToClipboard(url);
    clearTimeout(timer.current);
    setCopied(success);
    timer.current = setTimeout(() => setCopied(null), 3000);
  }
  return (
    <article className="f5-widget">
      <div className="f5-widget__body route-endpoint">
        <div className="flex items-center justify-between gap-3">
          <h2 className="route-endpoint-title">{t("yourEndpoint")}</h2>
          <Link
            href="/dashboard/endpoint"
            className="f5-btn f5-btn--icon f5-btn--sm"
            aria-label={ts("endpoints")}
            title={ts("endpoints")}
            prefetch={false}
          >
            <span aria-hidden="true" className="f5-icon">
              north_east
            </span>
          </Link>
        </div>
        <RouteLines />
        <div className="route-address">
          <code dir="ltr">{url}</code>
          <button type="button" className="f5-btn f5-btn--sm" onClick={copy}>
            <span className="f5-btn__icon">
              <span aria-hidden="true" className="f5-icon">
                {copied ? "check" : "content_copy"}
              </span>
            </span>
            <span className="f5-btn__label" aria-live="polite">
              {copied ? t("copied") : t("copy")}
            </span>
          </button>
        </div>
        {copied === false && (
          <p role="alert" className="text-error text-sm">
            {t("codeCopyErrorRetry")}
          </p>
        )}
      </div>
    </article>
  );
}
