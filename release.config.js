// semantic-release versions the package from the conventional commit messages (ADR-015), with the
// same rules and release notes as https://github.com/smarter-sh/smarter-chat's. It runs on each push
// to main, and to alpha and beta, whose releases are prereleases (.github/workflows/pushMain.yml).
// Every release writes its version into package.json and src/version.ts (scripts/write_version.sh),
// tags the commit v<version> and creates a GitHub release. pushMain.yml's publish job then builds
// that tag, writes the version into it again, and publishes it to npm (ADR-010). @semantic-release/npm
// is not used: the publish job builds and checks the tag first, and publishes with trusted publishing
// and provenance.
//
// Only main commits release files. On main, the release also updates CHANGELOG.md, and
// @semantic-release/git commits it with the version files before it tags. A prerelease from alpha or
// beta commits nothing: it tags the pushed commit as it is. When both main and alpha committed these
// files, each release on main and each prerelease on alpha changed the same lines, and every pull
// request from alpha to main conflicted on them. alpha now never changes them, so neither that pull
// request nor the merge of main back into alpha after a release (pushMain.yml) can conflict on them.
//
// A prerelease doesn't move HEAD, so @semantic-release/exec's successCmd tells pushMain.yml that a
// release was published, and its version, in $GITHUB_OUTPUT (unset in a local run).
//
// conventional-changelog-conventionalcommits is pinned to 9.x, as in smarter-chat: 10.x needs
// conventional-changelog-writer 9, and @semantic-release/release-notes-generator 14 still loads
// writer 8, so a 10.x preset fails the generateNotes step. Keep it on 9.x until the plugin moves.
import { execSync } from "node:child_process";
import process from "node:process";

const RELEASE_BRANCH = "main";

/** The branch being released: the workflow's ref, or the checkout's branch, e.g. for a local dry run. */
function currentBranch() {
  return process.env.GITHUB_REF_NAME || execSync("git rev-parse --abbrev-ref HEAD").toString().trim();
}

const commitsReleaseFiles = currentBranch() === RELEASE_BRANCH;

const changelog = [
  "@semantic-release/changelog",
  {
    changelogFile: "CHANGELOG.md",
    changelogTitle: `# Change Log\n\nAll notable changes to this project will be documented in this file.\n\nThe format is based on [Keep a Changelog](http://keepachangelog.com/) and this project adheres to [Semantic Versioning](http://semver.org/).\n\n`,
  },
];
const commit = [
  "@semantic-release/git",
  {
    assets: ["CHANGELOG.md", "package.json", "package-lock.json", "src/version.ts"],
    message: "chore(release): ${nextRelease.version} [skip ci]\n\n${nextRelease.notes}",
  },
];

export default {
  branches: [RELEASE_BRANCH, { name: "beta", prerelease: true }, { name: "alpha", prerelease: true }],
  plugins: [
    [
      "@semantic-release/commit-analyzer",
      {
        preset: "conventionalcommits",
        releaseRules: [
          { type: "docs", release: false },
          { type: "test", release: false },
          { type: "style", release: false },
          { type: "refactor", release: false },
        ],
        parserOpts: {
          noteKeywords: ["BREAKING CHANGE", "BREAKING CHANGES"],
        },
      },
    ],
    [
      "@semantic-release/release-notes-generator",
      {
        preset: "conventionalcommits",
        presetConfig: {
          types: [
            { type: "feat", section: "Features", hidden: false },
            { type: "fix", section: "Bug Fixes", hidden: false },
            { type: "refactor", section: "Refactoring", hidden: false },
            { type: "perf", section: "Performance", hidden: false },
          ],
        },
      },
    ],
    ...(commitsReleaseFiles ? [changelog] : []),
    [
      "@semantic-release/exec",
      {
        prepareCmd: "scripts/write_version.sh '${nextRelease.version}'",
        successCmd:
          'if [ -n "$GITHUB_OUTPUT" ]; then ' +
          '{ echo new_release_published=true; echo version=${nextRelease.version}; } >> "$GITHUB_OUTPUT"; fi',
      },
    ],
    "@semantic-release/github",
    ...(commitsReleaseFiles ? [commit] : []),
  ],
};
