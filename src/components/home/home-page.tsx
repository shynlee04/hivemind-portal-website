import type { Locale, PortalDictionary } from "@/modules/locale-dictionary";
import { ComplianceSection } from "./compliance-section";
import { HomeHero } from "./hero";
import { InfographicShowcase } from "./infographic-showcase";
import { InstallConfigurator } from "./install-configurator";
import { HomeLedger } from "./ledger";
import { OrchestrationExplorer } from "./orchestration-explorer";
import { SubstratePreview } from "./substrate-preview";

export function HomePage({
  dict,
  locale,
}: {
  readonly dict: PortalDictionary;
  readonly locale: Locale;
}) {
  return (
    <>
      <HomeHero dict={dict} locale={locale} />
      <ComplianceSection compliance={dict.home.compliance} />
      <OrchestrationExplorer orchestration={dict.home.orchestration} />
      <InfographicShowcase
        infographics={dict.home.infographics}
        common={dict.common}
      />
      <SubstratePreview
        substratePreview={dict.home.substratePreview}
        common={dict.common}
        locale={locale}
      />
      <InstallConfigurator install={dict.home.install} common={dict.common} />
      <HomeLedger dict={dict} />
    </>
  );
}
