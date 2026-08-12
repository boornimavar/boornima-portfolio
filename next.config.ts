import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Next writes AGENTS.md and CLAUDE.md into the repo root on `next dev`.
     They are tooling instructions, not part of this project, so they are
     switched off rather than committed to a public portfolio repo. */
  agentRules: false,

  /* The /_next/image optimizer route needs a Next image server, which this
     site's host does not provide — it returned 500 for every screenshot while
     the raw files served fine. Turning it off makes next/image emit a plain
     <img> pointing straight at the file (still with width/height, so there is
     no layout shift). The screenshots are therefore pre-compressed to WebP at
     their display size: 1.44 MB of PNG became 92 KB, which is roughly what the
     optimizer was producing anyway. Host-agnostic and one less moving part. */
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
