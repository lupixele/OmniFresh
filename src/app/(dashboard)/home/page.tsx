import path from "node:path";
import { getMachineId } from "@/shared/utils/machine";
import { resolveDataDir } from "@/lib/dataPaths";
import { loadHomeSettings } from "./loadHomeSettings";
import HomePageClient from "../dashboard/HomePageClient";
import BootstrapBanner from "../dashboard/BootstrapBanner";
import KimiSponsorBanner from "../dashboard/KimiSponsorBanner";
import CheaperInferenceSponsorBanner from "../dashboard/CheaperInferenceSponsorBanner";
import VscodeCopilotBanner from "../dashboard/VscodeCopilotBanner";
import NewsBanner from "../dashboard/NewsBanner";
import FirstRunReadinessCard from "../dashboard/FirstRunReadinessCard";
import HomePageHeader from "./HomePageHeader";
import ApiKeyBanBanner from "./ApiKeyBanBanner";
import EndpointWidget from "./EndpointWidget";
import HomeSystemMetricsCards from "./HomeSystemMetricsCards";
import UnpricedUsageBanner from "../dashboard/UnpricedUsageBanner";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Settings failures degrade to defaults here (display-only) — see loadHomeSettings (#14060).
  const [settings, machineId] = await Promise.all([loadHomeSettings(), getMachineId()]);
  const isBootstrapped = process.env.OMNIROUTE_BOOTSTRAPPED === "true";
  return (
    <>
      <HomePageHeader />
      <div className="route-overview">
        <EndpointWidget />
        <HomeSystemMetricsCards />
      </div>
      {isBootstrapped && (
        <BootstrapBanner serverEnvPath={path.join(resolveDataDir(), "server.env")} />
      )}
      <FirstRunReadinessCard setupComplete={Boolean(settings.setupComplete)} />
      <ApiKeyBanBanner />
      <UnpricedUsageBanner />
      <HomePageClient machineId={machineId} />
      <aside className="route-notices">
        <NewsBanner />
        <KimiSponsorBanner />
        <CheaperInferenceSponsorBanner />
        <VscodeCopilotBanner />
      </aside>
    </>
  );
}
