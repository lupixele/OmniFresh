"use client";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import Icon from "@/shared/components/Icon";

export default function HeroSection() {
  const t = useTranslations("landing");
  const router = useRouter();

  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
      <div className="relative z-10 max-w-4xl w-full text-center flex flex-col items-center gap-8">
        {/* Version badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/50 px-3 py-1 text-xs font-medium text-primary">
          <span className="flex h-2 w-2 rounded-full bg-[var(--ci-color-accent-ink)] animate-pulse"></span>
          {t("versionLive")}
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl break-words">
          {t("oneEndpoint")} <br />
          <span className="text-primary">{t("allProviders")}</span>
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto font-light break-words">
          {t("heroDescription")}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 w-full">
          <button
            onClick={() => router.push("/dashboard")}
            className="f5-btn f5-btn--primary f5-btn--lg"
          >
            <span className="f5-btn__icon">
              <Icon name="rocket_launch" size={20} />
            </span>
            <span className="f5-btn__label">{t("getStarted")}</span>
          </button>
          <a
            href="https://github.com/cheaper-inference/OmniRoute"
            target="_blank"
            rel="noopener noreferrer"
            className="f5-btn f5-btn--lg"
          >
            <span className="f5-btn__icon">
              <Icon name="code" size={20} />
            </span>
            <span className="f5-btn__label">{t("viewOnGithub")}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
