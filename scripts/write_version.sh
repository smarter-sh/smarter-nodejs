#!/usr/bin/env bash
#------------------------------------------------------------------------------
# Write a release's version into package.json, package-lock.json and
# src/version.ts, which the SDK reports as VERSION.
#
# semantic-release runs it on every release, before it tags; on main, it then
# commits the files (release.config.js). pushMain.yml's publish job runs it
# again, before it builds the release's tag, so that a prerelease from alpha or
# beta, whose tag commits no version, builds and publishes with its own version
# too.
#
# Usage: scripts/write_version.sh 1.2.0-alpha.1
#------------------------------------------------------------------------------
set -euo pipefail

VERSION="${1:?usage: scripts/write_version.sh <version>}"
npm version --no-git-tag-version --allow-same-version "$VERSION"
printf '// DO NOT EDIT.\n// Managed via automated CI/CD in release.config.js.\n/** The SDK'"'"'s version. */\nexport const VERSION = "%s";\n' "$VERSION" \
  > src/version.ts
