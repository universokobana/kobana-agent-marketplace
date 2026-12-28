#!/usr/bin/env node
// Saves the private key of the official MCP Registry as the MCP_REGISTRY_PRIVATE_KEY secret of the maintainers'
// repository, where .github/workflows/registry.yml uses it. Checks first that the key is Ed25519 and matches the TXT
// record of the domain, so a wrong key never gets there. The key goes to `gh` through stdin and is never printed.
//
// Usage: npm run registry:secret -- /path/to/kobana.com.br.pem [--dry-run]

import { execFileSync } from "node:child_process";
import { createPrivateKey, createPublicKey } from "node:crypto";
import { Resolver, resolve4, resolveNs } from "node:dns/promises";
import { readFileSync } from "node:fs";

const PUBLIC = "universokobana/kobana-agent-marketplace";
const DOMAIN = "kobana.com.br";
const SECRET = "MCP_REGISTRY_PRIVATE_KEY";

const fail = (message) => {
  console.error(`Error: ${message}`);
  process.exit(1);
};

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const [file, ...extra] = args.filter((arg) => arg !== "--dry-run");
if (!file || extra.length) fail("usage: npm run registry:secret -- /path/to/kobana.com.br.pem [--dry-run]");

let pem;
try {
  pem = readFileSync(file, "utf8");
} catch (error) {
  fail(`could not read ${file} (${error.code}).`);
}

let key;
try {
  key = createPrivateKey(pem);
} catch {
  fail(`${file} is not a private key in PEM format, or it has a password.`);
}
if (key.asymmetricKeyType !== "ed25519") fail(`expected an Ed25519 key, got ${key.asymmetricKeyType}.`);

// The registry compares the raw public key: the last 32 bytes of the DER encoding
const publicKey = createPublicKey(key).export({ type: "spki", format: "der" }).subarray(-32).toString("base64");
let records;
try {
  // Ask the domain's own name servers: other resolvers may hold an old list in cache
  const servers = await Promise.all((await resolveNs(DOMAIN)).map((ns) => resolve4(ns)));
  const resolver = new Resolver();
  resolver.setServers(servers.flat());
  records = (await resolver.resolveTxt(DOMAIN)).map((chunks) => chunks.join("")).filter((txt) => txt.startsWith("v=MCPv1"));
} catch (error) {
  fail(`could not read the TXT records of ${DOMAIN} (${error.code}).`);
}
if (!records.some((txt) => txt.match(/\bp=(\S+)/)?.[1] === publicKey)) {
  fail(`this key does not match the v=MCPv1 TXT record of ${DOMAIN}. Its public key is ${publicKey}.`);
}
if (records.length > 1) console.warn(`Warning: ${DOMAIN} has ${records.length} v=MCPv1 records. Remove the old ones.`);

let repo;
try {
  const origin = execFileSync("git", ["remote", "get-url", "origin"], { encoding: "utf8" }).trim();
  repo = origin.match(/github\.com[:/](.+?)(\.git)?$/)?.[1];
} catch {
  fail("run it inside a clone of the maintainers' repository.");
}
if (!repo?.startsWith("universokobana/") || repo === PUBLIC) {
  fail(`origin must be the maintainers' repository, not ${repo ?? "an unknown one"}.`);
}

if (dryRun) {
  console.log(`The key matches ${DOMAIN}. Without --dry-run, it would be saved as ${SECRET} in ${repo}.`);
  process.exit(0);
}
try {
  execFileSync("gh", ["secret", "set", SECRET, "--repo", repo], {
    input: key.export({ type: "pkcs8", format: "pem" }),
    stdio: ["pipe", "inherit", "inherit"],
  });
} catch {
  fail("gh could not save the secret. Check `gh auth status` and that you administer the repository.");
}
console.log(`Saved ${SECRET} in ${repo}. Now delete ${file} from this machine; the original stays in the vault.`);
