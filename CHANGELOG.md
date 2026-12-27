# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.5] - 2026-12-27

### Added

- export changed CTRL files as artifacts (#99)

### Fixed

- auto-merge major Dependabot updates (#90)

### Changed

- pin PR activity workflow to v1.0.0 (#102)
- bump @winccoa-tools-pack/npm-winccoa-core (#96)
- deps-dev(deps-dev): bump tsx from 4.23.15 to 4.23.16 (#93)
- bump @winccoa-tools-pack/npm-winccoa-register-project (#95)
- deps-dev(deps-dev): bump prettier (#92)
- deps-dev(deps-dev): bump typescript-eslint from 8.75.0 to 8.76.0 (#94)
- add pull request activity labels (#91)
- bump crazy-max/ghaction-github-labeler from 6 to 7 (#85)

## [0.2.4] - 2026-12-16

### Changed

- deps-dev(deps-dev): bump eslint-config-prettier (#83)
- deps-dev(deps-dev): bump @types/node (#82)
- deps-dev(deps-dev): bump typescript-eslint from 8.74.0 to 8.75.0 (#84)

## [0.2.3] - 2026-12-09

### Changed

- deps-dev(deps-dev): bump globals from 17.14.0 to 17.15.0 (#80)
- deps-dev(deps-dev): bump the dev-tools group with 2 updates (#79)
- deps-dev(deps-dev): bump cross-spawn from 7.0.6 to 7.1.2 (#78)
- deps-dev(deps-dev): bump minimatch from 11.0.9 to 11.0.10 (#77)
- align .github files and scripts with the template (#76)
- keep approvals on develop when a PR branch is updated (#75)

## [0.2.2] - 2026-12-02

### Fixed

- use client-id instead of the deprecated app-id for the bot token (#66)
- ignore TypeScript 7 and ESLint 10 updates until the lint tooling supports them (#64)
- consolidate prerelease routing and preserve release versions (#35)

### Changed

- deps-dev(deps-dev): bump typescript-eslint from 8.73.0 to 8.74.0 (#73)
- bump @winccoa-tools-pack/npm-winccoa-core (#72)
- deps-dev(deps-dev): bump @types/node (#71)
- bump @winccoa-tools-pack/npm-winccoa-register-project (#70)
- deps-dev(deps-dev): bump markdownlint-cli from 0.50.0 to 0.50.1 (#69)
- align .github files and scripts with the template (#68)
- prefer REPO_ADMIN_TOKEN over the bot app token for merges and branch updates (#67)
- deps-dev(deps-dev): bump typescript from 5.9.3 to 6.0.3 (#60)
- use the winccoa-tools-pack-bot app token for automated PR actions (#65)
- run integration tests manually and warn on limited test coverage (#62)
- auto-release patch and minor releases (#61)
- align .github with template-npm-shared-library (#59)
- deps-dev(deps-dev): bump markdownlint from 0.42.1 to 0.42.2 (#54)
- deps-dev(deps-dev): bump typescript-eslint from 8.72.2 to 8.73.0 (#56)
- deps-dev(deps-dev): bump markdownlint from 0.42.0 to 0.42.1 (#51)
- deps-dev(deps-dev): bump typescript-eslint from 8.72.1 to 8.72.2 (#53)
- deps-dev(deps-dev): bump prettier (#52)
- deps-dev(deps-dev): bump globals from 17.13.0 to 17.14.0 (#50)

## [0.2.1] - 2026-10-18

### Added

- add support for blacklisting files and generating reports (#32)
- add CTL style check package first draft

### Fixed

- consolidate prerelease routing and preserve release versions (#35)
- patch vulnerable markdown tooling dependencies
- clarify empty astyle --formatted stdout as clean style (#17)
- durable StyleCheck path and absolute CTL source scan (#14)

### Changed

- upmerge main to develop (#16)
- deps-dev(deps-dev): bump typescript-eslint from 8.71.0 to 8.71.1 (#31)
- deps-dev(deps-dev): bump @types/node (#29)
- deps-dev(deps-dev): bump typescript-eslint from 8.70.1 to 8.71.0 (#26)
- deps-dev(deps-dev): bump @types/node (#25)
- deps-dev(deps-dev): bump brace-expansion from 1.1.18 to 1.1.21 (#28)
- deps-dev(deps-dev): bump globals from 17.12.0 to 17.13.0 (#27)
- deps-dev(deps-dev): bump typescript-eslint from 8.70.0 to 8.70.1 (#22)
- deps-dev(deps-dev): bump prettier (#21)
- deps-dev(deps-dev): bump @types/node (#20)
- deps-dev(deps-dev): bump tsx from 4.23.13 to 4.23.15 (#23)
- deps-dev(deps-dev): bump prettier (#19)
- deps-dev(deps-dev): bump @types/node in the testing group (#18)
- document 0.1.2 StyleCheck path fixes
- merge: bring durable StyleCheck fix into release/v0.1.2
- deps-dev(deps-dev): bump typescript-eslint from 8.69.0 to 8.70.0 (#8)
- deps-dev(deps-dev): bump @types/node (#4)
- sync .github settings and workflows from template (#10)
- deps-dev(deps-dev): bump globals from 17.11.0 to 17.12.0
- fix MD036 headings in VISION.md
- style-fix
- Initial commit

## [0.2.0] - 2026-10-18

### Security

- Override vulnerable development-tool dependencies with patched versions:
  `js-yaml` 5.4.1 (GHSA-r3ph-w7gj-g6xm), `katex` 0.18.2
  (GHSA-238p-pmpm-9mq7), and `smol-toml` 1.9.0
  (GHSA-r4xh-jqrq-34v2). Overrides are scoped to their parent tools until
  upstream dependency ranges accept the fixes.

### Added

- add support for blacklisting files and generating reports (#32)
- add CTL style check package first draft
- SARIF 2.1.0 and GitLab Code Quality report exporters, original-line findings,
  portable paths, fingerprints and DevOps integration examples.
- Blacklist file/directory exclusions for check and format through repeatable
  `--blacklist`, `--blacklist-file` and corresponding API options.
- Unified original/formatted diffs in CLI output and API results, enabled by
  default with `--no-diff` to disable. Failing checks format temporary copies
  without modifying source files.
- Skipped-file reporting, line-ending diagnostics and native integration tests.

### Fixed

- clarify empty astyle --formatted stdout as clean style (#17)
- durable StyleCheck path and absolute CTL source scan (#14)

### Changed

- upmerge main to develop (#16)
- deps-dev(deps-dev): bump typescript-eslint from 8.71.0 to 8.71.1 (#31)
- deps-dev(deps-dev): bump @types/node (#29)
- deps-dev(deps-dev): bump typescript-eslint from 8.70.1 to 8.71.0 (#26)
- deps-dev(deps-dev): bump @types/node (#25)
- deps-dev(deps-dev): bump brace-expansion from 1.1.18 to 1.1.21 (#28)
- deps-dev(deps-dev): bump globals from 17.12.0 to 17.13.0 (#27)
- deps-dev(deps-dev): bump typescript-eslint from 8.70.0 to 8.70.1 (#22)
- deps-dev(deps-dev): bump prettier (#21)
- deps-dev(deps-dev): bump @types/node (#20)
- deps-dev(deps-dev): bump tsx from 4.23.13 to 4.23.15 (#23)
- deps-dev(deps-dev): bump prettier (#19)
- deps-dev(deps-dev): bump @types/node in the testing group (#18)
- deps-dev(deps-dev): bump typescript-eslint from 8.69.0 to 8.70.0 (#8)
- deps-dev(deps-dev): bump @types/node (#4)
- sync .github settings and workflows from template (#10)
- deps-dev(deps-dev): bump globals from 17.11.0 to 17.12.0
- fix MD036 headings in VISION.md
- style-fix
- Initial commit

## [0.1.2] - 2026-09-16

### Fixed

- Materialize StyleCheck to a durable workspace path so worker `proj_path`
  remains valid across fresh Docker containers in CI
- Pass absolute source paths into `astyle.ctl`; normalize with
  `makeNativePath` and validate with `isdir` before
  `getFileNamesRecursive`
- Cast numeric/bool values in astyle log strings; fail when no CTL files
  are found under the source tree

### Changed

- Style registration prefers durable StyleCheck copies over transient
  `node_modules` / `/tmp` package installs

## [0.1.1] - 2026-09-16

### Added

- add CTL style check package first draft

### Changed

- deps-dev(deps-dev): bump typescript-eslint from 8.69.0 to 8.70.0 (#8)
- deps-dev(deps-dev): bump @types/node (#4)
- sync .github settings and workflows from template (#10)
- deps-dev(deps-dev): bump globals from 17.11.0 to 17.12.0
- fix MD036 headings in VISION.md
- style-fix
- Initial commit

## [0.1.0] - 2026-09-15

### Added

- Initial CTL style check/format package with CLI `winccoa-ctrl-style`
- Bundled non-runnable WinCC OA subproject `winccoa/StyleCheck` and `astyle.ctl`
  (scripts only; no `config/` or `log/` on StyleCheck)
- Worker-project model: register StyleCheck, then runnable source with `--sub-project`
- WCCOActrl invocation via `-config <worker>/config/config` (logs stay on worker)
  and bare script name `astyle.ctl` (not a full path)
- `register` CLI command and local helpers:
  - `scripts/register-stylecheck-projects.sh`
  - `scripts/register-stylecheck-projects.ps1`
- astyle.config resolved via `getPath` (worker / StyleCheck / OA install)
- Product and development vision documents (VISION.md, docs/dev/VISION.md)

### Notes

- No CLI `--options` path; place custom `astyle.config` in the worker project when needed
