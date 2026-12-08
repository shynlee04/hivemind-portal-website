import { ArrowRight, ExternalLink, Play, Terminal } from "lucide-react";
import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { HeroTopology } from "@/components/visuals/hero-topology";
import { buildInstallPlan, LINKS, PRODUCTS } from "@/modules/ecosystem";
import type { Locale, PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./home.module.css";

export function HomeHero({
  dict,
  locale,
}: {
  readonly dict: PortalDictionary;
  readonly locale: Locale;
}) {
  const hero = dict.home.hero;
  const quickInstallCmd = buildInstallPlan("steward", "global")[0]!.text;

  return (
    <section className={styles.hero} data-testid="home-hero">
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroCopy}>
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {hero.eyebrow}
          </p>

          <h1 className={styles.heroTitle} aria-label={hero.accessibleHeadline}>
            <span className={styles.heroTitleLine}>{hero.line1}</span>
            <span className={styles.heroTitleLineAccent}>{hero.line2}</span>
          </h1>

          <p className={styles.heroSupport}>{hero.support}</p>

          <div className={styles.quickInstall} data-testid="hero-quick-install">
            <div className={styles.quickInstallCode}>
              <Terminal size={15} aria-hidden="true" className={styles.terminalIcon} />
              <code>{quickInstallCmd}</code>
            </div>
            <CopyButton
              text={quickInstallCmd}
              label={dict.common.copy}
              copiedLabel={dict.common.copied}
              ariaLabel={dict.common.copyAria}
              className={styles.quickCopyBtn}
              testId="hero-copy-install"
            />
          </div>

          <div className={styles.heroActions}>
            <a href="#install" className="btn btn-primary" data-testid="hero-install-cta">
              <span>{hero.primary}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href={LINKS.video}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              data-testid="hero-watch-demo"
            >
              <Play size={15} aria-hidden="true" />
              <span>{hero.watchDemo}</span>
            </a>
            <a
              href={PRODUCTS.steward.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              data-testid="hero-github-link"
            >
              <span>{hero.github}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.heroSubLinks}>
            <Link href={`/${locale}/steward`} className={styles.subRouteLink}>
              <span>{hero.stewardLink}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link href={`/${locale}/substrate`} className={styles.subRouteLink}>
              <span>{hero.substrateLink}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <HeroTopology
            nodes={hero.topologyNodes}
            label={hero.topologyLabel}
            hint={hero.topologyHint}
            webglBadge={dict.common.webglBadge}
            svgFallbackBadge={dict.common.svgFallbackBadge}
            reducedMotionActive={dict.common.reducedMotionActive}
          />
        </div>
      </div>
    </section>
  );
}
