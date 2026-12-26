// Contributor avatar refresh is disabled in the global edition.
// Contributors are linked to the upstream dsh-purge contributors section instead.
if (process.argv.includes("--check")) {
  console.log("contributor refresh disabled in this fork (linked to upstream contributors)");
}
process.exit(0);
