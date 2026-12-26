// Documentation follows the package version. This fork ships global multilingual docs
// and a global repository identity, so release notes and README metadata must
// agree before a release is published.
import fs from "node:fs";

const read = (file) => fs.readFileSync(file, "utf8");
const has = (file) => fs.existsSync(file);
const pkg = JSON.parse(read("package.json"));
const version = pkg.version;
const problems = [];
const CJK = /[\uac00-\ud7af\u4e00-\u9fff]/;
const GLOBAL_REPO = "wnduddld0513/dsh-purge-global";

const lock = JSON.parse(read("package-lock.json"));
if (lock.version !== version || lock.packages?.[""]?.version !== version) {
  problems.push("package-lock.json root versions must match package.json");
}

const notes = read("release-notes.md");
const firstLine = notes.split(/\r?\n/, 1)[0].trim();
if (firstLine !== `# ${version}`) {
  problems.push(`release-notes.md must start with "# ${version}" (found "${firstLine}")`);
}
if (CJK.test(notes)) problems.push("release-notes.md must be written in English (CJK characters found)");

const releaseSummary = `docs/releases/${version}.md`;
if (!has(releaseSummary)) {
  problems.push(`${releaseSummary} is missing`);
} else {
  const summary = read(releaseSummary);
  if (fs.statSync(releaseSummary).size > 8 * 1024) problems.push(`${releaseSummary} exceeds 8 KiB`);
  if (CJK.test(summary)) problems.push(`${releaseSummary} must be written in English`);
}

if (has("docs/releases")) {
  for (const name of fs.readdirSync("docs/releases")) {
    if (!name.endsWith(".md")) continue;
    const body = read(`docs/releases/${name}`);
    if (CJK.test(body)) problems.push(`docs/releases/${name} still contains Korean or Chinese text`);
  }
}

const readme = read("README.md");
if (!readme.includes(`Current version **${version}**`)) problems.push(`README.md must show Current version **${version}**`);
if (!/\*\*DSH Desktop [0-9a-z.\-]+/.test(readme)) problems.push("README.md must declare a supported DSH Desktop version");
if (!readme.includes(`releases/download/v${version}/dsh-purge-community-${version}.tgz`)) {
  problems.push(`README.md must link the pinned v${version} release tarball`);
}
if (!readme.includes(`github.com/${GLOBAL_REPO}`)) problems.push(`README.md must use the ${GLOBAL_REPO} repository`);
if (readme.includes("wnduddld0513/dsh-purge-kr")) problems.push("README.md still uses the old Korean-fork repository name");

const repository = pkg.repository?.url?.replace(/^git\+/, "").replace(/\.git$/, "") || "";
if (!repository.endsWith(GLOBAL_REPO)) problems.push(`package.json repository must point to ${GLOBAL_REPO}`);
if (!String(pkg.homepage || "").includes(GLOBAL_REPO)) problems.push(`package.json homepage must point to ${GLOBAL_REPO}`);
if (!String(pkg.dsh?.install?.tarball || "").includes(`/v${version}/dsh-purge-community-${version}.tgz`)) {
  problems.push("package.json dsh.install.tarball must point to the current release tarball");
}

const agents = read("AGENTS.md");
if (!agents.includes(`현재 버전 **${version}**`)) problems.push(`AGENTS.md must show the current version ${version}`);
if (!agents.includes(`\`dsh-purge-community\` ${version}`)) problems.push(`AGENTS.md version table must show ${version}`);
for (const file of ["docs/MAINTENANCE.md", "docs/INSTALLATION.md"]) {
  if (!has(file)) problems.push(`${file} is missing`);
  else if (!read(file).includes(`현재 버전 **${version}**`)) problems.push(`${file} must show the current version ${version}`);
}

if (problems.length) {
  console.error("Documentation check failed:");
  for (const problem of problems) console.error("  - " + problem);
  process.exit(1);
}
console.log(`Documentation matches ${version}: README, release notes, and maintenance docs agree.`);
