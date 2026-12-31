import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@omniroute/ui-kit/page-header";
import { APP_CONFIG } from "@/shared/constants/appConfig";

/**
 * Title of /home: the same title and description the shell top bar shows for the route. The
 * shell title is hidden below 1024 px, so without this the page had no heading there.
 */
export default async function HomePageHeader() {
  const [tSidebar, tHeader] = await Promise.all([
    getTranslations("sidebar"),
    getTranslations("header"),
  ]);
  return (
    <div className="route-home-title">
      <p className="route-kicker">OmniRoute &nbsp; / &nbsp; v{APP_CONFIG.version}</p>
      <PageHeader
        compact
        className="mb-6"
        actions={
          <div className="f5-btn-group">
            <Link href="/dashboard/api-manager" prefetch={false} className="f5-btn">
              <span className="f5-btn__icon">
                <span className="f5-icon" aria-hidden="true">
                  key
                </span>
              </span>
              <span className="f5-btn__label">{tSidebar("apiManager")}</span>
            </Link>
            <Link href="/dashboard/providers" prefetch={false} className="f5-btn f5-btn--primary">
              <span className="f5-btn__icon">
                <span className="f5-icon" aria-hidden="true">
                  dns
                </span>
              </span>
              <span className="f5-btn__label">{tSidebar("providers")}</span>
            </Link>
          </div>
        }
        title={tSidebar("home")}
        description={tHeader("homeDescription")}
      />
    </div>
  );
}
