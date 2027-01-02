## [1.7.1](https://github.com/hmcldryl/KaEatSaan/compare/v1.7.0...v1.7.1) (2027-01-02)


### Bug Fixes

* apply the distance filter when location arrives after outlets load ([c1a3809](https://github.com/hmcldryl/KaEatSaan/commit/c1a3809c2cbb65eff09debe22a0d9a44edc43e26))

# [1.7.0](https://github.com/hmcldryl/KaEatSaan/compare/v1.6.0...v1.7.0) (2027-01-01)


### Bug Fixes

* **home:** stop the logo overlapping the selected name ([5bc99a9](https://github.com/hmcldryl/KaEatSaan/commit/5bc99a91fd349073049e58025e234fa3de377951))


### Features

* faster leveling with bigger XP rewards ([aa2047d](https://github.com/hmcldryl/KaEatSaan/commit/aa2047d72c747c7466b14e51f853c2d058ab3b0d))

# [1.6.0](https://github.com/hmcldryl/KaEatSaan/compare/v1.5.3...v1.6.0) (2027-01-01)


### Bug Fixes

* allow adding a kainan with blank optional fields ([3d07785](https://github.com/hmcldryl/KaEatSaan/commit/3d077850fe57b519339211816bfebc38cb390889))
* **db:** restrict review, outlet delete and edit log writes ([02147d4](https://github.com/hmcldryl/KaEatSaan/commit/02147d49a60e2fc1d0e0b46e0aee96a64fe629d1))


### Features

* share the spin result ([11b3f10](https://github.com/hmcldryl/KaEatSaan/commit/11b3f102a09773e56009b8fb230638deabb99e63))

## [1.5.3](https://github.com/hmcldryl/KaEatSaan/compare/v1.5.2...v1.5.3) (2027-01-01)


### Bug Fixes

* **map:** collapse attribution by default and widen add-modal map ([a4369b5](https://github.com/hmcldryl/KaEatSaan/commit/a4369b53588ca40539eba49cce8bebc3fd04b874))

## [1.5.2](https://github.com/hmcldryl/KaEatSaan/compare/v1.5.1...v1.5.2) (2027-01-01)


### Bug Fixes

* **map:** get fresh location and pan picker map to pin ([d05cd05](https://github.com/hmcldryl/KaEatSaan/commit/d05cd05b231d65639ff91906c195df26bd43a6b9))

## [1.5.1](https://github.com/hmcldryl/KaEatSaan/compare/v1.5.0...v1.5.1) (2026-11-17)


### Bug Fixes

* **map:** pin maplibre-gl to v5 so vector tiles render at street zoom ([1c2d04f](https://github.com/hmcldryl/KaEatSaan/commit/1c2d04f6261d64e13a1a0dfee8e22147541d3fef))

# [1.5.0](https://github.com/hmcldryl/KaEatSaan/compare/v1.4.0...v1.5.0) (2026-11-17)


### Features

* **map:** switch to MapLibre GL + OpenFreeMap tiles ([489d05b](https://github.com/hmcldryl/KaEatSaan/commit/489d05bd320b6f3d7780953f8406f1f3fa746949))

# [1.4.0](https://github.com/hmcldryl/KaEatSaan/compare/v1.3.0...v1.4.0) (2026-08-13)

Supersedes the v2.0.0 / v2.0.0-beta.1 / v2.0.0-beta.2 tags and GitHub
Releases, which were retracted — a `BREAKING CHANGE:` footer on a
storage-key-rename fix commit forced an unintended major bump under
Conventional Commits rules. No product-level breaking change was
intended; versioning is corrected back onto the 1.x line here.


### Bug Fixes

* **outlets:** classification chip, live detail data, undefined save fix ([cf47d85](https://github.com/hmcldryl/KaEatSaan/commit/cf47d85b55994a55102af5d6fa08a4b82938cab2))
* **storage:** correct kaeatsaan typo in persist keys and user-agent ([4ea29cf](https://github.com/hmcldryl/KaEatSaan/commit/4ea29cf91cf670c2adea001ce481eb93ea32b58e))


### Features

* **bug-report:** add bug report FAB with GitHub issue prefill ([1115f46](https://github.com/hmcldryl/KaEatSaan/commit/1115f46eee6f09fd3b3d3a11e70931fabc0041d5))
* **ui:** outlet detail page, XP system, merged badge, display name, floating emojis ([120fdd8](https://github.com/hmcldryl/KaEatSaan/commit/120fdd83453decc7df63a7e6b33c58d5a83a58cd))
* **wheel:** add kainan list, reposition wheel, add loading skeleton ([3a8d642](https://github.com/hmcldryl/KaEatSaan/commit/3a8d64278932cba139f08121e49985154d28af8c))


### Chores

* collapse to single main-branch workflow, drop dev Firebase project/environment, add canonical domain handling for kaeatsaan.com ([9ce3f3a5](https://github.com/hmcldryl/KaEatSaan/commit/9ce3f3a58))


### Notes

* **storage:** persist keys renamed (`kaetsaan-favorites`,
`kaetsaan-history`, `kaetsaan-location` → `kaeatsaan-*`) — existing
users' saved favorites, history, and location are dropped on next
load; old keys are orphaned, not migrated.

* **storage:** renamed persist keys (kaetsaan-favorites,
kaetsaan-history, kaetsaan-location -> kaeatsaan-*) drop existing
users' saved favorites, history, and location on next load — old
keys are orphaned, not migrated.

# [1.2.0-beta.20](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.19...v1.2.0-beta.20) (2026-06-30)


### Features

* **ui:** outlet detail page, XP system, merged badge, display name, floating emojis ([120fdd8](https://github.com/hmcldryl/KaEatSaan/commit/120fdd83453decc7df63a7e6b33c58d5a83a58cd))

# [1.2.0-beta.19](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.18...v1.2.0-beta.19) (2026-06-30)


### Bug Fixes

* **outlets:** classification chip, live detail data, undefined save fix ([cf47d85](https://github.com/hmcldryl/KaEatSaan/commit/cf47d85b55994a55102af5d6fa08a4b82938cab2))

# [1.2.0-beta.18](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.17...v1.2.0-beta.18) (2026-06-29)


### Bug Fixes

* **about-modal:** changelog as single accordion section, versions flat inside ([538701f](https://github.com/hmcldryl/KaEatSaan/commit/538701f19d420365544dc6e5658255bf212befb4))
* **cards:** move delete IconButton outside CardActionArea to fix nested button error ([e5e2030](https://github.com/hmcldryl/KaEatSaan/commit/e5e2030a933c1aa1341fcc6939359359328dcadb))


### Features

* **ui:** add spring animations to cards, accordion changelog, compact filters, update about modal ([f9f1cbc](https://github.com/hmcldryl/KaEatSaan/commit/f9f1cbc1448b96c50f4c315d2923d01c6871a787))

# [1.2.0-beta.17](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.16...v1.2.0-beta.17) (2026-06-29)


### Bug Fixes

* **cards**: move delete IconButton outside CardActionArea to fix nested button error ([e5e2030](https://github.com/hmcldryl/KaEatSaan/commit/e5e2030a))
* **edit-modal:** guard against undefined/invalid Select values from DB ([fb522aa](https://github.com/hmcldryl/KaEatSaan/commit/fb522aa8cc6fa618a20ac26fd177b84ae982d60e))
* **edit-modal:** remove hCaptcha, gate edits on auth only ([30949be](https://github.com/hmcldryl/KaEatSaan/commit/30949bed76233e19c1ceadc09889be3ce6e23d6a))


### Features

* **ui:** add spring animations to cards, accordion changelog, compact filters, update about modal ([f9f1cbc](https://github.com/hmcldryl/KaEatSaan/commit/f9f1cbc1))

# [1.2.0-beta.16](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.15...v1.2.0-beta.16) (2026-06-29)


### Bug Fixes

* **detail-modal:** fix header spacing, center rating, remove chip/location border ([7d11192](https://github.com/hmcldryl/KaEatSaan/commit/7d1119268b257a4c0f9e0ecd4ba1c9674aa9bcbc))
* **detail-modal:** remove icon from location link, tighten header padding ([7f100f0](https://github.com/hmcldryl/KaEatSaan/commit/7f100f06d9497384e65c5051adc155e90fd81ace))
* **map:** default borderRadius to 0, remove hardcoded 16px on loading state ([c9c686c](https://github.com/hmcldryl/KaEatSaan/commit/c9c686cb40f1e3c7237f7efc81dc0ee20e354542))

# [1.2.0-beta.15](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.14...v1.2.0-beta.15) (2026-06-29)


### Features

* **ui:** unify text scale, spacing, and layout across all screens ([f075564](https://github.com/hmcldryl/KaEatSaan/commit/f075564c06ef80f8313afbead94a78daddbc9b2d))

# [1.2.0-beta.14](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.13...v1.2.0-beta.14) (2026-06-29)


### Bug Fixes

* use live review count/rating in detail modal, always show rating in result modal ([b280d25](https://github.com/hmcldryl/KaEatSaan/commit/b280d2578532c07d6a8b0a4d4dc9bb2ce1e0de71))

# [1.2.0-beta.13](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.12...v1.2.0-beta.13) (2026-06-29)


### Features

* add community editing, gamification sync, update logs, about modal, and UI polish ([d5dfc8f](https://github.com/hmcldryl/KaEatSaan/commit/d5dfc8f23e0099ffe51db6bdb70d204354bb63e5))

# [1.2.0](https://github.com/hmcldryl/KaEatSaan/compare/v1.1.0...v1.2.0) (2026-06-29)


### Bug Fixes

* align wheel result calculation with visual display ([5c50c57](https://github.com/hmcldryl/KaEatSaan/commit/5c50c57f905b2ac81dc9888c36d77d248ce7b884))
* calculate wheel result from exact final rotation value ([15a49b9](https://github.com/hmcldryl/KaEatSaan/commit/15a49b9fb0aef0ca6f9b023e0b935952c26d9bdb))
* **ci:** add environment context to build job for secret access ([532cc03](https://github.com/hmcldryl/KaEatSaan/commit/532cc038b706f765fbb518d9f10d06e753143386))
* **ci:** add nanosecond timestamp to build-id.txt for unique Firebase versions ([e56aa9e](https://github.com/hmcldryl/KaEatSaan/commit/e56aa9e20ac3af1b205b7dc290a6516956b45132))
* **ci:** fix git auth for semantic-release by setting remote URL explicitly ([067b371](https://github.com/hmcldryl/KaEatSaan/commit/067b3713b0031c017f6cfad0e3351215996355f4))
* **ci:** handle already-active-version error with post-deploy site check ([dc36f5e](https://github.com/hmcldryl/KaEatSaan/commit/dc36f5ed7e94e4afee43c8c1de61e759daa32eba))
* **ci:** inject GITHUB_SHA into bundle to guarantee unique Firebase versions ([cdd1b70](https://github.com/hmcldryl/KaEatSaan/commit/cdd1b702aade7499bcb09660c0d31272a8950826))
* **ci:** pass NEXT_PUBLIC_BUILD_ID explicitly from github.sha in build step ([e3a5d57](https://github.com/hmcldryl/KaEatSaan/commit/e3a5d57a1478ef784dd369123a243d9ed2c7f0de))
* **ci:** remove environment context from release and notify jobs ([5ef3bd7](https://github.com/hmcldryl/KaEatSaan/commit/5ef3bd7a7218c7f012b0fa4dbe159b6254fdfc17))
* **ci:** skip build/deploy when semantic-release cuts no new release ([43ef001](https://github.com/hmcldryl/KaEatSaan/commit/43ef001d2141f5b338d97435208c8fb250ea8e17))
* **ci:** stamp out/ with commit SHA after build to force unique Firebase version ([8b176ea](https://github.com/hmcldryl/KaEatSaan/commit/8b176ea24b3bec794053dcd21f2943a55984d1c1))
* **ci:** use generateBuildId to guarantee unique Firebase versions per commit ([5b1cf4c](https://github.com/hmcldryl/KaEatSaan/commit/5b1cf4c900cada66482dbf3071f3317111adcd42))
* **favicon:** replace app favicon and add cache headers for icons ([34d5e7d](https://github.com/hmcldryl/KaEatSaan/commit/34d5e7dbea279d8ac1452bad94a2ccc1a121c33b))
* resolve bugs, lint errors, and update docs ([940dcd8](https://github.com/hmcldryl/KaEatSaan/commit/940dcd8fd463771304192f09a9f227870c7123c0))
* resolve TypeScript build errors in RouletteWheel and AppLayout ([07f44e3](https://github.com/hmcldryl/KaEatSaan/commit/07f44e3320cc5855ddef3123aa376ce0b14be449))
* roleta alignment on wide screens, update .gitignore file ([1219f94](https://github.com/hmcldryl/KaEatSaan/commit/1219f94c44621d53508c3643b40830c9beb6a3da))


### Features

* **map:** custom styled tiles, animated marker, and entry animation ([4276228](https://github.com/hmcldryl/KaEatSaan/commit/427622837ab21f8daa5136bf46fca5d97d55b982))
* polish gamified home screen UI ([26ab454](https://github.com/hmcldryl/KaEatSaan/commit/26ab454c23823b50a01dad879cea246282b19bfd)), closes [#FF6B35](https://github.com/hmcldryl/KaEatSaan/issues/FF6B35)
* redesign home screen with gamified PWA UI ([d343067](https://github.com/hmcldryl/KaEatSaan/commit/d343067862377efe95474d4f4658483110475a70))
* **ui:** overhaul home screen and make layout fully responsive ([1548050](https://github.com/hmcldryl/KaEatSaan/commit/1548050f9e019cb17309bbbea759511e021f4e12))
* update branding, theme colors, and curvy MUI style ([f668ffc](https://github.com/hmcldryl/KaEatSaan/commit/f668ffc37765cffa745dcbccd4d31d0009e35275)), closes [#FF6B35](https://github.com/hmcldryl/KaEatSaan/issues/FF6B35) [#E37725](https://github.com/hmcldryl/KaEatSaan/issues/E37725) [#FFF8F2](https://github.com/hmcldryl/KaEatSaan/issues/FFF8F2) [#F0DFD0](https://github.com/hmcldryl/KaEatSaan/issues/F0DFD0)
* **wheel:** polish UI, optimize canvas perf, update primary color ([65e0a9e](https://github.com/hmcldryl/KaEatSaan/commit/65e0a9ecc2604c580b62578b089ffd87b1a65bdb)), closes [#E37725](https://github.com/hmcldryl/KaEatSaan/issues/E37725) [#FF6B35](https://github.com/hmcldryl/KaEatSaan/issues/FF6B35)

# [1.2.0-beta.12](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.11...v1.2.0-beta.12) (2026-06-29)


### Bug Fixes

* **favicon:** replace app favicon and add cache headers for icons ([34d5e7d](https://github.com/hmcldryl/KaEatSaan/commit/34d5e7dbea279d8ac1452bad94a2ccc1a121c33b))

# [1.2.0-beta.11](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.10...v1.2.0-beta.11) (2026-06-29)


### Features

* polish gamified home screen UI ([26ab454](https://github.com/hmcldryl/KaEatSaan/commit/26ab454c23823b50a01dad879cea246282b19bfd)), closes [#FF6B35](https://github.com/hmcldryl/KaEatSaan/issues/FF6B35)
* redesign home screen with gamified PWA UI ([d343067](https://github.com/hmcldryl/KaEatSaan/commit/d343067862377efe95474d4f4658483110475a70))
* **ui:** overhaul home screen and make layout fully responsive ([1548050](https://github.com/hmcldryl/KaEatSaan/commit/1548050f9e019cb17309bbbea759511e021f4e12))
* **wheel:** polish UI, optimize canvas perf, update primary color ([65e0a9e](https://github.com/hmcldryl/KaEatSaan/commit/65e0a9ecc2604c580b62578b089ffd87b1a65bdb)), closes [#E37725](https://github.com/hmcldryl/KaEatSaan/issues/E37725) [#FF6B35](https://github.com/hmcldryl/KaEatSaan/issues/FF6B35)

# [1.2.0-beta.10](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.9...v1.2.0-beta.10) (2026-06-28)


### Bug Fixes

* **ci:** handle already-active-version error with post-deploy site check ([dc36f5e](https://github.com/hmcldryl/KaEatSaan/commit/dc36f5ed7e94e4afee43c8c1de61e759daa32eba))

# [1.2.0-beta.9](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.8...v1.2.0-beta.9) (2026-06-28)


### Bug Fixes

* **ci:** add nanosecond timestamp to build-id.txt for unique Firebase versions ([e56aa9e](https://github.com/hmcldryl/KaEatSaan/commit/e56aa9e20ac3af1b205b7dc290a6516956b45132))

# [1.2.0-beta.8](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.7...v1.2.0-beta.8) (2026-06-28)


### Bug Fixes

* **ci:** stamp out/ with commit SHA after build to force unique Firebase version ([8b176ea](https://github.com/hmcldryl/KaEatSaan/commit/8b176ea24b3bec794053dcd21f2943a55984d1c1))

# [1.2.0-beta.7](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.6...v1.2.0-beta.7) (2026-06-28)


### Bug Fixes

* **ci:** use generateBuildId to guarantee unique Firebase versions per commit ([5b1cf4c](https://github.com/hmcldryl/KaEatSaan/commit/5b1cf4c900cada66482dbf3071f3317111adcd42))

# [1.2.0-beta.6](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.5...v1.2.0-beta.6) (2026-06-28)


### Bug Fixes

* **ci:** pass NEXT_PUBLIC_BUILD_ID explicitly from github.sha in build step ([e3a5d57](https://github.com/hmcldryl/KaEatSaan/commit/e3a5d57a1478ef784dd369123a243d9ed2c7f0de))


### Features

* **map:** custom styled tiles, animated marker, and entry animation ([4276228](https://github.com/hmcldryl/KaEatSaan/commit/427622837ab21f8daa5136bf46fca5d97d55b982))

# [1.2.0-beta.5](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.4...v1.2.0-beta.5) (2026-06-28)


### Bug Fixes

* **ci:** inject GITHUB_SHA into bundle to guarantee unique Firebase versions ([cdd1b70](https://github.com/hmcldryl/KaEatSaan/commit/cdd1b702aade7499bcb09660c0d31272a8950826))

# [1.2.0-beta.4](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.3...v1.2.0-beta.4) (2026-06-28)


### Bug Fixes

* **ci:** skip build/deploy when semantic-release cuts no new release ([43ef001](https://github.com/hmcldryl/KaEatSaan/commit/43ef001d2141f5b338d97435208c8fb250ea8e17))

# [1.2.0-beta.3](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.2...v1.2.0-beta.3) (2026-06-28)


### Bug Fixes

* **ci:** remove environment context from release and notify jobs ([5ef3bd7](https://github.com/hmcldryl/KaEatSaan/commit/5ef3bd7a7218c7f012b0fa4dbe159b6254fdfc17))

# [1.2.0-beta.2](https://github.com/hmcldryl/KaEatSaan/compare/v1.2.0-beta.1...v1.2.0-beta.2) (2026-06-28)


### Bug Fixes

* **ci:** add environment context to build job for secret access ([532cc03](https://github.com/hmcldryl/KaEatSaan/commit/532cc038b706f765fbb518d9f10d06e753143386))

# [1.2.0-beta.1](https://github.com/hmcldryl/KaEatSaan/compare/v1.1.1-beta.3...v1.2.0-beta.1) (2026-06-28)


### Bug Fixes

* **ci:** fix git auth for semantic-release by setting remote URL explicitly ([067b371](https://github.com/hmcldryl/KaEatSaan/commit/067b3713b0031c017f6cfad0e3351215996355f4))
* resolve bugs, lint errors, and update docs ([940dcd8](https://github.com/hmcldryl/KaEatSaan/commit/940dcd8fd463771304192f09a9f227870c7123c0))


### Features

* update branding, theme colors, and curvy MUI style ([f668ffc](https://github.com/hmcldryl/KaEatSaan/commit/f668ffc37765cffa745dcbccd4d31d0009e35275)), closes [#FF6B35](https://github.com/hmcldryl/KaEatSaan/issues/FF6B35) [#E37725](https://github.com/hmcldryl/KaEatSaan/issues/E37725) [#FFF8F2](https://github.com/hmcldryl/KaEatSaan/issues/FFF8F2) [#F0DFD0](https://github.com/hmcldryl/KaEatSaan/issues/F0DFD0)

## [1.1.1-beta.3](https://github.com/hmcldryl/KaEatSaan/compare/v1.1.1-beta.2...v1.1.1-beta.3) (2026-04-21)


### Bug Fixes

* resolve TypeScript build errors in RouletteWheel and AppLayout ([07f44e3](https://github.com/hmcldryl/KaEatSaan/commit/07f44e3320cc5855ddef3123aa376ce0b14be449))

## [1.1.1-beta.2](https://github.com/hmcldryl/KaEatSaan/compare/v1.1.1-beta.1...v1.1.1-beta.2) (2026-04-21)


### Bug Fixes

* roleta alignment on wide screens, update .gitignore file ([1219f94](https://github.com/hmcldryl/KaEatSaan/commit/1219f94c44621d53508c3643b40830c9beb6a3da))

## [1.1.1-beta.1](https://github.com/hmcldryl/KaEatSaan/compare/v1.1.0...v1.1.1-beta.1) (2026-01-26)


### Bug Fixes

* align wheel result calculation with visual display ([5c50c57](https://github.com/hmcldryl/KaEatSaan/commit/5c50c57f905b2ac81dc9888c36d77d248ce7b884))
* calculate wheel result from exact final rotation value ([15a49b9](https://github.com/hmcldryl/KaEatSaan/commit/15a49b9fb0aef0ca6f9b023e0b935952c26d9bdb))

# [1.1.0](https://github.com/hmcldryl/KaEatSaan/compare/v1.0.0...v1.1.0) (2026-01-25)


### Bug Fixes

* configure checkout to use PAT for git push credentials ([161172f](https://github.com/hmcldryl/KaEatSaan/commit/161172f72a75800ae15e5263b5db1a8b57650d5e))
* update node version to 22 for semantic-release compatibility ([fd59d7e](https://github.com/hmcldryl/KaEatSaan/commit/fd59d7e5f18e631a9c4bf745fe4fd71cb9f1c38f))
* use PAT for semantic-release to bypass branch protection ([a5e881f](https://github.com/hmcldryl/KaEatSaan/commit/a5e881f2ff6ffa7c7082313ff888297afdd74d91))


### Features

* add automatic versioning ([4d16149](https://github.com/hmcldryl/KaEatSaan/commit/4d161491d8b87ca2700e977075d6b4fd19320636))
* add discord webhook notifications for deployments ([fc08383](https://github.com/hmcldryl/KaEatSaan/commit/fc08383dc3d06a5cb1b7de2119bd4e3d9d6f2470))
* add semantic versioning with auto-increment on develop and main ([9ecdbfd](https://github.com/hmcldryl/KaEatSaan/commit/9ecdbfdec16f07b336e90ac60e86b8a253683659))

# [1.1.0-beta.4](https://github.com/hmcldryl/KaEatSaan/compare/v1.1.0-beta.3...v1.1.0-beta.4) (2026-01-25)


### Bug Fixes

* configure checkout to use PAT for git push credentials ([161172f](https://github.com/hmcldryl/KaEatSaan/commit/161172f72a75800ae15e5263b5db1a8b57650d5e))

# [1.1.0-beta.3](https://github.com/hmcldryl/KaEatSaan/compare/v1.1.0-beta.2...v1.1.0-beta.3) (2026-01-25)


### Bug Fixes

* use PAT for semantic-release to bypass branch protection ([a5e881f](https://github.com/hmcldryl/KaEatSaan/commit/a5e881f2ff6ffa7c7082313ff888297afdd74d91))

# [1.1.0-beta.2](https://github.com/hmcldryl/KaEatSaan/compare/v1.1.0-beta.1...v1.1.0-beta.2) (2026-01-25)


### Features

* add discord webhook notifications for deployments ([fc08383](https://github.com/hmcldryl/KaEatSaan/commit/fc08383dc3d06a5cb1b7de2119bd4e3d9d6f2470))

# [1.1.0-beta.1](https://github.com/hmcldryl/KaEatSaan/compare/v1.0.0...v1.1.0-beta.1) (2026-01-25)


### Bug Fixes

* update node version to 22 for semantic-release compatibility ([fd59d7e](https://github.com/hmcldryl/KaEatSaan/commit/fd59d7e5f18e631a9c4bf745fe4fd71cb9f1c38f))


### Features

* add automatic versioning ([4d16149](https://github.com/hmcldryl/KaEatSaan/commit/4d161491d8b87ca2700e977075d6b4fd19320636))
* add semantic versioning with auto-increment on develop and main ([9ecdbfd](https://github.com/hmcldryl/KaEatSaan/commit/9ecdbfdec16f07b336e90ac60e86b8a253683659))
