/** Beachlabs LLC — shared site constants */
export const COMPANY = {
  legalName: "Beachlabs LLC",
  displayName: "Beach Labs",
  email: "admin@beachlabs.app",
  domain: "www.beachlabs.app",
  siteUrl: "https://www.beachlabs.app/",
  state: "Washington",
  foundedEffective: "May 27, 2026",
} as const;

export const PRODUCTS = {
  ghostMind: {
    name: "Ghost Mind",
    tagline: "macOS meeting copilot",
    description:
      "Live transcription, AI suggestions, DSA coding cards, whiteboard, and local-first session memory for technical interviews and meetings.",
    requirements: "macOS 14+, microphone, your OpenAI API key",
    website: "https://ghostmind.io",
    github: "https://github.com/mollybeach/ghostmind",
    githubMac: "https://github.com/mollybeach/ghostmindiOS",
    path: "/ghost-mind",
  },
  instaDemo: {
    name: "InstaDemo",
    tagline: "AI demo recorder for developers",
    description:
      "Point at a repo, describe what to cover, record your voice, and get a narrated screen recording—InstaDemo drives VS Code and Chrome while ElevenLabs or Siri speaks your script.",
    requirements: "macOS 13+, Xcode build, Anthropic API key; ElevenLabs optional",
    website: "https://instademo.io",
    github: "https://github.com/mollybeach/InstaDemo",
    path: "/instademo",
  },
} as const;
