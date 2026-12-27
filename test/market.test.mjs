import { test } from "node:test";
import assert from "node:assert/strict";
import { buildMarket } from "../scripts/build-market.mjs";
const release = (version, extra = {}) => ({ tag_name: `v${version}`, published_at: "2026-10-18T00:00:00Z", assets: [{ name: `dsh-purge-community-${version}.tgz` }], ...extra });
const git = (args) => args[0] === "show" ? JSON.stringify({ name: "dsh-purge-community", version: args[1].split(":")[0].slice(1), dsh: { bundle: { patch: "./cordis.patch.yml" } } }) : "a".repeat(40);
test("market includes only published stable qualified bundles, pinned to complete commits", () => {
  const index = buildMarket([release("1.6.5"), release("1.6.4"), release("1.6.6", { draft: true }), release("1.6.7", { prerelease: true }), release("1.6.8", { assets: [] })], git);
  assert.equal(index.format, 1); assert.equal(index.plugins[0].versions.length, 1);
  assert.equal(index.plugins[0].versions[0].version, "1.6.5");
  assert.equal(index.plugins[0].versions[0].source.commit, "a".repeat(40));
  assert.equal(index.plugins[0].versions[0].publishTimestamp, 1792281600);
});
test("market admits three-digit patch versions and later minor series", () => {
  const index = buildMarket([
    release("1.6.101"), release("1.6.100", { prerelease: true }), release("1.6.99"),
    release("1.7.101"), release("1.10.0"), release("2.0.0"),
  ], git);
  assert.deepEqual(index.plugins[0].versions.map((v) => v.version).sort(),
    ["1.10.0", "1.6.101", "1.6.99", "1.7.101", "2.0.0"].sort());
});
test("market fails rather than publishing an empty index, mismatched package or invalid commit", () => {
  assert.throws(() => buildMarket([], git), /No published/);
  assert.throws(() => buildMarket([release("1.6.5")], () => "{}"), /Invalid bundle/);
  assert.throws(() => buildMarket([release("1.6.5")], (args) => args[0] === "show" ? git(args) : "master"), /identity/);
});
test('each release uses its own declared compatibility; historical absence keeps narrow fallback',()=>{
 const read=args=>args[0]==='show'?JSON.stringify({name:'dsh-purge-community',version:args[1].split(':')[0].slice(1),dsh:{bundle:{},...(args[1].startsWith('v1.6.74:')?{compatibility:{dsh:'>=0.2.1-rc.1 <0.3.0'}}:{})}}):'b'.repeat(40);
 const versions=buildMarket([release('1.6.74'),release('1.6.5')],read).plugins[0].versions;
 assert.equal(versions.find(v=>v.version==='1.6.74').engines.dsh,'>=0.2.1-rc.1 <0.3.0');
 assert.equal(versions.find(v=>v.version==='1.6.5').engines.dsh,'>=0.2.1-rc.1 <0.2.2-0');
});

test("replacing release assets repins the market snapshot and rebuilds the index", async () => {
  const {readFile} = await import("node:fs/promises");
  const refresh = await readFile(new URL("../.github/workflows/refresh-release.yml", import.meta.url), "utf8");
  const market = await readFile(new URL("../.github/workflows/market.yml", import.meta.url), "utf8");
  // 자산을 교체하는 워크플로가 market-packages 고정을 함께 갱신해야 한다.
  // 그러지 않으면 자산 다이제스트와 고정 커밋의 메시지가 어긋나
  // buildMarket 이 "Missing verified market package vX.Y.Z" 로 실패한다.
  assert.match(refresh, /refs\/heads\/market-packages/);
  assert.match(refresh, /commit-tree/);
  assert.match(refresh, /-m "\$tag \$digest"/);
  assert.match(market, /workflows: \['Community release', 'Refresh community release', 'Restore legacy community release'\]/);
});

test("the legacy restoration workflow is allowlisted, builds from tags, and publishes without moving tags", async () => {
  const {readFile} = await import("node:fs/promises");
  const restore = await readFile(new URL("../.github/workflows/restore-legacy-release.yml", import.meta.url), "utf8");
  const expected = {
    "1.6.93": "bd1fe84766e2889359fbd9486ccd2d5f9c4a605e",
    "1.6.97": "f520ae87de8b3f7fc51b8980ca3b8a8675f68e6b",
    "1.6.101": "a0239304db942c81f3c95092a5c9717a682d8564",
    "1.7.26": "dfd0b70f51e54003e56b5524b335352d533f2dc7",
    "1.7.27": "7988019cc50e4041b084a8a40baa6d2074051373",
    "1.7.33": "70444230b95fd4f4aa9abdf03dabef2a8422ec2a",
    "1.8.23": "2f65d62563fc19fa4bd69278c85240227895b7b0",
    "1.8.24": "d58e1a945457c8ae36d96af30122e97a81abd212",
    "1.8.28": "30ae6f67424fdff7803195fa71198e63966fd982",
  };
  for (const [version, commit] of Object.entries(expected)) {
    assert.match(restore, new RegExp(`\\b${version.replaceAll(".", "\\.")}\\)\\s+expected=${commit};`));
  }
  assert.match(restore, /workflow_dispatch:/);
  assert.doesNotMatch(restore, /\b(?:push|pull_request|schedule):/);
  assert.match(restore, /refs\/tags\/v\$LEGACY_VERSION/);
  assert.match(restore, /--verify-tag/);
  assert.match(restore, /--latest=false/);
  assert.match(restore, /--notes-file "docs\/releases\/\$LEGACY_VERSION\.md"/);
  assert.match(restore, /gh release delete "\$tag" --repo "\$GITHUB_REPOSITORY" --yes/);
  assert.doesNotMatch(restore, /--cleanup-tag|git tag -f|git push[^\n]*refs\/tags/);
  assert.match(restore, /commit-tree "\$packed_tree" -p "\$parent" -m "\$tag \$digest"/);
});

test("the install manifest pins the package archive to its own release tag", async () => {
  const {readFile} = await import("node:fs/promises");
  const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.dsh.install.tarball,
    `https://github.com/wnduddld0513/dsh-purge-global/releases/download/v${pkg.version}/${pkg.name}-${pkg.version}.tgz`);
});
