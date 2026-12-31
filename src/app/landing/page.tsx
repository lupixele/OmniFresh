"use client";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import FlowAnimation from "./components/FlowAnimation";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import GetStarted from "./components/GetStarted";
import Footer from "./components/Footer";

export default function LandingPage() {
  const t = useTranslations("landing");
  const router = useRouter();
  return (
    // Follows the active palette (Editions or Classic, light or dark) through the kit tokens; the
    // kit's own ::selection colours apply.
    <div className="relative text-text-main font-sans overflow-x-hidden antialiased">
      <div aria-hidden="true" className="route-backdrop" data-f5-bg="orbits" />
      <div className="relative z-10">
        <Navigation />

        <main>
          {/* Hero with Flow Animation */}
          <div className="relative">
            <HeroSection />
            <div className="flex justify-center pb-20">
              <FlowAnimation />
            </div>
          </div>

          <GetStarted />
          <HowItWorks />
          <Features />

          {/* CTA Section */}
          <section className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-t from-primary/5 to-transparent pointer-events-none"></div>
            <div className="max-w-4xl mx-auto text-center relative z-10">
              <h2 className="text-3xl sm:text-4xl md:text-5xl mb-6 break-words">{t("ctaTitle")}</h2>
              <p className="text-lg sm:text-xl text-text-muted mb-10 max-w-2xl mx-auto break-words">
                {t("ctaDescription")}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => router.push("/dashboard")}
                  className="w-full sm:w-auto h-14 px-10 rounded-lg bg-primary hover:bg-primary-hover text-accent-foreground text-lg transition-all shadow-[0_0_20px_color-mix(in_srgb,var(--color-primary)_50%,transparent)]"
                >
                  {t("startFree")}
                </button>
                <button
                  onClick={() => router.push("/docs")}
                  className="w-full sm:w-auto h-14 px-10 rounded-lg border border-border hover:bg-surface text-text-main text-lg transition-all"
                >
                  {t("readDocumentation")}
                </button>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>

      {/* Global styles for keyframes */}
      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes dash {
          to {
            stroke-dashoffset: -20;
          }
        }
      `}</style>
    </div>
  );
}
