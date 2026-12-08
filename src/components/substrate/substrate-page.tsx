import type { Locale, PortalDictionary } from "@/modules/locale-dictionary";
import { ArchitectureSection } from "./architecture-section";
import { SubstrateClosing } from "./closing";
import { SubstrateHero } from "./hero";
import { McpExplorer } from "./mcp-explorer";
import { ScreenshotGallery } from "./screenshot-gallery";
import { TraceExplorer } from "./trace-explorer";

export function SubstratePage({
  dict,
  locale,
}: {
  readonly dict: PortalDictionary;
  readonly locale: Locale;
}) {
  return (
    <>
      <SubstrateHero dict={dict} />
      <ArchitectureSection architecture={dict.substrate.architecture} />
      <McpExplorer mcp={dict.substrate.mcp} locale={locale} />
      <TraceExplorer trajectoryDict={dict.substrate.trajectory} locale={locale} />
      <ScreenshotGallery
        gallery={dict.substrate.gallery}
        common={dict.common}
      />
      <SubstrateClosing closing={dict.substrate.closing} />
    </>
  );
}
