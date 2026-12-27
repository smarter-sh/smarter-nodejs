# ADR-015: Semantic Versioning and API Versions

## Status

Accepted

Follows the Python SDK's [ADR-015](https://github.com/smarter-sh/smarter-python/blob/main/doc/adr/015-versioning.md), which adapts the platform's [ADR-020: Semantic Versioning](https://github.com/smarter-sh/smarter/blob/main/docs/source/adr/020-semantic-versioning.rst) and [ADR-023: API Versioning](https://github.com/smarter-sh/smarter/blob/main/docs/source/adr/023-api-versioning.rst).

## Context

The platform's api version is `smarter.sh/v1`, and its releases are versioned by semantic-release. The SDK is released on its own schedule, and must work with several platform releases.

## Decision

The SDK is versioned by semantic-release from conventional commits, independently of the platform and of the Python SDK. Its version is in `package.json`, and in `src/version.ts`, which the release writes (`scripts/write_version.sh`). `main` makes releases, and `alpha` and `beta` prereleases (`1.2.0-alpha.1`).

Only `main` commits release files. A release on `main` commits the version files and `CHANGELOG.md` before it tags; a prerelease tags the pushed commit as it is, and the publish job writes its version before it builds (ADR-010). When prereleases committed them too, each release on `main` and each prerelease on `alpha` changed the same lines, and every pull request from `alpha` to `main` conflicted on them. So between releases, `alpha`'s `package.json` and `src/version.ts` hold `main`'s last version, not the prerelease's.

The SDK targets the `smarter.sh/v1` api, which every manifest's `apiVersion` names. Compatibility across platform releases comes from forward-compatible models (ADR-004) and contract tests (ADR-005), not from matching version numbers. `client.version()` reports the platform's version.

A change to an exported type is a change to the api: a breaking one is a `feat!` or has a `BREAKING CHANGE:` footer.

## Alternatives Considered

- Release the SDK in lockstep with the platform.

## Consequences

- **Positive:**
  - The SDK can be fixed and released without a platform release.
- **Negative:**
  - Compatibility must be tested, not assumed.

## Related ADRs

- [ADR-000: Introduction](000-intro.md)
- [ADR-004: Zod Models, Forward Compatible](004-zod-models.md)
- [ADR-005: Mirrored Contracts and Generated SAM Types](005-platform-models.md)
- [ADR-010: CI/CD](010-ci-cd.md)
