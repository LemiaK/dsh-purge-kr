#!/usr/bin/env node
/**
 * Read-only helper for zero-behind selective upstream sync.
 *
 * Computes merge-base between master (or HEAD) and upstream/master, prints
 * ahead/behind counts, lists new upstream commits, and classifies every
 * changed file into the 4 maintenance zones documented in docs/UPSTREAM-SYNC.md.
 *
 * Usage:
 *   node scripts/upstream-delta.mjs [upstreamRef] [targetRef]
 *   (defaults: upstream/master, master)
 */
import { execFileSync } from "node:child_process";

const upstreamRef = process.argv[2] || "upstream/master";
const targetRef = process.argv[3] || "master";

function git(...args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

function classify(file) {
  const f = file.replace(/\\/g, "/");

  // Zone 4: Fork-owned metadata, intentionally removed upstream files, or generated build artifacts
  if (
    f === "client.js" ||
    f === "packages/purge-panel/client.js" ||
    f === "package.json" ||
    f === "package-lock.json" ||
    f === "scripts/check-docs.mjs" ||
    f === "lib/update-mirror.js" ||
    f === "lib/update-policy.js" ||
    f === "README.zh-CN.md" ||
    // Fork prompt overlay automation and evaluation records (fork-only, never taken from upstream)
    f.startsWith("prompt-overlay/") ||
    f.startsWith(".githooks/") ||
    f.startsWith("docs/eval/") ||
    f === "scripts/our-prompt.mjs" ||
    f === "test/prompt-overlay.test.mjs"
  ) {
    return "zone4_fork_or_generated";
  }

  // Zone 2: Prompts, personas, skills, refusal detection
  if (
    f === "lib/asset-table.js" ||
    f === "lib/boost.js" ||
    f === "lib/capability-protocol.js" ||
    f === "lib/refusal-retry.js" ||
    f === "lib/redteam/store-core.js" ||
    f.startsWith("skills/redteam/") ||
    /^presets\/[^/]+\/(agent\.cordis\.yml|anchor-gate\.mjs)$/.test(f)
  ) {
    return "zone2_prompts_personas_skills";
  }

  // Zone 1: User-visible UI and Korean docs
  if (
    f.startsWith("packages/purge-panel/src/") ||
    f.startsWith("docs/") ||
    f === "README.md" ||
    f === "release-notes.md" ||
    f === "AGENTS.md" ||
    f === "NATIVE-PANEL.md" ||
    f === "market/README.md" ||
    f === "packages/purge-panel/README.md" ||
    /^presets\/[^/]+\/preset\.yml$/.test(f) ||
    f === "lib/host-layout.js" ||
    f === "lib/platform-display.js" ||
    f === "lib/selfcheck.js" ||
    f === "lib/redteam/platform-config.js"
  ) {
    return "zone1_ui_and_docs";
  }

  // Zone 3: Pure logic, internal comments, tests, scripts
  return "zone3_code_and_tests";
}

try {
  const base = git("merge-base", targetRef, upstreamRef);
  const upHead = git("rev-parse", upstreamRef);
  const targetHead = git("rev-parse", targetRef);
  const counts = git("rev-list", "--left-right", "--count", `${upstreamRef}...${targetRef}`).split(/\s+/);
  const behind = Number(counts[0] || 0);
  const ahead = Number(counts[1] || 0);

  console.log(`Target   : ${targetRef} (${targetHead.slice(0, 7)})`);
  console.log(`Upstream : ${upstreamRef} (${upHead.slice(0, 7)})`);
  console.log(`MergeBase: ${base.slice(0, 7)}`);
  console.log(`Status   : ${ahead} ahead, ${behind} behind ${upstreamRef}`);

  if (behind === 0) {
    console.log("\n✓ Already synced (0 commits behind upstream). Nothing to port.");
    process.exit(0);
  }

  console.log(`\n=== New Upstream Commits (${base.slice(0, 7)}..${upHead.slice(0, 7)}) ===`);
  console.log(git("log", "--oneline", `${base}..${upstreamRef}`));

  const rawFiles = git("diff", "--name-status", `${base}..${upstreamRef}`);
  const buckets = {
    zone1_ui_and_docs: [],
    zone2_prompts_personas_skills: [],
    zone3_code_and_tests: [],
    zone4_fork_or_generated: [],
  };

  for (const line of rawFiles.split(/\r?\n/).filter(Boolean)) {
    const parts = line.split("\t");
    const status = parts[0];
    const file = parts[parts.length - 1];
    buckets[classify(file)].push(`${status}\t${file}`);
  }

  const labels = {
    zone1_ui_and_docs: "Zone 1 — UI & Docs (port changed hunks only, polite Korean)",
    zone2_prompts_personas_skills: "Zone 2 — Prompts / Personas / Skills (Chinese diff -> English + selective Korean)",
    zone3_code_and_tests: "Zone 3 — Code & Tests (apply 3-way delta; keep code comments as-is)",
    zone4_fork_or_generated: "Zone 4 — Fork-Owned / Generated (NEVER overwrite blindly; rebuild bundles)",
  };

  console.log("\n=== Changed Files by Maintenance Zone ===");
  for (const [key, title] of Object.entries(labels)) {
    const list = buckets[key];
    console.log(`\n[${title}] (${list.length})`);
    if (list.length === 0) {
      console.log("  (none)");
    } else {
      for (const item of list) console.log(`  ${item}`);
    }
  }

  console.log("\n=== Next Commands (Zero-Behind Selective Sync) ===");
  console.log(`  git checkout ${targetRef} && git checkout -b sync/upstream-vX.Y.Z`);
  console.log(`  git merge --no-commit --no-ff -s ours ${upstreamRef}`);
  console.log(`  # Inspect per-file upstream delta with: git diff ${base.slice(0, 7)}..${upstreamRef} -- <file>`);
  console.log(`  # See docs/UPSTREAM-SYNC.md for full checklist.`);
} catch (err) {
  console.error("Failed to compute upstream delta:", err.message || err);
  process.exit(1);
}
