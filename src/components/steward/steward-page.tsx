import type { Locale, PortalDictionary } from "@/modules/locale-dictionary";
import { StewardClosing } from "./closing";
import { CommandConsole } from "./command-console";
import { StewardConfig } from "./config-section";
import { HarnessMatrix } from "./harness-matrix";
import { StewardHero } from "./hero";
import { PermissionMediator } from "./permission-mediator";
import { StewardV080Showcase } from "./steward-showcase";

export function StewardPage({
  dict,
  locale,
}: {
  readonly dict: PortalDictionary;
  readonly locale: Locale;
}) {
  return (
    <>
      <StewardHero dict={dict} />
      <StewardV080Showcase showcase={dict.steward.showcase} common={dict.common} />
      <HarnessMatrix matrix={dict.steward.matrix} />
      <PermissionMediator security={dict.steward.security} />
      <CommandConsole dict={dict} locale={locale} />
      <StewardConfig config={dict.steward.config} common={dict.common} />
      <StewardClosing closing={dict.steward.closing} locale={locale} />
    </>
  );
}
