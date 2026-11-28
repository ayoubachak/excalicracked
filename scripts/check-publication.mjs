import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const privatePath =
  /(?:^|\/)(?:\.codex|\.claude|private-notes|conversation-dumps)(?:\/|$)|(?:^|\/)\.env(?:rc|(?:\.[^/]+)?\.local)?$|\.private\.md$/i;

const privateText = [
  /\b(?:as|from|in) (?:our|this) (?:chat|conversation)\b/i,
  /\b(?:you|the user) (?:asked|told) me\b/i,
  /\b[a-z]:[\\/]Users[\\/][^\\/\s]+[\\/]/i,
  /(?:^|[\s"'=])\/(?:Users|home)\/[^/\s]+\//i,
];

const git = (...args) =>
  execFileSync("git", args, {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["ignore", "pipe", "ignore"],
  });

function stop(message) {
  console.error(message);
  process.exit(1);
}

function checkText(text) {
  if (privateText.some((pattern) => pattern.test(text))) {
    stop("Publication check found a possible private reference. Review locally.");
  }
}

function scanSecrets(args, input) {
  const location = spawnSync(
    "git",
    ["config", "--local", "--path", "--get", "excalicracked.gitleaksPath"],
    { encoding: "utf8" },
  );
  const command = location.stdout?.trim() || "gitleaks";
  const scan = spawnSync(
    command,
    [...args, "--redact=100", "--no-banner", "--ignore-gitleaks-allow"],
    { input, stdio: ["pipe", "ignore", "ignore"] },
  );
  if (scan.error || scan.status === null) {
    stop("Gitleaks could not start. See PUBLICATION_POLICY.md for setup.");
  }
  if (scan.status !== 0) {
    stop("Gitleaks reported a finding or scan error. Review locally with redaction enabled.");
  }
}

try {
  if (process.argv[2] === "staged") {
    const options = ["diff", "--cached", "--no-renames", "--diff-filter=ACMT"];
    const paths = git(...options, "--name-only", "-z").split("\0");
    if (paths.some((path) => privatePath.test(path))) {
      stop("A staged path is reserved for private files. Review locally.");
    }
    const patch = git(
      ...options,
      "--no-ext-diff",
      "--no-textconv",
      "--no-color",
      "--unified=0",
    );
    for (const line of patch.split("\n")) {
      if (line.startsWith("+") && !line.startsWith("+++ ")) {
        checkText(line.slice(1));
      }
    }
    scanSecrets(["git", "--staged"]);
  } else if (process.argv[2] === "message" && process.argv[3]) {
    const message = readFileSync(process.argv[3], "utf8");
    checkText(message);
    scanSecrets(["stdin"], message);
  } else {
    stop("Expected staged or message mode.");
  }
} catch {
  stop("Publication check could not read its input. Review the Git index locally.");
}
