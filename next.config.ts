import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Next writes AGENTS.md and CLAUDE.md into the repo root on `next dev`.
     They are tooling instructions, not part of this project, so they are
     switched off rather than committed to a public portfolio repo. */
  agentRules: false,
};

export default nextConfig;
