import { z } from "zod";

export const SUPPORTED_LOCALES = ["en", "vi"] as const;
export const LocaleSchema = z.enum(SUPPORTED_LOCALES);
export type Locale = z.infer<typeof LocaleSchema>;

export const InfographicIdSchema = z.enum([
  "overview",
  "architecture",
  "quickstart",
  "execution",
  "security",
  "cheatsheet",
]);
export type InfographicId = z.infer<typeof InfographicIdSchema>;

export const SubstrateShotIdSchema = z.enum([
  "trajectory",
  "single-mention",
  "multi-mention",
  "map-fatigue",
  "setup",
  "control-center",
  "extensions",
]);
export type SubstrateShotId = z.infer<typeof SubstrateShotIdSchema>;

export const StewardShotIdSchema = z.enum([
  "tui-picker",
  "tui-delegation",
  "v080-rpc-vault",
]);
export type StewardShotId = z.infer<typeof StewardShotIdSchema>;

export const HarnessIdSchema = z.enum([
  "devin",
  "antigravity",
  "claude-acp",
  "cursor",
  "github-copilot-acp",
]);

export const RoadmapItemIdSchema = z.enum([
  "docs",
  "storybook",
  "discord",
  "blog",
]);

const PageMetaSchema = z.strictObject({
  title: z.string(),
  description: z.string(),
});

const MediaCaptionSchema = z.strictObject({
  title: z.string(),
  caption: z.string(),
  alt: z.string(),
});

const HeadlineSchema = z.strictObject({
  eyebrow: z.string(),
  accessibleHeadline: z.string(),
  line1: z.string(),
  line2: z.string(),
  support: z.string(),
});

const InstallNotesSchema = z.strictObject({
  stewardGlobal: z.string(),
  stewardProject: z.string(),
  stewardCheck: z.string(),
  substrateGlobal: z.string(),
  substrateProject: z.string(),
  substrateDaemon: z.string(),
  reload: z.string(),
  harnesses: z.string(),
});

export const PortalDictionarySchema = z.strictObject({
  meta: z.strictObject({
    locale: LocaleSchema,
    languageLabel: z.string(),
    switchLocaleLabel: z.string(),
    pages: z.strictObject({
      home: PageMetaSchema,
      steward: PageMetaSchema,
      substrate: PageMetaSchema,
    }),
  }),
  nav: z.strictObject({
    brand: z.string(),
    home: z.string(),
    steward: z.string(),
    substrate: z.string(),
    install: z.string(),
    menu: z.string(),
    close: z.string(),
    skip: z.string(),
  }),
  common: z.strictObject({
    copy: z.string(),
    copied: z.string(),
    copyAria: z.string(),
    copyAll: z.string(),
    npm: z.string(),
    github: z.string(),
    youtube: z.string(),
    closeModal: z.string(),
    expandImage: z.string(),
    reducedMotionActive: z.string(),
    webglBadge: z.string(),
    svgFallbackBadge: z.string(),
    infographics: z.strictObject({
      overview: MediaCaptionSchema,
      architecture: MediaCaptionSchema,
      quickstart: MediaCaptionSchema,
      execution: MediaCaptionSchema,
      security: MediaCaptionSchema,
      cheatsheet: MediaCaptionSchema,
    }),
    substrateShots: z.strictObject({
      trajectory: MediaCaptionSchema,
      "single-mention": MediaCaptionSchema,
      "multi-mention": MediaCaptionSchema,
      "map-fatigue": MediaCaptionSchema,
      setup: MediaCaptionSchema,
      "control-center": MediaCaptionSchema,
      extensions: MediaCaptionSchema,
    }),
    stewardShots: z.strictObject({
      "tui-picker": MediaCaptionSchema,
      "tui-delegation": MediaCaptionSchema,
      "v080-rpc-vault": MediaCaptionSchema,
    }),
  }),
  home: z.strictObject({
    hero: z.strictObject({
      eyebrow: z.string(),
      accessibleHeadline: z.string(),
      line1: z.string(),
      line2: z.string(),
      support: z.string(),
      primary: z.string(),
      watchDemo: z.string(),
      github: z.string(),
      stewardLink: z.string(),
      substrateLink: z.string(),
      topologyLabel: z.string(),
      topologyHint: z.string(),
      topologyNodes: z.array(
        z.strictObject({
          id: z.string(),
          label: z.string(),
          sublabel: z.string(),
          group: z.enum(["host", "harness", "agent", "substrate"]),
          detail: z.string(),
        }),
      ),
    }),
    compliance: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      comparison: z.strictObject({
        legacyTitle: z.string(),
        legacyVersion: z.string(),
        legacyMetric: z.string(),
        legacyPoints: z.array(z.string()),
        currentTitle: z.string(),
        currentVersion: z.string(),
        currentPoints: z.array(z.string()),
      }),
      tosBanner: z.strictObject({
        badge: z.string(),
        title: z.string(),
        body: z.string(),
      }),
      holTrust: z.strictObject({
        badge: z.string(),
        title: z.string(),
        body: z.string(),
      }),
    }),
    orchestration: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      harnessesTabLabel: z.string(),
      teamModeTabLabel: z.string(),
      specLabels: z.strictObject({
        providerId: z.string(),
        subagent: z.string(),
        sampleRef: z.string(),
        isolation: z.string(),
      }),
      harnesses: z.array(
        z.strictObject({
          id: HarnessIdSchema,
          summary: z.string(),
          highlights: z.array(z.string()),
        }),
      ),
      teamMode: z.strictObject({
        badge: z.string(),
        title: z.string(),
        summary: z.string(),
        videoLabel: z.string(),
        flow: z.array(
          z.strictObject({
            step: z.string(),
            actor: z.string(),
            model: z.string(),
            output: z.string(),
          }),
        ),
      }),
    }),
    infographics: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      openFullRes: z.string(),
      items: z.array(InfographicIdSchema),
    }),
    substratePreview: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      disclosure: z.string(),
      exploreLink: z.string(),
      tabs: z.array(
        z.strictObject({
          id: z.enum(["trajectory", "map", "setup", "hub"]),
          tab: z.string(),
          title: z.string(),
          body: z.string(),
          shotId: SubstrateShotIdSchema,
        }),
      ),
    }),
    install: z.strictObject({
      eyebrow: z.string(),
      line1: z.string(),
      line2: z.string(),
      body: z.string(),
      dialogTitle: z.string(),
      pluginLabel: z.string(),
      plugins: z.strictObject({
        steward: z.string(),
        substrate: z.string(),
        both: z.string(),
      }),
      scopeLabel: z.string(),
      scopes: z.strictObject({
        global: z.string(),
        project: z.string(),
      }),
      stepsLabel: z.string(),
      notes: InstallNotesSchema,
    }),
    ledger: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      tableName: z.string(),
      groups: z.array(
        z.strictObject({
          label: z.string(),
          rows: z.array(
            z.strictObject({
              kind: z.string(),
              what: z.string(),
              value: z.string(),
            }),
          ),
        }),
      ),
    }),
    supporters: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      kofi: z.string(),
      bmc: z.string(),
      referralsIntro: z.string(),
      referralFreebuff: z.string(),
      referralZai: z.string(),
      referralDisclosure: z.string(),
    }),
    roadmap: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      items: z.strictObject({
        docs: z.strictObject({
          title: z.string(),
          description: z.string(),
          badge: z.string(),
        }),
        storybook: z.strictObject({
          title: z.string(),
          description: z.string(),
          badge: z.string(),
        }),
        discord: z.strictObject({
          title: z.string(),
          description: z.string(),
          badge: z.string(),
        }),
        blog: z.strictObject({
          title: z.string(),
          description: z.string(),
          badge: z.string(),
        }),
      }),
    }),
  }),
  steward: z.strictObject({
    hero: HeadlineSchema.extend({
      installCommand: z.string(),
      installNote: z.string(),
      metrics: z.strictObject({
        harnesses: z.string(),
        runtimeDeps: z.string(),
        protectedAnchors: z.string(),
        holScan: z.string(),
      }),
    }),
    showcase: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      expandPlate: z.string(),
      tabs: z.array(
        z.strictObject({
          id: z.enum(["rpc", "isolation", "bridge"]),
          label: z.string(),
          badge: z.string(),
          title: z.string(),
          summary: z.string(),
          bullets: z.array(z.string()),
          codeLabel: z.string(),
          codeSample: z.string(),
        }),
      ),
    }),
    matrix: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      columns: z.strictObject({
        provider: z.string(),
        delegate: z.string(),
        aliases: z.string(),
        isolation: z.string(),
        resolution: z.string(),
        baseline: z.string(),
        signIn: z.string(),
      }),
    }),
    security: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      anchorsCountLabel: z.string(),
      homeTailsLabel: z.string(),
      holBadge: z.string(),
      probe: z.strictObject({
        inLabel: z.string(),
        ruleLabel: z.string(),
        decision: z.string(),
      }),
      anchorsSample: z.array(z.string()),
      rules: z.array(
        z.strictObject({
          title: z.string(),
          detail: z.string(),
          status: z.string(),
        }),
      ),
    }),
    console: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      inputLabel: z.string(),
      runButton: z.string(),
      examplesLabel: z.string(),
      migrationHint: z.string(),
    }),
    config: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      snippetTitle: z.string(),
      snippetJson: z.string(),
      credentialGuardTitle: z.string(),
      credentialGuardBody: z.string(),
      disableTitle: z.string(),
      disableBody: z.string(),
      disableJson: z.string(),
      envBypassLabel: z.string(),
      envBypassCmd: z.string(),
    }),
    closing: z.strictObject({
      line1: z.string(),
      line2: z.string(),
      body: z.string(),
      primary: z.string(),
      secondary: z.string(),
    }),
  }),
  substrate: z.strictObject({
    hero: HeadlineSchema.extend({
      disclosure: z.string(),
      installCommand: z.string(),
      installNote: z.string(),
    }),
    architecture: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      storageTitle: z.string(),
      storageLines: z.array(z.string()),
      hallsTitle: z.string(),
      halls: z.array(z.string()),
      guarantees: z.array(
        z.strictObject({
          title: z.string(),
          detail: z.string(),
          on: z.boolean(),
        }),
      ),
    }),
    mcp: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      toolLabel: z.string(),
      callLabel: z.string(),
      responseLabel: z.string(),
    }),
    trajectory: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      tabs: z.strictObject({
        trajectory: z.string(),
        map: z.string(),
      }),
      mentionButton: z.string(),
      composerTitle: z.string(),
      composerEmpty: z.string(),
      relatedHeading: z.string(),
      runChecksLabel: z.string(),
    }),
    gallery: z.strictObject({
      eyebrow: z.string(),
      heading: z.string(),
      body: z.string(),
      items: z.array(SubstrateShotIdSchema),
    }),
    closing: z.strictObject({
      line1: z.string(),
      line2: z.string(),
      body: z.string(),
      button: z.string(),
      privacy: z.string(),
    }),
  }),
  footer: z.strictObject({
    tagline: z.string(),
    columns: z.strictObject({
      plugins: z.string(),
      install: z.string(),
      source: z.string(),
      watch: z.string(),
      support: z.string(),
    }),
    links: z.strictObject({
      steward: z.string(),
      substrate: z.string(),
      stewardNpm: z.string(),
      substrateNpm: z.string(),
      stewardGithub: z.string(),
      substrateGithub: z.string(),
      video: z.string(),
      channel: z.string(),
      kofi: z.string(),
      bmc: z.string(),
    }),
    referralBefore: z.string(),
    referralFreebuff: z.string(),
    referralMiddle: z.string(),
    referralZai: z.string(),
    referralAfter: z.string(),
    roadmapNote: z.string(),
    backToTop: z.string(),
    copyright: z.string(),
  }),
});

export type PortalDictionary = z.infer<typeof PortalDictionarySchema>;
