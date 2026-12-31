## [6.7.3](https://github.com/jayree/sfdx-plugin-manifest/compare/6.7.2...6.7.3) (2026-12-31)


### Bug Fixes

* **deps:** bump js-yaml from 3.15.2 to 3.15.3 ([#2660](https://github.com/jayree/sfdx-plugin-manifest/issues/2660)) ([6cb06d2](https://github.com/jayree/sfdx-plugin-manifest/commit/6cb06d21bfbadb5907b1079f3a7f72f4a9626e1a))
  *   Limit string length when converting array keys to strings to prevent potential DoS.

## [6.7.2](https://github.com/jayree/sfdx-plugin-manifest/compare/6.7.1...6.7.2) (2026-12-31)


### Bug Fixes

* **deps:** bump ws from 8.23.2 to 8.23.4 ([#2659](https://github.com/jayree/sfdx-plugin-manifest/issues/2659)) ([1fa63c9](https://github.com/jayree/sfdx-plugin-manifest/commit/1fa63c941056b8bbbd2d49d72c3a792b3e663d97))
  *   Fixed a remote DoS vulnerability caused by decompression not being aborted when the payload limit was exceeded (0eecddb9). See [GHSA-8862-65x6-997w](https://github.com/websockets/ws/security/advisories/GHSA-8862-65x6-997w) for the details.
  *   Fixed a remote DoS vulnerability caused by quadratic time processing of many small buffered chunks (568e954c). See [GHSA-25qv-j4h4-x525](https://github.com/websockets/ws/security/advisories/GHSA-25qv-j4h4-x525) for the details.
  *   The `Allow` header in now sent with the 405 response ([#2370](https://redirect.github.com/websockets/ws/issues/2370)).
  *   Invalid extension negotiation responses are no longer accepted (56d7ea9b).
  *   The opening handshake is now aborted if an intermediate response is received (32a3f0f8).
  *   The opening handshake is now aborted if more than one extension negotiation response is received (068aea44).
  *   Context takeover is now properly disabled if the `client_no_context_takeover` parameter is sent in the extension negotiation offer but not echoed back (f0c7ba61).
  *   The `Upgrade` header is now sent with the 426 response ([#2374](https://redirect.github.com/websockets/ws/issues/2374)).

## [6.7.1](https://github.com/jayree/sfdx-plugin-manifest/compare/6.7.0...6.7.1) (2026-12-31)


### Bug Fixes

* **deps:** bump @isaacs/nonrecursive-glob-match from 1.1.0 to 1.1.14 ([#2658](https://github.com/jayree/sfdx-plugin-manifest/issues/2658)) ([43f5075](https://github.com/jayree/sfdx-plugin-manifest/commit/43f5075ce604bd5e723e9947989cd385c9a58652))
  *   Update ubqtest to 2.0.0 (45728d0)
  *   ci: update actions in the CI workflow to v7 (8c1fe34)
  *   Match other alternatives when a class cannot match (9fa51dc)
  *   update deps (315cd32)
  *   Test the negation run limit by the error, not the time (2dd74e9)
  *   Clear the DFA cache when a known state gets a new char (f05f1a6)
  *   build docs with `@​isaacs/typedoc` (706318f)
  *   update all deps (fbaf095)
  *   add the module-sync export (23f5f2a)
  *   bundle with tshy (aca29d6)
  *   build with typescript 7 (1a97e49)
  *   sourcemaps plugin (9248998)
  *   Add oxlint and oxfmt devDeps (4b715ed)
  *   npm pkg fix (58caee7)
  *   limit the work of one test() call (bcaf577)
  *   add repo for oidc (e3efc77)

## [6.7.0](https://github.com/jayree/sfdx-plugin-manifest/compare/6.6.14...6.7.0) (2026-12-28)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2650](https://github.com/jayree/sfdx-plugin-manifest/issues/2650)) ([424d5e3](https://github.com/jayree/sfdx-plugin-manifest/commit/424d5e309af7bbb539449b3077a5959e058057f8))
  * add WaveDataCloudFieldXmd to metadata registry ([#1898](https://github.com/forcedotcom/source-deploy-retrieve/issues/1898)) ([f4de79d](https://github.com/forcedotcom/source-deploy-retrieve/commit/f4de79d248fd8ae237f497951609d9fc55087583))
  * add SchedulingPolicy to metadata registry ([#1899](https://github.com/forcedotcom/source-deploy-retrieve/issues/1899)) ([38443cd](https://github.com/forcedotcom/source-deploy-retrieve/commit/38443cd659512bc69228befb667194b74607c30a))

## [6.6.14](https://github.com/jayree/sfdx-plugin-manifest/compare/6.6.13...6.6.14) (2026-12-28)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.53 to 1.2.54 ([#2657](https://github.com/jayree/sfdx-plugin-manifest/issues/2657)) ([7886bce](https://github.com/jayree/sfdx-plugin-manifest/commit/7886bce01c063d82e4027329b8c4424af3a8a859))
  * **deps:** bump marked-terminal from 8.0.0 to 8.0.4 ([#1246](https://github.com/jayree/changelog/issues/1246)) ([8ff9bc4](https://github.com/jayree/changelog/commit/8ff9bc4312a40389615d055236c17350dd26fb38))

## [6.6.13](https://github.com/jayree/sfdx-plugin-manifest/compare/6.6.12...6.6.13) (2026-12-28)


### Bug Fixes

* **deps:** bump @oclif/core from 5.1.18 to 5.1.20 ([#2648](https://github.com/jayree/sfdx-plugin-manifest/issues/2648)) ([31df8fa](https://github.com/jayree/sfdx-plugin-manifest/commit/31df8fa653e9fb881fc22174e1db7addc9303ac2))
  * **deps:** bump postcss-selector-parser from 7.1.6 to 7.2.1 ([702e8a2](https://github.com/oclif/core/commit/702e8a262a5db58ff25196bf5b0a199dd25c24ba))
  * **deps:** bump semver from 7.8.5 to 7.8.6 ([39111a8](https://github.com/oclif/core/commit/39111a81aee54384b09f4d00aad7145c4e6c4eed))

## [6.6.12](https://github.com/jayree/sfdx-plugin-manifest/compare/6.6.11...6.6.12) (2026-12-28)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.45.16 to 1.46.0 ([#2649](https://github.com/jayree/sfdx-plugin-manifest/issues/2649)) ([88f897b](https://github.com/jayree/sfdx-plugin-manifest/commit/88f897be7456c02dd5cfe9af66e2bdfce88797d1))
  * Added 'blame' command ([#2583](https://github.com/isomorphic-git/isomorphic-git/issues/2583)) ([8e0e5e8](https://github.com/isomorphic-git/isomorphic-git/commit/8e0e5e8cc5c059a10d035795c27bc817e9d68798))

## [6.6.11](https://github.com/jayree/sfdx-plugin-manifest/compare/6.6.10...6.6.11) (2026-12-28)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.48 to 1.2.53 ([#2655](https://github.com/jayree/sfdx-plugin-manifest/issues/2655)) ([7a82011](https://github.com/jayree/sfdx-plugin-manifest/commit/7a82011d6366ea3809db0da91fa8845e37b55c8e))
  * **deps:** bump cross-spawn from 7.0.6 to 7.1.2 ([#1220](https://github.com/jayree/changelog/issues/1220)) ([ecec44e](https://github.com/jayree/changelog/commit/ecec44ef1fce825787d55736b94b01591040d3ae))
  * **deps:** bump websocket-driver from 0.7.5 to 0.8.3 ([#1221](https://github.com/jayree/changelog/issues/1221)) ([f070960](https://github.com/jayree/changelog/commit/f0709606c8e1ce06a2f5879567786855da3235e2))
  * **deps:** bump es-toolkit from 1.46.1 to 1.54.0 ([#1237](https://github.com/jayree/changelog/issues/1237)) ([95b31a8](https://github.com/jayree/changelog/commit/95b31a8789afe78fb60988ef1148bec76724d22b))
  * **deps:** bump marked from 18.2.1 to 18.4.1 ([#1239](https://github.com/jayree/changelog/issues/1239)) ([1cfda69](https://github.com/jayree/changelog/commit/1cfda694f9430e9d5b6bb39fd0e0da6c9a46e526))
  * **deps:** bump marked from 18.4.1 to 18.4.4 ([#1243](https://github.com/jayree/changelog/issues/1243)) ([3358e54](https://github.com/jayree/changelog/commit/3358e5489859b8fd2cf4277fea0760f69fc1ff59))

## [6.6.10](https://github.com/jayree/sfdx-plugin-manifest/compare/6.6.9...6.6.10) (2026-12-27)


### Bug Fixes

* **deps:** bump fast-deep-equal from 3.1.3 to 3.1.5 ([#2645](https://github.com/jayree/sfdx-plugin-manifest/issues/2645)) ([1f73ac0](https://github.com/jayree/sfdx-plugin-manifest/commit/1f73ac0c1b202d96ef72aa37c27bf648db90e339))
  *   Objects with `valueOf` or `toString` data and objects without a prototype are compared by their properties instead of throwing a TypeError ([#111](https://redirect.github.com/epoberezkin/fast-deep-equal/issues/111), [#141](https://redirect.github.com/epoberezkin/fast-deep-equal/issues/141)).

## [6.6.9](https://github.com/jayree/sfdx-plugin-manifest/compare/6.6.8...6.6.9) (2026-12-27)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.12.1 to 5.12.2 ([#2646](https://github.com/jayree/sfdx-plugin-manifest/issues/2646)) ([a3e6af0](https://github.com/jayree/sfdx-plugin-manifest/commit/a3e6af06fa23c81cafb7631c2f75bcb493446689))
  * Bump github/codeql-action/init from 4.39.1 to 4.39.4 by @dependabot[bot] in https://github.com/NaturalIntelligence/fast-xml-parser/pull/940
  * Bump github/codeql-action/analyze from 4.39.1 to 4.39.4 by @dependabot[bot] in https://github.com/NaturalIntelligence/fast-xml-parser/pull/941
  * Bump zizmorcore/zizmor-action from 0.8.0 to 0.9.2 by @dependabot[bot] in https://github.com/NaturalIntelligence/fast-xml-parser/pull/942

## [6.6.8](https://github.com/jayree/sfdx-plugin-manifest/compare/6.6.7...6.6.8) (2026-12-27)


### Bug Fixes

* limit deletions to --source-dir and resolve all commit ranges ([#2643](https://github.com/jayree/sfdx-plugin-manifest/issues/2643)) ([a1f7948](https://github.com/jayree/sfdx-plugin-manifest/commit/a1f7948f4cb319d37ba4798a6e79ce8a9402a9b9))

## [6.6.7](https://github.com/jayree/sfdx-plugin-manifest/compare/6.6.6...6.6.7) (2026-12-27)


### Bug Fixes

* do not run out of memory when comparing large label files ([5bdb184](https://github.com/jayree/sfdx-plugin-manifest/commit/5bdb184ba3fc01855d3ff312cc11fdb362b4ab04))

## [6.6.6](https://github.com/jayree/sfdx-plugin-manifest/compare/6.6.5...6.6.6) (2026-12-27)


### Bug Fixes

* resolve ancestors and moved files when comparing commits ([8d22aec](https://github.com/jayree/sfdx-plugin-manifest/commit/8d22aec2cbb4502d9bdb988ceb181b237c776a9b))

## [6.6.5](https://github.com/jayree/sfdx-plugin-manifest/compare/6.6.4...6.6.5) (2026-12-27)


### Performance Improvements

* read Git objects faster and bundle less ([#2639](https://github.com/jayree/sfdx-plugin-manifest/issues/2639)) ([d9eb0f9](https://github.com/jayree/sfdx-plugin-manifest/commit/d9eb0f92b9db88137a91cf21447bc180415f6950))

## [6.6.4](https://github.com/jayree/sfdx-plugin-manifest/compare/6.6.3...6.6.4) (2026-12-24)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.44.19 to 1.45.16 ([#2610](https://github.com/jayree/sfdx-plugin-manifest/issues/2610)) ([d1fb6a6](https://github.com/jayree/sfdx-plugin-manifest/commit/d1fb6a60da93fa0ef33b259cfbf4ef4c244edc1b))
  * add noHooks and noConfig options to init and clone ([#2472](https://github.com/isomorphic-git/isomorphic-git/issues/2472)) ([87ce7f4](https://github.com/isomorphic-git/isomorphic-git/commit/87ce7f40ce8311dc0c5d63743cdfb5473a5b9120))
  * stop cherry-pick and stash apply writing through a symlink dest ([#2531](https://github.com/isomorphic-git/isomorphic-git/issues/2531)) ([ea98a9b](https://github.com/isomorphic-git/isomorphic-git/commit/ea98a9b36f5668de245ad5a928f2df2ef0430d28))
  * stop pack inflation past the declared object size ([#2535](https://github.com/isomorphic-git/isomorphic-git/issues/2535)) ([31b26c4](https://github.com/isomorphic-git/isomorphic-git/commit/31b26c445cfe4c8c99c69112a63d62e7be566a8d))
  * don't let a status refresh undo, resolve or change the index ([#2577](https://github.com/isomorphic-git/isomorphic-git/issues/2577)) ([fbfae92](https://github.com/isomorphic-git/isomorphic-git/commit/fbfae929f04924164ce336d024856561f1664d3d))
  * speed up statusMatrix ~40% by reading the index once per walk ([#2546](https://github.com/isomorphic-git/isomorphic-git/issues/2546)) ([75f2394](https://github.com/isomorphic-git/isomorphic-git/commit/75f23946635babdabd1a57741c6ada8b0efe4067)), closes [#2448](https://github.com/isomorphic-git/isomorphic-git/issues/2448)
  * keep BOM and skip binary files when applying core.autocrlf in add ([#2486](https://github.com/isomorphic-git/isomorphic-git/issues/2486)) ([ad27da3](https://github.com/isomorphic-git/isomorphic-git/commit/ad27da34c90cdead61996f991917f794cd6509d2)), closes [#2482](https://github.com/isomorphic-git/isomorphic-git/issues/2482)
  * **log:** prevent duplicate shared ancestors in merge history ([#2497](https://github.com/isomorphic-git/isomorphic-git/issues/2497)) ([e6373bc](https://github.com/isomorphic-git/isomorphic-git/commit/e6373bcdfef82ae58228054ea11f023a16c4f225)), closes [#2488](https://github.com/isomorphic-git/isomorphic-git/issues/2488)
  * remove a file a cherry-pick deletes from the index ([#2519](https://github.com/isomorphic-git/isomorphic-git/issues/2519)) ([891200e](https://github.com/isomorphic-git/isomorphic-git/commit/891200ea2ec7ed044f097b7371cd4d023c8f81ad)), closes [#2518](https://github.com/isomorphic-git/isomorphic-git/issues/2518)
  * **checkout:** handle path transitions between directory and file ([#2498](https://github.com/isomorphic-git/isomorphic-git/issues/2498)) ([9ab611b](https://github.com/isomorphic-git/isomorphic-git/commit/9ab611b409002e4631dfbf08349897de65a7e462)), closes [#2487](https://github.com/isomorphic-git/isomorphic-git/issues/2487)
  * don't remove files through a symlinked directory in cherryPick and stash apply ([#2540](https://github.com/isomorphic-git/isomorphic-git/issues/2540)) ([919aa3a](https://github.com/isomorphic-git/isomorphic-git/commit/919aa3ad4e5e68cdcf4b65639d39c28bbc9142fc))
  * drop the cached index when writing it fails ([#2550](https://github.com/isomorphic-git/isomorphic-git/issues/2550)) ([7dba45d](https://github.com/isomorphic-git/isomorphic-git/commit/7dba45df3e83263dc7c42d078333ae664516a499))
  * keep the executable bit when the file system reports no file modes ([#2551](https://github.com/isomorphic-git/isomorphic-git/issues/2551)) ([01f151f](https://github.com/isomorphic-git/isomorphic-git/commit/01f151f367eaacc45eb911a7972f75b419e579c9))
  * extract commit signature payloads independently of armor ([#2481](https://github.com/isomorphic-git/isomorphic-git/issues/2481)) ([cd30186](https://github.com/isomorphic-git/isomorphic-git/commit/cd301867892c066638771a8c29c2905e48a93d90))
  * do not treat a directory under refs/ as a ref ([#2574](https://github.com/isomorphic-git/isomorphic-git/issues/2574)) ([1ababec](https://github.com/isomorphic-git/isomorphic-git/commit/1ababec69d7c1e2e5a423b0eb01e30eb7c403be7)), closes [#2572](https://github.com/isomorphic-git/isomorphic-git/issues/2572)
  * reject a pack index whose object count does not fit ([#2536](https://github.com/isomorphic-git/isomorphic-git/issues/2536)) ([4d41153](https://github.com/isomorphic-git/isomorphic-git/commit/4d4115387742e9f96536ad6a57d0150df90de7dc))
  * stop pack delta resolution from looping forever ([#2537](https://github.com/isomorphic-git/isomorphic-git/issues/2537)) ([dee575b](https://github.com/isomorphic-git/isomorphic-git/commit/dee575b6794ea9442c8c4fa286f101a52fa3a3e4))
  * use the remote ref to classify push updates ([#2530](https://github.com/isomorphic-git/isomorphic-git/issues/2530)) ([50f0c7b](https://github.com/isomorphic-git/isomorphic-git/commit/50f0c7bfd6133e1fe9fb6cd838f7c8c1e18d8032)), closes [#1854](https://github.com/isomorphic-git/isomorphic-git/issues/1854)
  * don't write a file through a symlink whose name differs only in case in checkout ([#2541](https://github.com/isomorphic-git/isomorphic-git/issues/2541)) ([191e8bd](https://github.com/isomorphic-git/isomorphic-git/commit/191e8bd1a7827393a069718df7fc20f33b80d00d))
  * read a variable on the same line as its section header ([#2528](https://github.com/isomorphic-git/isomorphic-git/issues/2528)) ([1e9d05d](https://github.com/isomorphic-git/isomorphic-git/commit/1e9d05dd2ae272ed67cfffe8fdf7b0f50933cb79))
  * replace sha.js with an embedded SHA-1 ([#2479](https://github.com/isomorphic-git/isomorphic-git/issues/2479)) ([c83d9f6](https://github.com/isomorphic-git/isomorphic-git/commit/c83d9f60b005c9b2c34e1a8ad70109409452e236))
  * hash pack objects concurrently in fromPack ([#2524](https://github.com/isomorphic-git/isomorphic-git/issues/2524)) ([9456e01](https://github.com/isomorphic-git/isomorphic-git/commit/9456e01367995fe228912467b1add19b8f62479d))
  * cache the pack list and missing loose objects in readObject ([#2525](https://github.com/isomorphic-git/isomorphic-git/issues/2525)) ([3dc3e22](https://github.com/isomorphic-git/isomorphic-git/commit/3dc3e2273211af14454a9b59ea683cf85c2b805e))

## [6.6.3](https://github.com/jayree/sfdx-plugin-manifest/compare/6.6.2...6.6.3) (2026-12-23)


### Bug Fixes

* **deps:** bump http-cache-semantics from 4.2.0 to 4.3.0 ([#2636](https://github.com/jayree/sfdx-plugin-manifest/issues/2636)) ([5b3fbff](https://github.com/jayree/sfdx-plugin-manifest/commit/5b3fbff30c5f2cd8c9c841e749b692fe601ee109))

## [6.6.2](https://github.com/jayree/sfdx-plugin-manifest/compare/6.6.1...6.6.2) (2026-12-23)


### Bug Fixes

* **deps:** bump es-toolkit from 1.51.0 to 1.54.0 ([#2635](https://github.com/jayree/sfdx-plugin-manifest/issues/2635)) ([ca3ee00](https://github.com/jayree/sfdx-plugin-manifest/commit/ca3ee001d07c876835b5d665072ed903c54de956))
  *   Fixed `retry` to stop waiting for the delay when the signal is aborted. ([#2223](https://redirect.github.com/toss/es-toolkit/pull/2223), [#2256](https://redirect.github.com/toss/es-toolkit/pull/2256))
  *   Fixed `isJSONValue` to return `false` for `NaN` and `Infinity`. ([#2241](https://redirect.github.com/toss/es-toolkit/pull/2241))
  *   Fixed `reduce` in `es-toolkit/map` and `es-toolkit/set` to treat a `null` or `undefined` initial value as a real accumulator. ([#2196](https://redirect.github.com/toss/es-toolkit/pull/2196))
  *   Improved the performance of `camelCase`, `kebabCase`, `snakeCase`, and `merge`. ([#2233](https://redirect.github.com/toss/es-toolkit/pull/2233), [#2197](https://redirect.github.com/toss/es-toolkit/pull/2197))
  *   `throttle` now runs once at the end of each window during continuous calls, instead of running late or dropping calls. `flush` now opens a new window from that point. ([#2247](https://redirect.github.com/toss/es-toolkit/pull/2247))
  *   `round` now rounds a number as the decimal it is written as, so `round(1.005, 2)` returns `1.01` instead of `1`. ([#2248](https://redirect.github.com/toss/es-toolkit/pull/2248))
  *   `before`, `after`, `negate`, `curry`, and `curryRight` now call the function with the caller's `this`. ([#2246](https://redirect.github.com/toss/es-toolkit/pull/2246), [#2251](https://redirect.github.com/toss/es-toolkit/pull/2251), [#2253](https://redirect.github.com/toss/es-toolkit/pull/2253))
  *   Fixed `compat/debounce` and `compat/throttle` to match Lodash's timing for `maxWait`, `flush`, and trailing calls. ([#2201](https://redirect.github.com/toss/es-toolkit/pull/2201), [#2247](https://redirect.github.com/toss/es-toolkit/pull/2247), [#2257](https://redirect.github.com/toss/es-toolkit/pull/2257))
  *   Fixed `compat/bind`, `compat/bindKey`, `compat/curry`, and `compat/curryRight` to accept `_` as the placeholder. ([#2230](https://redirect.github.com/toss/es-toolkit/pull/2230), [#2254](https://redirect.github.com/toss/es-toolkit/pull/2254))
  *   Fixed `compat/capitalize` to lowercase the string before capitalizing it. ([#2199](https://redirect.github.com/toss/es-toolkit/pull/2199))
  *   Fixed `compat/truncate` to treat an explicit `undefined` length as `0`. ([#2205](https://redirect.github.com/toss/es-toolkit/pull/2205))
  *   Fixed `compat/keysIn` and `compat/defaults` to handle inherited keys like Lodash. ([#2203](https://redirect.github.com/toss/es-toolkit/pull/2203))
  *   Fixed `compat/rest` to treat a negative or `NaN` start as `0`. ([#2200](https://redirect.github.com/toss/es-toolkit/pull/2200))
  *   Fixed `compat/invoke` to return `undefined` when an intermediate path is missing. ([#2217](https://redirect.github.com/toss/es-toolkit/pull/2217))
  *   Fixed `compat/matchesProperty` to not match `undefined` against a defined value. ([#2220](https://redirect.github.com/toss/es-toolkit/pull/2220))
  *   Exported the `MemoizedFunction`, `MapCache`, and `MapCacheConstructor` types from `es-toolkit/compat`. ([#2194](https://redirect.github.com/toss/es-toolkit/pull/2194))
  *   Added timing diagrams to the `debounce` and `throttle` documentation. ([#2250](https://redirect.github.com/toss/es-toolkit/pull/2250))
  *   Aligned the reference documentation across the four languages, and added a lint that checks translations against the English pages. ([#2235](https://redirect.github.com/toss/es-toolkit/pull/2235), [#2240](https://redirect.github.com/toss/es-toolkit/pull/2240), [#2245](https://redirect.github.com/toss/es-toolkit/pull/2245))
  *   Switched benchmarks to run with mitata on plain Node.js. ([#2202](https://redirect.github.com/toss/es-toolkit/pull/2202), [#2204](https://redirect.github.com/toss/es-toolkit/pull/2204))
  *   Added support for per-function imports like `es-toolkit/array/chunk`. ([#2173](https://redirect.github.com/toss/es-toolkit/pull/2173))
  *   Fixed `reduceAsync` to preserve explicitly provided `null` and `undefined` initial values. ([#2176](https://redirect.github.com/toss/es-toolkit/pull/2176))
  *   Fixed circular dependency warnings in bundlers when importing `orderBy` or `sortBy`. ([#2187](https://redirect.github.com/toss/es-toolkit/pull/2187))
  *   Fixed `truncate` in `es-toolkit/compat` to preserve separator boundaries, matching Lodash's behavior. ([#2180](https://redirect.github.com/toss/es-toolkit/pull/2180))
  *   Fixed `isError` in `es-toolkit/compat` to return `true` for `DOMException` and error-like objects, matching Lodash's behavior. ([#2188](https://redirect.github.com/toss/es-toolkit/pull/2188))
  *   Fixed `retry` to stop waiting for the delay when the signal is aborted. ([#2223](https://redirect.github.com/toss/es-toolkit/issues/2223), [#2256](https://redirect.github.com/toss/es-toolkit/issues/2256))
  *   Fixed `isJSONValue` to return `false` for `NaN` and `Infinity`. ([#2241](https://redirect.github.com/toss/es-toolkit/issues/2241))
  *   Fixed `reduce` in `es-toolkit/map` and `es-toolkit/set` to treat a `null` or `undefined` initial value as a real accumulator. ([#2196](https://redirect.github.com/toss/es-toolkit/issues/2196))
  *   Improved the performance of `camelCase`, `kebabCase`, `snakeCase`, and `merge`. ([#2233](https://redirect.github.com/toss/es-toolkit/issues/2233), [#2197](https://redirect.github.com/toss/es-toolkit/issues/2197))
  *   `throttle` now runs once at the end of each window during continuous calls, instead of running late or dropping calls. `flush` now opens a new window from that point. ([#2247](https://redirect.github.com/toss/es-toolkit/issues/2247))
  *   `round` now rounds a number as the decimal it is written as, so `round(1.005, 2)` returns `1.01` instead of `1`. ([#2248](https://redirect.github.com/toss/es-toolkit/issues/2248))
  *   `before`, `after`, `negate`, `curry`, and `curryRight` now call the function with the caller's `this`. ([#2246](https://redirect.github.com/toss/es-toolkit/issues/2246), [#2251](https://redirect.github.com/toss/es-toolkit/issues/2251), [#2253](https://redirect.github.com/toss/es-toolkit/issues/2253))
  *   Fixed `compat/debounce` and `compat/throttle` to match Lodash's timing for `maxWait`, `flush`, and trailing calls. ([#2201](https://redirect.github.com/toss/es-toolkit/issues/2201), [#2247](https://redirect.github.com/toss/es-toolkit/issues/2247), [#2257](https://redirect.github.com/toss/es-toolkit/issues/2257))
  *   Fixed `compat/bind`, `compat/bindKey`, `compat/curry`, and `compat/curryRight` to accept `_` as the placeholder. ([#2230](https://redirect.github.com/toss/es-toolkit/issues/2230), [#2254](https://redirect.github.com/toss/es-toolkit/issues/2254))
  *   Fixed `compat/capitalize` to lowercase the string before capitalizing it. ([#2199](https://redirect.github.com/toss/es-toolkit/issues/2199))
  *   Fixed `compat/truncate` to treat an explicit `undefined` length as `0`. ([#2205](https://redirect.github.com/toss/es-toolkit/issues/2205))
  *   Fixed `compat/keysIn` and `compat/defaults` to handle inherited keys like Lodash. ([#2203](https://redirect.github.com/toss/es-toolkit/issues/2203))
  *   Fixed `compat/rest` to treat a negative or `NaN` start as `0`. ([#2200](https://redirect.github.com/toss/es-toolkit/issues/2200))
  *   Fixed `compat/invoke` to return `undefined` when an intermediate path is missing. ([#2217](https://redirect.github.com/toss/es-toolkit/issues/2217))
  *   Fixed `compat/matchesProperty` to not match `undefined` against a defined value. ([#2220](https://redirect.github.com/toss/es-toolkit/issues/2220))
  *   Exported the `MemoizedFunction`, `MapCache`, and `MapCacheConstructor` types from `es-toolkit/compat`. ([#2194](https://redirect.github.com/toss/es-toolkit/issues/2194))
  *   Added timing diagrams to the `debounce` and `throttle` documentation. ([#2250](https://redirect.github.com/toss/es-toolkit/issues/2250))
  *   Aligned the reference documentation across the four languages, and added a lint that checks translations against the English pages. ([#2235](https://redirect.github.com/toss/es-toolkit/issues/2235), [#2240](https://redirect.github.com/toss/es-toolkit/issues/2240), [#2245](https://redirect.github.com/toss/es-toolkit/issues/2245))
  *   Switched benchmarks to run with mitata on plain Node.js. ([#2202](https://redirect.github.com/toss/es-toolkit/issues/2202), [#2204](https://redirect.github.com/toss/es-toolkit/issues/2204))

## [6.6.1](https://github.com/jayree/sfdx-plugin-manifest/compare/6.6.0...6.6.1) (2026-12-20)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 13.0.14 to 13.0.15 ([#2626](https://github.com/jayree/sfdx-plugin-manifest/issues/2626)) ([1b550aa](https://github.com/jayree/sfdx-plugin-manifest/commit/1b550aa338718e3266c43c9c17da25094be35275))
  * **deps:** bump semver from 5.7.2 to 5.7.3 ([728b715](https://github.com/salesforcecli/sf-plugins-core/commit/728b715acbaf060b4e29894a1182068058430578))

## [6.6.0](https://github.com/jayree/sfdx-plugin-manifest/compare/6.5.5...6.6.0) (2026-12-20)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2627](https://github.com/jayree/sfdx-plugin-manifest/issues/2627)) ([7031555](https://github.com/jayree/sfdx-plugin-manifest/commit/70315557e915f338b5cfcfdcf5ea2cbff3a6ea07))
  * promote PermissionSet and CustomLabels decomposition presets to GA names @W-25111895@ ([#1893](https://github.com/forcedotcom/source-deploy-retrieve/issues/1893)) ([2563b06](https://github.com/forcedotcom/source-deploy-retrieve/commit/2563b067fcb74bb7fda2f643c93e7bf3d1824690))
  * **registry:** add EngagementChannelType, CommunicationSubscription, CommSubscriptionChannelType ([#1895](https://github.com/forcedotcom/source-deploy-retrieve/issues/1895)) ([fa98bf1](https://github.com/forcedotcom/source-deploy-retrieve/commit/fa98bf1b85f043f7e3d1b9e6eaf91f8aa68b9b42))

## [6.5.5](https://github.com/jayree/sfdx-plugin-manifest/compare/6.5.4...6.5.5) (2026-12-20)


### Bug Fixes

* **deps:** bump semver from 5.7.2 to 5.7.3 ([#2621](https://github.com/jayree/sfdx-plugin-manifest/issues/2621)) ([614b5f8](https://github.com/jayree/sfdx-plugin-manifest/commit/614b5f8f344723c836e7a0ef104ac6372606f02a))
  * [`7227001`](https://github.com/npm/node-semver/commit/722700169ff904de775fb1b2b09dce700ff050b8) [#927](https://github.com/npm/node-semver/pull/927) backport v7 range parsing performance improvement to v5 (#927) (@reggi, @Copilot)
  * [`566e22f`](https://github.com/npm/node-semver/commit/566e22f0742d96c40425072518bd9b5c94590193) [#942](https://github.com/npm/node-semver/pull/942) publish v5 releases to the legacy dist-tag (#942) (@reggi, @Copilot)
  * [`b827b90`](https://github.com/npm/node-semver/commit/b827b902f3e4ae87b11db35ed69209a3951c7dbc) [#926](https://github.com/npm/node-semver/pull/926) backport v7 range parsing coverage to v5 (#926) (@reggi, @Copilot)
  * [`9246ad5`](https://github.com/npm/node-semver/commit/9246ad5233c3eeb2c17fe22a36614464bb4fc31a) [#708](https://github.com/npm/node-semver/pull/708) deps: `@npmcli/template-oss@4.22.0` (#708) (@lukekarrys)
  * [`d7654e3`](https://github.com/npm/node-semver/commit/d7654e384c6ce8dda37a988613415383a3503e6a) [#623](https://github.com/npm/node-semver/pull/623) auto publish (@lukekarrys)
  * [`2783af2`](https://github.com/npm/node-semver/commit/2783af203701690e6cd2144323d664d563590210) [#851](https://github.com/npm/node-semver/pull/851) bump @npmcli/template-oss from 4.29.0 to 4.30.0 (#851) (@dependabot[bot], Michael Smith)
  * [`1ed65a5`](https://github.com/npm/node-semver/commit/1ed65a5d397a335a731721a5d74fa0e8936ee038) [#734](https://github.com/npm/node-semver/pull/734) postinstall for dependabot template-oss PR (@hashtagchris)

## [6.5.4](https://github.com/jayree/sfdx-plugin-manifest/compare/6.5.3...6.5.4) (2026-12-20)


### Bug Fixes

* **deps:** bump @oclif/core from 5.1.17 to 5.1.18 ([#2624](https://github.com/jayree/sfdx-plugin-manifest/issues/2624)) ([2c9a882](https://github.com/jayree/sfdx-plugin-manifest/commit/2c9a882cfcc703ff9b6337d6e30b029f9bffad5a))
  * additional test coverage ([b30dfb2](https://github.com/oclif/core/commit/b30dfb23c5fc8abb6cfb656ffb049569a8b454d9))
  * keep parsed args in command line order in argv ([53376b5](https://github.com/oclif/core/commit/53376b5cc8210f9da650bc8eed1ea90b824a2a93))

## [6.5.3](https://github.com/jayree/sfdx-plugin-manifest/compare/6.5.2...6.5.3) (2026-12-13)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.6.6 to 9.8.0 ([#2617](https://github.com/jayree/sfdx-plugin-manifest/issues/2617)) ([536449c](https://github.com/jayree/sfdx-plugin-manifest/commit/536449ca744b822f96e67cdd64b18a1c60f04380))
  * add a dpop option to AuthInfo for JWT logins ([5560e63](https://github.com/forcedotcom/sfdx-core/commit/5560e63f8490e5b2e00976faca216d9719a3bc2e))
  * add DPoP (RFC 9449) support to auth and connections ([6f67691](https://github.com/forcedotcom/sfdx-core/commit/6f67691b12dfb63d322bfc5310389b492736e2e7))
  * explain when an app requires DPoP ([a08b779](https://github.com/forcedotcom/sfdx-core/commit/a08b779aebdc6b8a8d0a42b58ff82db25e8e0e0c))
  * log child orgs in with their parent org's DPoP mode ([9ac8ee3](https://github.com/forcedotcom/sfdx-core/commit/9ac8ee384ecb93eaeb8f3374a7c734c717002de8))
  * messages reworded to remove command-specific mentions ([566ad4e](https://github.com/forcedotcom/sfdx-core/commit/566ad4e6780f7b39e44b0b7d96670cdc38ae7188))
  * replace SF_DISABLE_DPOP with a WebOAuthServer dpop option ([cef3e80](https://github.com/forcedotcom/sfdx-core/commit/cef3e80d4d1316f2b78faa92494e6e24fb0d2434))
  * send requests outside the connection with fresh DPoP proofs ([5414b56](https://github.com/forcedotcom/sfdx-core/commit/5414b5663448f9bf840623faad9d71f44a1dffe2))
  * add configurationBundle scratch org option with validation ([7fedfb2](https://github.com/forcedotcom/sfdx-core/commit/7fedfb2a07cb1e5b6f64e8a4c2e5069311a89385))
  * bind caller-built DPoP requests and fail fast on streaming ([e6c53c0](https://github.com/forcedotcom/sfdx-core/commit/e6c53c0b9f9322daec6e658e48999e52bcb43b2b))
  * bind web logins to DPoP when clientApp is undefined ([5b57543](https://github.com/forcedotcom/sfdx-core/commit/5b57543249e4c4929b9a7e549aaee75d61e63a54))
  * correcting release versioning (W-24703115) ([3303797](https://github.com/forcedotcom/sfdx-core/commit/33037974238eee85e781810ab145f3989114c601))
  * keep a DPoP key that another authorization still uses ([f2b04dc](https://github.com/forcedotcom/sfdx-core/commit/f2b04dc95c520837a8606ae17c39fbef0d47de34))
  * keep a JWT authorization's mode when re-minting ([d48b81c](https://github.com/forcedotcom/sfdx-core/commit/d48b81ca81d26ae4649d17272d09085c80b6921d))
  * retry a DPoP nonce challenge sent as a SOAP fault ([e445fcf](https://github.com/forcedotcom/sfdx-core/commit/e445fcfb705342ebb5f3cfe0fee042df28df0c28))
  * send the stored DPoP nonce on a refresh-token refresh ([2fcbcb2](https://github.com/forcedotcom/sfdx-core/commit/2fcbcb2446096740acc4f023064097e1c259327d))
  * store macOS DPoP keys with /usr/bin/security, not swift ([51696da](https://github.com/forcedotcom/sfdx-core/commit/51696da68643af5a60fb98714d120ba2100b7aa6))
  * store the DPoP token type unencrypted ([b24c7bf](https://github.com/forcedotcom/sfdx-core/commit/b24c7bf1ca2ad1b3ccc9057826041a11212bbe79))
  * address review comments on configurationBundle validation ([a6d33c4](https://github.com/forcedotcom/sfdx-core/commit/a6d33c40aaa816ce122dcfd494714051effd0a39))
  * guard non-string edition and align bundle messages ([bc65624](https://github.com/forcedotcom/sfdx-core/commit/bc65624743146df0e85411eb2af710e3331680e3))

## [6.5.2](https://github.com/jayree/sfdx-plugin-manifest/compare/6.5.1...6.5.2) (2026-12-10)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 8.1.16 to 8.1.17 ([#2602](https://github.com/jayree/sfdx-plugin-manifest/issues/2602)) ([d851854](https://github.com/jayree/sfdx-plugin-manifest/commit/d8518542a6684317a1f2d02ff541d191486b186c))
  * regen yarn.lock @W-25133437@ ([#922](https://github.com/forcedotcom/source-tracking/issues/922)) ([bf51cf3](https://github.com/forcedotcom/source-tracking/commit/bf51cf306a9d1dc544458743690c134e61ca929a))

## [6.5.1](https://github.com/jayree/sfdx-plugin-manifest/compare/6.5.0...6.5.1) (2026-12-10)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.6.0 to 9.6.6 ([#2608](https://github.com/jayree/sfdx-plugin-manifest/issues/2608)) ([d872ee5](https://github.com/jayree/sfdx-plugin-manifest/commit/d872ee55ad77296934a398438431f83b88766c33))
  * **deps:** bump cross-spawn from 7.0.6 to 7.1.2 ([cf85807](https://github.com/forcedotcom/sfdx-core/commit/cf85807d1ae168b94177f5a7155ceda0bf5db3b3))
  * **deps:** bump brace-expansion from 1.1.11 to 1.1.22 ([ce074bb](https://github.com/forcedotcom/sfdx-core/commit/ce074bbd118b4b02295179562f2069f9be143e43))
  * **deps:** bump jws from 3.2.2 to 3.2.3 in /examples ([b63432d](https://github.com/forcedotcom/sfdx-core/commit/b63432d53e96347d31a8025aa4e9eacd6c8a3701))
  * **deps:** bump ajv from 8.17.1 to 8.20.0 in /examples ([5bcaf72](https://github.com/forcedotcom/sfdx-core/commit/5bcaf72352363928bf43ad04040bd87424267d6b))
  * **deps:** bump brace-expansion from 1.1.11 to 1.1.22 in /examples ([c2e5105](https://github.com/forcedotcom/sfdx-core/commit/c2e51050e15496e6e724086f81f670e56664e159))
  * **deps:** bump js-yaml from 3.14.1 to 3.15.2 ([4b8b82b](https://github.com/forcedotcom/sfdx-core/commit/4b8b82b40437e6218857cf766d924102161b74e1))

## [6.5.0](https://github.com/jayree/sfdx-plugin-manifest/compare/6.4.7...6.5.0) (2026-12-10)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2609](https://github.com/jayree/sfdx-plugin-manifest/issues/2609)) ([315b4a6](https://github.com/jayree/sfdx-plugin-manifest/commit/315b4a61e9773f3b0ff3705d2c9fae52208abfe6))
  * **W-24908697:** support enrichment metadata (resolve and convert) ([#1883](https://github.com/forcedotcom/source-deploy-retrieve/issues/1883)) ([a181b28](https://github.com/forcedotcom/source-deploy-retrieve/commit/a181b28a0b703f5a894380efadb4e4d2e1955684)), closes [#1875](https://github.com/forcedotcom/source-deploy-retrieve/issues/1875) [#1882](https://github.com/forcedotcom/source-deploy-retrieve/issues/1882)
  * d360 ([bb5afb7](https://github.com/forcedotcom/source-deploy-retrieve/commit/bb5afb78303565ea4cb11552f5dd7c90c54d5a89))
  * add AppContainer metadata type ([#1885](https://github.com/forcedotcom/source-deploy-retrieve/issues/1885)) ([98860b5](https://github.com/forcedotcom/source-deploy-retrieve/commit/98860b51f739b0f9945baf5a5df8e314c4210aff))
  * **deps:** bump minimatch from 11.0.6 to 11.0.8 ([#1876](https://github.com/forcedotcom/source-deploy-retrieve/issues/1876)) ([f4a2db3](https://github.com/forcedotcom/source-deploy-retrieve/commit/f4a2db3ad4793a482e0ea7de5d877e8c0b8642e7))
  * **deps:** bump cross-spawn from 7.0.6 to 7.1.2 ([#1879](https://github.com/forcedotcom/source-deploy-retrieve/issues/1879)) ([20a4d13](https://github.com/forcedotcom/source-deploy-retrieve/commit/20a4d13a7f1283163d98a7b0be05676ad7af3278))
  * keep .python-version and .gitignore in compute app uploads ([#1884](https://github.com/forcedotcom/source-deploy-retrieve/issues/1884)) ([2fc4f0c](https://github.com/forcedotcom/source-deploy-retrieve/commit/2fc4f0c978edfd48d253e7ff085b3b04c5878080))
  * **deps:** bump websocket-driver from 0.7.5 to 0.8.3 ([#1878](https://github.com/forcedotcom/source-deploy-retrieve/issues/1878)) ([a39f219](https://github.com/forcedotcom/source-deploy-retrieve/commit/a39f2197dfcd5403ac46fd5870b683feb988cb65))
  * dedupe profile merge entries in linear time and skip merging single-piece profiles ([#1867](https://github.com/forcedotcom/source-deploy-retrieve/issues/1867)) ([a9bb678](https://github.com/forcedotcom/source-deploy-retrieve/commit/a9bb6786ab63d279a289c773104dfd5fcf3cb28a))
  * **deps:** bump fast-xml-parser from 5.12.0 to 5.12.1 ([#1877](https://github.com/forcedotcom/source-deploy-retrieve/issues/1877)) ([9a937e9](https://github.com/forcedotcom/source-deploy-retrieve/commit/9a937e98573694053cadbca0d76dd4ae8366782a))
  * stop redeploying GlobalValueSets returned with a __gvs suffix ([#1888](https://github.com/forcedotcom/source-deploy-retrieve/issues/1888)) ([1f7fabb](https://github.com/forcedotcom/source-deploy-retrieve/commit/1f7fabbcc16e3da263ff9f03e9789ae40248dd9d)), closes [forcedotcom/cli#2870](https://github.com/forcedotcom/cli/issues/2870)
  * **deps:** bump minimatch from 11.0.8 to 11.0.10 ([#1887](https://github.com/forcedotcom/source-deploy-retrieve/issues/1887)) ([4d619ab](https://github.com/forcedotcom/source-deploy-retrieve/commit/4d619ab464b867ce6a7cee273377df6c973c7872))
  * **resolve:** read each directory once per resolve ([#1886](https://github.com/forcedotcom/source-deploy-retrieve/issues/1886)) ([589313f](https://github.com/forcedotcom/source-deploy-retrieve/commit/589313fa9495ea3761f896170effdd8f282cd04c))

## [6.4.7](https://github.com/jayree/sfdx-plugin-manifest/compare/6.4.6...6.4.7) (2026-12-10)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 13.0.9 to 13.0.14 ([#2601](https://github.com/jayree/sfdx-plugin-manifest/issues/2601)) ([fbf06e6](https://github.com/jayree/sfdx-plugin-manifest/commit/fbf06e6f6d7d31dc252a90af66d338048b43f5d6))
  * enforce min/max bounds of 0 in duration flag ([c3156e4](https://github.com/salesforcecli/sf-plugins-core/commit/c3156e46f3355d833963334e0375390ee44fd50b))
  * **deps:** bump js-yaml from 3.14.1 to 3.15.2 ([8813596](https://github.com/salesforcecli/sf-plugins-core/commit/8813596d764ed56f164976b6cb63c2f48e35aa28))
  * **deps:** bump brace-expansion from 1.1.11 to 1.1.22 ([0b53bb6](https://github.com/salesforcecli/sf-plugins-core/commit/0b53bb6297e9ca10a03eb1f4ca8c96c2fb0c651a))
  * **deps:** bump ws from 8.21.0 to 8.23.1 ([a3a66e9](https://github.com/salesforcecli/sf-plugins-core/commit/a3a66e96d9fb3032953ff411ae8fcd033f0a9395))
  * **deps:** bump cross-spawn from 7.0.6 to 7.1.2 ([bb678b4](https://github.com/salesforcecli/sf-plugins-core/commit/bb678b4ce8e86a2b49c615f87a2f0bc461bcb7c0))

## [6.4.6](https://github.com/jayree/sfdx-plugin-manifest/compare/6.4.5...6.4.6) (2026-12-10)


### Bug Fixes

* **deps:** bump @salesforce/kit from 4.0.10 to 4.0.12 ([#2599](https://github.com/jayree/sfdx-plugin-manifest/issues/2599)) ([357b6e1](https://github.com/jayree/sfdx-plugin-manifest/commit/357b6e17eb5208dcc4f951085b2c2780e1ec07c0))
  * **deps:** bump cross-spawn from 7.0.6 to 7.1.2 ([80899d3](https://github.com/forcedotcom/kit/commit/80899d38a7c91f190a27b36d744620a0a7f74256))
  * **deps:** bump semver from 5.7.1 to 5.7.3 ([c3afa1b](https://github.com/forcedotcom/kit/commit/c3afa1bfd42e198319b55a1197f669ff987b66ba))

## [6.4.5](https://github.com/jayree/sfdx-plugin-manifest/compare/6.4.4...6.4.5) (2026-12-10)


### Bug Fixes

* **deps:** bump cross-spawn from 7.0.6 to 7.1.2 ([#2592](https://github.com/jayree/sfdx-plugin-manifest/issues/2592)) ([64dbdad](https://github.com/jayree/sfdx-plugin-manifest/commit/64dbdad0e4a1d7d86ab6511c6c3aef3cb1a590f9))
  *   run batch files by their resolved path on Windows ([fe027b8](https://github.com/moxystudio/node-cross-spawn/commit/fe027b8a594c1260c45b1d1d3e5c543f2d9e8c57)), closes [#203](https://redirect.github.com/moxystudio/node-cross-spawn/issues/203)
  *   always quote commands run through cmd.exe ([d0ead35](https://github.com/moxystudio/node-cross-spawn/commit/d0ead352a7380492cbb0f6548fa86f19448323c9))
  *   **Batch files found in `PATH` see their own directory again** ([#203](https://redirect.github.com/moxystudio/node-cross-spawn/issues/203), [#204](https://redirect.github.com/moxystudio/node-cross-spawn/issues/204)). Since 7.1.0, a batch file run by its name, e.g. `gradle`, got the current directory in `%~dp0` on Windows, which broke batch files that use it to find their own files, such as Gradle's (`Unable to access jarfile`). Batch files are now run by the path they resolved to.
  *   **Command injection when spawning batch files** (GHSA-ghv9-86vm-4v8m, high). Arguments passed to batch files outside `node_modules/.bin`, such as `npm.cmd` or globally installed package shims, could break out of their quotes and run arbitrary commands. `%VAR%` and `!VAR!` could also be expanded in some environments.
  *   **Argument injection via backslashes before a double quote** (GHSA-m6qr-m48x-3xhh, medium). Since 7.0.4, arguments with two or more backslashes before a double quote, or at their end, could split into extra arguments or swallow the following ones.
  *   **Line breaks now throw a `TypeError`.** `cmd.exe` can't escape them, so arguments with line breaks used to be silently cut short. Both `spawn()` and `spawn.sync()` now throw synchronously instead.
  *   **Inner double quotes are escaped as `""` for batch files.** Programs called by batch files that don't follow the Microsoft C runtime conventions, such as those written in Go or that use `CommandLineToArgvW`, may now split arguments containing double quotes differently.
  *   **`cmd.exe` runs with `/e:on /v:off`.** This also applies to the batch file itself, e.g. one relying on delayed expansion being enabled in the registry.
  *   **Batch files that read an argument unquoted with `%~1` remain unsafe**, as they always were. Please quote it, e.g. `"%~1"`, or forward the arguments with `%*`.
  *   Close the file descriptor when reading a shebang fails ([#187](https://redirect.github.com/moxystudio/node-cross-spawn/issues/187)). Thanks to [`@​xiehuanyi`](https://github.com/xiehuanyi).

## [6.4.4](https://github.com/jayree/sfdx-plugin-manifest/compare/6.4.3...6.4.4) (2026-12-10)


### Bug Fixes

* **deps:** bump websocket-driver from 0.7.5 to 0.8.3 ([#2606](https://github.com/jayree/sfdx-plugin-manifest/issues/2606)) ([61ac575](https://github.com/jayree/sfdx-plugin-manifest/commit/61ac575f712a396d5a8a44cb5fe62acdec4e289e))
  *   Correctly handle data written to the driver before `start()` is called, for all protocol versions
  *   Handle messages received after calling `close()` without buffering data beyond the `maxLength` limit
  *   Correctly enforce the `maxLength` limit when buffering draft-75/76 input
  *   Cap the amount of data buffered by the stream reader to `maxLength`
  *   When parsing buffered TCP input, take copies of `Buffer` objects rather than using `Buffer.slice()`, so we do not hold onto references to TCP inputs after they have been parsed and they are more rapidly garbage collected
  *   Make buffering of fragmented frames more space-efficient
  *   Stop buffering incoming data after a socket has failed or been closed
  *   Add `allowDrafts` option to explicitly enable support for `draft75` and `draft76` protocols; these are now disabled by default
  *   Forward the `maxLength` option to any registered extensions
  *   Fix bug that allowed received `pong` frames to invoke any method from `Object.prototype`
  *   Fix bug in `draft75` parser that could cause message corruption or crashes if the byte `0xFF` appears in a byte stream following a length prefix
  *   Prevent a crash that could be triggered by a specially crafted value for the `Sec-WebSocket-Key1` or `Sec-WebSocket-Key2` header
  *   Fix deprecation warnings caused by use of `url.parse()`

## [6.4.3](https://github.com/jayree/sfdx-plugin-manifest/compare/6.4.2...6.4.3) (2026-12-10)


### Bug Fixes

* **deps:** bump ws from 8.21.3 to 8.23.2 ([#2611](https://github.com/jayree/sfdx-plugin-manifest/issues/2611)) ([95fe171](https://github.com/jayree/sfdx-plugin-manifest/commit/95fe171b41b6a7ea42e909e358b10cff136dda68))
  *   Fixed a remote memory exhaustion DoS vulnerability (31df89f3). See [GHSA-rx28-c24h-x234](https://github.com/websockets/ws/security/advisories/GHSA-rx28-c24h-x234) for the details.
  *   Fixed a remote DoS vulnerability caused by an uncaught exception (3f52e49b). See [GHSA-w7p6-25gg-jppr](https://github.com/websockets/ws/security/advisories/GHSA-w7p6-25gg-jppr) for the details.
  *   Window bits values that do not conform to the RFC 7692 `1*DIGIT` ABNF rule are no longer accepted ([#2355](https://redirect.github.com/websockets/ws/issues/2355)).
  *   `SharedArrayBuffer` and `ArrayBuffer` instances created in other realms are no longer masked in place ([#2358](https://redirect.github.com/websockets/ws/issues/2358)).
  *   Errors thrown when a redirect request is created are now properly handled ([#2359](https://redirect.github.com/websockets/ws/issues/2359)).
  *   `Sec-WebSocket-Version` header field values that do not conform to the RFC 6455 `version` ABNF grammar are no longer accepted ([#2367](https://redirect.github.com/websockets/ws/issues/2367)).
  *   Introduced the `maxPendingAutoPongs` option (ace7248f).
  *   Fixed a remote memory exhaustion DoS vulnerability (ace7248f).

## [6.4.2](https://github.com/jayree/sfdx-plugin-manifest/compare/6.4.1...6.4.2) (2026-12-10)


### Bug Fixes

* **deps:** bump @oclif/core from 5.1.12 to 5.1.17 ([#2607](https://github.com/jayree/sfdx-plugin-manifest/issues/2607)) ([ea0be25](https://github.com/jayree/sfdx-plugin-manifest/commit/ea0be2511793fa1a5bd9232ec140178c8db9053c))
  * **deps:** bump cross-spawn from 6.0.6 to 6.0.10 ([4b0068a](https://github.com/oclif/core/commit/4b0068af18b332480c1269b920eda117d38da5cf))
  * **deps:** bump minimatch from 11.0.8 to 11.0.10 ([a694750](https://github.com/oclif/core/commit/a694750c5e25af33ef45fa658b13c7dfc73de1a3))
  * **deps:** bump minimatch from 11.0.1 to 11.0.7 ([b9e66a9](https://github.com/oclif/core/commit/b9e66a9a02022fde373f650ce502a4fbcb27c650))
  * return the real path of a plugin found without require.resolve ([caeaeaf](https://github.com/oclif/core/commit/caeaeaf51bac93a7fa602b5dae8d977b7fabad1f)), closes [#1659](https://github.com/oclif/core/issues/1659)
  * **deps:** bump minimatch from 11.0.7 to 11.0.8 ([3de2daf](https://github.com/oclif/core/commit/3de2daf93f8b4220584dda810a701b014c46ed4e))

## [6.4.1](https://github.com/jayree/sfdx-plugin-manifest/compare/6.4.0...6.4.1) (2026-11-28)


### Bug Fixes

* **deps:** bump github/codeql-action from 4.39.3 to 4.39.5 ([#2586](https://github.com/jayree/sfdx-plugin-manifest/issues/2586)) ([95df4c0](https://github.com/jayree/sfdx-plugin-manifest/commit/95df4c0827cd3e1fbe5a89c0d2ba999114626b59))

## [6.4.0](https://github.com/jayree/sfdx-plugin-manifest/compare/6.3.6...6.4.0) (2026-11-27)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2582](https://github.com/jayree/sfdx-plugin-manifest/issues/2582)) ([989faf7](https://github.com/jayree/sfdx-plugin-manifest/commit/989faf72bb2dca5ec05c4e4125e9a523efbfa044))
  * TransportProvider abstraction and DeployPipeline scaffolding @W-24222968@ ([#1840](https://github.com/forcedotcom/source-deploy-retrieve/issues/1840)) ([e10b656](https://github.com/forcedotcom/source-deploy-retrieve/commit/e10b6564d5946243ce2e90376a61b1f655fe6157)), closes [#1866](https://github.com/forcedotcom/source-deploy-retrieve/issues/1866) [#1873](https://github.com/forcedotcom/source-deploy-retrieve/issues/1873)
  * **deps:** bump proxy-agent to v8 to drop vulnerable basic-ftp @W-25010511@ ([#1874](https://github.com/forcedotcom/source-deploy-retrieve/issues/1874)) ([c1fd74e](https://github.com/forcedotcom/source-deploy-retrieve/commit/c1fd74e2654117b9be7842f281a06a121ceadf8a))

## [6.3.6](https://github.com/jayree/sfdx-plugin-manifest/compare/6.3.5...6.3.6) (2026-11-27)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.44.18 to 1.44.19 ([#2584](https://github.com/jayree/sfdx-plugin-manifest/issues/2584)) ([df32128](https://github.com/jayree/sfdx-plugin-manifest/commit/df32128b22cc5f763dd30f7512f937b35ef50e46))
  * stop push from re-sending history after a merge ([#2458](https://github.com/isomorphic-git/isomorphic-git/issues/2458)) ([37cabc7](https://github.com/isomorphic-git/isomorphic-git/commit/37cabc75d2c09aa4140db321fc889ceaec180eed)), closes [#1162](https://github.com/isomorphic-git/isomorphic-git/issues/1162)

## [6.3.5](https://github.com/jayree/sfdx-plugin-manifest/compare/6.3.4...6.3.5) (2026-11-27)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.47 to 1.2.48 ([#2585](https://github.com/jayree/sfdx-plugin-manifest/issues/2585)) ([b48ae70](https://github.com/jayree/sfdx-plugin-manifest/commit/b48ae70c8cb77e319892cfac3a70c1f4b32c8dc3))
  * **deps:** bump marked from 18.2.0 to 18.2.1 ([#1205](https://github.com/jayree/changelog/issues/1205)) ([6abb35d](https://github.com/jayree/changelog/commit/6abb35d847c93f3a02c1f9843b089320c28d2cb5))

## [6.3.4](https://github.com/jayree/sfdx-plugin-manifest/compare/6.3.3...6.3.4) (2026-11-22)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.5.0 to 9.6.0 ([#2580](https://github.com/jayree/sfdx-plugin-manifest/issues/2580)) ([aa245c0](https://github.com/jayree/sfdx-plugin-manifest/commit/aa245c03bf2192112048217e3d48376d4e5906f1))
  * add scratch org error code C-1038 for External Client App trust failure ([99dd425](https://github.com/forcedotcom/sfdx-core/commit/99dd42556598cb9f45fd5fd11a1844a862ce2bad))

## [6.3.3](https://github.com/jayree/sfdx-plugin-manifest/compare/6.3.2...6.3.3) (2026-11-22)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.46 to 1.2.47 ([#2579](https://github.com/jayree/sfdx-plugin-manifest/issues/2579)) ([2e66d28](https://github.com/jayree/sfdx-plugin-manifest/commit/2e66d28cf662fe49c2791c02e8edb7b65d4c8188))
  * **deps:** bump marked from 18.1.3 to 18.2.0 ([#1199](https://github.com/jayree/changelog/issues/1199)) ([e15ecf8](https://github.com/jayree/changelog/commit/e15ecf861ef51157a053a3bfa9a90a5714e9b129))

## [6.3.2](https://github.com/jayree/sfdx-plugin-manifest/compare/6.3.1...6.3.2) (2026-11-22)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.44.17 to 1.44.18 ([#2581](https://github.com/jayree/sfdx-plugin-manifest/issues/2581)) ([3ca018e](https://github.com/jayree/sfdx-plugin-manifest/commit/3ca018efe34d3bd4cd6cb810cc8983b8887aef16))
  * fix parsing tree entry ([#2521](https://github.com/isomorphic-git/isomorphic-git/issues/2521)) ([4f66eb2](https://github.com/isomorphic-git/isomorphic-git/commit/4f66eb2c111511a1a081fe88b8506d0bcc830a0c))

## [6.3.1](https://github.com/jayree/sfdx-plugin-manifest/compare/6.3.0...6.3.1) (2026-11-20)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.44.14 to 1.44.17 ([#2576](https://github.com/jayree/sfdx-plugin-manifest/issues/2576)) ([694be0c](https://github.com/jayree/sfdx-plugin-manifest/commit/694be0c72aa09e4529f27e3b75947fd3ba133442))
  * support negative refspecs and refspecs without a destination ([#2467](https://github.com/isomorphic-git/isomorphic-git/issues/2467)) ([eff2dd8](https://github.com/isomorphic-git/isomorphic-git/commit/eff2dd8b1c3b030c44e1d41494c6721f734867ee))
  * remove LGPL code from the codebase [#2512](https://github.com/isomorphic-git/isomorphic-git/issues/2512) ([#2514](https://github.com/isomorphic-git/isomorphic-git/issues/2514)) ([9feca9d](https://github.com/isomorphic-git/isomorphic-git/commit/9feca9d02b914fce3c415a8a508f0fc655366bc8))
  * drop credentials when a redirect changes the origin ([#2446](https://github.com/isomorphic-git/isomorphic-git/issues/2446)) ([514544e](https://github.com/isomorphic-git/isomorphic-git/commit/514544e88230197e101c07f082cf26902503f4f0)), closes [#2433](https://github.com/isomorphic-git/isomorphic-git/issues/2433)

## [6.3.0](https://github.com/jayree/sfdx-plugin-manifest/compare/6.2.11...6.3.0) (2026-11-20)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2577](https://github.com/jayree/sfdx-plugin-manifest/issues/2577)) ([bc0cd29](https://github.com/jayree/sfdx-plugin-manifest/commit/bc0cd29c334af7a9e2a5c767a8d438623cf8ed16))
  * @W-24923093: add DocProcDefinition metadata type to registry ([#1872](https://github.com/forcedotcom/source-deploy-retrieve/issues/1872)) ([b13e11a](https://github.com/forcedotcom/source-deploy-retrieve/commit/b13e11a389cf3d29f2647d498c830321333a8f82))

## [6.2.11](https://github.com/jayree/sfdx-plugin-manifest/compare/6.2.10...6.2.11) (2026-11-20)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.4.6 to 9.5.0 ([#2575](https://github.com/jayree/sfdx-plugin-manifest/issues/2575)) ([9fde634](https://github.com/jayree/sfdx-plugin-manifest/commit/9fde634d03280d7d6a8b82942e696f3a96588cfe))
  * add ExtensionConfig to sandbox create and refresh @W-23860697@ ([910ed6f](https://github.com/forcedotcom/sfdx-core/commit/910ed6f58f8158f7b37e250820e14aa747ad899d))

## [6.2.10](https://github.com/jayree/sfdx-plugin-manifest/compare/6.2.9...6.2.10) (2026-11-15)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.45 to 1.2.46 ([#2572](https://github.com/jayree/sfdx-plugin-manifest/issues/2572)) ([47bdd24](https://github.com/jayree/sfdx-plugin-manifest/commit/47bdd24323c9b618621398c6e21fc2a6c556c0c9))
  * **deps:** bump js-yaml from 4.2.0 to 4.3.2 ([#1195](https://github.com/jayree/changelog/issues/1195)) ([0889f13](https://github.com/jayree/changelog/commit/0889f13b5ecb7d8cf82ee0e092583978d90440df))
  * **deps:** bump marked from 18.1.2 to 18.1.3 ([#1193](https://github.com/jayree/changelog/issues/1193)) ([0a46348](https://github.com/jayree/changelog/commit/0a46348f3dad8212e19e272276d20b5f948cc48e))
  * **deps:** bump semver from 7.8.5 to 7.8.6 ([#1189](https://github.com/jayree/changelog/issues/1189)) ([50b3a0d](https://github.com/jayree/changelog/commit/50b3a0de63210a2496cf52a03f37b114c575c9d3))

## [6.2.9](https://github.com/jayree/sfdx-plugin-manifest/compare/6.2.8...6.2.9) (2026-11-15)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.44.13 to 1.44.14 ([#2570](https://github.com/jayree/sfdx-plugin-manifest/issues/2570)) ([827c422](https://github.com/jayree/sfdx-plugin-manifest/commit/827c422d560387e40de1d54fdea8c3294a9f7b09))
  * symlinks on merge and cherry-pick ([#2508](https://github.com/isomorphic-git/isomorphic-git/issues/2508)) ([ec00efa](https://github.com/isomorphic-git/isomorphic-git/commit/ec00efa1413a344faac1085383ff9a7ee5d96fde))

## [6.2.8](https://github.com/jayree/sfdx-plugin-manifest/compare/6.2.7...6.2.8) (2026-11-14)


### Bug Fixes

* **deps:** bump graceful-fs from 4.2.11 to 4.2.12 ([#2566](https://github.com/jayree/sfdx-plugin-manifest/issues/2566)) ([bce3f21](https://github.com/jayree/sfdx-plugin-manifest/commit/bce3f215f032c540cec7600bf14bf0f95f167713))

## [6.2.7](https://github.com/jayree/sfdx-plugin-manifest/compare/6.2.6...6.2.7) (2026-11-14)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.44.11 to 1.44.13 ([#2563](https://github.com/jayree/sfdx-plugin-manifest/issues/2563)) ([b66ad06](https://github.com/jayree/sfdx-plugin-manifest/commit/b66ad0698d61da7c717b79f413f655964b08ae07))
  * include the UMD bundle's license file in the npm package ([#2475](https://github.com/isomorphic-git/isomorphic-git/issues/2475)) ([92ca66f](https://github.com/isomorphic-git/isomorphic-git/commit/92ca66f67a01bc2c74d49d67410e7fb5bc2e5ddf))
  * separate conflict markers from unterminated lines ([#2492](https://github.com/isomorphic-git/isomorphic-git/issues/2492)) ([350251a](https://github.com/isomorphic-git/isomorphic-git/commit/350251a00ba74b5206e65f5bf1f00736c495e01c))
  * hash SHA-1 with node:crypto in the Node build ([#2476](https://github.com/isomorphic-git/isomorphic-git/issues/2476)) ([7cdcbe6](https://github.com/isomorphic-git/isomorphic-git/commit/7cdcbe61477b1279d06e970e18fd80cca19d4308))
  * strip credentials from the remote URL in the fetch head description ([#2478](https://github.com/isomorphic-git/isomorphic-git/issues/2478)) ([f9f6544](https://github.com/isomorphic-git/isomorphic-git/commit/f9f6544c12ed318fe5f41cbd54060d32beb95672)), closes [#2247](https://github.com/isomorphic-git/isomorphic-git/issues/2247)

## [6.2.6](https://github.com/jayree/sfdx-plugin-manifest/compare/6.2.5...6.2.6) (2026-11-14)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.12.0 to 5.12.1 ([#2562](https://github.com/jayree/sfdx-plugin-manifest/issues/2562)) ([b45f94b](https://github.com/jayree/sfdx-plugin-manifest/commit/b45f94b0391f6e42332fe3c4f0c5eb0f8813e5cd))
  * fix: correct demo parser and builder options by @arba-octo in https://github.com/NaturalIntelligence/fast-xml-parser/pull/897
  * Bump github/codeql-action/init from 4.36.2 to 4.39.1 by @dependabot[bot] in https://github.com/NaturalIntelligence/fast-xml-parser/pull/907
  * Bump github/codeql-action/analyze from 4.36.2 to 4.39.1 by @dependabot[bot] in https://github.com/NaturalIntelligence/fast-xml-parser/pull/905
  * perf: skip quoted attribute values in one step (long SVG path data 4-5x faster) by @deadstrobe5 in https://github.com/NaturalIntelligence/fast-xml-parser/pull/919
  * @arba-octo made their first contribution in https://github.com/NaturalIntelligence/fast-xml-parser/pull/897
  * @deadstrobe5 made their first contribution in https://github.com/NaturalIntelligence/fast-xml-parser/pull/919

## [6.2.5](https://github.com/jayree/sfdx-plugin-manifest/compare/6.2.4...6.2.5) (2026-11-14)


### Bug Fixes

* **deps:** bump @oclif/core from 5.1.11 to 5.1.12 ([#2567](https://github.com/jayree/sfdx-plugin-manifest/issues/2567)) ([c1a955b](https://github.com/jayree/sfdx-plugin-manifest/commit/c1a955b20503411ad776a9d2db1c5c00104e5662))
  * **deps:** bump minimatch from 10.2.6 to 11.0.1 ([69a0bd2](https://github.com/oclif/core/commit/69a0bd26ad907206663fc9722f6965377b130e44))

## [6.2.4](https://github.com/jayree/sfdx-plugin-manifest/compare/6.2.3...6.2.4) (2026-11-14)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2561](https://github.com/jayree/sfdx-plugin-manifest/issues/2561)) ([3af2828](https://github.com/jayree/sfdx-plugin-manifest/commit/3af2828254a019edadcbe043c1a0edc14d8f135f))
  * **deps:** bump zod from 4.3.5 to 4.6.7 ([#1858](https://github.com/forcedotcom/source-deploy-retrieve/issues/1858)) ([1feab46](https://github.com/forcedotcom/source-deploy-retrieve/commit/1feab464074bdf0d03184ec541eea9d821c81b31))

## [6.2.3](https://github.com/jayree/sfdx-plugin-manifest/compare/6.2.2...6.2.3) (2026-11-14)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.4.5 to 9.4.6 ([#2560](https://github.com/jayree/sfdx-plugin-manifest/issues/2560)) ([9efcf51](https://github.com/jayree/sfdx-plugin-manifest/commit/9efcf51ecc667f52b6d5065fac8e765d3bb7c39a))
  * **deps:** bump zod from 4.1.13 to 4.6.6 ([1ab35f5](https://github.com/forcedotcom/sfdx-core/commit/1ab35f56f655e84223613d648a6557786cb6d11b))

## [6.2.2](https://github.com/jayree/sfdx-plugin-manifest/compare/6.2.1...6.2.2) (2026-11-08)


### Bug Fixes

* **deps:** bump @salesforce/kit from 4.0.9 to 4.0.10 ([#2558](https://github.com/jayree/sfdx-plugin-manifest/issues/2558)) ([25e9fa7](https://github.com/jayree/sfdx-plugin-manifest/commit/25e9fa7cfe9b05a2cfb5051c44b74aeb6950e194))
  * **deps:** bump @salesforce/ts-types from 3.2.3 to 3.2.4 ([23b158e](https://github.com/forcedotcom/kit/commit/23b158ecfaf42090b24db1b0c7078c14af308d97))

## [6.2.1](https://github.com/jayree/sfdx-plugin-manifest/compare/6.2.0...6.2.1) (2026-11-07)


### Bug Fixes

* **deps:** bump github/codeql-action from 4.39.1 to 4.39.3 ([#2555](https://github.com/jayree/sfdx-plugin-manifest/issues/2555)) ([f52cc49](https://github.com/jayree/sfdx-plugin-manifest/commit/f52cc49e18a0bd3ba5ce79907fbcb2034abf8688))

## [6.2.0](https://github.com/jayree/sfdx-plugin-manifest/compare/6.1.3...6.2.0) (2026-11-07)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2549](https://github.com/jayree/sfdx-plugin-manifest/issues/2549)) ([750a5b1](https://github.com/jayree/sfdx-plugin-manifest/commit/750a5b1fe8f3b2d2df58e1eea438bf3adb845756))
  * **registry:** add ExperienceContainer metadata type @W-24799147@ ([#1868](https://github.com/forcedotcom/source-deploy-retrieve/issues/1868)) ([d096bbe](https://github.com/forcedotcom/source-deploy-retrieve/commit/d096bbec9589955631b02df56f10b03b8f757480))

## [6.1.3](https://github.com/jayree/sfdx-plugin-manifest/compare/6.1.2...6.1.3) (2026-11-07)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.44 to 1.2.45 ([#2553](https://github.com/jayree/sfdx-plugin-manifest/issues/2553)) ([9c885c3](https://github.com/jayree/sfdx-plugin-manifest/commit/9c885c354ba6ca8bc36cc85d744542bf38ced5ff))
  * **deps:** bump brace-expansion from 1.1.11 to 1.1.21 ([#1180](https://github.com/jayree/changelog/issues/1180)) ([6ebb891](https://github.com/jayree/changelog/commit/6ebb8919871f99180e93c29bcb8d671dd4b4d53f))
  * **deps:** bump fast-uri from 3.1.8 to 3.1.9 ([#1176](https://github.com/jayree/changelog/issues/1176)) ([4bbddb9](https://github.com/jayree/changelog/commit/4bbddb93fb3613a490024aec5d60d9a0476388e2))
  * **deps:** bump marked from 18.1.1 to 18.1.2 ([#1187](https://github.com/jayree/changelog/issues/1187)) ([5cd79cd](https://github.com/jayree/changelog/commit/5cd79cd7f81cc881dda0d63f66522790a392f820))
  * **deps:** bump marked-terminal from 7.3.0 to 8.0.0 ([#1184](https://github.com/jayree/changelog/issues/1184)) ([717e36c](https://github.com/jayree/changelog/commit/717e36c5f02e2a7a46469e78549f23a4a86277b3))
  * **deps:** bump minimatch from 3.1.2 to 3.1.5 ([#1181](https://github.com/jayree/changelog/issues/1181)) ([cd98032](https://github.com/jayree/changelog/commit/cd980323134bf9d4c5bdf55ea67fd6a82d8ed716))
  * **deps:** bump picomatch from 2.3.1 to 2.3.2 ([#1182](https://github.com/jayree/changelog/issues/1182)) ([1de26c6](https://github.com/jayree/changelog/commit/1de26c63775ed1b97e5be17b200503ed5ec495f9))
  * **deps:** bump serialize-javascript from 7.1.2 to 7.1.4 ([#1178](https://github.com/jayree/changelog/issues/1178)) ([64b372f](https://github.com/jayree/changelog/commit/64b372fb775826cc8c512014ea997a804bf53003))
  * **deps:** bump undici from 8.12.1 to 8.12.3 ([#1177](https://github.com/jayree/changelog/issues/1177)) ([acaf6a4](https://github.com/jayree/changelog/commit/acaf6a41e2f1b10a6e5ce46159808c24e639255b))

## [6.1.2](https://github.com/jayree/sfdx-plugin-manifest/compare/6.1.1...6.1.2) (2026-11-07)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.4.4 to 9.4.5 ([#2552](https://github.com/jayree/sfdx-plugin-manifest/issues/2552)) ([e5cd47f](https://github.com/jayree/sfdx-plugin-manifest/commit/e5cd47f98889fa3404dfbe314df053566d9e4a04))
  * **deps:** bump memfs from 4.38.1 to 4.80.0 ([0a452c9](https://github.com/forcedotcom/sfdx-core/commit/0a452c9977a6647e40cd1d1daefa2b20865caa18))

## [6.1.1](https://github.com/jayree/sfdx-plugin-manifest/compare/6.1.0...6.1.1) (2026-11-07)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 13.0.8 to 13.0.9 ([#2554](https://github.com/jayree/sfdx-plugin-manifest/issues/2554)) ([02dd39c](https://github.com/jayree/sfdx-plugin-manifest/commit/02dd39cc97ab3e785dfae2d0004719e1bf57e403))
  * **deps:** bump form-data from 4.0.5 to 4.0.6 ([6cf008d](https://github.com/salesforcecli/sf-plugins-core/commit/6cf008df3a95fa977478563f2b47bcda8bf3edca))

## [6.1.0](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.92...6.1.0) (2026-11-06)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2544](https://github.com/jayree/sfdx-plugin-manifest/issues/2544)) ([f1d6bb5](https://github.com/jayree/sfdx-plugin-manifest/commit/f1d6bb54251920fdecd77b34ab4c094afe4f9c0c))
  * add NtfcnDefinition metadata type to registry ([#1864](https://github.com/forcedotcom/source-deploy-retrieve/issues/1864)) ([726e504](https://github.com/forcedotcom/source-deploy-retrieve/commit/726e5042f559979426b0ae608fa11602a6286f89))
  * keep Profile root namespace attributes when merging @W-24745383@ ([#1865](https://github.com/forcedotcom/source-deploy-retrieve/issues/1865)) ([2b63a51](https://github.com/forcedotcom/source-deploy-retrieve/commit/2b63a5125a0599bb8345e21dd36656d54c527d00)), closes [forcedotcom/cli#3677](https://github.com/forcedotcom/cli/issues/3677)
  * **deps:** bump minimatch from 9.0.9 to 11.0.1 ([#1871](https://github.com/forcedotcom/source-deploy-retrieve/issues/1871)) ([b0744b9](https://github.com/forcedotcom/source-deploy-retrieve/commit/b0744b90a7434f00f26189fc9401ca300d1f68dc))

## [6.0.92](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.91...6.0.92) (2026-11-06)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.44.9 to 1.44.11 ([#2548](https://github.com/jayree/sfdx-plugin-manifest/issues/2548)) ([07e0ec6](https://github.com/jayree/sfdx-plugin-manifest/commit/07e0ec60430b21357a060efaaa3a2d6306874b02))
  * read commit tree and parent headers positionally like git ([#2477](https://github.com/isomorphic-git/isomorphic-git/issues/2477)) ([22a57b7](https://github.com/isomorphic-git/isomorphic-git/commit/22a57b79483ed529045f4595bad96b4e45a2ffed))
  * use Node's stream module in the Node HTTP client ([#2474](https://github.com/isomorphic-git/isomorphic-git/issues/2474)) ([838aee1](https://github.com/isomorphic-git/isomorphic-git/commit/838aee1202c9be19838240bb58b2ce2664d9f615))

## [6.0.91](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.90...6.0.91) (2026-11-05)


### Bug Fixes

* handle symlinked package directories ([1d641af](https://github.com/jayree/sfdx-plugin-manifest/commit/1d641af2592a76d5189db89cc7c539214836fb2f))

## [6.0.90](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.89...6.0.90) (2026-11-02)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 8.1.7 to 8.1.16 ([#2532](https://github.com/jayree/sfdx-plugin-manifest/issues/2532)) ([1182775](https://github.com/jayree/sfdx-plugin-manifest/commit/11827752b1078a99af72a6fb214cc400bc5e4723))
  * **deps:** bump @salesforce/ts-types from 3.2.0 to 3.2.3 ([f2808d8](https://github.com/forcedotcom/source-tracking/commit/f2808d890c716074857f03b1d785377b4e659795))
  * **deps:** bump @salesforce/kit from 4.0.0 to 4.0.7 ([fdb1246](https://github.com/forcedotcom/source-tracking/commit/fdb12461a1c384bbae732f9b5904be4586470d8f))
  * **deps:** bump ip-address from 10.7.2 to 10.7.5 ([12fccc3](https://github.com/forcedotcom/source-tracking/commit/12fccc3e752a218b2f0211b4d4bb1cf867fe439f))
  * **deps:** bump undici from 8.11.2 to 8.12.3 ([a8e0693](https://github.com/forcedotcom/source-tracking/commit/a8e0693bf2d73968fcba0d533440e8fa8393d818))
  * **deps:** bump brace-expansion from 1.1.11 to 1.1.21 ([d6d4910](https://github.com/forcedotcom/source-tracking/commit/d6d4910aa74ef04ae429fd0e153ceb175e5d2e97))
  * follow symlinks in packageDirectory paths during local source tracking ([d4e64e5](https://github.com/forcedotcom/source-tracking/commit/d4e64e560354c2fd190ed6d207c1ac3931a9df18))
  * scope symlink-following to packageDir path segments ([e0affb9](https://github.com/forcedotcom/source-tracking/commit/e0affb92ab914164f1d1ddb07c273d3552d7b807))
  * **deps:** bump fast-uri from 3.1.8 to 3.1.9 ([3dfc34c](https://github.com/forcedotcom/source-tracking/commit/3dfc34cb07c60d96a581bc713ac69351236d64b0))
  * **deps:** bump zod from 4.6.5 to 4.6.7 ([be72e9f](https://github.com/forcedotcom/source-tracking/commit/be72e9f0883c6b00f2fed319d7fd117e1bef0a89))

## [6.0.89](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.88...6.0.89) (2026-11-02)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2539](https://github.com/jayree/sfdx-plugin-manifest/issues/2539)) ([66b0689](https://github.com/jayree/sfdx-plugin-manifest/commit/66b0689a8c8dc0538261e9f6d5885bcb8c91cbdb))
  * validate mcpResources in mcp-resources.json @W-24592777@ ([#1859](https://github.com/forcedotcom/source-deploy-retrieve/issues/1859)) ([9acd74d](https://github.com/forcedotcom/source-deploy-retrieve/commit/9acd74de20fa90ef3802eae0d53ad2d41ca89680))
  * add deploy extension types and bump jsforce-node ([#1862](https://github.com/forcedotcom/source-deploy-retrieve/issues/1862)) ([3aff0a3](https://github.com/forcedotcom/source-deploy-retrieve/commit/3aff0a32d4ed39887e519e7d64ae3f392d1dd42b))
  * **registry:** add DebugLevel metadata type ([#1863](https://github.com/forcedotcom/source-deploy-retrieve/issues/1863)) ([d014006](https://github.com/forcedotcom/source-deploy-retrieve/commit/d0140060cd0237df9c443e4abf4a8d9c5e4a6904))
  * **deps:** bump undici from 8.7.0 to 8.12.3 ([#1861](https://github.com/forcedotcom/source-deploy-retrieve/issues/1861)) ([8ab2e07](https://github.com/forcedotcom/source-deploy-retrieve/commit/8ab2e0732dafe0db01dd78f898f2095bdddb53e0))
  * **deps:** bump fast-uri from 3.1.8 to 3.1.9 ([#1860](https://github.com/forcedotcom/source-deploy-retrieve/issues/1860)) ([5d70b88](https://github.com/forcedotcom/source-deploy-retrieve/commit/5d70b88649f6d6ae6805c08911f7fba71f1d9a79))
  * merge split profile metadata @W-17719068@ ([#1854](https://github.com/forcedotcom/source-deploy-retrieve/issues/1854)) ([6e9258b](https://github.com/forcedotcom/source-deploy-retrieve/commit/6e9258b6fb9c9609926c1f7ca6c0b401e8a3e3f0))

## [6.0.88](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.87...6.0.88) (2026-11-01)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.4.1 to 9.4.4 ([#2533](https://github.com/jayree/sfdx-plugin-manifest/issues/2533)) ([dbf1da0](https://github.com/jayree/sfdx-plugin-manifest/commit/dbf1da01b66d8d0dea6f0206da841036e7433be5))
  * **deps:** bump markdown-it from 14.3.1 to 14.3.3 ([bd5dc6f](https://github.com/forcedotcom/sfdx-core/commit/bd5dc6f5f95ec4da8db2a25eb1cf7ed562ec10a0))
  * api version access date cached as ISO string @W-24685191@ ([05ce0fd](https://github.com/forcedotcom/sfdx-core/commit/05ce0fdee993963f6af7fd8d37359f0065976cc2))
  * **deps:** bump undici from 8.11.2 to 8.12.3 ([f811046](https://github.com/forcedotcom/sfdx-core/commit/f8110461f3ef444c744582a49d0dd715e6577a75))

## [6.0.87](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.86...6.0.87) (2026-11-01)


### Bug Fixes

* **deps:** bump js-yaml from 3.15.1 to 3.15.2 ([#2541](https://github.com/jayree/sfdx-plugin-manifest/issues/2541)) ([b13eca2](https://github.com/jayree/sfdx-plugin-manifest/commit/b13eca2b45c91b34d192e5a4128613c5b1b6bc51))
  *   \[backport\] Hard-limit merge sequence size to 100.
  *   \[backport\] Count empty mappings in merge sequences toward `maxTotalMergeKeys` to limit CPU usage, [#797](https://redirect.github.com/nodeca/js-yaml/issues/797).

## [6.0.86](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.85...6.0.86) (2026-11-01)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.44.4 to 1.44.9 ([#2536](https://github.com/jayree/sfdx-plugin-manifest/issues/2536)) ([e69b379](https://github.com/jayree/sfdx-plugin-manifest/commit/e69b379bcc773b1d48779e9bd547ea27aaa0fd50))
  * parse config section headers with comments, tabs and escaped subsections ([#2466](https://github.com/isomorphic-git/isomorphic-git/issues/2466)) ([dea0848](https://github.com/isomorphic-git/isomorphic-git/commit/dea0848b332e60945e3b588adbb368fe7daca110))
  * reject malformed pkt-line lengths ([#2457](https://github.com/isomorphic-git/isomorphic-git/issues/2457)) ([6801888](https://github.com/isomorphic-git/isomorphic-git/commit/680188827054d785b32e6b533573f8db163520bb))
  * compare subsecond file timestamps ([#2455](https://github.com/isomorphic-git/isomorphic-git/issues/2455)) ([86df2db](https://github.com/isomorphic-git/isomorphic-git/commit/86df2db391962c8690a7550c6887ca0e87798542))
  * read and write version 3 index files ([#2465](https://github.com/isomorphic-git/isomorphic-git/issues/2465)) ([7ac1608](https://github.com/isomorphic-git/isomorphic-git/commit/7ac16086137ce7b0362e1d4073dcc2e3def47824)), closes [#1430](https://github.com/isomorphic-git/isomorphic-git/issues/1430)
  * inflate each object once in GitPackIndex.fromPack ([#2443](https://github.com/isomorphic-git/isomorphic-git/issues/2443)) ([cea14b8](https://github.com/isomorphic-git/isomorphic-git/commit/cea14b8dbfdc2b962f2953552bb9043e34c17b96))

## [6.0.85](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.84...6.0.85) (2026-11-01)


### Bug Fixes

* **deps:** bump brace-expansion from 1.1.18 to 1.1.21 ([#2540](https://github.com/jayree/sfdx-plugin-manifest/issues/2540)) ([b7bd529](https://github.com/jayree/sfdx-plugin-manifest/commit/b7bd529c9f4f6883bab87e5a5f87f4a874c718fe))

## [6.0.84](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.83...6.0.84) (2026-11-01)


### Bug Fixes

* **deps:** bump @salesforce/kit from 4.0.8 to 4.0.9 ([#2530](https://github.com/jayree/sfdx-plugin-manifest/issues/2530)) ([2dfea52](https://github.com/jayree/sfdx-plugin-manifest/commit/2dfea52cb1f251fe26ff24cd86b20a5d965b4676))
  * **deps:** bump @salesforce/ts-types from 3.2.2 to 3.2.3 ([5d11505](https://github.com/forcedotcom/kit/commit/5d115059c1d3b033fa82e97ee10ccfe020047f58))

## [6.0.83](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.82...6.0.83) (2026-11-01)


### Bug Fixes

* **deps:** bump @oclif/core from 5.1.9 to 5.1.11 ([#2529](https://github.com/jayree/sfdx-plugin-manifest/issues/2529)) ([8bf58b1](https://github.com/jayree/sfdx-plugin-manifest/commit/8bf58b1af5132cd490ca189e1e95cda9e3eccd11))
  * measure flag summary by display width ([dbe89ff](https://github.com/oclif/core/commit/dbe89ff67efc1979f7167f6f1f1861663a659f32))
  * **deps:** bump fast-uri from 3.1.8 to 3.1.9 ([abbc1f1](https://github.com/oclif/core/commit/abbc1f10db35ed5a46d1f2e426285ab3f53355d0))

## [6.0.82](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.81...6.0.82) (2026-10-25)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.44.3 to 1.44.4 ([#2528](https://github.com/jayree/sfdx-plugin-manifest/issues/2528)) ([2bc7745](https://github.com/jayree/sfdx-plugin-manifest/commit/2bc7745d829c0bb26c303dd845da90a9aa7afa6f))
  * escape and unescape config values like canonical git ([#2462](https://github.com/isomorphic-git/isomorphic-git/issues/2462)) ([815284f](https://github.com/isomorphic-git/isomorphic-git/commit/815284f99574b7b303c3bd2d4da1aec03f6b375d))

## [6.0.81](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.80...6.0.81) (2026-10-25)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.43 to 1.2.44 ([#2527](https://github.com/jayree/sfdx-plugin-manifest/issues/2527)) ([b60f409](https://github.com/jayree/sfdx-plugin-manifest/commit/b60f40984a0bfb11cc33aeeea0f7d2cf23e2a9f4))
  * **deps:** bump markdown-it from 14.3.2 to 14.3.3 ([#1156](https://github.com/jayree/changelog/issues/1156)) ([5b589e1](https://github.com/jayree/changelog/commit/5b589e13f061f660ce39b718f7825ce4b53203a9))
  * **deps:** bump marked from 18.0.14 to 18.1.0 ([#1154](https://github.com/jayree/changelog/issues/1154)) ([6e43182](https://github.com/jayree/changelog/commit/6e43182ec27476b054a50658a7609efb6e02e363))
  * **deps:** bump marked from 18.1.0 to 18.1.1 ([#1159](https://github.com/jayree/changelog/issues/1159)) ([410617b](https://github.com/jayree/changelog/commit/410617b9a71eb9654f58c9a0355a7e8f99e8bf22))

## [6.0.80](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.79...6.0.80) (2026-10-25)


### Bug Fixes

* **deps:** bump @salesforce/ts-types from 3.2.2 to 3.2.3 ([#2525](https://github.com/jayree/sfdx-plugin-manifest/issues/2525)) ([788a83a](https://github.com/jayree/sfdx-plugin-manifest/commit/788a83a0f8d8038d36dca704058c5e483f53fd68))
  * **deps:** bump markdown-it from 14.3.2 to 14.3.3 ([f2ead46](https://github.com/forcedotcom/ts-types/commit/f2ead464e92c2a106e34cd037454c32fec3a94c3))

## [6.0.79](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.78...6.0.79) (2026-10-25)


### Bug Fixes

* **deps:** bump @salesforce/kit from 4.0.1 to 4.0.8 ([#2518](https://github.com/jayree/sfdx-plugin-manifest/issues/2518)) ([a5cdb5a](https://github.com/jayree/sfdx-plugin-manifest/commit/a5cdb5a4cf3b99f4a243627f3b67517038b778b6))
  * **deps:** bump markdown-it from 14.3.0 to 14.3.3 ([24b9494](https://github.com/forcedotcom/kit/commit/24b94941a8f4e68489e6b50d59dfcda2e8c69d81))
  * **deps:** bump js-yaml from 3.14.1 to 3.15.2 ([80e4dea](https://github.com/forcedotcom/kit/commit/80e4dea84dd33060b43ffcc79c96de59ba5e08cb))
  * **deps:** bump source-map-js from 1.2.1 to 1.2.2 ([b33186e](https://github.com/forcedotcom/kit/commit/b33186ee0af520f56ba4f33b9e4581478aa0f3eb))
  * **deps:** bump minimatch from 3.1.2 to 3.1.5 ([b21565a](https://github.com/forcedotcom/kit/commit/b21565a8b9508403c6c0d074416bb93b2b13e77e))
  * **deps:** bump brace-expansion from 1.1.11 to 1.1.21 ([1e305a8](https://github.com/forcedotcom/kit/commit/1e305a88142ccf841bc0d6ede3c5f6b7165ce205))
  * **deps:** bump @salesforce/ts-types from 3.2.0 to 3.2.2 ([5e5d2ef](https://github.com/forcedotcom/kit/commit/5e5d2eff55a2b8c5951cfa2c9bcd3e1c7a64ea2d))
  * **deps:** bump picomatch from 2.3.1 to 2.3.2 ([f764479](https://github.com/forcedotcom/kit/commit/f764479c07aa972e3a2c3c854edbd30425a5f457))

## [6.0.78](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.77...6.0.78) (2026-10-25)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 13.0.7 to 13.0.8 ([#2526](https://github.com/jayree/sfdx-plugin-manifest/issues/2526)) ([34bcbde](https://github.com/jayree/sfdx-plugin-manifest/commit/34bcbdee3aceed717787e2e6a6bd0c6630f65d61))
  * **deps:** bump markdown-it from 14.3.1 to 14.3.3 ([99e691b](https://github.com/salesforcecli/sf-plugins-core/commit/99e691b861360bf2184f9a87fad0367964abac49))

## [6.0.77](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.76...6.0.77) (2026-10-25)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 13.7.0 to 13.7.1 ([#2517](https://github.com/jayree/sfdx-plugin-manifest/issues/2517)) ([9c66b37](https://github.com/jayree/sfdx-plugin-manifest/commit/9c66b3736c94caeea58425070c5ba7873a0d69b7))
  * report transport operations ([b874424](https://github.com/forcedotcom/source-deploy-retrieve/commit/b874424fcd609e40d3a266dbf215e69059c95568))
  * add ConnectApiTransport for Heroku Compute (PlatformComputeApp) ([b7eae9f](https://github.com/forcedotcom/source-deploy-retrieve/commit/b7eae9f3fdb96d728d4fffa21557ea3dde02cfe3))
  * add TransportProvider abstraction and DeployPipeline scaffolding ([b4ef525](https://github.com/forcedotcom/source-deploy-retrieve/commit/b4ef5254d7995fe1e128dadbb7c4adf8861062b2))
  * add TransportProvider abstraction and DeployPipeline scaffolding ([5114116](https://github.com/forcedotcom/source-deploy-retrieve/commit/51141162f8e3f7fdb56bf31dfd5e10ef908d251d))
  * transport lifecycle events, retrieve flow fix, and improved error messages ([bd880f3](https://github.com/forcedotcom/source-deploy-retrieve/commit/bd880f38962cda13af1a00f82045f3ee436ff572))
  * wire transport pipeline into retrieve path and add skipTransports option ([f73d931](https://github.com/forcedotcom/source-deploy-retrieve/commit/f73d931a4dd1cd7c91cff2e91d0cb8bc218f044d))
  * wire transport pipeline into retrieve path and add skipTransports option ([7b11514](https://github.com/forcedotcom/source-deploy-retrieve/commit/7b1151471ffdb229cea359a6ca4a4efdbf5d556e))
  * retrieve namespace-qualified metadata @W-18220202@ ([#1852](https://github.com/forcedotcom/source-deploy-retrieve/issues/1852)) ([0d23153](https://github.com/forcedotcom/source-deploy-retrieve/commit/0d23153a4c7fc12c1110f5b713d6a9a1ab4a635a))
  * bound transport resources ([3f1b741](https://github.com/forcedotcom/source-deploy-retrieve/commit/3f1b7415aa5f6b4401ce48caa4e1af214e7d3171))
  * harden transport execution ([19ca950](https://github.com/forcedotcom/source-deploy-retrieve/commit/19ca9500cd3c8e048215471850598a306874c996))
  * invalidate transport pipeline cache when transport-eligible component added ([5df5fec](https://github.com/forcedotcom/source-deploy-retrieve/commit/5df5fec511cedd234a89f2c048a3de4a78dfebed))
  * preserve Compute build inputs ([61d47b3](https://github.com/forcedotcom/source-deploy-retrieve/commit/61d47b34739f12014b414377d816eb26ab78175a))
  * export transport result types ([46b6328](https://github.com/forcedotcom/source-deploy-retrieve/commit/46b63280c5d29cdeec3c0608bb8e7e132de41565))
  * export transport types from root ([85f15f0](https://github.com/forcedotcom/source-deploy-retrieve/commit/85f15f083a996410b930055d4c42ace27d16276c))

## [6.0.76](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.75...6.0.76) (2026-10-25)


### Bug Fixes

* **deps:** bump zod from 4.4.3 to 4.6.7 ([#2516](https://github.com/jayree/sfdx-plugin-manifest/issues/2516)) ([ecaaebc](https://github.com/jayree/sfdx-plugin-manifest/commit/ecaaebca43e869d39eabfa21949867fdeafd4eb4))
  *   b500a2ee95134f81d74da7911d7378dd2853d042 4.6.7
  *   0cd3af5e9f50ad11bbcd4407a46a21b8848ba574 docs: load the en locale directly in Zod Mini
  *   9d5e60f162997b764b40d45aa02481888db50dea docs: import locales from zod/locales, not z.locales
  *   34a626f307871ecbb0123947559328dc52ed5e3e docs: tighten the z.locales tree-shaking note
  *   74304ce5b5796b5edb9a88ceb8e170b6ea3e82df release: stage npm versions instead of publishing them ([#6622](https://redirect.github.com/colinhacks/zod/issues/6622))
  *   b2ef983e0711ff6517d6020b021071e2e5653efa docs: add Code for Japan to bronze sponsors
  *   8fb2faf0584828a6a027d8279db36f6f52784462 docs: crop the Code for Japan logo and list it first in bronze
  *   bacad518c41610d654658172d325874bf0ee6290 docs: square the Code for Japan logo to match the other bronze tiles
  *   c42596bd1c87e941d7241d10e012c5c196adcc10 release: hold the run on the release-approval environment until the staged versions are approved ([#6638](https://redirect.github.com/colinhacks/zod/issues/6638))
  *   a2ba4a67986a3e6b2b131be30084a2f460d9ea67 fix(types): declare record output and input as members, not base type arguments ([#6645](https://redirect.github.com/colinhacks/zod/issues/6645))
  *   a0ebf970f2d752e5f58527cd2942ff48be4f46bd fix(v4): check array, set and map size bounds before parsing elements ([#6652](https://redirect.github.com/colinhacks/zod/issues/6652))
  *   529f78dd9431b07f49647fee3aa0819b3f8b66b7 4.6.6
  *   9c219833c3a3764fa1f1ea9c5ecec8254a63c0b1 ci: stage at verbose so a failed OIDC token exchange says why
  *   d2b135cfb7a3582b9eb515756b9166bcb9521f4a docs: add the 4.6.x patch highlights to the 4.6 post
  *   f1448f7cee00df9fe1e9ad84a000aa1828cc8bc1 docs: fold the 4.6.x patch highlights into the 4.6 post's own sections
  *   de65a5cb39ed22a507fac935788f718fa88d104f docs: lead the properties section with the check and add a Zod Mini tab ([#6598](https://redirect.github.com/colinhacks/zod/issues/6598))
  *   56222cd1532c07bcb91b67df529cab4c0a215330 feat(instanceof): key the .properties() shape off the instance type ([#6600](https://redirect.github.com/colinhacks/zod/issues/6600))
  *   ca0229a404818290e6cdcfefcd7eb2d04bcbb543 Revert "feat: add z.currencyCode() over a vendored ISO 4217 list, refreshed weekly by CI ([#6595](https://redirect.github.com/colinhacks/zod/issues/6595))"
  *   cc4cd4ee9c52fcaa10964e48cc144541e41a5ed9 Revert "Revert "feat: add z.currencyCode() over a vendored ISO 4217 list, refreshed weekly by CI ([#6595](https://redirect.github.com/colinhacks/zod/issues/6595))""
  *   0f3f5ee3ca56c7574bf849e54f79e9a6e02562ee 4.6.5
  *   59bbc03e10c636b9eb3c393dfeb552819774ec21 chore: re-pin the integration peers to the workspace zod after the 4.6.5 bump
  *   [`d6bc1e30`](https://github.com/colinhacks/zod/commit/d6bc1e30) feat: add `z.currencyCode()` over a vendored ISO 4217 list, refreshed weekly by CI ([#6595](https://redirect.github.com/colinhacks/zod/pull/6595))
  *   [`ad32d751`](https://github.com/colinhacks/zod/commit/ad32d751) perf: `z.url()` rejects an invalid URL with `URL.canParse()` instead of a throwing constructor, about 50x faster; fewer allocations on the validation path ([#6588](https://redirect.github.com/colinhacks/zod/pull/6588))
  *   [`2bb08717`](https://github.com/colinhacks/zod/commit/2bb08717) chore: re-pin the integration peers to the workspace zod after the 4.6.4 bump
  *   [`f6e1701a`](https://github.com/colinhacks/zod/commit/f6e1701a) chore(deps): bump next to 15.5.25 and vite to 7.3.6 ([#6153](https://redirect.github.com/colinhacks/zod/pull/6153))
  *   [`413cce9a`](https://github.com/colinhacks/zod/commit/413cce9a) fix(v4): make z.properties() a check again ([#6594](https://redirect.github.com/colinhacks/zod/pull/6594)) — removes the standalone `z.properties()` schema from 4.6.0; `z.instanceof().properties()` and `.check(...z.properties())` are unchanged
  *   [`75d63ee1`](https://github.com/colinhacks/zod/commit/75d63ee1) docs: show only the `.properties()` method form in the 4.6 post
  *   [`46da9572`](https://github.com/colinhacks/zod/commit/46da9572) docs: match the error-message examples to what the parsers emit

## [6.0.75](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.74...6.0.75) (2026-10-25)


### Bug Fixes

* **deps:** bump undici from 8.11.2 to 8.12.3 ([#2515](https://github.com/jayree/sfdx-plugin-manifest/issues/2515)) ([a03ced5](https://github.com/jayree/sfdx-plugin-manifest/commit/a03ced5cb3ab77ff5d76a44c55e2cd1fae7286c8))
  * fix(cookies): ignore a numeric expires outside the Date range by @xia-chao in https://github.com/nodejs/undici/pull/5832
  * fix(http2): pause bodyTimeout while applying backpressure by @jasnell in https://github.com/nodejs/undici/pull/5884
  * fix(cache): track cached response abort state by @mcollina in https://github.com/nodejs/undici/pull/5820
  * fix(deduplicate): make terminal callbacks exception-safe by @mcollina in https://github.com/nodejs/undici/pull/5838
  * fix(decompress): stop inflating compress and x-compress by @luantaraschi in https://github.com/nodejs/undici/pull/5665
  * fix(cache): evict least recently used entries in MemoryCacheStore by @jasnell in https://github.com/nodejs/undici/pull/5869
  * fix(eventsource): fix redirect targets in eventsource by @jasnell in https://github.com/nodejs/undici/pull/5878
  * fix(redirect): fix throwOnMaxRedirect edge by @jasnell in https://github.com/nodejs/undici/pull/5879
  * fix: normalize HTTP/2 headers for legacy dispatch handlers by @Knowzzz in https://github.com/nodejs/undici/pull/5867
  * fix(session cache): fix bug in tls session caching by @jasnell in https://github.com/nodejs/undici/pull/5882
  * docs: fix relative links broken by the README move by @v1teka in https://github.com/nodejs/undici/pull/5843
  * fix(redirect): add error code to max redirects error by @mcollina in https://github.com/nodejs/undici/pull/5895
  * fix(eventsource): fix retry wrap bug by @jasnell in https://github.com/nodejs/undici/pull/5875
  * fix(retry): keep request headers when resuming a download by @jasnell in https://github.com/nodejs/undici/pull/5870
  * fix(proxyagent): correct handling of the host header by @jasnell in https://github.com/nodejs/undici/pull/5868
  * fix(http1): fix handling of 204/304 responses by @jasnell in https://github.com/nodejs/undici/pull/5864
  * test: add unexpected disconnect guards to two more h2 tests by @zeexzeex in https://github.com/nodejs/undici/pull/5825
  * fix(cache): preserve 304 response event order with async stores by @marcopiraccini in https://github.com/nodejs/undici/pull/5797
  * fix(dns): handle a null pick, and stop failing over to an expired record by @datrixlab in https://github.com/nodejs/undici/pull/5791
  * fix: keep a header named __proto__ across features by @luantaraschi in https://github.com/nodejs/undici/pull/5688
  * ci: exclude tests from CodeQL analysis by @mcollina in https://github.com/nodejs/undici/pull/5905
  * fix(pool): ensure that removed clients don't pick up requests by @jasnell in https://github.com/nodejs/undici/pull/5881
  * feat: Added @perseveranza-pets/milo as alternative experimental HTTP parser by @ShogunPanda in https://github.com/nodejs/undici/pull/5492
  * extractBody fixes 2 by @KhafraDev in https://github.com/nodejs/undici/pull/5926
  * reenable cachestorage wpts by @KhafraDev in https://github.com/nodejs/undici/pull/5907
  * fix(fetch): parse language tag in filename* parameters by @fallintoplace in https://github.com/nodejs/undici/pull/5908
  * fix(client): preserve tracked response header field boundaries by @ronag in https://github.com/nodejs/undici/pull/5940
  * fix(http1): fixup strictContentLength handling by @jasnell in https://github.com/nodejs/undici/pull/5897
  * feat(cache): compress big sqlite cache entries with zstd by @mcollina in https://github.com/nodejs/undici/pull/5744
  * fix(eventsource): enforce maxEventSize on unterminated lines by @mcollina in https://github.com/nodejs/undici/pull/5814
  * limit zstd window size to 8 MB by @KhafraDev in https://github.com/nodejs/undici/pull/5955
  * test: add unexpected disconnect guards to http2-body.js by @GhostCoder6969 in https://github.com/nodejs/undici/pull/5914
  * test: fix "specifiy" typo in cache interceptor test by @ump45nose in https://github.com/nodejs/undici/pull/5922
  * Wpt/wpt runner fixes by @KhafraDev in https://github.com/nodejs/undici/pull/5959
  * fix(h2): unref a session detached by GOAWAY with no open streams by @kjsik11 in https://github.com/nodejs/undici/pull/5960
  * feat: Throw an error when WebAssembly is not available. by @ShogunPanda in https://github.com/nodejs/undici/pull/5966
  * chore: Vendor milo 0.9.0. by @ShogunPanda in https://github.com/nodejs/undici/pull/5954
  * build(deps-dev): bump ws from 8.21.3 to 8.22.0 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5968
  * build(deps-dev): bump undici from 6.28.0 to 6.29.0 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5933
  * fix(typemap): `.md` -> `.html` by @avivkeller in https://github.com/nodejs/undici/pull/5602
  * build(deps): bump js-yaml from 4.1.1 to 4.3.2 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5810
  * build(deps): bump brace-expansion by @dependabot[bot] in https://github.com/nodejs/undici/pull/5934
  * build(deps-dev): bump fast-check from 4.10.1 to 4.10.2 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5921
  * test(fetch): settle h2 internal stream errors by @Yahiro025 in https://github.com/nodejs/undici/pull/5927
  * docs(errors): clarify timeout error codes and related options by @theamodhshetty in https://github.com/nodejs/undici/pull/4856
  * fix(interceptor): limit response error body size by @mcollina in https://github.com/nodejs/undici/pull/5942
  * build(deps): bump codecov/codecov-action from 7.0.0 to 7.1.1 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5946
  * build(deps): bump hendrikmuhs/ccache-action from 1.2.23 to 1.2.24 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5951
  * build(deps): bump github/codeql-action/analyze from 4.37.9 to 4.38.2 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5952
  * build(deps): bump github/codeql-action/autobuild from 4.37.9 to 4.38.2 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5950
  * build(deps): bump github/codeql-action/init from 4.37.9 to 4.38.2 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5948
  * build(deps): bump github/codeql-action/upload-sarif from 4.37.9 to 4.38.2 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5947
  * build(deps): bump actions/checkout from 7.0.0 to 7.0.1 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5630
  * fix(http1): reset connections for no-body transfer encoding by @mcollina in https://github.com/nodejs/undici/pull/5941
  * fix: exclude experimental milo from node.js core bundle by @mcollina in https://github.com/nodejs/undici/pull/5935
  * test: re-enable HTTP/2 churn test on Node.js 26 by @mcollina in https://github.com/nodejs/undici/pull/5961
  * test: keep the h2c unix socket path within sun_path limits by @mcollina in https://github.com/nodejs/undici/pull/5978
  * fix(cache): preserve abort reasons after completion by @domenic in https://github.com/nodejs/undici/pull/5958
  * test: update milo paths in bundle-parser test by @mcollina in https://github.com/nodejs/undici/pull/5979
  * fix(cache): always treat zero-lifetime entries as stale by @mcollina in https://github.com/nodejs/undici/pull/5980
  * build(deps): bump step-security/harden-runner from 2.21.0 to 2.21.1 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5949
  * fix(websocket,eventsource): keep receive limits behind dispatcher wrappers by @jasnell in https://github.com/nodejs/undici/pull/5896
  * fix(http2): enforce max concurrent streams by @jasnell in https://github.com/nodejs/undici/pull/5885
  * docs: sync WG collaborators with nodejs/undici team by @mcollina in https://github.com/nodejs/undici/pull/5991
  * build(deps-dev): bump @fastify/busboy from 3.2.2 to 3.2.3 by @dependabot[bot] in https://github.com/nodejs/undici/pull/6005
  * fix: ignore missing release ref during cleanup by @mcollina in https://github.com/nodejs/undici/pull/5891
  * fix: reject unsupported FormData request bodies by @mcollina in https://github.com/nodejs/undici/pull/5913
  * split wpt out of npm test by @mcollina in https://github.com/nodejs/undici/pull/5588
  * @xia-chao made their first contribution in https://github.com/nodejs/undici/pull/5832
  * @jasnell made their first contribution in https://github.com/nodejs/undici/pull/5884
  * @Knowzzz made their first contribution in https://github.com/nodejs/undici/pull/5867
  * @v1teka made their first contribution in https://github.com/nodejs/undici/pull/5843
  * @datrixlab made their first contribution in https://github.com/nodejs/undici/pull/5791
  * @fallintoplace made their first contribution in https://github.com/nodejs/undici/pull/5908
  * @GhostCoder6969 made their first contribution in https://github.com/nodejs/undici/pull/5914
  * @ump45nose made their first contribution in https://github.com/nodejs/undici/pull/5922
  * fix: restore build:wasm npm script by @mcollina in https://github.com/nodejs/undici/pull/6009
  * test: add unexpected disconnect guards to http2-body-delete.js by @Kesavamoorthig06 in https://github.com/nodejs/undici/pull/5970
  * @Kesavamoorthig06 made their first contribution in https://github.com/nodejs/undici/pull/5970
  * ci: use Python 3.14 for the WPT server on macOS by @mrityunjay-pandey in https://github.com/nodejs/undici/pull/6029
  * build(deps-dev): bump neostandard from 0.13.0 to 0.14.0 by @dependabot[bot] in https://github.com/nodejs/undici/pull/6006
  * build(deps-dev): bump eslint from 9.39.4 to 10.12.0 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5967
  * docs: document the options of interceptors.cache() by @qodelicious in https://github.com/nodejs/undici/pull/6050
  * fix(h2): replace a connection that stops responding after a stream timeout by @mcollina in https://github.com/nodejs/undici/pull/6052
  * fix(pool): keep caller async context for queued requests by @mcollina in https://github.com/nodejs/undici/pull/5982
  * @qodelicious made their first contribution in https://github.com/nodejs/undici/pull/6050

## [6.0.74](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.73...6.0.74) (2026-10-25)


### Bug Fixes

* **deps:** bump fast-uri from 3.1.7 to 3.1.9 ([#2514](https://github.com/jayree/sfdx-plugin-manifest/issues/2514)) ([6da18d5](https://github.com/jayree/sfdx-plugin-manifest/commit/6da18d560ae39f5a22d0d747f308135306366cee))
  * ci: enable trusted publishing releases (v3.x) by @mcollina in https://github.com/fastify/fast-uri/pull/229

## [6.0.73](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.72...6.0.73) (2026-10-24)


### Bug Fixes

* **deps:** bump github/codeql-action from 4.38.3 to 4.39.1 ([#2513](https://github.com/jayree/sfdx-plugin-manifest/issues/2513)) ([58075af](https://github.com/jayree/sfdx-plugin-manifest/commit/58075afeae172e2accf7667f9823ce7b54b1c071))

## [6.0.72](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.71...6.0.72) (2026-10-23)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 8.1.4 to 8.1.7 ([#2505](https://github.com/jayree/sfdx-plugin-manifest/issues/2505)) ([6e91090](https://github.com/jayree/sfdx-plugin-manifest/commit/6e91090852c7facc6c3a99e2364be9d265d25f0c))
  * add test non-navigationMenu ([839ab0d](https://github.com/forcedotcom/source-tracking/commit/839ab0d16249d73c60218af772c1701d26db6458))
  * bump core ([fc0dd79](https://github.com/forcedotcom/source-tracking/commit/fc0dd7910a3846af02f0525d3651cdb7106ad8d8))
  * correct SourceMember name mismatch ([b522199](https://github.com/forcedotcom/source-tracking/commit/b522199733f9efb1546a4b89d6403b2536584423))
  * remove single-candidate ([63cc5f6](https://github.com/forcedotcom/source-tracking/commit/63cc5f6134f4007f0766d510c8ce4f8e55478456))
  * update changes to allowlist ([5cf4366](https://github.com/forcedotcom/source-tracking/commit/5cf43662535f0053c9a9ec19bb643549a6e4cd23))
  * update suggestions ([5bc293d](https://github.com/forcedotcom/source-tracking/commit/5bc293d9804ed85ce1b3ccfec279cd8632300c4b))
  * use filter() to reverse sync fallback ([5f26561](https://github.com/forcedotcom/source-tracking/commit/5f265619f009fbac0d67fa60906b7bb370d06c68))
  * **deps:** bump source-map-js from 1.2.1 to 1.2.2 ([1cfea98](https://github.com/forcedotcom/source-tracking/commit/1cfea98c416e76af1cf47cf5c2413bfa447e16d6))
  * **deps:** bump markdown-it from 14.1.0 to 14.2.0 ([c4950c2](https://github.com/forcedotcom/source-tracking/commit/c4950c2c8b61f26bed26d45f1fa452355198a0c1))

## [6.0.71](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.70...6.0.71) (2026-10-23)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.43.3 to 1.44.3 ([#2510](https://github.com/jayree/sfdx-plugin-manifest/issues/2510)) ([3e703f3](https://github.com/jayree/sfdx-plugin-manifest/commit/3e703f3905474bac5f19b6b3d69dedc5931f8aea))
  * **log:** add author filter ([#2456](https://github.com/isomorphic-git/isomorphic-git/issues/2456)) ([c5916f4](https://github.com/isomorphic-git/isomorphic-git/commit/c5916f4ce474c4305ec51c3cd9237f04e1027cd9))
  * preserve Pako decompression errors when reading objects ([#2451](https://github.com/isomorphic-git/isomorphic-git/issues/2451)) ([b75230a](https://github.com/isomorphic-git/isomorphic-git/commit/b75230ae87bcee1977b02288067b5c5bf40c1ecf))
  * return absent from status for case-mismatched paths on case-insensitive filesystems ([#2454](https://github.com/isomorphic-git/isomorphic-git/issues/2454)) ([c8f4687](https://github.com/isomorphic-git/isomorphic-git/commit/c8f468743f4ecf6fc15caa471239b609ab053e79))
  * rethrow read and readdir errors other than file-not-found ([#2461](https://github.com/isomorphic-git/isomorphic-git/issues/2461)) ([2e87526](https://github.com/isomorphic-git/isomorphic-git/commit/2e87526b3634387c9c5a4cf356fc49da36a7b85c))

## [6.0.70](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.69...6.0.70) (2026-10-23)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 13.4.5 to 13.7.0 ([#2499](https://github.com/jayree/sfdx-plugin-manifest/issues/2499)) ([5382f8b](https://github.com/jayree/sfdx-plugin-manifest/commit/5382f8bc3b4f54261887e3bfce8e6dc524833dea))
  * add AttestSettings and AttestPolicy to MD registry ([#1851](https://github.com/forcedotcom/source-deploy-retrieve/issues/1851)) ([73a818b](https://github.com/forcedotcom/source-deploy-retrieve/commit/73a818b408bdf5e5fa83163a1eae8a878a766c83))
  * @W-24139919 Add missing type from source ([#1853](https://github.com/forcedotcom/source-deploy-retrieve/issues/1853)) ([1b2f603](https://github.com/forcedotcom/source-deploy-retrieve/commit/1b2f603d14215d94ae67b917fc0ab0a420bd8ff1))
  * support mcpResources in ui-bundle.json @W-24473443@ ([#1850](https://github.com/forcedotcom/source-deploy-retrieve/issues/1850)) ([b0fbd42](https://github.com/forcedotcom/source-deploy-retrieve/commit/b0fbd4245119a9db6c65cfb98b0781917d0f1ccd))
  * **W-24411539:**  match nested inFolder deletes with truncated fullName ([#1846](https://github.com/forcedotcom/source-deploy-retrieve/issues/1846)) ([2d91506](https://github.com/forcedotcom/source-deploy-retrieve/commit/2d91506587a710ea96b224cca0bb298f6dcca6a5))

## [6.0.69](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.68...6.0.69) (2026-10-22)


### Bug Fixes

* **deps:** bump @oclif/core from 5.1.7 to 5.1.9 ([#2502](https://github.com/jayree/sfdx-plugin-manifest/issues/2502)) ([381e7b8](https://github.com/jayree/sfdx-plugin-manifest/commit/381e7b8b8c41c5035b8d3a0cf2de084f970fa508))
  * use the error's oclif exit code when --json is enabled ([bf35f78](https://github.com/oclif/core/commit/bf35f7889003417e3dd8f06979b336cebcf89a85))
  * constrain execute load options @W-22895681@ ([ee321d4](https://github.com/oclif/core/commit/ee321d462bb80866c2fc69ca13ab310b25f394fe))
  * preserve execute test resolution @W-22895681@ ([ebee0ec](https://github.com/oclif/core/commit/ebee0ec4b4bf6634fbc56597e9052de98589dcf7))
  * propagate ignore manifest option @W-22895681@ ([408d7e7](https://github.com/oclif/core/commit/408d7e7d4ca12c167952bad378535620eaf9efe0))
  * respect execute load options @W-22895681@ ([865dcdb](https://github.com/oclif/core/commit/865dcdbebaffcbc3fa0409a47cad28edc8b3b475))

## [6.0.68](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.67...6.0.68) (2026-10-22)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.3.6 to 9.4.1 ([#2503](https://github.com/jayree/sfdx-plugin-manifest/issues/2503)) ([d1a198c](https://github.com/jayree/sfdx-plugin-manifest/commit/d1a198cb060eb0e8638b9e7ddc0f409146c03ec7))
  * configure jsforce propagators ([f352b6f](https://github.com/forcedotcom/sfdx-core/commit/f352b6fc0ac482691620352ad59f3a0fb4f2fea6))
  * configure trace context propagators ([4f8b341](https://github.com/forcedotcom/sfdx-core/commit/4f8b3412c09d71c788ad6f7462b7e150fba486ad))
  * forward W3C trace context headers on outbound API requests ([e039aea](https://github.com/forcedotcom/sfdx-core/commit/e039aea866fcbda4af7ccbb2b44dd7179482b718))
  * **project:** guard traversal for invalid cwd - W-24534219 ([#1358](https://github.com/forcedotcom/sfdx-core/issues/1358)) ([e5c67fc](https://github.com/forcedotcom/sfdx-core/commit/e5c67fc0c4f90c8789949a3eb400ecc8aae3f77b))
  * deduplicate propagator warnings ([433c13e](https://github.com/forcedotcom/sfdx-core/commit/433c13e57fee3ebf52ef6e98d23a4d078172e201))
  * forward trace context through jsforce ([4bb74ee](https://github.com/forcedotcom/sfdx-core/commit/4bb74eeca4eea49a58ec4532db363ad13d275a8a))
  * harden W3C trace context validation per spec ([c2f77da](https://github.com/forcedotcom/sfdx-core/commit/c2f77dab367029ccf6d0c485eb5095bd53df1e29))
  * make trace propagation opt-in ([6e7688a](https://github.com/forcedotcom/sfdx-core/commit/6e7688a074684c49ab5b36cfa645d3c1f1f24641))
  * validate configured propagators ([ccc46dd](https://github.com/forcedotcom/sfdx-core/commit/ccc46dd728b9758722c70af6649910098c13409e))
  * validate trace propagator settings ([8257856](https://github.com/forcedotcom/sfdx-core/commit/8257856f8039fe46413363cc77b0ea27ca92db71))
  * use wall-clock time for config CRDT timestamps ([9ea5908](https://github.com/forcedotcom/sfdx-core/commit/9ea5908154221dee34f17a888c7c6c62ffe5fd8c))

## [6.0.67](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.66...6.0.67) (2026-10-22)


### Bug Fixes

* **deps:** bump markdown-it from 14.3.0 to 14.3.3 ([#2511](https://github.com/jayree/sfdx-plugin-manifest/issues/2511)) ([ae885d9](https://github.com/jayree/sfdx-plugin-manifest/commit/ae885d9f4ebe50fa531e3fc57ccbfab7806ba090))
  *   Backported 15.0.3 fixes.
  *   Backported 15.0.2 fixes.
  *   Backported 15.0.1 fixes.

## [6.0.66](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.65...6.0.66) (2026-10-22)


### Bug Fixes

* **deps:** bump ip-address from 10.7.3 to 10.7.4 ([#2512](https://github.com/jayree/sfdx-plugin-manifest/issues/2512)) ([5d3a918](https://github.com/jayree/sfdx-plugin-manifest/commit/5d3a918b91255dca1b6ee07405ffe2de621f44b8))

## [6.0.65](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.64...6.0.65) (2026-10-17)


### Bug Fixes

* **deps:** bump github/codeql-action from 4.38.2 to 4.38.3 ([#2498](https://github.com/jayree/sfdx-plugin-manifest/issues/2498)) ([5cec763](https://github.com/jayree/sfdx-plugin-manifest/commit/5cec7633e16e5e734454529b8be9d05f6fb54639))

## [6.0.64](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.63...6.0.64) (2026-10-12)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.42 to 1.2.43 ([#2497](https://github.com/jayree/sfdx-plugin-manifest/issues/2497)) ([470bfc0](https://github.com/jayree/sfdx-plugin-manifest/commit/470bfc017d2935466a7db8ce7f9d85a3a8a715c8))
  * **deps:** bump markdown-it from 14.3.0 to 14.3.2 ([#1139](https://github.com/jayree/changelog/issues/1139)) ([f82a453](https://github.com/jayree/changelog/commit/f82a45311b899721432b837ce58657c65c1e817d))
  * **deps:** bump source-map-js from 1.2.1 to 1.2.2 ([#1149](https://github.com/jayree/changelog/issues/1149)) ([f4a7f03](https://github.com/jayree/changelog/commit/f4a7f03dc88cd347d8ed43f36b07ad798113936d))

## [6.0.63](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.62...6.0.63) (2026-10-11)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.43.0 to 1.43.3 ([#2486](https://github.com/jayree/sfdx-plugin-manifest/issues/2486)) ([bfe67ad](https://github.com/jayree/sfdx-plugin-manifest/commit/bfe67ad130e992e1d36f6c7ab38d34a5d6c72d76))
  * peel annotated tags to commits in checkout, branch, merge and commit ([#2450](https://github.com/isomorphic-git/isomorphic-git/issues/2450)) ([ed2af40](https://github.com/isomorphic-git/isomorphic-git/commit/ed2af40190762e1d49725425ce07fbe6776c74e3))
  * parse config variable names with digits and tabs around the equal sign ([#2452](https://github.com/isomorphic-git/isomorphic-git/issues/2452)) ([90c5773](https://github.com/isomorphic-git/isomorphic-git/commit/90c5773fa7881d868b829a73a2ecaef05213258c))
  * verify each packfile checksum once under concurrent reads ([#2453](https://github.com/isomorphic-git/isomorphic-git/issues/2453)) ([909b97b](https://github.com/isomorphic-git/isomorphic-git/commit/909b97b1617be7d5c1b550759a35f5a8068dc058))

## [6.0.62](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.61...6.0.62) (2026-10-11)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 13.0.5 to 13.0.7 ([#2492](https://github.com/jayree/sfdx-plugin-manifest/issues/2492)) ([6ded5c8](https://github.com/jayree/sfdx-plugin-manifest/commit/6ded5c8904ee3bd36b30c5968cb756b0c264bc5a))
  * **deps:** bump fast-copy from 3.0.2 to 3.1.0 ([d83ac98](https://github.com/salesforcecli/sf-plugins-core/commit/d83ac98f0b9958e4300f897cd184014d28583cb6))
  * **deps:** bump fast-uri from 3.1.4 to 3.1.8 ([985d5f9](https://github.com/salesforcecli/sf-plugins-core/commit/985d5f9657a149ddc12a0e8309cbd35b6904eb7f))

## [6.0.61](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.60...6.0.61) (2026-10-11)


### Bug Fixes

* **deps:** bump @salesforce/ts-types from 3.2.1 to 3.2.2 ([#2490](https://github.com/jayree/sfdx-plugin-manifest/issues/2490)) ([f497eff](https://github.com/jayree/sfdx-plugin-manifest/commit/f497effc8138cbd958bdc2c713efc9232f1660bb))
  * **deps:** bump source-map-js from 1.2.1 to 1.2.2 ([75b6e28](https://github.com/forcedotcom/ts-types/commit/75b6e28123c38a8ffa4963f31c2e079c52e5a46e))

## [6.0.60](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.59...6.0.60) (2026-10-11)


### Bug Fixes

* **deps:** bump @oclif/core from 5.1.2 to 5.1.7 ([#2488](https://github.com/jayree/sfdx-plugin-manifest/issues/2488)) ([6ca454f](https://github.com/jayree/sfdx-plugin-manifest/commit/6ca454fb1b71ad33ee93bb4ac8e5c18db15d92c2))
  * **deps:** bump ip-address from 10.5.0 to 10.7.2 ([9c89025](https://github.com/oclif/core/commit/9c890255bb39e16f1eec368e5a0ab49047b00032))
  * **deps:** bump @humanfs/node from 0.16.6 to 0.16.8 ([d4abfc2](https://github.com/oclif/core/commit/d4abfc28e13421074b40ac3ed621c0056e9b8a5a))
  * **deps:** bump source-map-js from 1.2.1 to 1.2.2 ([df72fa4](https://github.com/oclif/core/commit/df72fa4643b12fdd3483edbea7a579e3c1efb320))
  * **deps:** bump undici from 6.28.0 to 6.29.0 ([506e039](https://github.com/oclif/core/commit/506e039c83fc6b4da4399f5e8b33126d8903a664))
  * **deps:** bump postcss-selector-parser from 7.1.5 to 7.1.6 ([1321fb6](https://github.com/oclif/core/commit/1321fb6a7a07dca5726fedff85e12f25a83de3c9))

## [6.0.59](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.58...6.0.59) (2026-10-11)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 13.4.3 to 13.4.5 ([#2489](https://github.com/jayree/sfdx-plugin-manifest/issues/2489)) ([a71f59d](https://github.com/jayree/sfdx-plugin-manifest/commit/a71f59de04bf589c73abc3ef55ce9569279c8d0b))
  * expose covered deploy test locations - W-16286380 ([#1847](https://github.com/forcedotcom/source-deploy-retrieve/issues/1847)) ([eec91ac](https://github.com/forcedotcom/source-deploy-retrieve/commit/eec91ac8295198fec839e40a9c47d1b91a323201))
  * **deps:** bump ip-address from 10.2.0 to 10.7.2 ([#1842](https://github.com/forcedotcom/source-deploy-retrieve/issues/1842)) ([5bde79d](https://github.com/forcedotcom/source-deploy-retrieve/commit/5bde79d71780acf660cf8ff21c699375f29640f2))

## [6.0.58](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.57...6.0.58) (2026-10-11)


### Bug Fixes

* **deps:** bump fast-copy from 3.0.2 to 3.1.0 ([#2496](https://github.com/jayree/sfdx-plugin-manifest/issues/2496)) ([c46ba7e](https://github.com/jayree/sfdx-plugin-manifest/commit/c46ba7e2c1172db354d696639670c5e1109f3448))
  * [Security] Apply port of #137 to v3 (#138) (359c008)
  * [Maintenance] Upgrade to Yarn 4 (#101) (0078ed5)
  * update CHANGELOG (f1cc924)

## [6.0.57](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.56...6.0.57) (2026-10-11)


### Bug Fixes

* **deps:** bump source-map-js from 1.2.1 to 1.2.2 ([#2495](https://github.com/jayree/sfdx-plugin-manifest/issues/2495)) ([8739063](https://github.com/jayree/sfdx-plugin-manifest/commit/87390637f464833daf6590b0931348cfba8b18bd))
  * Fix crash when executing in browser with CSP script-src that don't permit unsafe-eval ([#29](https://github.com/7rulnik/source-map-js/pull/29)) [@xfournet](https://github.com/xfournet)
  * Fix denial of service from malicious indexed source maps (CVE-2026-93749) ([#79](https://github.com/7rulnik/source-map-js/pull/79))

## [6.0.56](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.55...6.0.56) (2026-10-04)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 13.0.4 to 13.0.5 ([#2481](https://github.com/jayree/sfdx-plugin-manifest/issues/2481)) ([1c0a5f6](https://github.com/jayree/sfdx-plugin-manifest/commit/1c0a5f63bd29682d8ac115c78b3c7c16a73f4e09))
  * **deps:** bump undici from 8.5.0 to 8.11.2 ([cc9e31c](https://github.com/salesforcecli/sf-plugins-core/commit/cc9e31cd0721762a6a28b6b8f990bcc22f6ed627))

## [6.0.55](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.54...6.0.55) (2026-10-04)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.42.6 to 1.43.0 ([#2482](https://github.com/jayree/sfdx-plugin-manifest/issues/2482)) ([991751c](https://github.com/jayree/sfdx-plugin-manifest/commit/991751cf8ed2784896c6b6c98d6055ba50f1c5fe))
  * **remove:** accept an array of filepaths ([#2449](https://github.com/isomorphic-git/isomorphic-git/issues/2449)) ([563848e](https://github.com/isomorphic-git/isomorphic-git/commit/563848ee2f8da8c64c51e6d32b76180d870075f2))
  * write the index once per walk instead of once per file ([#2448](https://github.com/isomorphic-git/isomorphic-git/issues/2448)) ([149de87](https://github.com/isomorphic-git/isomorphic-git/commit/149de87fc42de1987b8c7767d6352548249e4000))

## [6.0.54](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.53...6.0.54) (2026-10-02)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.42.3 to 1.42.6 ([#2475](https://github.com/jayree/sfdx-plugin-manifest/issues/2475)) ([d5b7afc](https://github.com/jayree/sfdx-plugin-manifest/commit/d5b7afcb43025c90914cb8ca5b954d8b5ed02500))
  * anchor .git/info/exclude patterns to the working directory ([#2438](https://github.com/isomorphic-git/isomorphic-git/issues/2438)) ([8eea17f](https://github.com/isomorphic-git/isomorphic-git/commit/8eea17f53cf6e928a3c85161bd33a4e6b3cae45d))
  * refuse to cherry-pick over local changes ([#2444](https://github.com/isomorphic-git/isomorphic-git/issues/2444)) ([431453f](https://github.com/isomorphic-git/isomorphic-git/commit/431453fbe9350537b404769204b92f479e427c27)), closes [#2436](https://github.com/isomorphic-git/isomorphic-git/issues/2436)
  * sort paths by UTF-8 bytes like git does ([#2439](https://github.com/isomorphic-git/isomorphic-git/issues/2439)) ([afd8a5e](https://github.com/isomorphic-git/isomorphic-git/commit/afd8a5ecefd0b03c6647bc662077c3122aa92dcd))

## [6.0.53](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.52...6.0.53) (2026-10-02)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.11.1 to 5.11.2 ([#2469](https://github.com/jayree/sfdx-plugin-manifest/issues/2469)) ([b9384f4](https://github.com/jayree/sfdx-plugin-manifest/commit/b9384f4081a1cf96a904ddfe6a94531e8fa5facb))
  * fix: decode Uint8Array XML input as UTF-8 by @emme1t in https://github.com/NaturalIntelligence/fast-xml-parser/pull/875
  * fix: type EntityDecoderOptions.setXmlVersion's version as a number by @YevheniiKotyrlo in https://github.com/NaturalIntelligence/fast-xml-parser/pull/880
  * @emme1t made their first contribution in https://github.com/NaturalIntelligence/fast-xml-parser/pull/875
  * @YevheniiKotyrlo made their first contribution in https://github.com/NaturalIntelligence/fast-xml-parser/pull/880

## [6.0.52](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.51...6.0.52) (2026-10-02)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 8.1.3 to 8.1.4 ([#2476](https://github.com/jayree/sfdx-plugin-manifest/issues/2476)) ([be3c058](https://github.com/jayree/sfdx-plugin-manifest/commit/be3c05880de48b211463ffecc6d09812638a24fb))
  * **deps:** bump @babel/core from 7.27.4 to 7.29.7 ([395f531](https://github.com/forcedotcom/source-tracking/commit/395f531bee5de54152c939a1df38aa11d66600b9))

## [6.0.51](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.50...6.0.51) (2026-10-02)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 13.4.0 to 13.4.3 ([#2468](https://github.com/jayree/sfdx-plugin-manifest/issues/2468)) ([5148bfc](https://github.com/jayree/sfdx-plugin-manifest/commit/5148bfc3044cac2a50b984beb2aaa33de1d4c51e))
  * **deps:** bump fast-uri from 3.0.1 to 3.1.8 ([#1830](https://github.com/forcedotcom/source-deploy-retrieve/issues/1830)) ([82cb7ec](https://github.com/forcedotcom/source-deploy-retrieve/commit/82cb7ecffc60afa1028f8066f81d633fa6be4ac6))
  * include folder entries in deploy zip count to match server limit @W-24345651@ ([#1844](https://github.com/forcedotcom/source-deploy-retrieve/issues/1844)) ([399687d](https://github.com/forcedotcom/source-deploy-retrieve/commit/399687d65711940ee6b561289b8ae6e01f1c50ee))
  * deploy and retrieve flow efficiency improvements @W-24222996@ ([#1836](https://github.com/forcedotcom/source-deploy-retrieve/issues/1836)) ([c086d40](https://github.com/forcedotcom/source-deploy-retrieve/commit/c086d40e264b12905ef2aecc5726336105e73d2c))

## [6.0.50](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.49...6.0.50) (2026-10-02)


### Bug Fixes

* **deps:** bump ip-address from 10.5.0 to 10.7.3 ([#2465](https://github.com/jayree/sfdx-plugin-manifest/issues/2465)) ([fc62340](https://github.com/jayree/sfdx-plugin-manifest/commit/fc623404810bd14f3ca7882f1662ee461c9c8433))
  * Accept an arpa suffix in any case and without the root dot in fromArpa by @beaugunderson in https://github.com/beaugunderson/ip-address/pull/227
  * Add offset() and nextNetwork(), accept prefix-length ip6.arpa names, correct the IPv6 end-address docs by @beaugunderson in https://github.com/beaugunderson/ip-address/pull/225
  * Add isGlobal() and pin the classifiers to the IANA special-purpose registries by @beaugunderson in https://github.com/beaugunderson/ip-address/pull/224
  * Reject an in-addr.arpa name longer than 32 characters before splitting it by @beaugunderson in https://github.com/beaugunderson/ip-address/pull/228
  * Bump js-yaml and brace-expansion in the lockfile by @beaugunderson in https://github.com/beaugunderson/ip-address/pull/226

## [6.0.49](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.48...6.0.49) (2026-09-29)


### Bug Fixes

* **deps:** bump undici from 8.10.0 to 8.11.2 ([#2464](https://github.com/jayree/sfdx-plugin-manifest/issues/2464)) ([f8512e5](https://github.com/jayree/sfdx-plugin-manifest/commit/f8512e5d004b6cc1958b18ad6302d1b4fbf95298))
  * fix: close rejected HTTP/2 WebSocket handshake streams by @mcollina in https://github.com/nodejs/undici/pull/5873
  * fix: avoid reconnecting aborted requests by @Junaid-PK in https://github.com/nodejs/undici/pull/5846
  * @Junaid-PK made their first contribution in https://github.com/nodejs/undici/pull/5846
  * fix: complete upgrade diagnostics lifecycle by @BridgeAR in https://github.com/nodejs/undici/pull/5761
  * build(deps): bump step-security/harden-runner from 2.19.4 to 2.21.0 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5753
  * fix(decompress): join a repeated content-encoding header by @luantaraschi in https://github.com/nodejs/undici/pull/5664
  * fix(cookies): keep a cookie named __proto__ in getCookies by @luantaraschi in https://github.com/nodejs/undici/pull/5663
  * build(deps-dev): bump jest from 30.5.0 to 30.5.1 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5784
  * build(deps): bump got from 15.1.0 to 16.0.0 in /benchmarks by @dependabot[bot] in https://github.com/nodejs/undici/pull/5785
  * fix: selectively re-enable SIMD for ppc64 by @richardlau in https://github.com/nodejs/undici/pull/5776
  * use private fields for brand checks by @KhafraDev in https://github.com/nodejs/undici/pull/5792
  * fix(h2): do not unref a session with open streams by @kjsik11 in https://github.com/nodejs/undici/pull/5782
  * fix(h2): avoid pool fan-out during ALPN negotiation by @mcollina in https://github.com/nodejs/undici/pull/5799
  * fix issue #5715 by @KhafraDev in https://github.com/nodejs/undici/pull/5805
  * ci: extend macOS Node.js workflow timeout by @mcollina in https://github.com/nodejs/undici/pull/5775
  * fix(env-http-proxy-agent): NO_PROXY wildcard semantics by @mcollina in https://github.com/nodejs/undici/pull/5777
  * fix(h2): do not replay a request whose response already started after GOAWAY by @kjsik11 in https://github.com/nodejs/undici/pull/5788
  * test: skip HTTP/2 churn test on Node.js 25 on all platforms by @kjsik11 in https://github.com/nodejs/undici/pull/5790
  * fix(proxy-agent): preserve repeated iterable headers by @GiHoon1123 in https://github.com/nodejs/undici/pull/5779
  * docs(errors): document ProxyConnectionError (UND_ERR_PRX_CONN) by @kilisamemarisaaa in https://github.com/nodejs/undici/pull/5781
  * dataurl parsing improvements + update WPT by @KhafraDev in https://github.com/nodejs/undici/pull/5812
  * fix(decompress): treat inherited Object.prototype names as unsupported encodings by @NgoQuocViet2001 in https://github.com/nodejs/undici/pull/5807
  * test(h2): stabilize http2-connection by @ViniciusDev26 in https://github.com/nodejs/undici/pull/5801
  * fix: preserve HTTP/2 for non-upgrade legacy requests by @mcollina in https://github.com/nodejs/undici/pull/5811
  * fix: skip drain dispatch for clientTtl-evicted clients in PoolBase by @vwong in https://github.com/nodejs/undici/pull/5677
  * chore: update tests blocking release by @vwong in https://github.com/nodejs/undici/pull/5828
  * build(deps): bump uWebSockets.js from v20.68.0 to v20.70.0 in /benchmarks by @dependabot[bot] in https://github.com/nodejs/undici/pull/5824
  * fix(deduplicate): settle requests when composed with retry by @mcollina in https://github.com/nodejs/undici/pull/5817
  * fix(cache): do not report aborted on successful cache hits by @Yahiro025 in https://github.com/nodejs/undici/pull/5819
  * fix(cookies): keep an Expires of 0 when serializing a cookie by @NgoQuocViet2001 in https://github.com/nodejs/undici/pull/5808
  * fix: honor backpressure in decompression interceptor by @mcollina in https://github.com/nodejs/undici/pull/5829
  * fix(h2): validate h2Options.maxConcurrentStreams itself by @kjsik11 in https://github.com/nodejs/undici/pull/5830
  * test(fetch): make pull-dont-push exceed any socket buffer by @kjsik11 in https://github.com/nodejs/undici/pull/5840
  * test(decompress): wait for highWaterMark via readable instead of setImmediate loop by @kjsik11 in https://github.com/nodejs/undici/pull/5841
  * fix(h2): keep the session ref'd while requests are queued by @kjsik11 in https://github.com/nodejs/undici/pull/5839
  * fix cache.addAll and cache.add hanging by @KhafraDev in https://github.com/nodejs/undici/pull/5844
  * fix(retry): settle responses after connection close by @mcollina in https://github.com/nodejs/undici/pull/5815
  * fix(h2): validate response content-length by @mcollina in https://github.com/nodejs/undici/pull/5816
  * fix(redirect): ignore informational responses in history by @mcollina in https://github.com/nodejs/undici/pull/5813
  * fix(websocket): reset the compressed flag when a message completes by @askalf in https://github.com/nodejs/undici/pull/5827
  * fix(h2): keep queued requests alive when the last stream closes by @kjsik11 in https://github.com/nodejs/undici/pull/5847
  * build(deps-dev): bump jest from 30.5.1 to 30.5.2 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5854
  * build(deps-dev): bump fast-check from 4.9.0 to 4.10.1 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5852
  * build(deps): bump uWebSockets.js from v20.70.0 to v20.71.0 in /benchmarks by @dependabot[bot] in https://github.com/nodejs/undici/pull/5856
  * build(deps-dev): bump @metcoder95/https-pem from 1.0.0 to 1.0.1 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5853
  * @luantaraschi made their first contribution in https://github.com/nodejs/undici/pull/5664
  * @kilisamemarisaaa made their first contribution in https://github.com/nodejs/undici/pull/5781
  * @NgoQuocViet2001 made their first contribution in https://github.com/nodejs/undici/pull/5807
  * @ViniciusDev26 made their first contribution in https://github.com/nodejs/undici/pull/5801
  * @vwong made their first contribution in https://github.com/nodejs/undici/pull/5677
  * @Yahiro025 made their first contribution in https://github.com/nodejs/undici/pull/5819
  * @askalf made their first contribution in https://github.com/nodejs/undici/pull/5827
  * deslopify websocket test by @KhafraDev in https://github.com/nodejs/undici/pull/5851
  * Revert "fix: preserve HTTP/2 for legacy fetch consumers" by @mcollina in https://github.com/nodejs/undici/pull/5860
  * fix websocketstream bugs by @KhafraDev in https://github.com/nodejs/undici/pull/5863
  * fix hang on 3xx response with large body by @KhafraDev in https://github.com/nodejs/undici/pull/5850
  * docs: warn about buffering response bodies by @mcollina in https://github.com/nodejs/undici/pull/5872
  * test: cover native fetch gzip decoding through the legacy bridge by @mcollina in https://github.com/nodejs/undici/pull/5874
  * build(deps-dev): bump undici from 6.27.0 to 6.28.0 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5653
  * build(deps-dev): bump jest from 30.4.2 to 30.5.0 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5750
  * build(deps): bump github/codeql-action/analyze from 4.37.3 to 4.37.9 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5752
  * build(deps): bump github/codeql-action/upload-sarif from 4.36.2 to 4.37.9 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5754
  * test(h2): cover stream reset with NGHTTP2_INTERNAL_ERROR by @zeexzeex in https://github.com/nodejs/undici/pull/5725
  * fix(retry): reject invalid resumed responses by @mcollina in https://github.com/nodejs/undici/pull/5724
  * test: make stale-while-revalidate cache update test deterministic by @mcollina in https://github.com/nodejs/undici/pull/5722
  * fix: avoid unbounded recursion in Set-Cookie attribute parser by @mcollina in https://github.com/nodejs/undici/pull/5757
  * fix: honor SOCKS5 connection timeout by @mcollina in https://github.com/nodejs/undici/pull/5733
  * fix(eventsource): validate Last-Event-ID on reconnect by @mcollina in https://github.com/nodejs/undici/pull/5746
  * fix: avoid duplicate release attempts by @mcollina in https://github.com/nodejs/undici/pull/5745
  * fix(cache): refetch when 304 adds vary fields by @mcollina in https://github.com/nodejs/undici/pull/5732
  * types: expose PendingInterceptor and PendingInterceptorsFormatter on the MockAgent namespace by @RaphaelFakhri in https://github.com/nodejs/undici/pull/5721
  * ci(codeql): align CodeQL action versions to v4.37.9 by @mcollina in https://github.com/nodejs/undici/pull/5759
  * build(deps-dev): bump @humanfs/node from 0.16.7 to 0.16.8 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5760
  * fix(proxy-agent): guard Proxy-Authorization in iterable header containers by @mcollina in https://github.com/nodejs/undici/pull/5758
  * docs: name the parameters these two blocks describe by @darkdi in https://github.com/nodejs/undici/pull/5735
  * fix(websocket): fail the connection on a non-200 h2 extended CONNECT response by @kjsik11 in https://github.com/nodejs/undici/pull/5751
  * test(node-fetch): re-enable the set-cookie header combining test by @pacocartones in https://github.com/nodejs/undici/pull/5730
  * fix(retry): forward rawHeaders writes through RetryController by @official-burak in https://github.com/nodejs/undici/pull/5727
  * fix(fetch): only send Sec-Fetch-Mode to potentially trustworthy URLs by @kjsik11 in https://github.com/nodejs/undici/pull/5738
  * @darkdi made their first contribution in https://github.com/nodejs/undici/pull/5735
  * @kjsik11 made their first contribution in https://github.com/nodejs/undici/pull/5751
  * @official-burak made their first contribution in https://github.com/nodejs/undici/pull/5727
  * fix(mock): re-invoke reply callback for persistent mocks by @mcollina in https://github.com/nodejs/undici/pull/5650
  * fix: preserve MockAgent interceptors for legacy global fetch by @pacocartones in https://github.com/nodejs/undici/pull/5648
  * ci: align codeql-action autobuild and analyze with init at v4.37.3 by @ostapondo in https://github.com/nodejs/undici/pull/5655
  * ci: test against the current Node.js nightly major by @ostapondo in https://github.com/nodejs/undici/pull/5654
  * ci: only accept a numeric nightly major by @ostapondo in https://github.com/nodejs/undici/pull/5657
  * test: complete the h2 settings round-trip before asserting single-session multiplexing by @ostapondo in https://github.com/nodejs/undici/pull/5656
  * fix: propagate dispatcher origin to composed interceptors by @jibin7jose in https://github.com/nodejs/undici/pull/5624
  * fix: limit EventSource event size by @mcollina in https://github.com/nodejs/undici/pull/5552
  * build(deps-dev): bump ws from 8.21.1 to 8.21.3 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5678
  * fix(retry): honor the retryAfter option in the default retry strategy by @codeAnqiang-ma in https://github.com/nodejs/undici/pull/5683
  * fix(interceptor/dump): reject aborted requests when response is smaller than maxSize by @codeAnqiang-ma in https://github.com/nodejs/undici/pull/5685
  * test: add unexpected disconnect guards to remaining http2 tests by @zeexzeex in https://github.com/nodejs/undici/pull/5686
  * test: harden http2-request-never-settles against late session errors by @pacocartones in https://github.com/nodejs/undici/pull/5674
  * fix(test): skip cache-tests when submodule is missing by @edenbuilds in https://github.com/nodejs/undici/pull/5661
  * fix(retry): honor the abort signal during the retry backoff by @pacocartones in https://github.com/nodejs/undici/pull/5675
  * fix(deduplicate): settle the deduplicated request when it is aborted by @pacocartones in https://github.com/nodejs/undici/pull/5673
  * build(deps-dev): bump esbuild from 0.28.1 to 0.28.2 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5698
  * build(deps-dev): bump @fastify/busboy from 3.2.0 to 3.2.1 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5697
  * fix: accept a negative Set-Cookie Max-Age attribute by @arshsmith1 in https://github.com/nodejs/undici/pull/5571
  * fix(h2): honour maxResponseSize by @ondraulehla in https://github.com/nodejs/undici/pull/5676
  * test: stabilize HTTP/2 timeout tests by @mcollina in https://github.com/nodejs/undici/pull/5689
  * fix: forward onBodySent/onRequestSent through interceptor handlers by @adarshx01 in https://github.com/nodejs/undici/pull/5696
  * perf(h1): drop idle-socket timer floor with a ref'd setImmediate by @anonrig in https://github.com/nodejs/undici/pull/5707
  * perf(fetch): skip empty RequestInit work by @anonrig in https://github.com/nodejs/undici/pull/5701
  * fix: propagate dispatcher options to base class by @mcollina in https://github.com/nodejs/undici/pull/5687
  * fix(env-http-proxy-agent): ignore trailing dots when matching no_proxy by @pacocartones in https://github.com/nodejs/undici/pull/5637
  * build(deps-dev): bump @fastify/busboy from 3.2.1 to 3.2.2 by @dependabot[bot] in https://github.com/nodejs/undici/pull/5718
  * build(deps): bump brace-expansion by @dependabot[bot] in https://github.com/nodejs/undici/pull/5719
  * fix(socks5-proxy-agent): destroy socket when negotiation times out by @abhijeet117 in https://github.com/nodejs/undici/pull/5709
  * fix(cache): evict entries when a key holds a single entry by @mcollina in https://github.com/nodejs/undici/pull/5737
  * test: restore /xhr to the WPT filter by @RaphaelFakhri in https://github.com/nodejs/undici/pull/5723
  * fix(h2): forward 1xx informational responses to onInfo by @pacocartones in https://github.com/nodejs/undici/pull/5712
  * fix(agent): preserve pools with pending GOAWAY replays by @mcollina in https://github.com/nodejs/undici/pull/5740
  * test: skip HTTP/2 churn test on Node.js 26 by @mcollina in https://github.com/nodejs/undici/pull/5742
  * @ostapondo made their first contribution in https://github.com/nodejs/undici/pull/5655
  * @jibin7jose made their first contribution in https://github.com/nodejs/undici/pull/5624
  * @codeAnqiang-ma made their first contribution in https://github.com/nodejs/undici/pull/5683
  * @zeexzeex made their first contribution in https://github.com/nodejs/undici/pull/5686
  * @edenbuilds made their first contribution in https://github.com/nodejs/undici/pull/5661
  * @arshsmith1 made their first contribution in https://github.com/nodejs/undici/pull/5571
  * @ondraulehla made their first contribution in https://github.com/nodejs/undici/pull/5676
  * @adarshx01 made their first contribution in https://github.com/nodejs/undici/pull/5696
  * @abhijeet117 made their first contribution in https://github.com/nodejs/undici/pull/5709
  * @RaphaelFakhri made their first contribution in https://github.com/nodejs/undici/pull/5723

## [6.0.48](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.47...6.0.48) (2026-09-28)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.41 to 1.2.42 ([#2461](https://github.com/jayree/sfdx-plugin-manifest/issues/2461)) ([136c931](https://github.com/jayree/sfdx-plugin-manifest/commit/136c93135157b8bbaeafb0f13a1c5a85b1bb2ad6))
  * **deps:** bump marked from 18.0.6 to 18.0.14 ([#1134](https://github.com/jayree/changelog/issues/1134)) ([7c6fb31](https://github.com/jayree/changelog/commit/7c6fb31d1de7777a874fa3c935ac8e962eedcc18))

## [6.0.47](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.46...6.0.47) (2026-09-28)


### Bug Fixes

* **deps:** bump @salesforce/kit from 4.0.0 to 4.0.1 ([#2460](https://github.com/jayree/sfdx-plugin-manifest/issues/2460)) ([fa6c869](https://github.com/jayree/sfdx-plugin-manifest/commit/fa6c869968db4aa3e368db8ef8ae94440f12de5c))
  * **deps:** bump browserslist from 4.23.3 to 4.28.9 ([b2e942a](https://github.com/forcedotcom/kit/commit/b2e942a52518d4019168c2934735ddacd9f18481))

## [6.0.46](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.45...6.0.46) (2026-09-28)


### Bug Fixes

* **deps:** bump @salesforce/ts-types from 3.2.0 to 3.2.1 ([#2463](https://github.com/jayree/sfdx-plugin-manifest/issues/2463)) ([83f3e54](https://github.com/jayree/sfdx-plugin-manifest/commit/83f3e54a2874005ca450918fe7f11f5fe209c7f6))
  * **deps:** bump linkify-it from 5.0.0 to 5.0.2 ([31145b7](https://github.com/forcedotcom/ts-types/commit/31145b775588164b2653212ec47384d5b07c057a))

## [6.0.45](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.44...6.0.45) (2026-09-28)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.2.0 to 9.2.2 ([#2459](https://github.com/jayree/sfdx-plugin-manifest/issues/2459)) ([e88aeea](https://github.com/jayree/sfdx-plugin-manifest/commit/e88aeea118e1e0dbd9b38ed59947d5fe22d1e663))
  * remove stale TS/eslint suppressions ([#1341](https://github.com/forcedotcom/sfdx-core/issues/1341)) ([e11f56e](https://github.com/forcedotcom/sfdx-core/commit/e11f56ee5d3c8df8938ba7531cb6d6c5f9924db5))
  * **deps:** bump fast-uri from 3.1.4 to 3.1.7 ([df419d4](https://github.com/forcedotcom/sfdx-core/commit/df419d481876eb6393a6175b1959b814405795b3))

## [6.0.44](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.43...6.0.44) (2026-09-27)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.42.2 to 1.42.3 ([#2456](https://github.com/jayree/sfdx-plugin-manifest/issues/2456)) ([47128f3](https://github.com/jayree/sfdx-plugin-manifest/commit/47128f3b00b39e19bb19d01fe7e1d7219f315dd3))
  * perf(commit): avoid reading packed parent ([#2437](https://github.com/isomorphic-git/isomorphic-git/issues/2437)) ([a62d52c](https://github.com/isomorphic-git/isomorphic-git/commit/a62d52cde68d19ca9c5914f79b8f83d3e96a6477))

## [6.0.43](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.42...6.0.43) (2026-09-27)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.39 to 1.2.41 ([#2455](https://github.com/jayree/sfdx-plugin-manifest/issues/2455)) ([bf91bb2](https://github.com/jayree/sfdx-plugin-manifest/commit/bf91bb2ba3c5a8ade612f6d05b5e1ce02f18c3e4))
  * **deps:** bump actions/setup-node from 6 to 7 ([#1127](https://github.com/jayree/changelog/issues/1127)) ([8aa8dbf](https://github.com/jayree/changelog/commit/8aa8dbf7c4543ff649e44083acab7485c4df8c98))
  * **deps:** bump browserslist from 4.28.2 to 4.29.1 ([#1119](https://github.com/jayree/changelog/issues/1119)) ([c178212](https://github.com/jayree/changelog/commit/c1782127f892ac73f44e8d74f3aee7d2cdec5c83))
  * **deps:** bump fast-uri from 3.1.2 to 3.1.8 ([#1120](https://github.com/jayree/changelog/issues/1120)) ([2991ecd](https://github.com/jayree/changelog/commit/2991ecd748ae302d35e77de11af06b56aaa867a1))
  * **deps:** bump fs-extra from 11.3.6 to 11.4.1 ([#1122](https://github.com/jayree/changelog/issues/1122)) ([13e81ef](https://github.com/jayree/changelog/commit/13e81eff1b2a1b12239d7623d2d5cdbccbd8dde3))

## [6.0.42](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.41...6.0.42) (2026-09-27)


### Bug Fixes

* **deps:** bump @oclif/core from 5.0.0 to 5.1.2 ([#2458](https://github.com/jayree/sfdx-plugin-manifest/issues/2458)) ([349d04f](https://github.com/jayree/sfdx-plugin-manifest/commit/349d04f923af6531e1df88367cf60cb8fb95d19b))
  * support OCLIF_STDIN_TIMEOUT_MS env var for stdin read timeout @W-24151668@ ([effcb65](https://github.com/oclif/core/commit/effcb654e607dcf57c1bf4236178f11f7bfe0594))
  * support OCLIF_STDIN_TIMEOUT_MS env var for stdin read timeout @W-24151668@ ([a869149](https://github.com/oclif/core/commit/a86914909ce2bd061be50cbc94f5fd711a8bbafe))
  * getting CI/CD green again (W-24099831) ([3c01350](https://github.com/oclif/core/commit/3c01350b90cc200aff667df6f0e4442673084fb4))
  * **deps:** bump browserslist from 4.28.2 to 4.28.9 ([1ba8dfd](https://github.com/oclif/core/commit/1ba8dfd292436b95fc1ccba374b384722b24fcb2))
  * feedback from code review (W-24099831) ([b36c51b](https://github.com/oclif/core/commit/b36c51be4737e31c55b2a8f79f43be273e7413bd))
  * resolved autofixable eslint violations (W-24099831) ([b9eabd3](https://github.com/oclif/core/commit/b9eabd3cd28a0a906ea3f9b3177b13f8128735c8))
  * resolved busted interoperability tests (W-24099831) ([b6866f0](https://github.com/oclif/core/commit/b6866f021584f9effb46ed860cc67f7ef661cd0e))
  * resolved circular eslint fixes (W-24099831) ([d0935c1](https://github.com/oclif/core/commit/d0935c1ef55e310d55857be01dbe16fe3c43ac43))
  * rename boolean var to satisfy unicorn/consistent-boolean-name ([a1316cc](https://github.com/oclif/core/commit/a1316ccb7bdb5175887f1b3d4cfd0b78c9c81cfe))

## [6.0.41](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.40...6.0.41) (2026-09-26)


### Bug Fixes

* **deps:** bump github/codeql-action from 4.38.0 to 4.38.1 ([#2452](https://github.com/jayree/sfdx-plugin-manifest/issues/2452)) ([b920ed6](https://github.com/jayree/sfdx-plugin-manifest/commit/b920ed6408162692d6bd2e18b9e298bc291830c6))

## [6.0.40](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.39...6.0.40) (2026-09-25)


### Bug Fixes

* **deps:** bump fs-extra from 11.4.0 to 11.4.1 ([#2450](https://github.com/jayree/sfdx-plugin-manifest/issues/2450)) ([f87950f](https://github.com/jayree/sfdx-plugin-manifest/commit/f87950f5606d15c01581778486b6e5556864d8f1))
  *   Properly handle read errors (e.g. due to permissions) in `emptyDir*()` ([#1080](https://redirect.github.com/jprichardson/node-fs-extra/pull/1080))
  *   Allow renaming with only Unicode normalization difference in the filename (APFS-specific) ([#859](https://redirect.github.com/jprichardson/node-fs-extra/issues/859), [#1079](https://redirect.github.com/jprichardson/node-fs-extra/pull/1079))

## [6.0.39](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.38...6.0.39) (2026-09-18)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.1.11 to 9.2.0 ([#2426](https://github.com/jayree/sfdx-plugin-manifest/issues/2426)) ([4f47385](https://github.com/jayree/sfdx-plugin-manifest/commit/4f4738583e08354f32a4fa4f2aa034c96743c536))
  * store new refresh token from server ([d0e7e30](https://github.com/forcedotcom/sfdx-core/commit/d0e7e302afb19fb2d87fd30adaf6327cd0efb3e1))
  * store new refresh token from server ([d0e7e30](https://github.com/forcedotcom/sfdx-core/commit/d0e7e302afb19fb2d87fd30adaf6327cd0efb3e1))
  * save fast before org enrichment ([e006ad8](https://github.com/forcedotcom/sfdx-core/commit/e006ad81ad0ea3631436b1c713e7dba82953a497))
  * create force-app dir in RTR NUT and fix lint errors in webOauthServer test ([e11923e](https://github.com/forcedotcom/sfdx-core/commit/e11923e280386b43a959903066480a787e087912))
  * save fast before org enrichment ([e006ad8](https://github.com/forcedotcom/sfdx-core/commit/e006ad81ad0ea3631436b1c713e7dba82953a497))
  * refresh routing and web auth hygiene ([f64faaa](https://github.com/forcedotcom/sfdx-core/commit/f64faaa27a0e28748e108e6ba3e56e1023489cbf))
  * rtr race condition handling ([21e7866](https://github.com/forcedotcom/sfdx-core/commit/21e7866b8ac52490148425a14f2d05ea0c6683ed))
  * refresh routing and web auth hygiene ([f64faaa](https://github.com/forcedotcom/sfdx-core/commit/f64faaa27a0e28748e108e6ba3e56e1023489cbf))
  * rtr race condition handling ([21e7866](https://github.com/forcedotcom/sfdx-core/commit/21e7866b8ac52490148425a14f2d05ea0c6683ed))

## [6.0.38](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.37...6.0.38) (2026-09-18)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 13.3.2 to 13.4.0 ([#2428](https://github.com/jayree/sfdx-plugin-manifest/issues/2428)) ([09b91d2](https://github.com/jayree/sfdx-plugin-manifest/commit/09b91d2d9fd706664a261963304bce25bc6d3de8))
  * add ReferralIntakeConfiguration to metadata registry ([#1837](https://github.com/forcedotcom/source-deploy-retrieve/issues/1837)) ([7c7719d](https://github.com/forcedotcom/source-deploy-retrieve/commit/7c7719d888ce73d7e3e44a009f5ed3affb8d9d8b))
  * prevent symlink traversal during retrieve (partial-delete and writes) @W-24124120@ @W-24138711@ ([#1833](https://github.com/forcedotcom/source-deploy-retrieve/issues/1833)) ([5637e35](https://github.com/forcedotcom/source-deploy-retrieve/commit/5637e356fb4aeab30d80aa52dfc083da9e27fe96))
  * warn when JWT access token and API version < 68 cause empty metadata results @W-24046915@ ([#1835](https://github.com/forcedotcom/source-deploy-retrieve/issues/1835)) ([524165c](https://github.com/forcedotcom/source-deploy-retrieve/commit/524165c53c8fe3ee6833960f8f71a5d0126e48a6))

## [6.0.37](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.36...6.0.37) (2026-09-13)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 13.3.1 to 13.3.2 ([#2421](https://github.com/jayree/sfdx-plugin-manifest/issues/2421)) ([3d10240](https://github.com/jayree/sfdx-plugin-manifest/commit/3d1024091308e71d7356af7a1af17108a05b6ab5))
  * disable got retry to fix crash on Node 24.20+ ([#1834](https://github.com/forcedotcom/source-deploy-retrieve/issues/1834)) ([3d7f965](https://github.com/forcedotcom/source-deploy-retrieve/commit/3d7f96543758a7f048c1409c28d458825f5fe82c))
  * reject path traversal in registryCustomizations directoryName @W-24132549@ ([#1832](https://github.com/forcedotcom/source-deploy-retrieve/issues/1832)) ([99e04dc](https://github.com/forcedotcom/source-deploy-retrieve/commit/99e04dc2d82083fd98094a0edda55272a9f411c6))

## [6.0.36](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.35...6.0.36) (2026-09-13)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.41.9 to 1.42.2 ([#2418](https://github.com/jayree/sfdx-plugin-manifest/issues/2418)) ([aba7c3b](https://github.com/jayree/sfdx-plugin-manifest/commit/aba7c3be3d133e0b51ca9ed7590012298718c28d))
  * abort signal ([#2428](https://github.com/isomorphic-git/isomorphic-git/issues/2428)) ([f6746a6](https://github.com/isomorphic-git/isomorphic-git/commit/f6746a642a964d45b003fe695ac37712d494350f))
  * sanitize remote refs ([#2431](https://github.com/isomorphic-git/isomorphic-git/issues/2431)) ([243d924](https://github.com/isomorphic-git/isomorphic-git/commit/243d924737e7fb23b70b05b7aea7f2760d80db8e))
  * wrong ref ([#2432](https://github.com/isomorphic-git/isomorphic-git/issues/2432)) ([66ae89c](https://github.com/isomorphic-git/isomorphic-git/commit/66ae89c3ae33ab4932d75c0e19fd2c45c8ee2630))
  * fix prototype pollution ([#2426](https://github.com/isomorphic-git/isomorphic-git/pull/2426])) ([b3db111](https://github.com/isomorphic-git/isomorphic-git/commit/b3db111885230bac9a648e0a2312c65ca66f76eb))
  * restore PushRejectedError when pushing against advanced remote ([#2429](https://github.com/isomorphic-git/isomorphic-git/issues/2429)) ([14764ae](https://github.com/isomorphic-git/isomorphic-git/commit/14764ae0df5120e8c81c5cfe28b8d7f42cd7617a)), closes [#2421](https://github.com/isomorphic-git/isomorphic-git/issues/2421)

## [6.0.35](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.34...6.0.35) (2026-09-06)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 13.3.0 to 13.3.1 ([#2413](https://github.com/jayree/sfdx-plugin-manifest/issues/2413)) ([24c92ff](https://github.com/jayree/sfdx-plugin-manifest/commit/24c92ff49a00d3a4f0bfa1d9a91e2e92faadc5da))
  * support '#' version separator in AiAgentDefinitionVersion @W-23939860@ ([#1826](https://github.com/forcedotcom/source-deploy-retrieve/issues/1826)) ([0bdc29b](https://github.com/forcedotcom/source-deploy-retrieve/commit/0bdc29b8a953cab506b7809b644ede65e1d75c87)), closes [ASA1#1](https://github.com/ASA1/issues/1)
  * remove suffix from AiAgentDefinitionVersion registry entry @W-23939860@ ([8fca395](https://github.com/forcedotcom/source-deploy-retrieve/commit/8fca395d7e2a10aaf18d435b3ad3e33c27e5d5ec))
  * resolve bare AiAgentDefinitionVersion name to highest version @W-23939860@ ([04b5b4f](https://github.com/forcedotcom/source-deploy-retrieve/commit/04b5b4fc675a59cbaccd04a9e5926cba9fe046d1))
  * support '#' version separator in AiAgentDefinitionVersion fullNames @W-23939860@ ([cb9bd70](https://github.com/forcedotcom/source-deploy-retrieve/commit/cb9bd709ed3626b7868e61a419b51fe952ee35f9)), closes [ASA1#1](https://github.com/ASA1/issues/1)

## [6.0.34](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.33...6.0.34) (2026-09-05)


### Bug Fixes

* **deps:** bump TriPSs/conventional-changelog-action from 6.4.0 to 6.5.0 ([#2412](https://github.com/jayree/sfdx-plugin-manifest/issues/2412)) ([affaaa5](https://github.com/jayree/sfdx-plugin-manifest/commit/affaaa53f4be13474c77533d82c85f8b3fc76483))

## [6.0.33](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.32...6.0.33) (2026-09-03)


### Bug Fixes

* **deps:** bump @oclif/core from 4.14.0 to 5.0.0 ([3fd2021](https://github.com/jayree/sfdx-plugin-manifest/commit/3fd202115b08bdbf0ba4d2bd351b3d742c6d4d75))
  * feat!: require Node >=22 ([940ad2d](https://github.com/oclif/core/commit/940ad2dacc6315e0aae2fbdac243dc1f5b0462e0))
  * feat!: upgrade core to V5 ([01d00b9](https://github.com/oclif/core/commit/01d00b9affc7f5dc76b35b89b6818839c1d6b0b6))
  * drop EOL Node versions
  * require Node >=22, drop EOL Node versions
* **deps:** bump @salesforce/sf-plugins-core from 13.0.3 to 13.0.4 ([#2408](https://github.com/jayree/sfdx-plugin-manifest/issues/2408)) ([a469095](https://github.com/jayree/sfdx-plugin-manifest/commit/a46909582c034e58a3e05fac5d944cd836fcb635))
  * upgrade @oclif/core to v5 @W-23512455@ ([9543d10](https://github.com/salesforcecli/sf-plugins-core/commit/9543d100bed21919ae7eab2b81c75167d30874b8))

## [6.0.32](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.31...6.0.32) (2026-09-02)


### Bug Fixes

* **deps:** bump fast-uri from 3.1.5 to 3.1.7 ([#2411](https://github.com/jayree/sfdx-plugin-manifest/issues/2411)) ([2f35fa2](https://github.com/jayree/sfdx-plugin-manifest/commit/2f35fa23a7ade3da057ae893af77e6cb5de3078c))
  *   [GHSA-qw65-cvwx-89v3](https://github.com/fastify/fast-uri/security/advisories/GHSA-qw65-cvwx-89v3) — authority injection via an unvalidated port in `serialize()`
  *   [GHSA-58mr-gqgx-xq4g](https://github.com/fastify/fast-uri/security/advisories/GHSA-58mr-gqgx-xq4g) — host confusion via unbalanced or misplaced IP-literal brackets
  *   [GHSA-5jgf-p345-68v8](https://github.com/fastify/fast-uri/security/advisories/GHSA-5jgf-p345-68v8) — host confusion via skipped IDN canonicalization on scheme-relative references
  *   [GHSA-fph4-wmhf-6fwf](https://github.com/fastify/fast-uri/security/advisories/GHSA-fph4-wmhf-6fwf) — server-side request forgery via repeated hostname percent-decoding
  *   [GHSA-f65p-4m7j-42xc](https://github.com/fastify/fast-uri/security/advisories/GHSA-f65p-4m7j-42xc) — server-side request forgery via malformed IPv6 normalization
  *   [GHSA-jqff-g426-hqxp](https://github.com/fastify/fast-uri/security/advisories/GHSA-jqff-g426-hqxp) — host confusion via percent-encoded scheme normalization

## [6.0.31](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.30...6.0.31) (2026-09-02)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.1.8 to 9.1.9 ([#2406](https://github.com/jayree/sfdx-plugin-manifest/issues/2406)) ([3db01d2](https://github.com/jayree/sfdx-plugin-manifest/commit/3db01d2430d769296c29e01d3a74ba19bc04e681))
  * add salesforce.mil to allowlisted Salesforce domains ([1cab4b9](https://github.com/forcedotcom/sfdx-core/commit/1cab4b98a91fb13c5fce0206a04e07d3e170bf3f))

## [6.0.30](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.29...6.0.30) (2026-08-30)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.11.0 to 5.11.1 ([#2398](https://github.com/jayree/sfdx-plugin-manifest/issues/2398)) ([6923262](https://github.com/jayree/sfdx-plugin-manifest/commit/6923262a6ef1dc02c7aeaa666cf1700c90258dfe))
  * Bump actions/checkout from 7.0.0 to 7.0.1 by @dependabot[bot] in https://github.com/NaturalIntelligence/fast-xml-parser/pull/858
  * Bump zizmorcore/zizmor-action from 0.5.7 to 0.6.1 by @dependabot[bot] in https://github.com/NaturalIntelligence/fast-xml-parser/pull/856
  * Bump actions/setup-node from 6.4.0 to 7.0.0 by @dependabot[bot] in https://github.com/NaturalIntelligence/fast-xml-parser/pull/854
  * docs: fix two 404 documentation links by @rajanpanth in https://github.com/NaturalIntelligence/fast-xml-parser/pull/862
  * @rajanpanth made their first contribution in https://github.com/NaturalIntelligence/fast-xml-parser/pull/862

## [6.0.29](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.28...6.0.29) (2026-08-30)


### Bug Fixes

* **deps:** bump @salesforce/ts-types from 3.1.0 to 3.2.0 ([#2400](https://github.com/jayree/sfdx-plugin-manifest/issues/2400)) ([38c3b4c](https://github.com/jayree/sfdx-plugin-manifest/commit/38c3b4cfdd932e9f1c83b6b74969a38ac49aa470))
  * bumping to ts6 (W-22515355) ([ae35ac5](https://github.com/forcedotcom/ts-types/commit/ae35ac551fc041aa81f8dcf0c46a454f7f4d4ce1))

## [6.0.28](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.27...6.0.28) (2026-08-30)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 8.1.1 to 8.1.3 ([#2399](https://github.com/jayree/sfdx-plugin-manifest/issues/2399)) ([5e3fecc](https://github.com/jayree/sfdx-plugin-manifest/commit/5e3fecc833a69f4fea5679e054c3804596ccca65))
  * prevent cross-process stale writes to maxRevision.json ([037921d](https://github.com/forcedotcom/source-tracking/commit/037921d411197856e1e58020cb20d361e67fb85e)), closes [forcedotcom/cli#3612](https://github.com/forcedotcom/cli/issues/3612)
  * prevent cross-process stale writes to maxRevision.json ([037921d](https://github.com/forcedotcom/source-tracking/commit/037921d411197856e1e58020cb20d361e67fb85e)), closes [forcedotcom/cli#3612](https://github.com/forcedotcom/cli/issues/3612)

## [6.0.27](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.26...6.0.27) (2026-08-30)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.1.7 to 9.1.8 ([#2397](https://github.com/jayree/sfdx-plugin-manifest/issues/2397)) ([e942d7f](https://github.com/jayree/sfdx-plugin-manifest/commit/e942d7fd67b0a0bce36d028b01344a1a01fba0a1))
  * bump jsforce ([f677107](https://github.com/forcedotcom/sfdx-core/commit/f67710763077b77742b3e41802de504be6ff0668))

## [6.0.26](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.25...6.0.26) (2026-08-29)


### Bug Fixes

* **deps:** bump github/codeql-action from 4.37.7 to 4.37.9 ([#2396](https://github.com/jayree/sfdx-plugin-manifest/issues/2396)) ([d716a24](https://github.com/jayree/sfdx-plugin-manifest/commit/d716a24f9e10b519847cec3ba2556fb4476f3112))

## [6.0.25](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.24...6.0.25) (2026-08-26)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 13.2.0 to 13.3.0 ([#2395](https://github.com/jayree/sfdx-plugin-manifest/issues/2395)) ([50ed130](https://github.com/jayree/sfdx-plugin-manifest/commit/50ed1304b6deb63b8e853aeb9a370de98f23e478))
  * add DeployNotification type for deploy-level notifications @W-23939851@ ([#1825](https://github.com/forcedotcom/source-deploy-retrieve/issues/1825)) ([b7a2887](https://github.com/forcedotcom/source-deploy-retrieve/commit/b7a2887dffaa5e3bf5932908bbe90ea302d31727))
  * resolve decomposed Permission Set parents by suffix ([#1817](https://github.com/forcedotcom/source-deploy-retrieve/issues/1817)) ([e1efcbc](https://github.com/forcedotcom/source-deploy-retrieve/commit/e1efcbc947a1c23dd7394bc8c20e95801bd4174c))
  * prevent ENOTDIR crash for non-component files in bundle directories @W-23924917@ ([#1823](https://github.com/forcedotcom/source-deploy-retrieve/issues/1823)) ([e5b6a28](https://github.com/forcedotcom/source-deploy-retrieve/commit/e5b6a28146d6caaeba99a4dbf246a8291cc3abd4))
  * linting post-fork-merge ([#1824](https://github.com/forcedotcom/source-deploy-retrieve/issues/1824)) ([d5e0be4](https://github.com/forcedotcom/source-deploy-retrieve/commit/d5e0be4428846d7e7f6931aca51785981772895f))

## [6.0.24](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.23...6.0.24) (2026-08-26)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.1.5 to 9.1.7 ([#2393](https://github.com/jayree/sfdx-plugin-manifest/issues/2393)) ([c6d91b3](https://github.com/jayree/sfdx-plugin-manifest/commit/c6d91b3ad491f81d810c825e8e0a48ec0a99989a))
  * add mocha types to testSetup.ts ([b109e6e](https://github.com/forcedotcom/sfdx-core/commit/b109e6e9296af8e278a7c5d89cb37ed2de677ba2))

## [6.0.23](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.22...6.0.23) (2026-08-26)


### Bug Fixes

* **deps:** bump @salesforce/ts-types from 3.0.1 to 3.1.0 ([#2394](https://github.com/jayree/sfdx-plugin-manifest/issues/2394)) ([b95202e](https://github.com/jayree/sfdx-plugin-manifest/commit/b95202e94e4fadb4161da93123c7d261e8aecd71))
  * rejiggered eslint.config.mjs (W-23928423) ([7d3c313](https://github.com/forcedotcom/ts-types/commit/7d3c313635de897cefaf94ef03807fd5c01e8e00))
  * disabling scripts in workflow (W-23928423) ([f9024e5](https://github.com/forcedotcom/ts-types/commit/f9024e5ad384d2563241effc356982102ca74f79))
  * resolving test failures (W-23928423) ([a042a9b](https://github.com/forcedotcom/ts-types/commit/a042a9b7407056d579be4801899628b5cf221575))
  * resolving test failures (W-23928423) ([5a03df2](https://github.com/forcedotcom/ts-types/commit/5a03df2ef2f4c26ea8967909891730b53ef95d50))

## [6.0.22](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.21...6.0.22) (2026-08-23)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.41.8 to 1.41.9 ([#2391](https://github.com/jayree/sfdx-plugin-manifest/issues/2391)) ([6a515dc](https://github.com/jayree/sfdx-plugin-manifest/commit/6a515dcc2ce380d8c0738e69b21e4771ccae828f))
  * match filepaths on path component boundaries ([#2416](https://github.com/isomorphic-git/isomorphic-git/issues/2416)) ([89d641a](https://github.com/isomorphic-git/isomorphic-git/commit/89d641a761b56a492270933608df78edd7c9ee33))
* **deps:** bump pnpm/action-setup from 4 to 6 ([edca3a8](https://github.com/jayree/sfdx-plugin-manifest/commit/edca3a8f88596e1d83246a656f364eaf4ac416e8))

## [6.0.21](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.20...6.0.21) (2026-08-22)


### Bug Fixes

* **deps:** bump github/codeql-action from 4.37.6 to 4.37.7 ([#2390](https://github.com/jayree/sfdx-plugin-manifest/issues/2390)) ([46cd261](https://github.com/jayree/sfdx-plugin-manifest/commit/46cd261bf1c22c761c875b45ec656ba79cb0b7a8))

## [6.0.20](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.19...6.0.20) (2026-08-22)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.41.7 to 1.41.8 ([5f56f42](https://github.com/jayree/sfdx-plugin-manifest/commit/5f56f42931f217c7f33c797c556c4095c575e72e))
  * throw when TREE is given a ref that cannot be resolved ([#2407](https://github.com/isomorphic-git/isomorphic-git/issues/2407)) ([fe987eb](https://github.com/isomorphic-git/isomorphic-git/commit/fe987ebb2451d9495fd87c46e694336e7be5db95))

## [6.0.19](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.18...6.0.19) (2026-08-22)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 8.1.0 to 8.1.1 ([#2387](https://github.com/jayree/sfdx-plugin-manifest/issues/2387)) ([f1f93fe](https://github.com/jayree/sfdx-plugin-manifest/commit/f1f93fe9f0893ffba2c7d78a57d71210ff179387))
  * rejiggered eslint.config.mjs (W-23928423) ([cbaa635](https://github.com/forcedotcom/source-tracking/commit/cbaa635c4c96188164ba2cf6260d9130646bf93f))

## [6.0.18](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.17...6.0.18) (2026-08-22)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.1.4 to 9.1.5 ([#2388](https://github.com/jayree/sfdx-plugin-manifest/issues/2388)) ([e6190e7](https://github.com/jayree/sfdx-plugin-manifest/commit/e6190e7531421d6174cd988bb633db0d7b91c2af))
  * mitigated SAST findings ([15dc4f8](https://github.com/forcedotcom/sfdx-core/commit/15dc4f822f00b49794a85d6e127513c81be403ce))
  * rejiggered eslint.config.mjs (W-23928423) ([b88b99f](https://github.com/forcedotcom/sfdx-core/commit/b88b99f534264b01b272652bb6da9b93d791f607))

## [6.0.17](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.16...6.0.17) (2026-08-20)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 13.1.1 to 13.2.0 ([#2381](https://github.com/jayree/sfdx-plugin-manifest/issues/2381)) ([1ac4923](https://github.com/jayree/sfdx-plugin-manifest/commit/1ac49231b18939e09a7a1549580083cce8afa517))
  * export stdValueSetRegistry.json from main index.ts to be called properly outside this repo - W-23802414 ([#1822](https://github.com/forcedotcom/source-deploy-retrieve/issues/1822)) ([54dda96](https://github.com/forcedotcom/source-deploy-retrieve/commit/54dda96adbf7001ab201a4cd63232afdc89441d4))

## [6.0.16](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.15...6.0.16) (2026-08-20)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.41.4 to 1.41.7 ([#2382](https://github.com/jayree/sfdx-plugin-manifest/issues/2382)) ([adc0b7b](https://github.com/jayree/sfdx-plugin-manifest/commit/adc0b7bd07d8c405a68168c89dcc6779031b50a9))
  * include file mode changes in filepath log ([#2413](https://github.com/isomorphic-git/isomorphic-git/issues/2413)) ([07c6fe7](https://github.com/isomorphic-git/isomorphic-git/commit/07c6fe725b6e23b7069013e2b10e0d8e085cf9a2))
  * return best merge bases for DAG histories ([#2412](https://github.com/isomorphic-git/isomorphic-git/issues/2412)) ([a7f747f](https://github.com/isomorphic-git/isomorphic-git/commit/a7f747fd31afedd062f27610bd43f4363bb6d9cf))

## [6.0.15](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.14...6.0.15) (2026-08-20)


### Bug Fixes

* **deps:** bump @oclif/core from 4.13.5 to 4.14.0 ([#2383](https://github.com/jayree/sfdx-plugin-manifest/issues/2383)) ([ecbaa2c](https://github.com/jayree/sfdx-plugin-manifest/commit/ecbaa2c53f6252a3b3ac1612221230561de7b9ea))
  * bumping to eslint v10 (W-23473845) ([248de04](https://github.com/oclif/core/commit/248de042ece58a10c6af4708490fcfd36e881ab8))

## [6.0.14](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.13...6.0.14) (2026-08-20)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 13.0.0 to 13.0.3 ([#2380](https://github.com/jayree/sfdx-plugin-manifest/issues/2380)) ([e00ed98](https://github.com/jayree/sfdx-plugin-manifest/commit/e00ed98154e933f565fa26b2d89ac65ae129374e))
  * bump core lib:latest ([4492a1a](https://github.com/salesforcecli/sf-plugins-core/commit/4492a1a4eeb3da0283f109c3bb96eb0c23a3a140))
  * bump @salesforce/core to v9.1.4 ([f3d918f](https://github.com/salesforcecli/sf-plugins-core/commit/f3d918fc788971426643cd1ac866b882ba0a0a72))

## [6.0.13](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.12...6.0.13) (2026-08-16)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.10.1 to 5.11.0 ([#2379](https://github.com/jayree/sfdx-plugin-manifest/issues/2379)) ([3ba3201](https://github.com/jayree/sfdx-plugin-manifest/commit/3ba32015a0dc8cceb7d2d2168ccc07d0acdcbe8f))
  * add support for endIndex in node metadata (5.x edition) by @Wain-PC in https://github.com/NaturalIntelligence/fast-xml-parser/pull/850
  * fix: don't crash on a closing tag with no matching opening tag by @hdimer in https://github.com/NaturalIntelligence/fast-xml-parser/pull/861
  * @Wain-PC made their first contribution in https://github.com/NaturalIntelligence/fast-xml-parser/pull/850
  * @hdimer made their first contribution in https://github.com/NaturalIntelligence/fast-xml-parser/pull/861

## [6.0.12](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.11...6.0.12) (2026-08-16)


### Bug Fixes

* **deps:** bump @oclif/core from 4.13.3 to 4.13.5 ([#2378](https://github.com/jayree/sfdx-plugin-manifest/issues/2378)) ([8cb57c9](https://github.com/jayree/sfdx-plugin-manifest/commit/8cb57c90b62bb77d70de7e5de30c182c749337f6))
  * resolved security vulnerability in powershell path (W-23807278) ([911e9d2](https://github.com/oclif/core/commit/911e9d257d4862dd4935f05e944fa5ab3bf948e9))
  * replaced require with dynamic import (W-23807278) ([d35e325](https://github.com/oclif/core/commit/d35e325edc943bfa54e1f120c835cf6f37cd954e))

## [6.0.11](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.10...6.0.11) (2026-08-14)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 8.0.0 to 8.1.0 ([#2374](https://github.com/jayree/sfdx-plugin-manifest/issues/2374)) ([45f59c5](https://github.com/jayree/sfdx-plugin-manifest/commit/45f59c59af43145199609efd2cd90b581a9595b8))
  * add SF_SOURCE_TRACKING_ASSUME_SYNCED env var to skip local status scan ([#865](https://github.com/forcedotcom/source-tracking/issues/865)) ([b412120](https://github.com/forcedotcom/source-tracking/commit/b412120805e3f87800814f395dccae4abc9bd10b))

## [6.0.10](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.9...6.0.10) (2026-08-14)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 13.0.1 to 13.1.1 ([#2376](https://github.com/jayree/sfdx-plugin-manifest/issues/2376)) ([4cc5238](https://github.com/jayree/sfdx-plugin-manifest/commit/4cc5238aa718dd66f6db7ec0f6e6eeb8e5bb727c))
  * add AiAgentDefinition and AiAgentDefinitionVersion metadata types @W-23818734@ ([#1819](https://github.com/forcedotcom/source-deploy-retrieve/issues/1819)) ([24f738c](https://github.com/forcedotcom/source-deploy-retrieve/commit/24f738cd721b26b28fdb03ff63379741349fb64d))
  * resolved TOCTOU attack (W-23808206) ([#1820](https://github.com/forcedotcom/source-deploy-retrieve/issues/1820)) ([ce7e89a](https://github.com/forcedotcom/source-deploy-retrieve/commit/ce7e89a31a72a718513912559b64c6224c82b684))

## [6.0.9](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.8...6.0.9) (2026-08-14)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.41.3 to 1.41.4 ([#2377](https://github.com/jayree/sfdx-plugin-manifest/issues/2377)) ([f3056b7](https://github.com/jayree/sfdx-plugin-manifest/commit/f3056b720f48adef6d5ad5a71fc192d1de644794))
  * restore checkout filepaths from the index ([#2409](https://github.com/isomorphic-git/isomorphic-git/issues/2409)) ([25dc739](https://github.com/isomorphic-git/isomorphic-git/commit/25dc739c32277992506a594114b20fb112db3b90))

## [6.0.8](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.7...6.0.8) (2026-08-14)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.40.0 to 1.41.3 ([#2372](https://github.com/jayree/sfdx-plugin-manifest/issues/2372)) ([084f5c5](https://github.com/jayree/sfdx-plugin-manifest/commit/084f5c5ec1ef52b808ccda08a4d5840f9f27de21))
  * **http:** support custom fetchOptions in built-in HTTP clients ([#2369](https://github.com/isomorphic-git/isomorphic-git/issues/2369)) ([4492cf9](https://github.com/isomorphic-git/isomorphic-git/commit/4492cf96ea4dd531518ef1f61ed66dd40bad008a)), closes [#1246](https://github.com/isomorphic-git/isomorphic-git/issues/1246)
  * exclude git system files when expanding a ref ([#2393](https://github.com/isomorphic-git/isomorphic-git/issues/2393)) ([268d9e9](https://github.com/isomorphic-git/isomorphic-git/commit/268d9e94a352816d7dc21c0ab071d2f5309204f4)), closes [#767](https://github.com/isomorphic-git/isomorphic-git/issues/767) [#709](https://github.com/isomorphic-git/isomorphic-git/issues/709) [#767](https://github.com/isomorphic-git/isomorphic-git/issues/767)
  * global acquire lock ([#2401](https://github.com/isomorphic-git/isomorphic-git/issues/2401)) ([5767a6f](https://github.com/isomorphic-git/isomorphic-git/commit/5767a6f8a36a15e54c6301da85b907a183e698fa))
  * don't split a CRLF that straddles two chunks in splitLines ([#2397](https://github.com/isomorphic-git/isomorphic-git/issues/2397)) ([aa6812c](https://github.com/isomorphic-git/isomorphic-git/commit/aa6812cd674bf2f9d4cd3c9ad7bcaf608ce80b90))
  * apply .gitignore only to files that are not tracked ([#2394](https://github.com/isomorphic-git/isomorphic-git/issues/2394)) ([f8bf9db](https://github.com/isomorphic-git/isomorphic-git/commit/f8bf9dba3a0c9528238c32dc606752306608649b)), closes [#765](https://github.com/isomorphic-git/isomorphic-git/issues/765) [#765](https://github.com/isomorphic-git/isomorphic-git/issues/765)
  * don't crash on a peeled tag whose tag the prefix filtered out ([#2398](https://github.com/isomorphic-git/isomorphic-git/issues/2398)) ([7276b1c](https://github.com/isomorphic-git/isomorphic-git/commit/7276b1c0bd483fd7fa4a80c067ae4d48b38a4de9))
  * **ci:** stop passing the string 'undefined' to bundlewatch ([#2396](https://github.com/isomorphic-git/isomorphic-git/issues/2396)) ([da73fff](https://github.com/isomorphic-git/isomorphic-git/commit/da73fffb1b2cc6b8a883097f503317a3b13e7809)), closes [#2208](https://github.com/isomorphic-git/isomorphic-git/issues/2208)
  * read url credentials with the WHATWG parser ([#2399](https://github.com/isomorphic-git/isomorphic-git/issues/2399)) ([435278f](https://github.com/isomorphic-git/isomorphic-git/commit/435278f5d70965b78544a876ae53e3e867b01b9f))
  * recognize the scp-like syntax with a user other than git ([#2400](https://github.com/isomorphic-git/isomorphic-git/issues/2400)) ([332c66d](https://github.com/isomorphic-git/isomorphic-git/commit/332c66dbc28d31982b45ea8479e16763d8ae24a5))
  * expose internal git lock for tests ([#2404](https://github.com/isomorphic-git/isomorphic-git/issues/2404)) ([0d7c8e0](https://github.com/isomorphic-git/isomorphic-git/commit/0d7c8e0d9b4ef1cc69ca1784c67acf50bd4a2672))
  * recursive mkdir ([#2402](https://github.com/isomorphic-git/isomorphic-git/issues/2402)) ([d27f143](https://github.com/isomorphic-git/isomorphic-git/commit/d27f143ca17ebdbba346a80ceba5701c7ee8b5f2))
  * honour core.autocrlf when status hashes the working copy ([#2395](https://github.com/isomorphic-git/isomorphic-git/issues/2395)) ([b31efe2](https://github.com/isomorphic-git/isomorphic-git/commit/b31efe2cd254513b79cac6415e7f0e2afa64c1fc)), closes [#1275](https://github.com/isomorphic-git/isomorphic-git/issues/1275) [#1275](https://github.com/isomorphic-git/isomorphic-git/issues/1275)

## [6.0.7](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.6...6.0.7) (2026-08-14)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.1.0 to 9.1.1 ([#2373](https://github.com/jayree/sfdx-plugin-manifest/issues/2373)) ([986ce51](https://github.com/jayree/sfdx-plugin-manifest/commit/986ce51668378d7afc6be76d4d03af969d325cd1))
  * resolve TS2694 pino.TransportSingleOptions type error in emitted .d.ts @W-23751214@ ([#1324](https://github.com/forcedotcom/sfdx-core/issues/1324)) ([19b05bc](https://github.com/forcedotcom/sfdx-core/commit/19b05bc6d485b63aca6d232fc2b724edcd4d3e8b))

## [6.0.6](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.5...6.0.6) (2026-08-08)


### Bug Fixes

* **deps:** bump github/codeql-action from 4.37.3 to 4.37.6 ([#2367](https://github.com/jayree/sfdx-plugin-manifest/issues/2367)) ([c51e95b](https://github.com/jayree/sfdx-plugin-manifest/commit/c51e95b6bad0a59920710f0167d369a797b3d8b0))

## [6.0.5](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.4...6.0.5) (2026-08-07)


### Bug Fixes

* **deps:** bump @oclif/core from 4.13.2 to 4.13.3 ([#2365](https://github.com/jayree/sfdx-plugin-manifest/issues/2365)) ([9ef083b](https://github.com/jayree/sfdx-plugin-manifest/commit/9ef083b6db92e222f4f115e7683eb41ae5fbdf8c))
  * **deps:** bump ip-address from 10.2.0 to 10.4.0 ([e13240b](https://github.com/oclif/core/commit/e13240be167ccca8db3bcfb861629e018f50a776))

## [6.0.4](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.3...6.0.4) (2026-08-07)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.0.0 to 9.1.0 ([#2363](https://github.com/jayree/sfdx-plugin-manifest/issues/2363)) ([951d97f](https://github.com/jayree/sfdx-plugin-manifest/commit/951d97fe8507765b573587b2ffe17a6f821390b9))
  * env vars to override scratch org signup Connected App @W-23543471@ ([#1315](https://github.com/forcedotcom/sfdx-core/issues/1315)) ([78321c7](https://github.com/forcedotcom/sfdx-core/commit/78321c700c5a419da391f0596ed7337f7a5ec765))

## [6.0.3](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.2...6.0.3) (2026-08-07)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 13.0.0 to 13.0.1 ([#2366](https://github.com/jayree/sfdx-plugin-manifest/issues/2366)) ([b8db61a](https://github.com/jayree/sfdx-plugin-manifest/commit/b8db61a2eda6cbfef28e844bc2f8ba793f21d5ce))
  * resolved zip-slip vulnerability (W-23558165) ([#1812](https://github.com/forcedotcom/source-deploy-retrieve/issues/1812)) ([0264f5a](https://github.com/forcedotcom/source-deploy-retrieve/commit/0264f5acdf46001cb126a929aabe7965b7259f7d))

## [6.0.2](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.1...6.0.2) (2026-08-05)


### Bug Fixes

* **deps:** bump fast-uri from 3.1.4 to 3.1.5 ([#2362](https://github.com/jayree/sfdx-plugin-manifest/issues/2362)) ([7ce7c41](https://github.com/jayree/sfdx-plugin-manifest/commit/7ce7c417716e2b32d47a7049aa6d1602146311a8))

## [6.0.1](https://github.com/jayree/sfdx-plugin-manifest/compare/6.0.0...6.0.1) (2026-08-01)


### Bug Fixes

* **deps:** bump github/codeql-action from 4 to 4.37.3 ([#2361](https://github.com/jayree/sfdx-plugin-manifest/issues/2361)) ([2a2945d](https://github.com/jayree/sfdx-plugin-manifest/commit/2a2945d0c6f65cc03f9e0fe25ae1004154274e4c))

## [6.0.0](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.158...6.0.0) (2026-07-31)


### ⚠ BREAKING CHANGES

* raises minimum Node to >=22.0.0

### Features

* require Node >=22.0.0, drop EOL Node versions ([#2360](https://github.com/jayree/sfdx-plugin-manifest/issues/2360)) ([7a95cb8](https://github.com/jayree/sfdx-plugin-manifest/commit/7a95cb8df889c8ecd22d0341e0ae640e3db3ce16))

## [5.0.158](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.157...5.0.158) (2026-07-31)


### Bug Fixes

* **deps:** bump @oclif/core from 4.13.0 to 4.13.2 ([#2359](https://github.com/jayree/sfdx-plugin-manifest/issues/2359)) ([ffe5074](https://github.com/jayree/sfdx-plugin-manifest/commit/ffe50743e61fdc22df0b910f99086839437777c6))
  * **deps:** bump tar from 7.5.16 to 7.5.22 ([bc0d2d2](https://github.com/oclif/core/commit/bc0d2d2becab4714b6d9e592b31b9e727c0e16f1))
  * **deps:** bump postcss from 8.5.10 to 8.5.23 ([169b09a](https://github.com/oclif/core/commit/169b09a32a22e420ca93442b9c8cf31669801c78))

## [5.0.157](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.156...5.0.157) (2026-07-24)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.27 to 12.2.28 ([#2353](https://github.com/jayree/sfdx-plugin-manifest/issues/2353)) ([b54722c](https://github.com/jayree/sfdx-plugin-manifest/commit/b54722c716cdbd204338d85b6f9ef239db1b070c))
  * **deps:** bump fast-uri from 3.1.2 to 3.1.4 ([a0ae60f](https://github.com/salesforcecli/sf-plugins-core/commit/a0ae60f029be258c1638701808d9565876623263))

## [5.0.156](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.155...5.0.156) (2026-07-24)


### Bug Fixes

* **deps:** bump fast-uri from 3.1.2 to 3.1.4 ([#2351](https://github.com/jayree/sfdx-plugin-manifest/issues/2351)) ([446c8d3](https://github.com/jayree/sfdx-plugin-manifest/commit/446c8d3d569f69dbdecb77fd02e323999222b3e9))
  * Fixes: https://github.com/fastify/fast-uri/security/advisories/GHSA-4c8g-83qw-93j6

## [5.0.155](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.154...5.0.155) (2026-07-24)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.38.9 to 1.40.0 ([#2347](https://github.com/jayree/sfdx-plugin-manifest/issues/2347)) ([04555eb](https://github.com/jayree/sfdx-plugin-manifest/commit/04555ebab0fddeeaeabd59c24a468979e4f37486))
  * **commit:** add disallowEmpty option ([#2384](https://github.com/isomorphic-git/isomorphic-git/issues/2384)) ([bb1c7c2](https://github.com/isomorphic-git/isomorphic-git/commit/bb1c7c2190394f475c2d29489511f51351a992b5))
  * **log:** include changed file object ids ([#2385](https://github.com/isomorphic-git/isomorphic-git/issues/2385)) ([5aff8af](https://github.com/isomorphic-git/isomorphic-git/commit/5aff8afa3135eb15b8507619ea3cd30526ebbe69))
  * **statusMatrix:** do not traverse symlinks in GitWalkerFs ([#1215](https://github.com/isomorphic-git/isomorphic-git/issues/1215)) ([#2382](https://github.com/isomorphic-git/isomorphic-git/issues/2382)) ([90ea101](https://github.com/isomorphic-git/isomorphic-git/commit/90ea101d329daa84b99cc0140a6275896ebbaf68))

## [5.0.154](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.153...5.0.154) (2026-07-24)


### Bug Fixes

* **deps:** bump @oclif/core from 4.11.14 to 4.13.0 ([#2345](https://github.com/jayree/sfdx-plugin-manifest/issues/2345)) ([2f2a109](https://github.com/jayree/sfdx-plugin-manifest/commit/2f2a1093fa5a0f682cf254a290c30ae0321e5445))
  * add `Args.option()` for typed arg options ([93139f7](https://github.com/oclif/core/commit/93139f70d058a4f7dc6725a8fadfd5391001ff27))
  * expose root help formatter ([644c4aa](https://github.com/oclif/core/commit/644c4aaf82d82315e0db7d4bfd3422ad8a80dbff))

## [5.0.153](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.152...5.0.153) (2026-07-24)


### Bug Fixes

* **deps:** bump linkify-it from 5.0.1 to 5.0.2 ([#2352](https://github.com/jayree/sfdx-plugin-manifest/issues/2352)) ([0d234a0](https://github.com/jayree/sfdx-plugin-manifest/commit/0d234a03f33b17fff5228cc09ff2354bf8084ca2))
  *   Fixed DoS in `mailto:` links (restrict user name to 64 chars).
  *   Restricted user/pass part length in links.

## [5.0.152](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.151...5.0.152) (2026-07-24)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.26 to 12.2.27 ([#2348](https://github.com/jayree/sfdx-plugin-manifest/issues/2348)) ([0a5fb8a](https://github.com/jayree/sfdx-plugin-manifest/commit/0a5fb8a63bfefb714ad3a0fac9bd84e54ab154c1))
  * **deps:** bump linkify-it from 5.0.0 to 5.0.2 ([b7464d2](https://github.com/salesforcecli/sf-plugins-core/commit/b7464d20d76d9d7f7ae0eb6670d4a47e7e953ef9))

## [5.0.151](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.150...5.0.151) (2026-07-24)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.32.4 to 8.32.6 ([#2349](https://github.com/jayree/sfdx-plugin-manifest/issues/2349)) ([2b114f8](https://github.com/jayree/sfdx-plugin-manifest/commit/2b114f802a6e67de426890d03a487e6f2fe6de01))
  * add env vars to override scratch org signup Connected App ([168a718](https://github.com/forcedotcom/sfdx-core/commit/168a7186aebbae93aec335f1c0af67ab594028a8))
  * fall back to 1d for unrecognized SF_LOG_ROTATION_PERIOD values @W-23050508@ ([#1314](https://github.com/forcedotcom/sfdx-core/issues/1314)) ([26cfc6a](https://github.com/forcedotcom/sfdx-core/commit/26cfc6ae0046ee17d3e6e122cc9fbfec7c243419))
  * prevent parent ECA credentials from overriding auth code exchange ([7d237b6](https://github.com/forcedotcom/sfdx-core/commit/7d237b60b089234f9bac62376020bbadd45a1f57))
  * use auth code exchange when signup app is overridden via env var ([deffe8d](https://github.com/forcedotcom/sfdx-core/commit/deffe8dee52e7f9f2a858361d0dff4bc7ee11503))
  * **deps:** bump fast-uri from 3.0.1 to 3.1.4 ([e0d01fb](https://github.com/forcedotcom/sfdx-core/commit/e0d01fb76b39b6003f88fc77fe080b6c7b4930a0))
  * skip parent auth lookup when SF_SCRATCH_SIGNUP_CONNECTED_APP is set ([4ee5085](https://github.com/forcedotcom/sfdx-core/commit/4ee5085be0f9671f82b3a41600948188576a5b47))

## [5.0.150](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.149...5.0.150) (2026-07-24)


### Bug Fixes

* **deps:** bump fs-extra from 11.3.6 to 11.4.0 ([#2344](https://github.com/jayree/sfdx-plugin-manifest/issues/2344)) ([81acfe4](https://github.com/jayree/sfdx-plugin-manifest/commit/81acfe4510ba1a3442c6662adb414868ab13aba0))
  *   Proper `EEXIST` error when trying to create a symlink and the dest already exists as a broken symlink ([#925](https://redirect.github.com/jprichardson/node-fs-extra/issues/925), [#1076](https://redirect.github.com/jprichardson/node-fs-extra/pull/1076))

## [5.0.149](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.148...5.0.149) (2026-07-20)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.38.8 to 1.38.9 ([#2343](https://github.com/jayree/sfdx-plugin-manifest/issues/2343)) ([69c210e](https://github.com/jayree/sfdx-plugin-manifest/commit/69c210eb906b87cd319f3a1a22ec8a66a9167679))
  * Preserve binary files when writing conflicted working tree ([#2380](https://github.com/isomorphic-git/isomorphic-git/issues/2380)) ([b41b1ab](https://github.com/isomorphic-git/isomorphic-git/commit/b41b1abc3df87326e639b49d0694915540d6dfb5))

## [5.0.148](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.147...5.0.148) (2026-07-20)


### Bug Fixes

* **deps:** bump actions/setup-node from 6 to 7 ([#2334](https://github.com/jayree/sfdx-plugin-manifest/issues/2334)) ([c388266](https://github.com/jayree/sfdx-plugin-manifest/commit/c388266b7d36c9d0545a2604b6546e6a52521f7b))

## [5.0.147](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.146...5.0.147) (2026-07-19)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.38.7 to 1.38.8 ([#2341](https://github.com/jayree/sfdx-plugin-manifest/issues/2341)) ([a2e8b23](https://github.com/jayree/sfdx-plugin-manifest/commit/a2e8b23b38735dcf0759b773b70b444cb72bc876))
  * unsafe symlink from cherry pick ([#2377](https://github.com/isomorphic-git/isomorphic-git/issues/2377)) ([4664c8e](https://github.com/isomorphic-git/isomorphic-git/commit/4664c8e1147c3c7ba87c027e92093d28607ef4c0))

## [5.0.146](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.145...5.0.146) (2026-07-19)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.32.2 to 8.32.4 ([#2340](https://github.com/jayree/sfdx-plugin-manifest/issues/2340)) ([f238dd9](https://github.com/jayree/sfdx-plugin-manifest/commit/f238dd950cd7a2592497b7b8e09bc7f085d7cdae))
  * validate sfdcLoginUrl domain before use as OAuth endpoint @W-22835124@ ([652a692](https://github.com/forcedotcom/sfdx-core/commit/652a6920f5f2bd7d57d63321aebdf5bb48eea5a7))
  * **deps:** bump websocket-driver from 0.7.4 to 0.7.5 ([9fd28dd](https://github.com/forcedotcom/sfdx-core/commit/9fd28dd2046da06c54340868e34dc8cf589e7557))

## [5.0.145](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.144...5.0.145) (2026-07-19)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.10.0 to 5.10.1 ([#2339](https://github.com/jayree/sfdx-plugin-manifest/issues/2339)) ([84329fe](https://github.com/jayree/sfdx-plugin-manifest/commit/84329feaa91ad3fc8e2d9be931e153dff3a67c43))

## [5.0.144](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.143...5.0.144) (2026-07-19)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2337](https://github.com/jayree/sfdx-plugin-manifest/issues/2337)) ([ca6c9fa](https://github.com/jayree/sfdx-plugin-manifest/commit/ca6c9fa5fc35e0ebef6f4d398bc6fc8f35ac824e))
  * validate UIBundle ui-bundle.json at deploy time, not resolution @W-23232523@ ([#1796](https://github.com/forcedotcom/source-deploy-retrieve/issues/1796)) ([b53af06](https://github.com/forcedotcom/source-deploy-retrieve/commit/b53af06cab85add2eaefb7d8ee03c7fa4413071a)), closes [forcedotcom/cli#3576](https://github.com/forcedotcom/cli/issues/3576)

## [5.0.143](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.142...5.0.143) (2026-07-19)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.38 to 1.2.39 ([#2335](https://github.com/jayree/sfdx-plugin-manifest/issues/2335)) ([1f82324](https://github.com/jayree/sfdx-plugin-manifest/commit/1f82324d7429eb0449f1269009dc76164d159a4a))
  * **deps:** bump marked from 18.0.5 to 18.0.6 ([#1050](https://github.com/jayree/changelog/issues/1050)) ([895f917](https://github.com/jayree/changelog/commit/895f917db37af006a86eacd2e04395379d49c36f))
  * **deps:** bump websocket-driver from 0.7.4 to 0.7.5 ([#1044](https://github.com/jayree/changelog/issues/1044)) ([27bf1e4](https://github.com/jayree/changelog/commit/27bf1e4b80cdcbec6a312aedd2dfe90821651963))

## [5.0.142](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.141...5.0.142) (2026-07-16)


### Bug Fixes

* **deps:** bump websocket-driver from 0.7.4 to 0.7.5 ([#2333](https://github.com/jayree/sfdx-plugin-manifest/issues/2333)) ([661c308](https://github.com/jayree/sfdx-plugin-manifest/commit/661c30844139d13bb4f39e9aee1ed2442c362118))
  *   Close a draft-75/76 connection if a length header grows to exceed the configured max length
  *   Fail the connection if a message is larger than the configured max length after extension processing

## [5.0.141](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.140...5.0.141) (2026-07-12)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.32.0 to 8.32.2 ([#2328](https://github.com/jayree/sfdx-plugin-manifest/issues/2328)) ([b652f8e](https://github.com/jayree/sfdx-plugin-manifest/commit/b652f8ef0be168a56b2d75934a521e2c81b8112b))
  * validate cached instanceApiVersion before use @W-23157155@ ([#1307](https://github.com/forcedotcom/sfdx-core/issues/1307)) ([27bd8ef](https://github.com/forcedotcom/sfdx-core/commit/27bd8ef35702a60bb42616cb75310dee1f70853a))
  * remove double slash in determineIfDevHub request URL @W-23299190@ ([#1310](https://github.com/forcedotcom/sfdx-core/issues/1310)) ([a62de2f](https://github.com/forcedotcom/sfdx-core/commit/a62de2f16a10375c1bb3eb7e111585afdd5a3833))

## [5.0.140](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.139...5.0.140) (2026-07-12)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.9.3 to 5.10.0 ([#2330](https://github.com/jayree/sfdx-plugin-manifest/issues/2330)) ([1173973](https://github.com/jayree/sfdx-plugin-manifest/commit/1173973e8d92f36ae4bf63089683439450cd49c0))
  * Bump actions/checkout from 6.0.3 to 7.0.0 by @dependabot[bot] in https://github.com/NaturalIntelligence/fast-xml-parser/pull/849
  * Bump zizmorcore/zizmor-action from 0.5.6 to 0.5.7 by @dependabot[bot] in https://github.com/NaturalIntelligence/fast-xml-parser/pull/848

## [5.0.139](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.138...5.0.139) (2026-07-12)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.38.6 to 1.38.7 ([#2329](https://github.com/jayree/sfdx-plugin-manifest/issues/2329)) ([9bb30a9](https://github.com/jayree/sfdx-plugin-manifest/commit/9bb30a94918c99d2c7dba266ccf19e5fa6d8183f))
  * NTFS Alternate Data Streams handling ([#2376](https://github.com/isomorphic-git/isomorphic-git/issues/2376)) ([e5dbec6](https://github.com/isomorphic-git/isomorphic-git/commit/e5dbec689fab148fd5b518f3d4958c9d728886f9))

## [5.0.138](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.137...5.0.138) (2026-07-12)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.25 to 12.2.26 ([#2332](https://github.com/jayree/sfdx-plugin-manifest/issues/2332)) ([836895c](https://github.com/jayree/sfdx-plugin-manifest/commit/836895cb815bf4b6b4e4da51a2af0da2261caef1))
  * use SF env var in loglevel msg ([15de11b](https://github.com/salesforcecli/sf-plugins-core/commit/15de11bf4ff6d3c9f33ec48900e6e9024680b52d))

## [5.0.137](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.136...5.0.137) (2026-07-06)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2319](https://github.com/jayree/sfdx-plugin-manifest/issues/2319)) ([8a7cbbe](https://github.com/jayree/sfdx-plugin-manifest/commit/8a7cbbedfda20c3c7327b8f5453dfe15f68a1c32))
  * @W-23020460@ - add support for UiWidgetBundle metadata ([#1799](https://github.com/forcedotcom/source-deploy-retrieve/issues/1799)) ([99297ab](https://github.com/forcedotcom/source-deploy-retrieve/commit/99297abba9c33bd8ddf186e754408a6a38d3840a))
  * improve polling frequency calculation @W-21321719@ @W-20866522@ ([#1794](https://github.com/forcedotcom/source-deploy-retrieve/issues/1794)) ([9cc09ea](https://github.com/forcedotcom/source-deploy-retrieve/commit/9cc09ea1d84918edc3cb002d24229e0a641e59ab))
  * **deps:** bump @salesforce/core from 8.31.4 to 8.31.5 ([#1800](https://github.com/forcedotcom/source-deploy-retrieve/issues/1800)) ([6f170ed](https://github.com/forcedotcom/source-deploy-retrieve/commit/6f170ed765e7d640598e8d88bbc9e677b13e9a9d))

## [5.0.136](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.135...5.0.136) (2026-07-06)


### Bug Fixes

* **deps:** bump @oclif/core from 4.11.11 to 4.11.14 ([#2316](https://github.com/jayree/sfdx-plugin-manifest/issues/2316)) ([2c38f48](https://github.com/jayree/sfdx-plugin-manifest/commit/2c38f48d3669d1b277a1b01589a5149caa8158ab))
  * **deps:** bump @sigstore/verify from 3.1.0 to 3.1.1 ([e00068f](https://github.com/oclif/core/commit/e00068f19a0a4a1ae6cb8ab7c2cb39cf504f0f36))
  * **deps:** bump sigstore from 4.1.0 to 4.1.1 ([5d7fe54](https://github.com/oclif/core/commit/5d7fe5425b666451ad6573859d34a4d55b830850))
  * **deps:** bump @sigstore/core from 3.2.0 to 3.2.1 ([b45271f](https://github.com/oclif/core/commit/b45271f2816313df69b292778b46c317a7c629a1))

## [5.0.135](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.134...5.0.135) (2026-07-06)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.38.5 to 1.38.6 ([#2323](https://github.com/jayree/sfdx-plugin-manifest/issues/2323)) ([3c52555](https://github.com/jayree/sfdx-plugin-manifest/commit/3c525554cb95c71da6162bd3274922be8a6df4b9))
  * fixing git internals ([#2370](https://github.com/isomorphic-git/isomorphic-git/issues/2370)) ([823843d](https://github.com/isomorphic-git/isomorphic-git/commit/823843d1cd19182df79bc907c767f5bcecb39a0b))

## [5.0.134](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.133...5.0.134) (2026-07-06)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.37 to 1.2.38 ([#2324](https://github.com/jayree/sfdx-plugin-manifest/issues/2324)) ([87930af](https://github.com/jayree/sfdx-plugin-manifest/commit/87930afa1f044f153748219fb19cb903e3fe3ea5))
  * **deps:** bump fs-extra from 11.3.5 to 11.3.6 ([#1028](https://github.com/jayree/changelog/issues/1028)) ([1e343d4](https://github.com/jayree/changelog/commit/1e343d4e183762ead619ff72cb4b419705c27b15))

## [5.0.133](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.132...5.0.133) (2026-06-28)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.8.16 to 7.8.19 ([#2314](https://github.com/jayree/sfdx-plugin-manifest/issues/2314)) ([b5121a7](https://github.com/jayree/sfdx-plugin-manifest/commit/b5121a78c2299c44776a68472f4159571b9d30aa))
  * metadata with ampersand (%26) never syncs in source tracking @W-21360609@ ([#862](https://github.com/forcedotcom/source-tracking/issues/862)) ([6436a18](https://github.com/forcedotcom/source-tracking/commit/6436a1852c484122fc1aac76156d049543b2f5ca))
  * **deps:** bump form-data from 4.0.4 to 4.0.6 ([1eb28ca](https://github.com/forcedotcom/source-tracking/commit/1eb28caa1f41b68f10d1414f8dc37dc182259175))

## [5.0.132](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.131...5.0.132) (2026-06-28)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2308](https://github.com/jayree/sfdx-plugin-manifest/issues/2308)) ([3719669](https://github.com/jayree/sfdx-plugin-manifest/commit/3719669a4e7b88e526e8da90f159f6efeadbb712))
  * **deps:** bump form-data from 4.0.5 to 4.0.6 ([#1791](https://github.com/forcedotcom/source-deploy-retrieve/issues/1791)) ([08a5c70](https://github.com/forcedotcom/source-deploy-retrieve/commit/08a5c70c1c01c2b27eca341b739a4eb55eaa8ace))
  * **deps:** bump @babel/core from 7.25.2 to 7.29.7 ([#1792](https://github.com/forcedotcom/source-deploy-retrieve/issues/1792)) ([af1fea8](https://github.com/forcedotcom/source-deploy-retrieve/commit/af1fea865968eef07a1bfb003540f67cd8a2ae35))
  * **deps:** bump @salesforce/core from 8.31.2 to 8.31.4 ([#1797](https://github.com/forcedotcom/source-deploy-retrieve/issues/1797)) ([1234f21](https://github.com/forcedotcom/source-deploy-retrieve/commit/1234f21d384443d9ad90d2ac79a0f7607e0b0db8))
  * restrict yaml suffix resolution to externalServiceRegistrations directory @W-20424423@ ([#1790](https://github.com/forcedotcom/source-deploy-retrieve/issues/1790)) ([ee5feb3](https://github.com/forcedotcom/source-deploy-retrieve/commit/ee5feb327ab4805298c1cb631b386bb0ea48aecd))
  * replacements splitted between chunks W-20635868 ([#1699](https://github.com/forcedotcom/source-deploy-retrieve/issues/1699)) ([9b91dd0](https://github.com/forcedotcom/source-deploy-retrieve/commit/9b91dd0265302144e72ba70b6701437c42c74ec8))

## [5.0.131](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.130...5.0.131) (2026-06-28)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.24 to 12.2.25 ([#2312](https://github.com/jayree/sfdx-plugin-manifest/issues/2312)) ([399d5c7](https://github.com/jayree/sfdx-plugin-manifest/commit/399d5c7cba9b2d62a6bff72e354902184fd35874))
  * bumping sfdx-core version @W-23121570@ ([#723](https://github.com/salesforcecli/sf-plugins-core/issues/723)) ([c93d0c9](https://github.com/salesforcecli/sf-plugins-core/commit/c93d0c9ce69725933ba555a8dfbffe95fe0a5bba))

## [5.0.130](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.129...5.0.130) (2026-06-28)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.31.2 to 8.31.4 ([#2311](https://github.com/jayree/sfdx-plugin-manifest/issues/2311)) ([de47511](https://github.com/jayree/sfdx-plugin-manifest/commit/de4751146003f508d3746e76ce1a3b551490a0bc))
  * no edition warning when scratch org uses snapshot @W-22694430@ ([#1304](https://github.com/forcedotcom/sfdx-core/issues/1304)) ([2e0501d](https://github.com/forcedotcom/sfdx-core/commit/2e0501d3489797b45698c2c86c5edf85c7eef710))
  * updating to jsforce prerelease ([2329fa6](https://github.com/forcedotcom/sfdx-core/commit/2329fa62fdf2b23988c2618912b34fcb3e7397eb))
  * updating jsforce dependency ([79a1fa5](https://github.com/forcedotcom/sfdx-core/commit/79a1fa5f02c6767350803bb4b9f20233aa29e470))
  * bumped jsforce to fixed version @W-23121570@ ([09dfab0](https://github.com/forcedotcom/sfdx-core/commit/09dfab076f90e3a507a8e8c12a275dc1cbe8ff64))
  * temporarily using different workflows @W-23121570@ ([240e162](https://github.com/forcedotcom/sfdx-core/commit/240e162ff9e9c5ce52248f72b8c3c7afe2eb3a9e))
  * undoing custom workflow ([bd7d018](https://github.com/forcedotcom/sfdx-core/commit/bd7d018dc1c8e03ea3a4f369278d3f768fa7d899))

## [5.0.129](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.128...5.0.129) (2026-06-28)


### Bug Fixes

* **deps:** bump @oclif/core from 4.11.9 to 4.11.11 ([#2313](https://github.com/jayree/sfdx-plugin-manifest/issues/2313)) ([bb9806a](https://github.com/jayree/sfdx-plugin-manifest/commit/bb9806a6b3d054bad24b2520a8b9d3d40960d84f))
  * **deps:** bump tinyglobby from 0.2.16 to 0.2.17 ([f941872](https://github.com/oclif/core/commit/f941872a716ec34ad53782e280b8facf0bf41a6e))
  * **deps:** bump undici from 6.25.0 to 6.27.0 ([319945a](https://github.com/oclif/core/commit/319945a3df0ea99e96053b170c455baa0f4812a6))

## [5.0.128](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.127...5.0.128) (2026-06-28)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.36 to 1.2.37 ([#2305](https://github.com/jayree/sfdx-plugin-manifest/issues/2305)) ([6d32212](https://github.com/jayree/sfdx-plugin-manifest/commit/6d3221210529c8332a8655df44bc40d7e87787d7))
  * **deps:** bump semver from 7.8.4 to 7.8.5 ([#1020](https://github.com/jayree/changelog/issues/1020)) ([6ae9a6d](https://github.com/jayree/changelog/commit/6ae9a6d71408e030b2390292702b4313c3dd14cc))

## [5.0.127](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.126...5.0.127) (2026-06-21)


### Bug Fixes

* **deps:** bump @oclif/core from 4.11.7 to 4.11.9 ([#2304](https://github.com/jayree/sfdx-plugin-manifest/issues/2304)) ([eac6295](https://github.com/jayree/sfdx-plugin-manifest/commit/eac6295f7d506ee2055f5d6ad21b5e2db7f8ff32))
  * **deps:** bump @babel/core from 7.23.0 to 7.29.7 ([3e552ea](https://github.com/oclif/core/commit/3e552eaf2a3f3acadfe2cc1c5ea9d554ef6cdc48))
  * **deps:** bump tar from 7.5.12 to 7.5.16 ([153400e](https://github.com/oclif/core/commit/153400ebb3690f40621961c69c95a90ebd1994a2))

## [5.0.126](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.125...5.0.126) (2026-06-20)


### Bug Fixes

* **deps:** bump actions/checkout from 6 to 7 ([#2300](https://github.com/jayree/sfdx-plugin-manifest/issues/2300)) ([f90dc4a](https://github.com/jayree/sfdx-plugin-manifest/commit/f90dc4a7a3b008a00ed395d6da0766628cc4ad9d))

## [5.0.125](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.124...5.0.125) (2026-06-20)


### Bug Fixes

* **deps:** bump @oclif/core from 4.11.4 to 4.11.7 ([#2297](https://github.com/jayree/sfdx-plugin-manifest/issues/2297)) ([6eef8fd](https://github.com/jayree/sfdx-plugin-manifest/commit/6eef8fda5bb18152b9756e8f5044d9c81b629c5f))
  * include error message in --json output ([2cb3a76](https://github.com/oclif/core/commit/2cb3a7620eb2e11d11a155bb51d6bf91cca9384f)), closes [#1608](https://github.com/oclif/core/issues/1608)
  * refactored shell identification code ([a33c256](https://github.com/oclif/core/commit/a33c25607551960ce0ea6351f89260b7863adacd))
  * test failure ([a6ebe3e](https://github.com/oclif/core/commit/a6ebe3e1171919360256e01f55f48011dd1e6104))
  * typo in powershell command ([e8b6efa](https://github.com/oclif/core/commit/e8b6efa4f87222e2d4e83cee23cd98c3b758b555))
  * windows shell identification is more reliable @W-22969497@ ([ee8376d](https://github.com/oclif/core/commit/ee8376d6136d606ecc5500d1404928231b2ebe64))
  * causative errors are now also pretty-printed. @W-22797799@ ([e4dd03c](https://github.com/oclif/core/commit/e4dd03c70d212bf0d1736358b2bca073d5e49f12))

## [5.0.124](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.123...5.0.124) (2026-06-20)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.31.1 to 8.31.2 ([#2296](https://github.com/jayree/sfdx-plugin-manifest/issues/2296)) ([84ec7b5](https://github.com/jayree/sfdx-plugin-manifest/commit/84ec7b5d40dbad7ae0aebcaf120fbfde634c01cc))
  * handling postcopyconfig sandboxinfo field for lower orgs too ([#1299](https://github.com/forcedotcom/sfdx-core/issues/1299)) ([521f256](https://github.com/forcedotcom/sfdx-core/commit/521f256b509a60fcc0fb8ef4cf7d6c7f7eed27a2))

## [5.0.123](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.122...5.0.123) (2026-06-20)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.35 to 1.2.36 ([#2292](https://github.com/jayree/sfdx-plugin-manifest/issues/2292)) ([87c6901](https://github.com/jayree/sfdx-plugin-manifest/commit/87c6901cb917f70f9a1c6a76082ac00cec57c829))
  * **deps:** bump form-data from 4.0.5 to 4.0.6 ([#1014](https://github.com/jayree/changelog/issues/1014)) ([cc8b794](https://github.com/jayree/changelog/commit/cc8b79480cabc715b8691fa60e9981e16b3798a4))
  * **deps:** bump js-yaml from 4.1.1 to 4.2.0 ([#1013](https://github.com/jayree/changelog/issues/1013)) ([b006f92](https://github.com/jayree/changelog/commit/b006f929af87ca95d259b4c80d7e2006731b6613))
  * **deps:** bump markdown-it from 14.1.1 to 14.2.0 ([#1011](https://github.com/jayree/changelog/issues/1011)) ([29a1f59](https://github.com/jayree/changelog/commit/29a1f59e1b682c4cd2788605c425599af91ea308))

## [5.0.122](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.121...5.0.122) (2026-06-20)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.8.0 to 5.9.3 ([#2298](https://github.com/jayree/sfdx-plugin-manifest/issues/2298)) ([2aeef47](https://github.com/jayree/sfdx-plugin-manifest/commit/2aeef47467bc599132bbdfd46003689d8ee3de48))
  * Harden GitHub Actions workflows by @martincostello in https://github.com/NaturalIntelligence/fast-xml-parser/pull/841
  * GitHub Actions workflow fixes by @martincostello in https://github.com/NaturalIntelligence/fast-xml-parser/pull/844
  * @martincostello made their first contribution in https://github.com/NaturalIntelligence/fast-xml-parser/pull/841

## [5.0.121](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.120...5.0.121) (2026-06-20)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.38.4 to 1.38.5 ([#2294](https://github.com/jayree/sfdx-plugin-manifest/issues/2294)) ([c7f9fc1](https://github.com/jayree/sfdx-plugin-manifest/commit/c7f9fc11891590d2e5338ee04b2cdeb43371639c))
  * Support windows file paths in utils/join.js ([#2302](https://github.com/isomorphic-git/isomorphic-git/issues/2302)) ([1395431](https://github.com/isomorphic-git/isomorphic-git/commit/1395431bc1ee8770e6936eeb26da3ec34ca0ae7b))

## [5.0.120](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.119...5.0.120) (2026-06-20)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2293](https://github.com/jayree/sfdx-plugin-manifest/issues/2293)) ([56f9830](https://github.com/jayree/sfdx-plugin-manifest/commit/56f9830158da7394cf29c438a64aaedc41188f2d))
  * **registry:** correct lightningOutApp directoryName to plural ([#1785](https://github.com/forcedotcom/source-deploy-retrieve/issues/1785)) ([7cc546a](https://github.com/forcedotcom/source-deploy-retrieve/commit/7cc546a5727728d8363d993a02f3dc5b4d1d5707))

## [5.0.119](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.118...5.0.119) (2026-06-17)


### Bug Fixes

* **deps:** bump form-data from 4.0.5 to 4.0.6 ([#2290](https://github.com/jayree/sfdx-plugin-manifest/issues/2290)) ([08120ce](https://github.com/jayree/sfdx-plugin-manifest/commit/08120ce452d83028d45c525b71f8bb16e56c97d5))

## [5.0.118](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.117...5.0.118) (2026-06-17)


### Bug Fixes

* **deps:** bump @babel/core from 7.29.0 to 7.29.7 ([#2288](https://github.com/jayree/sfdx-plugin-manifest/issues/2288)) ([9d0e776](https://github.com/jayree/sfdx-plugin-manifest/commit/9d0e7762426a97a996fc2d22c64b50335ff14e8f))
  * `babel-standalone`
  * [#17771](https://github.com/babel/babel/pull/17771) [7.x backport] fix: ensure `targets.esmodules` is validated ([@JLHwung](https://github.com/JLHwung))
  * `babel-generator`
  * [#17776](https://github.com/babel/babel/pull/17776) [7.x backport] Fix undefined when 64 indents ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-parser`
  * [#17840](https://github.com/babel/babel/pull/17840) [7.x backport] async x => {} must be in leading pos ([@JLHwung](https://github.com/JLHwung))
  * `babel-helpers`, `babel-plugin-transform-async-generator-functions`, `babel-preset-env`, `babel-runtime-corejs3`
  * [#17805](https://github.com/babel/babel/pull/17805) [7.x backport] fix: Properly handle await in finally ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-preset-env`
  * [#17789](https://github.com/babel/babel/pull/17789) [7.x backport] preset-env include/exclude should accept bugfix plugins ([@JLHwung](https://github.com/JLHwung))
  * [#17813](https://github.com/babel/babel/pull/17813) chore: update eslint peer deps ([@JLHwung](https://github.com/JLHwung))
  * `babel-plugin-transform-modules-systemjs`
  * [#17974](https://github.com/babel/babel/pull/17974) [7.x backport]fix(systemjs): improve module string name support ([@JLHwung](https://github.com/JLHwung))
  * `babel-parser`
  * [#17923](https://github.com/babel/babel/pull/17923) Support flow extends bound ([@JLHwung](https://github.com/JLHwung))
  * `babel-helper-create-class-features-plugin`, `babel-plugin-proposal-decorators`
  * [#17931](https://github.com/babel/babel/pull/17931) fix(decorators): replace super within all removed static elements ([@JLHwung](https://github.com/JLHwung))
  * `babel-register`
  * [#17915](https://github.com/babel/babel/pull/17915) Fix thread synchronization issues in `@babel/register` ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-compat-data`, `babel-plugin-bugfix-safari-rest-destructuring-rhs-array`, `babel-preset-env`
  * [#17788](https://github.com/babel/babel/pull/17788) Add bugfix plugin for Safari array rest destructuring bug ([@JLHwung](https://github.com/JLHwung))
  * `babel-parser`
  * [#17782](https://github.com/babel/babel/pull/17782) Improve trailing comma comment handling ([@JLHwung](https://github.com/JLHwung))
  * [#17847](https://github.com/babel/babel/pull/17847) Replace npmjs.com links with npmx.dev ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-helper-import-to-platform-api`, `babel-plugin-proposal-import-wasm-source`, `babel-plugin-transform-json-modules`
  * [#17818](https://github.com/babel/babel/pull/17818) Load async Wasm and JSON imports in parallel ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-generator`
  * [#18014](https://github.com/babel/babel/pull/18014) Catchup source map position in preserveFormat ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-core`
  * [#18001](https://github.com/babel/babel/pull/18001) [7.x packport]Improve input source map handling ([@JLHwung](https://github.com/JLHwung))
  * `babel-core`, `babel-generator`
  * [#17998](https://github.com/babel/babel/pull/17998) Preserve original identifier names from input sourcemaps (#17992) ([@Andarist](https://github.com/Andarist))
  * `babel-preset-env`
  * Update `@babel/*` dependencies

## [5.0.117](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.116...5.0.117) (2026-06-17)


### Bug Fixes

* **deps:** bump ws from 8.20.1 to 8.21.0 ([#2289](https://github.com/jayree/sfdx-plugin-manifest/issues/2289)) ([c574f6f](https://github.com/jayree/sfdx-plugin-manifest/commit/c574f6f1429f65770052647536e660ee5ce989e2))
  *   Introduced the `maxBufferedChunks` and `maxFragments` options (2b2abd45).
  *   Fixed a remote memory exhaustion DoS vulnerability (2b2abd45).

## [5.0.116](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.115...5.0.116) (2026-06-17)


### Bug Fixes

* **deps:** bump markdown-it from 14.1.1 to 14.2.0 ([#2287](https://github.com/jayree/sfdx-plugin-manifest/issues/2287)) ([a8f8642](https://github.com/jayree/sfdx-plugin-manifest/commit/a8f86427dbe0bea53da9b8d99f3a5d4b7aa699c5))
  *   Don't end HTML comment blocks on a blank line, [#1155](https://redirect.github.com/markdown-it/markdown-it/issues/1155).
  *   Properly recognize astral chars (surrogates) in delimiter scans for emphasis-like markers, [#1072](https://redirect.github.com/markdown-it/markdown-it/issues/1072). Big thanks to [`@​tats-u`](https://github.com/tats-u) for his global efforts with improving CJK support.
  *   Preserve unicode whitespaces when trimm headings/paragraphs, [#1074](https://redirect.github.com/markdown-it/markdown-it/issues/1074).
  *   More strict entities decode to avoid false positives `;`, [#1096](https://redirect.github.com/markdown-it/markdown-it/issues/1096).
  *   Restore block parser state on fail in `lheading` rule, [#1131](https://redirect.github.com/markdown-it/markdown-it/issues/1131).
  *   Fixed poor smartquotes perfomance on > 70k quotes in single block
  *   Bumped linkify-it to 5.0.1 with fixed potential perfomance issues.
  *   `isPunctCharCode` to utilities.

## [5.0.115](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.114...5.0.115) (2026-06-14)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.34 to 1.2.35 ([#2281](https://github.com/jayree/sfdx-plugin-manifest/issues/2281)) ([f2ea4a8](https://github.com/jayree/sfdx-plugin-manifest/commit/f2ea4a8938634c88afa04cf75f6b7a8977fca353))
  * **deps:** bump marked from 18.0.4 to 18.0.5 ([#1004](https://github.com/jayree/changelog/issues/1004)) ([64835b3](https://github.com/jayree/changelog/commit/64835b337150a14919f9a4716e4cd0955f941200))

## [5.0.114](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.113...5.0.114) (2026-06-07)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2277](https://github.com/jayree/sfdx-plugin-manifest/issues/2277)) ([ab7926b](https://github.com/jayree/sfdx-plugin-manifest/commit/ab7926b419b457012c2bc3813a55139c5345c01a))
  * Add HouseholdNamingConfig (264) to the registry ([#1780](https://github.com/forcedotcom/source-deploy-retrieve/issues/1780)) ([4d7f3cb](https://github.com/forcedotcom/source-deploy-retrieve/commit/4d7f3cb98e93420cdbd430323fd3114067e715bf))

## [5.0.113](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.112...5.0.113) (2026-06-03)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.33 to 1.2.34 ([#2275](https://github.com/jayree/sfdx-plugin-manifest/issues/2275)) ([13667a6](https://github.com/jayree/sfdx-plugin-manifest/commit/13667a668ee3b201a719a0d80c1a2bac28e6eadb))
  * **deps:** bump semver from 7.8.0 to 7.8.1 ([#992](https://github.com/jayree/changelog/issues/992)) ([62e1d28](https://github.com/jayree/changelog/commit/62e1d287bcac5f0c2ae9cf8037689867f110b2a2))
  * **deps:** bump tmp from 0.2.5 to 0.2.7 ([#990](https://github.com/jayree/changelog/issues/990)) ([f451e97](https://github.com/jayree/changelog/commit/f451e97d69e72765614bb2a4a4c37b4a9245d328))

## [5.0.112](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.111...5.0.112) (2026-06-03)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.38.3 to 1.38.4 ([#2274](https://github.com/jayree/sfdx-plugin-manifest/issues/2274)) ([2f8d755](https://github.com/jayree/sfdx-plugin-manifest/commit/2f8d755951f4a93807d97657868f249ecf8ddda1))
  * pass credential config username to auth callbacks ([#2346](https://github.com/isomorphic-git/isomorphic-git/issues/2346)) ([d9920c5](https://github.com/isomorphic-git/isomorphic-git/commit/d9920c57b254fc7de846c9b939cb5eb31242f1a2))

## [5.0.111](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.110...5.0.111) (2026-05-31)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.21 to 12.2.24 ([#2268](https://github.com/jayree/sfdx-plugin-manifest/issues/2268)) ([2d91ae3](https://github.com/jayree/sfdx-plugin-manifest/commit/2d91ae3936f6565120d0f86c9738238e1afe3600))
  * **deps:** bump @oclif/core from 4.11.2 to 4.11.4 ([d4e8f8d](https://github.com/salesforcecli/sf-plugins-core/commit/d4e8f8d3cd02c5032e694088d4cbdbfd8fc0947c))
  * **deps:** bump @inquirer/confirm from 6.0.12 to 6.1.1 ([79a033c](https://github.com/salesforcecli/sf-plugins-core/commit/79a033cb003a202358e252b7e3fbae063d6e101e))
  * **deps:** bump @inquirer/password from 5.0.13 to 5.1.1 ([7af0d4a](https://github.com/salesforcecli/sf-plugins-core/commit/7af0d4a1acbfc5d7b88d7f4d2db2155ba1c4f6d4))

## [5.0.110](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.109...5.0.110) (2026-05-31)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2270](https://github.com/jayree/sfdx-plugin-manifest/issues/2270)) ([a908207](https://github.com/jayree/sfdx-plugin-manifest/commit/a90820719460087829f88c9242e39bd82e6f22d1))
  * add CnfgItemTypeIdentFieldMap and CnfgItemTypeIdentRule to metadata registry ([#1775](https://github.com/forcedotcom/source-deploy-retrieve/issues/1775)) ([d0839e3](https://github.com/forcedotcom/source-deploy-retrieve/commit/d0839e3d8beaea329d4db2c128337b6ff3e7fde5))
  * **deps:** bump yaml from 2.8.3 to 2.9.0 ([#1770](https://github.com/forcedotcom/source-deploy-retrieve/issues/1770)) ([8d74361](https://github.com/forcedotcom/source-deploy-retrieve/commit/8d74361d44dd561d22451cebe5de4298dc820dbd))

## [5.0.109](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.108...5.0.109) (2026-05-31)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.38.1 to 1.38.3 ([#2267](https://github.com/jayree/sfdx-plugin-manifest/issues/2267)) ([e591119](https://github.com/jayree/sfdx-plugin-manifest/commit/e59111937422b66c68ba4180d5c6add17befc7db))
  * Improve internal error reporting guidance ([#2345](https://github.com/isomorphic-git/isomorphic-git/issues/2345)) ([955acf3](https://github.com/isomorphic-git/isomorphic-git/commit/955acf37adb69e50b98e92addb468f241cfb62e7))
  * add bot authoring to release commit ([#2329](https://github.com/isomorphic-git/isomorphic-git/issues/2329)) ([328b1ba](https://github.com/isomorphic-git/isomorphic-git/commit/328b1baba0e24c91143c6a26cf947c3e34d3752b))
  * add Clever Cloud logo to Acknowledgments in README ([#2334](https://github.com/isomorphic-git/isomorphic-git/issues/2334)) ([89f441d](https://github.com/isomorphic-git/isomorphic-git/commit/89f441dce81190037c919e5885db192b88b3072a))

## [5.0.108](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.107...5.0.108) (2026-05-28)


### Bug Fixes

* **deps:** bump tmp from 0.2.5 to 0.2.7 ([#2266](https://github.com/jayree/sfdx-plugin-manifest/issues/2266)) ([f4b4186](https://github.com/jayree/sfdx-plugin-manifest/commit/f4b4186ddc9261d458bd9a019820fc583a080f00))

## [5.0.107](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.106...5.0.107) (2026-05-24)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.17 to 12.2.21 ([#2263](https://github.com/jayree/sfdx-plugin-manifest/issues/2263)) ([8e9ebc8](https://github.com/jayree/sfdx-plugin-manifest/commit/8e9ebc8ff1b5243196bc7150623124be969d11d3))
  * **deps:** bump @inquirer/password from 5.0.12 to 5.0.13 ([7f3b849](https://github.com/salesforcecli/sf-plugins-core/commit/7f3b8494f9d31fb26a034f92875e76fdf066c773))
  * **deps:** bump @oclif/table from 0.5.7 to 0.5.9 ([1074b5f](https://github.com/salesforcecli/sf-plugins-core/commit/1074b5f7583d09a2a922d20bb021c5ad0380ced8))
  * **deps:** bump ws from 8.18.0 to 8.21.0 ([8047804](https://github.com/salesforcecli/sf-plugins-core/commit/8047804982c2bf3bacd0d2dcd952131cc131c20e))
  * **deps:** bump @salesforce/core from 8.30.0 to 8.31.0 ([7f518e4](https://github.com/salesforcecli/sf-plugins-core/commit/7f518e4cb74906980c96d09b2e0424b0c2885d1f))

## [5.0.106](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.105...5.0.106) (2026-05-24)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.30.4 to 8.31.0 ([#2265](https://github.com/jayree/sfdx-plugin-manifest/issues/2265)) ([16ad65b](https://github.com/jayree/sfdx-plugin-manifest/commit/16ad65bd9f708cb72c569f4ce8b8344fffd02198))
  * persist orgEdition during Org.create for all org types - W-22583951 ([#1290](https://github.com/forcedotcom/sfdx-core/issues/1290)) ([1684b60](https://github.com/forcedotcom/sfdx-core/commit/1684b606d3510d44511e602336beac6fd9290eab))

## [5.0.105](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.104...5.0.105) (2026-05-24)


### Bug Fixes

* **deps:** bump @oclif/core from 4.11.3 to 4.11.4 ([#2262](https://github.com/jayree/sfdx-plugin-manifest/issues/2262)) ([e052a5c](https://github.com/jayree/sfdx-plugin-manifest/commit/e052a5cbddeee55ebd28edfac233cb8fb9bb1410))
  * **deps:** bump semver from 7.8.0 to 7.8.1 ([65e054c](https://github.com/oclif/core/commit/65e054c5036c7fa8d6e5934902a024cf6c260630))

## [5.0.104](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.103...5.0.104) (2026-05-21)


### Bug Fixes

* **deps:** bump ws from 8.19.0 to 8.20.1 ([#2259](https://github.com/jayree/sfdx-plugin-manifest/issues/2259)) ([6a02f73](https://github.com/jayree/sfdx-plugin-manifest/commit/6a02f73a7b063bd653b5a3e2a0feb81ce1e0d902))
  *   Fixed an uninitialized memory disclosure issue in `websocket.close()` (c0327ec1).
  *   Added exports for the `PerMessageDeflate` class and utilities for the `Sec-WebSocket-Extensions` and `Sec-WebSocket-Protocol` headers (d3503c1f).

## [5.0.103](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.102...5.0.103) (2026-05-21)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.38.0 to 1.38.1 ([#2258](https://github.com/jayree/sfdx-plugin-manifest/issues/2258)) ([a872d8c](https://github.com/jayree/sfdx-plugin-manifest/commit/a872d8cc70cb3dc0b02b29a452d48b786b7b97a4))
  * add cloudflare logo ([#2316](https://github.com/isomorphic-git/isomorphic-git/issues/2316)) ([a71a835](https://github.com/isomorphic-git/isomorphic-git/commit/a71a835fc12eb5d42bb22f2c3afaa35ed03aaf74))

## [5.0.102](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.101...5.0.102) (2026-05-21)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.32 to 1.2.33 ([#2257](https://github.com/jayree/sfdx-plugin-manifest/issues/2257)) ([7737f03](https://github.com/jayree/sfdx-plugin-manifest/commit/7737f038a6cc2a04bf58de7dbabe2b21a8780882))
  * **deps:** bump marked from 18.0.3 to 18.0.4 ([#985](https://github.com/jayree/changelog/issues/985)) ([06f3e26](https://github.com/jayree/changelog/commit/06f3e26562de8f670567c8fcf93521561daa23dd))

## [5.0.101](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.100...5.0.101) (2026-05-17)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2256](https://github.com/jayree/sfdx-plugin-manifest/issues/2256)) ([6715d08](https://github.com/jayree/sfdx-plugin-manifest/commit/6715d0828a4292a57910728630ffbb281792bf29))
  * **deps:** bump @salesforce/core from 8.29.0 to 8.30.3 ([#1772](https://github.com/forcedotcom/source-deploy-retrieve/issues/1772)) ([a5ea289](https://github.com/forcedotcom/source-deploy-retrieve/commit/a5ea2897a84c234bc3238d3819684a63d1553f6f))

## [5.0.100](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.99...5.0.100) (2026-05-16)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.7.3 to 5.8.0 ([#2243](https://github.com/jayree/sfdx-plugin-manifest/issues/2243)) ([aa4069d](https://github.com/jayree/sfdx-plugin-manifest/commit/aa4069d1a4a5ff0dda50f7f352751dddba9317ea))
  *   integrate xml-naming to validate DOCTYPE entity name and notation name (using qname becaue of backward compatibility)
  *   This will consider xml-version as well. '1.0' is default
  *   update strnum to 2.3.0
  *   You can set octal and binary parsing which is bydeault off
  *   update fast-xml-builder to 1.2.0
  *   can sanitize tag names if found invalid
  *   fix format output

## [5.0.99](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.98...5.0.99) (2026-05-16)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.16 to 12.2.17 ([#2245](https://github.com/jayree/sfdx-plugin-manifest/issues/2245)) ([4e7f86b](https://github.com/jayree/sfdx-plugin-manifest/commit/4e7f86be77ad2aa1de8ce4df9cc8b19687cde393))
  * **deps:** bump @salesforce/core from 8.29.0 to 8.30.0 ([77bbafa](https://github.com/salesforcecli/sf-plugins-core/commit/77bbafa5ee56f78273f4eb6e72c989451a6c9ce9))

## [5.0.98](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.97...5.0.98) (2026-05-16)


### Bug Fixes

* **deps:** bump @oclif/core from 4.11.2 to 4.11.3 ([#2242](https://github.com/jayree/sfdx-plugin-manifest/issues/2242)) ([071c4b1](https://github.com/jayree/sfdx-plugin-manifest/commit/071c4b1f006fc797a6cf8468fb540686eecbb966))
  * updating tinyglobby dependency [skip-validate-pr] ([1dc29ff](https://github.com/oclif/core/commit/1dc29ffa97964467f9fc2f554081ad0684d0fe47))

## [5.0.97](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.96...5.0.97) (2026-05-16)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.8.14 to 7.8.16 ([#2250](https://github.com/jayree/sfdx-plugin-manifest/issues/2250)) ([f1b05ba](https://github.com/jayree/sfdx-plugin-manifest/commit/f1b05ba64da8b0f6047a22400846c691828efcdb))
  * Revert "chore: bump sdr and core to latest" ([cdf60b3](https://github.com/forcedotcom/source-tracking/commit/cdf60b33375ea3afc1d9822d8728c4ea5d142963))

## [5.0.96](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.95...5.0.96) (2026-05-16)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2248](https://github.com/jayree/sfdx-plugin-manifest/issues/2248)) ([0266959](https://github.com/jayree/sfdx-plugin-manifest/commit/026695998caa270eb0f28a43c65d5e4c79b0e1d1))

## [5.0.95](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.94...5.0.95) (2026-05-15)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.37.6 to 1.38.0 ([#2246](https://github.com/jayree/sfdx-plugin-manifest/issues/2246)) ([d78d222](https://github.com/jayree/sfdx-plugin-manifest/commit/d78d22295157ed2190c19f651a5cb73b18264c3b))
  * add refresh option to status and statusMatrix ([#2313](https://github.com/isomorphic-git/isomorphic-git/issues/2313)) ([a7420b7](https://github.com/isomorphic-git/isomorphic-git/commit/a7420b7d2c66cc15238db41a711ce8c8cd3b1b9e))
  * browser entrypoint not being used in some non-node build contexts ([#2309](https://github.com/isomorphic-git/isomorphic-git/issues/2309)) ([199714a](https://github.com/isomorphic-git/isomorphic-git/commit/199714a91c8fc3546d4abcb0591310acabcf08af))
  * remove duplicated contriobutors ([#2311](https://github.com/isomorphic-git/isomorphic-git/issues/2311)) ([6972b1e](https://github.com/isomorphic-git/isomorphic-git/commit/6972b1ee4186199427be9230e6c49d99e8967433))
  * Fix images in README ([#2315](https://github.com/isomorphic-git/isomorphic-git/issues/2315)) ([007951f](https://github.com/isomorphic-git/isomorphic-git/commit/007951fe698f6176a2730da82e342e82d86310c7))
  * point "jsdelivr" field to minified browser build ([#2312](https://github.com/isomorphic-git/isomorphic-git/issues/2312)) ([6e99054](https://github.com/isomorphic-git/isomorphic-git/commit/6e99054362a6ace80bbd3e78fe7eae10fbe86dcc))

## [5.0.94](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.93...5.0.94) (2026-05-10)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2237](https://github.com/jayree/sfdx-plugin-manifest/issues/2237)) ([aec96e1](https://github.com/jayree/sfdx-plugin-manifest/commit/aec96e146b7ac963990d86c6e14571b6527bf1eb))
  * **deps:** bump fast-xml-builder from 1.1.5 to 1.2.0 ([#1764](https://github.com/forcedotcom/source-deploy-retrieve/issues/1764)) ([44bd6b9](https://github.com/forcedotcom/source-deploy-retrieve/commit/44bd6b9c763f7d151979be24630ecc42cd53ed5f))
  * **deps:** bump fast-xml-parser from 5.7.2 to 5.7.3 ([#1767](https://github.com/forcedotcom/source-deploy-retrieve/issues/1767)) ([4b3ee26](https://github.com/forcedotcom/source-deploy-retrieve/commit/4b3ee2640c58b7e90331e8422a9b8b81729c8684))
  * **deps:** bump fast-uri from 3.0.1 to 3.1.2 ([#1765](https://github.com/forcedotcom/source-deploy-retrieve/issues/1765)) ([34fa851](https://github.com/forcedotcom/source-deploy-retrieve/commit/34fa8515dcb5beda4b79801f5ff3ff8426ff15fe))

## [5.0.93](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.92...5.0.93) (2026-05-10)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.29.0 to 8.29.1 ([#2235](https://github.com/jayree/sfdx-plugin-manifest/issues/2235)) ([0987002](https://github.com/jayree/sfdx-plugin-manifest/commit/09870026b40616eaa8abf7fa5eb5fdedf7b54364))
  * **deps:** bump fast-uri from 3.0.6 to 3.1.2 in /examples ([a5ae777](https://github.com/forcedotcom/sfdx-core/commit/a5ae777781e72dedfc37f33a523ba7b73da15eed))

## [5.0.92](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.91...5.0.92) (2026-05-10)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.13 to 12.2.16 ([#2236](https://github.com/jayree/sfdx-plugin-manifest/issues/2236)) ([8014033](https://github.com/jayree/sfdx-plugin-manifest/commit/80140338ef6245afeb7d052596ab0894bffaa592))
  * **deps:** bump fast-uri from 3.1.0 to 3.1.2 ([e82c187](https://github.com/salesforcecli/sf-plugins-core/commit/e82c1872c3b9ddd02cc1372840d3cd51609ee800))
  * **deps:** bump @oclif/core from 4.11.0 to 4.11.2 ([a9882fd](https://github.com/salesforcecli/sf-plugins-core/commit/a9882fdf48e0f747adf9956e1eafe80d1a4ab89e))
  * **deps:** bump @oclif/table from 0.5.6 to 0.5.7 ([86f772a](https://github.com/salesforcecli/sf-plugins-core/commit/86f772a3ef134a63c3beba47282ed906da6e0d72))

## [5.0.91](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.90...5.0.91) (2026-05-08)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.7.2 to 5.7.3 ([#2231](https://github.com/jayree/sfdx-plugin-manifest/issues/2231)) ([f904332](https://github.com/jayree/sfdx-plugin-manifest/commit/f9043326ec08c75c63aa863aafbca78763465feb))
  *   fix: alwaysCreateTextNode should create text node when attributes are present for self closing node
  *   fix stop node expression when ns prefix is removed (found by [iruizsalinas](https://github.com/iruizsalinas))
  *   update XML Builder to 1.1.7
  *   mark addEntity deprecated

## [5.0.90](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.89...5.0.90) (2026-05-08)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.31 to 1.2.32 ([#2229](https://github.com/jayree/sfdx-plugin-manifest/issues/2229)) ([af8c8d7](https://github.com/jayree/sfdx-plugin-manifest/commit/af8c8d7a4efac2cbcb147c3e106506a914c89e92))
  * **deps:** bump fast-uri from 3.0.1 to 3.1.2 ([#978](https://github.com/jayree/changelog/issues/978)) ([57e02d7](https://github.com/jayree/changelog/commit/57e02d76f6d73733c1669fd5f9b2bdce0d206d84))
  * **deps:** bump fs-extra from 11.3.4 to 11.3.5 ([#975](https://github.com/jayree/changelog/issues/975)) ([ecf4114](https://github.com/jayree/changelog/commit/ecf4114bd390f0d1c87e47298df19c05ce656a99))

## [5.0.89](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.88...5.0.89) (2026-05-08)


### Bug Fixes

* **deps:** bump @oclif/core from 4.11.0 to 4.11.1 ([#2230](https://github.com/jayree/sfdx-plugin-manifest/issues/2230)) ([de59a34](https://github.com/jayree/sfdx-plugin-manifest/commit/de59a342f28a40ae2cbe3de3f778763439e44259))
  * **deps:** bump ip-address from 10.1.0 to 10.2.0 ([e36a6d8](https://github.com/oclif/core/commit/e36a6d8a89f1ffba43610d8e27b7db21b9b5df64))

## [5.0.88](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.87...5.0.88) (2026-05-08)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2228](https://github.com/jayree/sfdx-plugin-manifest/issues/2228)) ([2fa0734](https://github.com/jayree/sfdx-plugin-manifest/commit/2fa07343568ab0a52987af72a94a89aa65e35625))
  * **deps:** bump ip-address from 10.1.0 to 10.2.0 ([#1761](https://github.com/forcedotcom/source-deploy-retrieve/issues/1761)) ([972082f](https://github.com/forcedotcom/source-deploy-retrieve/commit/972082ff7d4bc57d7d7771d3714f8f1f51c0bc07))
  * remove fieldMappingConfigItem child per platform-cli team recommendation ([#1757](https://github.com/forcedotcom/source-deploy-retrieve/issues/1757)) ([aa34adb](https://github.com/forcedotcom/source-deploy-retrieve/commit/aa34adbcf1e38d201c90a7ac867f6fc105053d85))
  * **deps:** bump basic-ftp from 5.3.0 to 5.3.1 ([#1762](https://github.com/forcedotcom/source-deploy-retrieve/issues/1762)) ([19ace28](https://github.com/forcedotcom/source-deploy-retrieve/commit/19ace2893e94aef3086bdb2bc98ce90d1be1325d))

## [5.0.87](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.86...5.0.87) (2026-05-08)


### Bug Fixes

* **deps:** bump fast-uri from 3.1.0 to 3.1.2 ([#2227](https://github.com/jayree/sfdx-plugin-manifest/issues/2227)) ([91b72d2](https://github.com/jayree/sfdx-plugin-manifest/commit/91b72d2cdd355b77d579bf0037d7eaf192ea4842))
  * Fix for https://github.com/fastify/fast-uri/security/advisories/GHSA-q3j6-qgpj-74h6
  * build(deps-dev): bump tsd from 0.32.0 to 0.33.0 by @dependabot[bot] in https://github.com/fastify/fast-uri/pull/148
  * build(deps): bump actions/checkout from 4 to 5 by @dependabot[bot] in https://github.com/fastify/fast-uri/pull/149
  * chore(.npmrc): ignore scripts by @Fdawgs in https://github.com/fastify/fast-uri/pull/150
  * build(deps-dev): remove @fastify/pre-commit by @Fdawgs in https://github.com/fastify/fast-uri/pull/151
  * build(deps): bump actions/setup-node from 4 to 5 by @dependabot[bot] in https://github.com/fastify/fast-uri/pull/152
  * ci(ci): add concurrency config by @Fdawgs in https://github.com/fastify/fast-uri/pull/153
  * build(deps): bump actions/setup-node from 5 to 6 by @dependabot[bot] in https://github.com/fastify/fast-uri/pull/154
  * build(deps): bump actions/checkout from 5 to 6 by @dependabot[bot] in https://github.com/fastify/fast-uri/pull/156
  * chore(license): standardise license notice by @Fdawgs in https://github.com/fastify/fast-uri/pull/159
  * style: remove trailing whitespace by @Fdawgs in https://github.com/fastify/fast-uri/pull/161
  * ci: remove unused github files by @Tony133 in https://github.com/fastify/fast-uri/pull/162
  * chore: update readme by @Tony133 in https://github.com/fastify/fast-uri/pull/164
  * build(deps): bump fastify/workflows/.github/workflows/plugins-ci-package-manager.yml from 5 to 6 by @dependabot[bot] in https://github.com/fastify/fast-uri/pull/165
  * build(deps): bump fastify/workflows/.github/workflows/plugins-ci.yml from 5 to 6 by @dependabot[bot] in https://github.com/fastify/fast-uri/pull/166
  * build(deps-dev): bump neostandard from 0.12.2 to 0.13.0 by @dependabot[bot] in https://github.com/fastify/fast-uri/pull/167
  * ci: add lock-threads workflow by @Fdawgs in https://github.com/fastify/fast-uri/pull/169
  * @Tony133 made their first contribution in https://github.com/fastify/fast-uri/pull/162
  * Fix for https://github.com/fastify/fast-uri/security/advisories/GHSA-v39h-62p7-jpjc
  * Handle malformed fragment decoding as a parse error by @mcollina in https://github.com/fastify/fast-uri/pull/171

## [5.0.86](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.85...5.0.86) (2026-05-08)


### Bug Fixes

* **deps:** bump basic-ftp from 5.3.0 to 5.3.1 ([#2225](https://github.com/jayree/sfdx-plugin-manifest/issues/2225)) ([a75d4fa](https://github.com/jayree/sfdx-plugin-manifest/commit/a75d4fabd8e9dd2a0908649a87a16bd96f020144))
  *   Fixed: Protect against unbounded control response, fixes [https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-rpmf-866q-6p89](https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-rpmf-866q-6p89).
  *   Fixed: Protect against unbounded control response, fixes [https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-rpmf-866q-6p89](https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-rpmf-866q-6p89).

## [5.0.85](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.84...5.0.85) (2026-05-08)


### Bug Fixes

* **deps:** bump fast-xml-builder from 1.1.5 to 1.2.0 ([#2226](https://github.com/jayree/sfdx-plugin-manifest/issues/2226)) ([3e6eb40](https://github.com/jayree/sfdx-plugin-manifest/commit/3e6eb4040569ddf10d1dc083af4fcf71e2313fe3))
  *   Add support for `sanitizeName` option
  *   Support xml-naming for validating and sanitizing tag and attribute names
  *   fix: format output for preserve order when indent by is set to empty string
  *   fix: skip text property for PI tags
  *   improve typings
  *   fix security issues when attribute value contains quotes
  *   fix security issues related to comment
  *   skip comment with null value

## [5.0.84](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.83...5.0.84) (2026-05-07)


### Bug Fixes

* **deps:** bump ip-address from 10.1.0 to 10.2.0 ([#2224](https://github.com/jayree/sfdx-plugin-manifest/issues/2224)) ([3c00767](https://github.com/jayree/sfdx-plugin-manifest/commit/3c007671e5921169d0469c66442f9dc11216e86e))

## [5.0.83](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.82...5.0.83) (2026-05-03)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.30 to 1.2.31 ([#2220](https://github.com/jayree/sfdx-plugin-manifest/issues/2220)) ([ab4e6a8](https://github.com/jayree/sfdx-plugin-manifest/commit/ab4e6a811c0752899a384f2edc58471a1b427864))
  * **deps:** bump marked from 18.0.2 to 18.0.3 ([#971](https://github.com/jayree/changelog/issues/971)) ([39cd352](https://github.com/jayree/changelog/commit/39cd352958fa39e24c5cdde00b095727bab068ce))

## [5.0.82](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.81...5.0.82) (2026-05-03)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.10 to 12.2.13 ([#2221](https://github.com/jayree/sfdx-plugin-manifest/issues/2221)) ([9078a70](https://github.com/jayree/sfdx-plugin-manifest/commit/9078a7079a9e54dc370392d9e4eafb3aba72d000))
  * **deps:** bump @salesforce/core from 8.28.4 to 8.29.0 ([eaaa5cf](https://github.com/salesforcecli/sf-plugins-core/commit/eaaa5cfaf789c94d12ce21cc5c4953658ce00ed2))
  * **deps:** bump @oclif/table from 0.5.5 to 0.5.6 ([b5ded0b](https://github.com/salesforcecli/sf-plugins-core/commit/b5ded0b6357381b44ddc2980f3842f7ff0d90c79))
  * **deps:** bump @oclif/core from 4.10.6 to 4.11.0 ([a7d17db](https://github.com/salesforcecli/sf-plugins-core/commit/a7d17db0dfc98d902b01508a11ab16c0c0743d75))

## [5.0.81](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.80...5.0.81) (2026-05-03)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2218](https://github.com/jayree/sfdx-plugin-manifest/issues/2218)) ([cd4e4b1](https://github.com/jayree/sfdx-plugin-manifest/commit/cd4e4b19706fc89c787d1f68db55770608a1d712))
  * **deps:** bump @salesforce/core from 8.28.4 to 8.29.0 ([#1759](https://github.com/forcedotcom/source-deploy-retrieve/issues/1759)) ([438fc87](https://github.com/forcedotcom/source-deploy-retrieve/commit/438fc875c07d5cf200b21ea80e7941be814ee4c3))

## [5.0.80](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.79...5.0.80) (2026-05-01)


### Bug Fixes

* **deps:** bump @oclif/core from 4.10.6 to 4.11.0 ([#2214](https://github.com/jayree/sfdx-plugin-manifest/issues/2214)) ([0b4e643](https://github.com/jayree/sfdx-plugin-manifest/commit/0b4e6437dc9dea3ffee41eaf9ebd4ee94f2867f3))
  * added basic constraint logic @W-29534184@ ([80000b3](https://github.com/oclif/core/commit/80000b37a929c35079f135465dcd7778bf89ff77))
  * added empty tests for command-level constraints @W-20534184@ ([45aaec7](https://github.com/oclif/core/commit/45aaec72a0f48f1683890c55dbecccbbb79a2743))
  * added inline documentation @W-20534184@ ([3dc8757](https://github.com/oclif/core/commit/3dc8757eeb68f56fc0020fc1418c6dae550cb61f))
  * defined tests and API for command-level constraints @W-20534184@ ([107531c](https://github.com/oclif/core/commit/107531c2f72aafa772746ca05475a7fbd3ae80b6))
  * improved constraint docs @W-20534184@ ([40749c9](https://github.com/oclif/core/commit/40749c92d7571659d1d137ff2a185536b5c131d7))
  * improved test coverage on constraints @W-20534184@ ([c7d570c](https://github.com/oclif/core/commit/c7d570c5b34ed2eba8011a68055cefb578e1f8ec))
  * naive conditions implementation @W-29534184@ ([e4f4082](https://github.com/oclif/core/commit/e4f4082fb1bc836e6deb6b8d9bc49cf767e31429))
  * integrated feedback from code review @W-20534184@ ([8d8a92d](https://github.com/oclif/core/commit/8d8a92d79022e63d24a5a214732198b7ad725221))

## [5.0.79](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.78...5.0.79) (2026-05-01)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2216](https://github.com/jayree/sfdx-plugin-manifest/issues/2216)) ([4c2d865](https://github.com/jayree/sfdx-plugin-manifest/commit/4c2d865da167ea65298561c1f1e80a95e23bc01d))
  * @W-22143475 - Add AiTestingDefinition to metadata registry ([#1748](https://github.com/forcedotcom/source-deploy-retrieve/issues/1748)) ([73586e0](https://github.com/forcedotcom/source-deploy-retrieve/commit/73586e0f3df233be92c8e9373dc89339a41bc4e5))
  * rename WebApplicationResource to UIBundleResource in deploy messages and tests ([#1751](https://github.com/forcedotcom/source-deploy-retrieve/issues/1751)) ([4a2f72c](https://github.com/forcedotcom/source-deploy-retrieve/commit/4a2f72c4796ac3c2476105e92abfb1b558a52dbe))

## [5.0.78](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.77...5.0.78) (2026-05-01)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.37.5 to 1.37.6 ([#2217](https://github.com/jayree/sfdx-plugin-manifest/issues/2217)) ([c7c136b](https://github.com/jayree/sfdx-plugin-manifest/commit/c7c136b39b91492f2ad3cd4761ff436fd7bb3cd6))
  * checkout surface silent rejections in batchAllSettled ([#2306](https://github.com/isomorphic-git/isomorphic-git/issues/2306)) ([acb2dcd](https://github.com/isomorphic-git/isomorphic-git/commit/acb2dcd0dfc3193992ad97f0b310f2b51570a8da))

## [5.0.77](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.76...5.0.77) (2026-05-01)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.28.4 to 8.29.0 ([#2215](https://github.com/jayree/sfdx-plugin-manifest/issues/2215)) ([c642df6](https://github.com/jayree/sfdx-plugin-manifest/commit/c642df6f4b1c05508889ad14459fff867af8aaa6))
  * update settings live doc ([#1282](https://github.com/forcedotcom/sfdx-core/issues/1282)) ([be77e82](https://github.com/forcedotcom/sfdx-core/commit/be77e82070a69fcd251814f717b00515d017a45f))

## [5.0.76](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.75...5.0.76) (2026-05-01)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.6 to 12.2.10 ([#2213](https://github.com/jayree/sfdx-plugin-manifest/issues/2213)) ([1360b7a](https://github.com/jayree/sfdx-plugin-manifest/commit/1360b7a2fea8268246813fb10948c30e89077b31))
  * unblocked compilation failures for @W-22163225@ ([1a2a8a7](https://github.com/salesforcecli/sf-plugins-core/commit/1a2a8a75ad5f8cf0624a190d92b4866f2a340848))
  * updated [@inquirer](https://github.com/inquirer) dependencies to resolve failing XNUTs @W-22163225@ ([9753fbe](https://github.com/salesforcecli/sf-plugins-core/commit/9753fbe338bfc6e2c2098f2e1d3e8a9eb34d6efc))
  * updated internal deps @W-22163225@ ([40219de](https://github.com/salesforcecli/sf-plugins-core/commit/40219de40bcec73bb87ebd94e9a092b7f78a2ea7))
  * **deps:** bump lodash from 4.17.21 to 4.18.1 ([b52543d](https://github.com/salesforcecli/sf-plugins-core/commit/b52543d7b0a1dd6eb3f342bd3d339e42bfe62403))
  * **deps:** bump flatted from 3.2.7 to 3.4.2 ([29264cc](https://github.com/salesforcecli/sf-plugins-core/commit/29264cc42fa247974fb5c211fa38751ae8e34f14))
  * updated to new @oclif/table @W-22163225@ ([f4facb5](https://github.com/salesforcecli/sf-plugins-core/commit/f4facb555369166312ca3f96da0305ba89cdcca5))

## [5.0.75](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.74...5.0.75) (2026-04-26)


### Bug Fixes

* **deps:** bump @oclif/core from 4.10.5 to 4.10.6 ([#2205](https://github.com/jayree/sfdx-plugin-manifest/issues/2205)) ([c7310ca](https://github.com/jayree/sfdx-plugin-manifest/commit/c7310ca20384bc077656d9d9700bf2847e7a81f7))
  * **deps:** bump postcss from 8.4.31 to 8.5.10 ([9b29ad4](https://github.com/oclif/core/commit/9b29ad4aa919ec483b47b3f7086c3ee5a75848b3))

## [5.0.74](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.73...5.0.74) (2026-04-26)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.29 to 1.2.30 ([#2208](https://github.com/jayree/sfdx-plugin-manifest/issues/2208)) ([bbceb4b](https://github.com/jayree/sfdx-plugin-manifest/commit/bbceb4b90c6ac5be3aa0526fe62488bea7d6d2e0))
  * **deps:** bump marked from 18.0.0 to 18.0.2 ([#963](https://github.com/jayree/changelog/issues/963)) ([b5d3594](https://github.com/jayree/changelog/commit/b5d35942edd74a0d93588cb9349a54d3e52f4699))

## [5.0.73](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.72...5.0.73) (2026-04-26)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2211](https://github.com/jayree/sfdx-plugin-manifest/issues/2211)) ([a26f79b](https://github.com/jayree/sfdx-plugin-manifest/commit/a26f79b2a771a8c60423a963813c1750d0b60dc2))
  * add AiSurface and AiResponseFormat metadata types ([#1749](https://github.com/forcedotcom/source-deploy-retrieve/issues/1749)) ([32f2d79](https://github.com/forcedotcom/source-deploy-retrieve/commit/32f2d79a05a0b5bfe0027f5d9f3cde4711172b8b))
  * @W-22168765: [CODA-MDAPI] Enable CLI for PolicyRuleDefinition and PolicyRuleDefinitionSet ([#1747](https://github.com/forcedotcom/source-deploy-retrieve/issues/1747)) ([95b7297](https://github.com/forcedotcom/source-deploy-retrieve/commit/95b72973f9af77bf45410b86198a095d10b282d2))
  * **deps:** bump fast-xml-parser from 5.5.11 to 5.7.2 ([#1755](https://github.com/forcedotcom/source-deploy-retrieve/issues/1755)) ([f592fa5](https://github.com/forcedotcom/source-deploy-retrieve/commit/f592fa5d2aa76aeb6b48a3a57685328f3e6663e9))
  * **deps:** bump @salesforce/core from 8.28.3 to 8.28.4 ([#1754](https://github.com/forcedotcom/source-deploy-retrieve/issues/1754)) ([2b47ae6](https://github.com/forcedotcom/source-deploy-retrieve/commit/2b47ae6e89872406e03ca386b51d1e71f7f282b9))
  * singularly encode @W-22199494@ ([#1752](https://github.com/forcedotcom/source-deploy-retrieve/issues/1752)) ([c1a7f44](https://github.com/forcedotcom/source-deploy-retrieve/commit/c1a7f445d9e59270ed8d87d1d0601dc4ec807e3e))

## [5.0.72](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.71...5.0.72) (2026-04-19)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.8.12 to 7.8.14 ([#2194](https://github.com/jayree/sfdx-plugin-manifest/issues/2194)) ([2aaeb90](https://github.com/jayree/sfdx-plugin-manifest/commit/2aaeb90ee29b03828ff5c9129e670e3897b7dc0f))
  * exclude UIBundle from source tracking polling ([ddbcb9c](https://github.com/forcedotcom/source-tracking/commit/ddbcb9ce96e4611d82ee50adbcfc955ba6349143))
  * **deps:** bump basic-ftp from 5.0.5 to 5.3.0 ([4891294](https://github.com/forcedotcom/source-tracking/commit/489129409001d07c9d2947ccb5d9129cb9335069))

## [5.0.71](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.70...5.0.71) (2026-04-19)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2196](https://github.com/jayree/sfdx-plugin-manifest/issues/2196)) ([0d50cb0](https://github.com/jayree/sfdx-plugin-manifest/commit/0d50cb0b972175a764a3ce1163e94f38e2da61bc))
  * **deps:** bump basic-ftp from 5.2.2 to 5.3.0 ([#1742](https://github.com/forcedotcom/source-deploy-retrieve/issues/1742)) ([891bc3f](https://github.com/forcedotcom/source-deploy-retrieve/commit/891bc3fc9f9308f0c3936d3fe1be93487bd3d657))

## [5.0.70](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.69...5.0.70) (2026-04-19)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.5.12 to 5.7.1 ([#2200](https://github.com/jayree/sfdx-plugin-manifest/issues/2200)) ([d0bc5da](https://github.com/jayree/sfdx-plugin-manifest/commit/d0bc5da35182ab937f772ff880dbf21d75765bc3))

## [5.0.69](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.68...5.0.69) (2026-04-19)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.28 to 1.2.29 ([#2198](https://github.com/jayree/sfdx-plugin-manifest/issues/2198)) ([1fdfe1f](https://github.com/jayree/sfdx-plugin-manifest/commit/1fdfe1fa836f6e8dd9f8dd6fcf05184dd9a1fbf1))
  * **deps:** bump marked from 17.0.5 to 18.0.0 ([#951](https://github.com/jayree/changelog/issues/951)) ([cae2356](https://github.com/jayree/changelog/commit/cae23567515da1fc7d0d81e65671b81e2756b98e))

## [5.0.68](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.67...5.0.68) (2026-04-17)


### Bug Fixes

* **deps:** bump basic-ftp from 5.2.2 to 5.3.0 ([#2193](https://github.com/jayree/sfdx-plugin-manifest/issues/2193)) ([ddb4cee](https://github.com/jayree/sfdx-plugin-manifest/commit/ddb4ceec059b919b6725197c18607c4d7dc4dc7e))
  *   Changed: Introduced an upper bound for total bytes of directory listing, fixes [https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-rp42-5vxx-qpwr](https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-rp42-5vxx-qpwr).
  *   Added: Option to increase the upper bound for total bytes of directory listing in Client constructor.
  *   Changed: Introduced an upper bound for total bytes of directory listing, fixes [https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-rp42-5vxx-qpwr](https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-rp42-5vxx-qpwr).
  *   Added: Option to increase the upper bound for total bytes of directory listing in Client constructor.

## [5.0.67](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.66...5.0.67) (2026-04-13)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.5.11 to 5.5.12 ([#2192](https://github.com/jayree/sfdx-plugin-manifest/issues/2192)) ([8fb7b1c](https://github.com/jayree/sfdx-plugin-manifest/commit/8fb7b1c4cbd5d977b9cb8e7d6ba0eecd060ae960))

## [5.0.66](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.65...5.0.66) (2026-04-12)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.8.10 to 7.8.12 ([#2190](https://github.com/jayree/sfdx-plugin-manifest/issues/2190)) ([d7f1466](https://github.com/jayree/sfdx-plugin-manifest/commit/d7f146689396584120f0bff0476b67e882d519ea))
  * **perf:** optimize populateTypesAndNames component deduplication W-21991374 ([#849](https://github.com/forcedotcom/source-tracking/issues/849)) ([e7b0ee4](https://github.com/forcedotcom/source-tracking/commit/e7b0ee402a939b30416ec6566efa13902b22ff2a))
  * **deps:** bump lodash from 4.17.23 to 4.18.1 ([3d32926](https://github.com/forcedotcom/source-tracking/commit/3d3292659d71051b415a239f04e9484155e0e822))

## [5.0.65](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.64...5.0.65) (2026-04-12)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2189](https://github.com/jayree/sfdx-plugin-manifest/issues/2189)) ([de02c15](https://github.com/jayree/sfdx-plugin-manifest/commit/de02c15d0c0284ce91b0891dc65f62e6151bf45c))
  * proper directory ignoring W-21988477 ([#1737](https://github.com/forcedotcom/source-deploy-retrieve/issues/1737)) ([3ff0812](https://github.com/forcedotcom/source-deploy-retrieve/commit/3ff08122d4714a6ea259adb1f4e7e49f71682b8d)), closes [#1741](https://github.com/forcedotcom/source-deploy-retrieve/issues/1741)
  * **deps:** bump fast-xml-parser from 5.5.9 to 5.5.11 ([#1739](https://github.com/forcedotcom/source-deploy-retrieve/issues/1739)) ([df5313d](https://github.com/forcedotcom/source-deploy-retrieve/commit/df5313d8d50fe12cc2fb2cb27dfaa83785dc17aa))
  * **deps:** bump minimatch from 9.0.7 to 9.0.9 ([#1722](https://github.com/forcedotcom/source-deploy-retrieve/issues/1722)) ([8686f26](https://github.com/forcedotcom/source-deploy-retrieve/commit/8686f261d42d8f5b12e70249fc08c1e903ed927f))

## [5.0.64](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.63...5.0.64) (2026-04-12)


### Bug Fixes

* proper directory ignoring ([afd5846](https://github.com/jayree/sfdx-plugin-manifest/commit/afd584645eb1580230cd5251c2a3e5201f823759))

## [5.0.63](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.62...5.0.63) (2026-04-11)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.8.9 to 7.8.10 ([#2180](https://github.com/jayree/sfdx-plugin-manifest/issues/2180)) ([4a83a17](https://github.com/jayree/sfdx-plugin-manifest/commit/4a83a175dfa03ca04693a413c12d4a48f545b7ce))
  * **perf:** stl remote indexing, no node_modules in local tracking W-21986538 ([#847](https://github.com/forcedotcom/source-tracking/issues/847)) ([7bf1d7a](https://github.com/forcedotcom/source-tracking/commit/7bf1d7a7ae414026ef5b460f9e0b5f9aa080e42d))

## [5.0.62](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.61...5.0.62) (2026-04-11)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2182](https://github.com/jayree/sfdx-plugin-manifest/issues/2182)) ([0fe930e](https://github.com/jayree/sfdx-plugin-manifest/commit/0fe930e0e998c80eeb05e048f85d795fad06fbd0))
  * **deps:** bump basic-ftp from 5.2.0 to 5.2.1 ([#1733](https://github.com/forcedotcom/source-deploy-retrieve/issues/1733)) ([7b04e76](https://github.com/forcedotcom/source-deploy-retrieve/commit/7b04e760eee4c12dd6a493b90abd893f110e9876))
  * **deps:** bump basic-ftp from 5.2.1 to 5.2.2 ([#1735](https://github.com/forcedotcom/source-deploy-retrieve/issues/1735)) ([3c57c5c](https://github.com/forcedotcom/source-deploy-retrieve/commit/3c57c5c49789858152da7aef5779b877c1c3e75b))

## [5.0.61](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.60...5.0.61) (2026-04-11)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.5.10 to 5.5.11 ([#2181](https://github.com/jayree/sfdx-plugin-manifest/issues/2181)) ([4038407](https://github.com/jayree/sfdx-plugin-manifest/commit/4038407129d952a8c1418b68b11c07a8c3d5e0a6))
  *   Performance Improvement
  *   integrate ExpressionSet for stopNodes

## [5.0.60](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.59...5.0.60) (2026-04-11)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.37.4 to 1.37.5 ([#2185](https://github.com/jayree/sfdx-plugin-manifest/issues/2185)) ([c2758de](https://github.com/jayree/sfdx-plugin-manifest/commit/c2758de7f4561222b038ee7cb4174112702e0884))
  * reduce pack verification memory use on Node ([#2299](https://github.com/isomorphic-git/isomorphic-git/issues/2299)) ([846a9f9](https://github.com/isomorphic-git/isomorphic-git/commit/846a9f9e7e6ad5e54ee3c38f90c780db5bb178e3))

## [5.0.59](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.58...5.0.59) (2026-04-10)


### Bug Fixes

* **deps:** bump basic-ftp from 5.2.1 to 5.2.2 ([#2177](https://github.com/jayree/sfdx-plugin-manifest/issues/2177)) ([a3b376b](https://github.com/jayree/sfdx-plugin-manifest/commit/a3b376b7c6a7776e900344f4d065efc5f1d7d860))
  *   Fixed: Improve control character rejection, fixes [https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-6v7q-wjvx-w8wg](https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-6v7q-wjvx-w8wg).
  *   Fixed: Improve control character rejection, fixes [https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-6v7q-wjvx-w8wg](https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-6v7q-wjvx-w8wg).

## [5.0.58](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.57...5.0.58) (2026-04-08)


### Bug Fixes

* **deps:** bump basic-ftp from 5.2.0 to 5.2.1 ([#2176](https://github.com/jayree/sfdx-plugin-manifest/issues/2176)) ([ac0ea2f](https://github.com/jayree/sfdx-plugin-manifest/commit/ac0ea2fb46be7e389aca185ae6e667dabcbbc3f6))
  *   Fixed: Reject control character injection attempts using paths. See [https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-chqc-8p9q-pq6q](https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-chqc-8p9q-pq6q).
  *   Fixed: Reject control character injection attempts using paths. See [https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-chqc-8p9q-pq6q](https://github.com/patrickjuchli/basic-ftp/security/advisories/GHSA-chqc-8p9q-pq6q).

## [5.0.57](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.56...5.0.57) (2026-04-05)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.5.9 to 5.5.10 ([#2173](https://github.com/jayree/sfdx-plugin-manifest/issues/2173)) ([601f8aa](https://github.com/jayree/sfdx-plugin-manifest/commit/601f8aa07ee78f1a2c6522607142e815d93510e6))

## [5.0.56](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.55...5.0.56) (2026-04-05)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2172](https://github.com/jayree/sfdx-plugin-manifest/issues/2172)) ([3a3b76a](https://github.com/jayree/sfdx-plugin-manifest/commit/3a3b76a807651c9927af5cff5b316f0dc13482dd))
  * **deps:** bump lodash from 4.17.23 to 4.18.1 ([#1732](https://github.com/forcedotcom/source-deploy-retrieve/issues/1732)) ([3f9bda2](https://github.com/forcedotcom/source-deploy-retrieve/commit/3f9bda2d860649789802bae682f83654c726fc2d))

## [5.0.55](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.54...5.0.55) (2026-04-05)


### Bug Fixes

* **deps:** bump @oclif/core from 4.10.3 to 4.10.5 ([#2170](https://github.com/jayree/sfdx-plugin-manifest/issues/2170)) ([a0e6dce](https://github.com/jayree/sfdx-plugin-manifest/commit/a0e6dce0dbf8df04bbd70d11df2e72e0ba24efed))
  * **deps:** bump lodash from 4.17.21 to 4.18.1 ([7db542d](https://github.com/oclif/core/commit/7db542db6998c5207f832f9119be152192dff110))
  * **deps:** bump minimatch from 10.2.4 to 10.2.5 ([45ff39a](https://github.com/oclif/core/commit/45ff39afb97090296c2dbfb8f087ddcf0aed810f))

## [5.0.54](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.53...5.0.54) (2026-04-02)


### Bug Fixes

* **deps:** bump lodash from 4.17.23 to 4.18.1 ([#2169](https://github.com/jayree/sfdx-plugin-manifest/issues/2169)) ([fb335a7](https://github.com/jayree/sfdx-plugin-manifest/commit/fb335a70ffed3e6b01dc91c5e6ee8f8e74399b53))
  *   `lodash`: [https://github.com/lodash/lodash/compare/4.18.0-npm...4.18.1-npm](https://github.com/lodash/lodash/compare/4.18.0-npm...4.18.1-npm)
  *   `lodash-es`: [https://github.com/lodash/lodash/compare/4.18.0-es...4.18.1-es](https://github.com/lodash/lodash/compare/4.18.0-es...4.18.1-es)
  *   `lodash-amd`: [https://github.com/lodash/lodash/compare/4.18.0-amd...4.18.1-amd](https://github.com/lodash/lodash/compare/4.18.0-amd...4.18.1-amd)
  *   `lodash.template`[https://github.com/lodash/lodash/compare/4.18.0-npm-packages...4.18.1-npm-packages](https://github.com/lodash/lodash/compare/4.18.0-npm-packages...4.18.1-npm-packages)

## [5.0.53](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.52...5.0.53) (2026-04-02)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.8.7 to 7.8.9 ([#2165](https://github.com/jayree/sfdx-plugin-manifest/issues/2165)) ([1dbe392](https://github.com/jayree/sfdx-plugin-manifest/commit/1dbe392c59abcf055a4c9c2888bc17da7bfe6330))
  * bump sdr ([44218b4](https://github.com/forcedotcom/source-tracking/commit/44218b42b2823760f8a435fa736f9ec1dada0430))
  * **deps:** bump yaml from 2.8.1 to 2.8.3 ([20ba771](https://github.com/forcedotcom/source-tracking/commit/20ba7712812f5a6cfa9b977bb50a31e635cef313))

## [5.0.52](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.51...5.0.52) (2026-04-02)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.27.1 to 8.28.1 ([#2167](https://github.com/jayree/sfdx-plugin-manifest/issues/2167)) ([adf6e1a](https://github.com/jayree/sfdx-plugin-manifest/commit/adf6e1a93f368b66046d84a093de45f12069fc57))
  * **schema:** add defaultLWCLanguage property to sfdx-project.json schema ([39aecce](https://github.com/forcedotcom/sfdx-core/commit/39aeccebdacb92dd8719f38e2f1af01050ba6cbf)), closes [#758](https://github.com/forcedotcom/sfdx-core/issues/758)
  * rename defaultLWCLanguage to defaultLwcLanguage @W-21523324@ ([cb1fede](https://github.com/forcedotcom/sfdx-core/commit/cb1fede2f0022cec98ec39ad1c18999812cd60b1)), closes [#758](https://github.com/forcedotcom/sfdx-core/issues/758)
  * update edition schema-W-21773402 ([#1271](https://github.com/forcedotcom/sfdx-core/issues/1271)) ([3361202](https://github.com/forcedotcom/sfdx-core/commit/336120257db584ea87a601eb9cbf9b47ddc7fb50))

## [5.0.51](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.50...5.0.51) (2026-04-02)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2166](https://github.com/jayree/sfdx-plugin-manifest/issues/2166)) ([d9620ce](https://github.com/jayree/sfdx-plugin-manifest/commit/d9620ce67f0a45416a9c4d470ffebdc64c4ccfb4))
  * add ExtlClntAppOauthSecuritySettings metadata support ([#1726](https://github.com/forcedotcom/source-deploy-retrieve/issues/1726)) ([c2670ad](https://github.com/forcedotcom/source-deploy-retrieve/commit/c2670ad1f3313e342b7c749fc31aef8d471df3ac))
  * @W-21674925: refactor: rename WebApplication on-disk directory from webapplications to uiBundles  ([#1728](https://github.com/forcedotcom/source-deploy-retrieve/issues/1728)) ([21fb55a](https://github.com/forcedotcom/source-deploy-retrieve/commit/21fb55ab6f67093e1179a7baca94256ccfbefb5b))

## [5.0.50](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.49...5.0.50) (2026-04-02)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.27 to 1.2.28 ([#2168](https://github.com/jayree/sfdx-plugin-manifest/issues/2168)) ([0fbdf51](https://github.com/jayree/sfdx-plugin-manifest/commit/0fbdf51e33f751db623f21661343cd3a83d3563a))
  * **deps:** bump marked from 17.0.4 to 17.0.5 ([#941](https://github.com/jayree/changelog/issues/941)) ([dd27147](https://github.com/jayree/changelog/commit/dd2714721b3e05cd4aa061fa0ca73165a9eb500d))

## [5.0.49](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.48...5.0.49) (2026-03-29)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.8.6 to 7.8.7 ([#2164](https://github.com/jayree/sfdx-plugin-manifest/issues/2164)) ([0a2300c](https://github.com/jayree/sfdx-plugin-manifest/commit/0a2300cc94222dd834db6a9ce8530614a6b238ae))

## [5.0.48](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.47...5.0.48) (2026-03-29)


### Bug Fixes

* **deps:** bump @oclif/core from 4.10.2 to 4.10.3 ([#2163](https://github.com/jayree/sfdx-plugin-manifest/issues/2163)) ([6c749a2](https://github.com/jayree/sfdx-plugin-manifest/commit/6c749a2f08c5f59c385bdc357e710df3fc12df58))
  * proper WSL handling @W-18398048@ ([ce37266](https://github.com/oclif/core/commit/ce372668081fb242830c1b7a45f2a1727ec95158))

## [5.0.47](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.46...5.0.47) (2026-03-29)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2160](https://github.com/jayree/sfdx-plugin-manifest/issues/2160)) ([1ed0d5b](https://github.com/jayree/sfdx-plugin-manifest/commit/1ed0d5bf3b29f24036de06f46d216d2e7f7781e8))
  * **deps:** bump minimatch from 9.0.5 to 9.0.7 ([#1694](https://github.com/forcedotcom/source-deploy-retrieve/issues/1694)) ([205699e](https://github.com/forcedotcom/source-deploy-retrieve/commit/205699eda79171edc0df33fd07736cf2831f4510))
  * **deps:** bump proxy-agent from 6.4.0 to 6.5.0 ([#1465](https://github.com/forcedotcom/source-deploy-retrieve/issues/1465)) ([cd7f8ed](https://github.com/forcedotcom/source-deploy-retrieve/commit/cd7f8ed1583720e474852dc2062b92e5d8d3f38b))
  * **deps:** bump lodash from 4.17.21 to 4.17.23 ([#1674](https://github.com/forcedotcom/source-deploy-retrieve/issues/1674)) ([da4b78f](https://github.com/forcedotcom/source-deploy-retrieve/commit/da4b78f7e0de2faa03ecef77026b7cc36f09c851))
  * **deps:** bump fast-xml-parser from 5.5.7 to 5.5.9 ([#1723](https://github.com/forcedotcom/source-deploy-retrieve/issues/1723)) ([e273241](https://github.com/forcedotcom/source-deploy-retrieve/commit/e273241ae12b31f69fb19f01ebbc0d93a9d3dc79))
  * **deps:** bump yaml from 2.8.1 to 2.8.3 ([#1718](https://github.com/forcedotcom/source-deploy-retrieve/issues/1718)) ([87295ae](https://github.com/forcedotcom/source-deploy-retrieve/commit/87295ae42fa2d0c974cc8d9a3f8f1d07587db07e))
  * **deps:** bump basic-ftp from 5.0.3 to 5.2.0 ([#1691](https://github.com/forcedotcom/source-deploy-retrieve/issues/1691)) ([f514cb8](https://github.com/forcedotcom/source-deploy-retrieve/commit/f514cb8de55d30e28297f461097d997543f55ea3))

## [5.0.46](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.45...5.0.46) (2026-03-29)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.2.5 to 3.2.6 ([#2159](https://github.com/jayree/sfdx-plugin-manifest/issues/2159)) ([e0158c0](https://github.com/jayree/sfdx-plugin-manifest/commit/e0158c0b58668aa5ddc23b38d5ec48fd2e53f480))
  * **deps:** bump flatted from 3.2.2 to 3.4.2 ([21c6ae3](https://github.com/forcedotcom/kit/commit/21c6ae331d88e8a6a53d8250c9a61109254a9b86))

## [5.0.45](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.44...5.0.45) (2026-03-27)


### Bug Fixes

* **deps:** bump yaml from 2.8.2 to 2.8.3 ([#2156](https://github.com/jayree/sfdx-plugin-manifest/issues/2156)) ([dbbc6d7](https://github.com/jayree/sfdx-plugin-manifest/commit/dbbc6d72314e8df70f8801b117b7f8e2a5f7b611))
  *   Add `trailingComma` ToString option for multiline flow formatting ([#670](https://redirect.github.com/eemeli/yaml/issues/670))
  *   Catch stack overflow during node composition (1e84ebb)

## [5.0.44](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.43...5.0.44) (2026-03-24)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.5.8 to 5.5.9 ([#2153](https://github.com/jayree/sfdx-plugin-manifest/issues/2153)) ([2c566fa](https://github.com/jayree/sfdx-plugin-manifest/commit/2c566fa06c27e89b06a3ba83226da28b9fceb5a8))

## [5.0.43](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.42...5.0.43) (2026-03-24)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.2.4 to 3.2.5 ([#2154](https://github.com/jayree/sfdx-plugin-manifest/issues/2154)) ([d35e40e](https://github.com/jayree/sfdx-plugin-manifest/commit/d35e40e9d2dc5f82f2840c1d7f6597d956a9c5fe))
  * **deps:** bump cross-spawn from 7.0.3 to 7.0.6 ([0914d4f](https://github.com/forcedotcom/kit/commit/0914d4f1481ff94ccaaaef9615428b11d7ec85ae))

## [5.0.42](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.41...5.0.42) (2026-03-22)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2151](https://github.com/jayree/sfdx-plugin-manifest/issues/2151)) ([7d72bac](https://github.com/jayree/sfdx-plugin-manifest/commit/7d72bac8dbf7c545a1f225bcbb022bf80ceafc50))

## [5.0.41](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.40...5.0.41) (2026-03-22)


### Bug Fixes

* **deps:** bump @oclif/core from 4.10.0 to 4.10.2 ([#2147](https://github.com/jayree/sfdx-plugin-manifest/issues/2147)) ([ec8a522](https://github.com/jayree/sfdx-plugin-manifest/commit/ec8a522ae6514c4aebe1cf59255dbeb24d5c95d1))
  * refresh yarn.lock ([745f56e](https://github.com/oclif/core/commit/745f56ebea25382c6006ba68a9846d0c44f57da8))
  * **deps:** bump flatted from 3.3.2 to 3.4.2 ([64f4b92](https://github.com/oclif/core/commit/64f4b92a797041a2194c4e29d061e4a399e783f1))

## [5.0.40](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.39...5.0.40) (2026-03-20)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2141](https://github.com/jayree/sfdx-plugin-manifest/issues/2141)) ([c84e089](https://github.com/jayree/sfdx-plugin-manifest/commit/c84e08946eb548e8f4fece64f8d06c2631269b14))
  * remove the prevention of the root-relative asset references ([#1708](https://github.com/forcedotcom/source-deploy-retrieve/issues/1708)) ([c196a8f](https://github.com/forcedotcom/source-deploy-retrieve/commit/c196a8f21161661255b6505090ef9558ffa9f357))
  * **deps:** bump flatted from 3.2.7 to 3.4.2 ([#1712](https://github.com/forcedotcom/source-deploy-retrieve/issues/1712)) ([bd2e758](https://github.com/forcedotcom/source-deploy-retrieve/commit/bd2e7580e57339615e13aa40899e626f5b604330))

## [5.0.39](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.38...5.0.39) (2026-03-20)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.27.0 to 8.27.1 ([#2142](https://github.com/jayree/sfdx-plugin-manifest/issues/2142)) ([8b7944c](https://github.com/jayree/sfdx-plugin-manifest/commit/8b7944c7bbe87d6ae75905b4119f47f7e6699b90))
  * password complexity 4 behavior matches documentation @W-21055675@ ([#1268](https://github.com/forcedotcom/sfdx-core/issues/1268)) ([c90db97](https://github.com/forcedotcom/sfdx-core/commit/c90db9774f3eea56f73b68c7275e514ae5be76ff))

## [5.0.38](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.37...5.0.38) (2026-03-20)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.5.7 to 5.5.8 ([#2144](https://github.com/jayree/sfdx-plugin-manifest/issues/2144)) ([3515eef](https://github.com/jayree/sfdx-plugin-manifest/commit/3515eef933f1edbb79e23de4de64c8ea1fb0d96f))
  *   pass read only matcher in callback

## [5.0.37](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.36...5.0.37) (2026-03-20)


### Bug Fixes

* **deps:** bump flatted from 3.3.3 to 3.4.2 ([#2138](https://github.com/jayree/sfdx-plugin-manifest/issues/2138)) ([c216939](https://github.com/jayree/sfdx-plugin-manifest/commit/c21693994a722887f7ba989dc531f93fd06168c5))

## [5.0.36](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.35...5.0.36) (2026-03-20)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.26 to 1.2.27 ([#2143](https://github.com/jayree/sfdx-plugin-manifest/issues/2143)) ([8a7ca4a](https://github.com/jayree/sfdx-plugin-manifest/commit/8a7ca4afe1395d50a055506db5439f312370ccd9))
  * **deps:** bump flatted from 3.2.7 to 3.4.2 ([#933](https://github.com/jayree/changelog/issues/933)) ([f4828d4](https://github.com/jayree/changelog/commit/f4828d44fc98d9fd6a7f3e887ebbd9389cef449a))

## [5.0.35](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.34...5.0.35) (2026-03-20)


### Bug Fixes

* **deps:** bump @oclif/core from 4.9.0 to 4.10.0 ([#2139](https://github.com/jayree/sfdx-plugin-manifest/issues/2139)) ([7537dec](https://github.com/jayree/sfdx-plugin-manifest/commit/7537decb21b361b3262dd1b86dd357ea3a1eb42b))
  * add ArgDefinition overloads for variadic arg return types ([6fea593](https://github.com/oclif/core/commit/6fea59323826764cd945dc6c9d5f4bf5de49c660))
  * add definition-time validation for variadic arg constraints ([20d2543](https://github.com/oclif/core/commit/20d2543221f756cda11d3d039614b2484bd26734))
  * add multiple property to ArgProps interface ([fb76263](https://github.com/oclif/core/commit/fb762633f7d47e4c8dc31922e67e887788e470bb))
  * allow array of default values for varargs ([da42b29](https://github.com/oclif/core/commit/da42b292ff0d6a8c00b25562dbcd40db3a0199db))
  * implement variadic arg parsing with shift/pop algorithm ([eba40b5](https://github.com/oclif/core/commit/eba40b5150c5afb507bb37e4915f69c12075ba05))
  * show ... suffix for variadic args in help text ([fc53652](https://github.com/oclif/core/commit/fc536527659295a67365da38f097799af5a9dee1))
  * include multiple property in cached arg metadata ([32b4bb7](https://github.com/oclif/core/commit/32b4bb7a72daf9eb6ff632afcb8632bcc540c266))
  * provide clearer messages on invalid variadic args ([454ae3d](https://github.com/oclif/core/commit/454ae3d812c976d46cd619c869e6679003270daf))

## [5.0.34](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.33...5.0.34) (2026-03-20)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.5.6 to 5.5.7 ([#2137](https://github.com/jayree/sfdx-plugin-manifest/issues/2137)) ([0325d3e](https://github.com/jayree/sfdx-plugin-manifest/commit/0325d3e831c373b09a5548df9e7ca7c9c6f050d5))
  *   fix: entity expansion limits
  *   update strnum package to 2.2.0

## [5.0.33](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.32...5.0.33) (2026-03-18)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.5.5 to 5.5.6 ([#2136](https://github.com/jayree/sfdx-plugin-manifest/issues/2136)) ([b87a423](https://github.com/jayree/sfdx-plugin-manifest/commit/b87a4235f43c948ff1d943dce45fab660385e0c3))

## [5.0.32](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.31...5.0.32) (2026-03-14)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.5.4 to 5.5.5 ([#2132](https://github.com/jayree/sfdx-plugin-manifest/issues/2132)) ([e227f7f](https://github.com/jayree/sfdx-plugin-manifest/commit/e227f7f371e8874f9d3a39d4c8c8f2195635bd59))

## [5.0.31](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.30...5.0.31) (2026-03-13)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.8.5 to 7.8.6 ([#2131](https://github.com/jayree/sfdx-plugin-manifest/issues/2131)) ([2415526](https://github.com/jayree/sfdx-plugin-manifest/commit/2415526627ecf8e87fa85843ef560579c5cfe6bd))
  * **deps:** bump fast-xml-parser from 5.3.4 to 5.3.8 ([2a16b78](https://github.com/forcedotcom/source-tracking/commit/2a16b7809f328349fbedabc026498b60f0a649a5))

## [5.0.30](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.29...5.0.30) (2026-03-13)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.37.2 to 1.37.3 ([#2129](https://github.com/jayree/sfdx-plugin-manifest/issues/2129)) ([3292290](https://github.com/jayree/sfdx-plugin-manifest/commit/32922905ea1c1a9130b9b37fc2b8828e9ebea1c8))
  * support git worktrees in discoverGitdir (absolute gitdir paths) ([#2293](https://github.com/isomorphic-git/isomorphic-git/issues/2293)) ([b55bd5f](https://github.com/isomorphic-git/isomorphic-git/commit/b55bd5fe69d899bcfd8681492b7d256573c598d8))

## [5.0.29](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.28...5.0.29) (2026-03-13)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.5.3 to 5.5.4 ([#2130](https://github.com/jayree/sfdx-plugin-manifest/issues/2130)) ([8e04025](https://github.com/jayree/sfdx-plugin-manifest/commit/8e04025594d5048edf78c5d62250dcc80ee027c3))

## [5.0.28](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.27...5.0.28) (2026-03-13)


### Bug Fixes

* **deps:** bump @oclif/core from 4.8.4 to 4.9.0 ([#2128](https://github.com/jayree/sfdx-plugin-manifest/issues/2128)) ([9574231](https://github.com/jayree/sfdx-plugin-manifest/commit/95742315a3cf5d45647cacae575b1e5d4c568790))
  * warn on hidden, deprecated aliases ([af47f67](https://github.com/oclif/core/commit/af47f6704496d8741316f5b24a1108ac71ec9262))

## [5.0.27](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.26...5.0.27) (2026-03-11)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.4.2 to 5.5.3 ([#2126](https://github.com/jayree/sfdx-plugin-manifest/issues/2126)) ([6c3bb99](https://github.com/jayree/sfdx-plugin-manifest/commit/6c3bb99178e7f0c60f7b56f9b2532b7d0a0b86d3))
  *   upgrade builder
  *   update dependency to fix typings
  *   fix dependency
  *   support path-expression-matcher
  *   fix: stopNode should not be parsed
  *   performance improvement for stopNode checking

## [5.0.26](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.25...5.0.26) (2026-03-11)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.8.4 to 7.8.5 ([#2127](https://github.com/jayree/sfdx-plugin-manifest/issues/2127)) ([55c6942](https://github.com/jayree/sfdx-plugin-manifest/commit/55c6942ae25a94bca537ba75a47feb062573f8a0))
  * bump core and sdr lib to latest ([#836](https://github.com/forcedotcom/source-tracking/issues/836)) ([4ff9b97](https://github.com/forcedotcom/source-tracking/commit/4ff9b97cdaccf6701d5cd20eb54a62f8c98fb3d7))

## [5.0.25](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.24...5.0.25) (2026-03-11)


### Bug Fixes

* **deps:** bump @oclif/core from 4.8.3 to 4.8.4 ([#2125](https://github.com/jayree/sfdx-plugin-manifest/issues/2125)) ([d43eb24](https://github.com/jayree/sfdx-plugin-manifest/commit/d43eb242190865fc6eb0ab45edd4026ea0319407))
  * --flags-dir works on 3rd party plugins @W-21178947@ ([8bd57c0](https://github.com/oclif/core/commit/8bd57c095d44ab0ef5e426493d971596ef7acce4))

## [5.0.24](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.23...5.0.24) (2026-03-11)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2123](https://github.com/jayree/sfdx-plugin-manifest/issues/2123)) ([003a6a5](https://github.com/jayree/sfdx-plugin-manifest/commit/003a6a5d4f6d1d66d5c99727b6bcaab7c1edb6f0))
  * update suffix of SO ([#1700](https://github.com/forcedotcom/source-deploy-retrieve/issues/1700)) ([257371e](https://github.com/forcedotcom/source-deploy-retrieve/commit/257371e1a7483cfccf8127f8587b217e15c60b1c))
  * skip false warning for pre-destructive-W-21252087 ([#1690](https://github.com/forcedotcom/source-deploy-retrieve/issues/1690)) ([7b4a114](https://github.com/forcedotcom/source-deploy-retrieve/commit/7b4a1146422b2b5f56d8fdba0e95c7f2a26bb33c))
  * keep BV fields after parsing ([#1704](https://github.com/forcedotcom/source-deploy-retrieve/issues/1704)) ([2bdcb5b](https://github.com/forcedotcom/source-deploy-retrieve/commit/2bdcb5b05704fbdcb6190381991cf4791508e8ab))

## [5.0.23](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.22...5.0.23) (2026-03-08)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2122](https://github.com/jayree/sfdx-plugin-manifest/issues/2122)) ([f91a1ae](https://github.com/jayree/sfdx-plugin-manifest/commit/f91a1ae62ff842b62768c88e293fb82d5c3b005e))
  * add ProcedurePlanDefinition to metadata registry-W-21371522 ([#1692](https://github.com/forcedotcom/source-deploy-retrieve/issues/1692)) ([458b27c](https://github.com/forcedotcom/source-deploy-retrieve/commit/458b27c02f80e060029cc99691daca99b28393ff))

## [5.0.22](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.21...5.0.22) (2026-03-06)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2116](https://github.com/jayree/sfdx-plugin-manifest/issues/2116)) ([ce63120](https://github.com/jayree/sfdx-plugin-manifest/commit/ce63120fa9581ff0491545a932738f7110e0365a))

## [5.0.21](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.20...5.0.21) (2026-03-06)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.25 to 1.2.26 ([#2118](https://github.com/jayree/sfdx-plugin-manifest/issues/2118)) ([226621e](https://github.com/jayree/sfdx-plugin-manifest/commit/226621e4296b8ba2f1fba7d91e0d67a3cdb15d77))
  * **deps:** bump fs-extra from 11.3.3 to 11.3.4 ([#920](https://github.com/jayree/changelog/issues/920)) ([a541c08](https://github.com/jayree/changelog/commit/a541c088cadeb43916bf5af052dc044e5e6f32f9))
  * **deps:** bump marked from 17.0.3 to 17.0.4 ([#919](https://github.com/jayree/changelog/issues/919)) ([56f07d1](https://github.com/jayree/changelog/commit/56f07d1cbb2541dfa9034e7cc488f91bc063be42))

## [5.0.20](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.19...5.0.20) (2026-03-03)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.4.1 to 5.4.2 ([#2112](https://github.com/jayree/sfdx-plugin-manifest/issues/2112)) ([6e14919](https://github.com/jayree/sfdx-plugin-manifest/commit/6e14919ddbeae8ac1525909d9d1e64af3afd1b57))
  *   support maxEntityCount option

## [5.0.19](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.18...5.0.19) (2026-03-03)


### Bug Fixes

* **deps:** bump @oclif/core from 4.8.2 to 4.8.3 ([#2113](https://github.com/jayree/sfdx-plugin-manifest/issues/2113)) ([a74ea43](https://github.com/jayree/sfdx-plugin-manifest/commit/a74ea430f1377d7968be98860b00970b4f5cfdd9))
  * expanded process title checks for windows shell identification @W-21239801@ ([d2c1913](https://github.com/oclif/core/commit/d2c19134d8708b5e71a3ab0f6ce638a041aaf8e1))

## [5.0.18](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.17...5.0.18) (2026-03-01)


### Bug Fixes

* **deps:** bump @oclif/core from 4.8.1 to 4.8.2 ([#2107](https://github.com/jayree/sfdx-plugin-manifest/issues/2107)) ([93120f9](https://github.com/jayree/sfdx-plugin-manifest/commit/93120f9e40549e7a6f17f742b2619d96a4eab2d2))
  * **deps:** bump minimatch from 10.2.1 to 10.2.4 ([d1d9831](https://github.com/oclif/core/commit/d1d9831cd1eca6478ef6b37b9e58566c02b7ff96))

## [5.0.17](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.16...5.0.17) (2026-03-01)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.3.8 to 5.4.1 ([#2108](https://github.com/jayree/sfdx-plugin-manifest/issues/2108)) ([5c77934](https://github.com/jayree/sfdx-plugin-manifest/commit/5c77934a8e787298a8ab72ad4b61876e0865973e))
  *   fix ([#785](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/785)) unpairedTag node should not have tag content
  *   migrate to fast-xml-builder
  *   support strictReservedNames

## [5.0.16](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.15...5.0.16) (2026-03-01)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.26.2 to 8.26.3 ([#2106](https://github.com/jayree/sfdx-plugin-manifest/issues/2106)) ([a7e5c9e](https://github.com/jayree/sfdx-plugin-manifest/commit/a7e5c9ed7daba724b62913d66a4f0fb8c3114498))
  * **auth:** add default oauth redirect uri for code builder ([685101b](https://github.com/forcedotcom/sfdx-core/commit/685101be13c2f7049397c3eb5ec969f7b3e50748))

## [5.0.15](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.14...5.0.15) (2026-03-01)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.3.7 to 5.3.8 ([#2105](https://github.com/jayree/sfdx-plugin-manifest/issues/2105)) ([696e491](https://github.com/jayree/sfdx-plugin-manifest/commit/696e49104a1d4b21a18b3e1a8a6ce9fbce77ce22))

## [5.0.14](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.13...5.0.14) (2026-02-26)


### Bug Fixes

* **deps:** bump basic-ftp from 5.1.0 to 5.2.0 ([#2102](https://github.com/jayree/sfdx-plugin-manifest/issues/2102)) ([d8f8911](https://github.com/jayree/sfdx-plugin-manifest/commit/d8f891107305652eed2866aab69034cf6ebcce0e))
  *   Changed: Skip files with invalid name in downloadToDir.
  *   Changed: Skip files with invalid name in downloadToDir.

## [5.0.13](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.12...5.0.13) (2026-02-22)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.37.1 to 1.37.2 ([#2100](https://github.com/jayree/sfdx-plugin-manifest/issues/2100)) ([2b5d941](https://github.com/jayree/sfdx-plugin-manifest/commit/2b5d9411510a69dcb6223e82bb8207a54961699b))
  * add packfile integrity validation (fixes [#2288](https://github.com/isomorphic-git/isomorphic-git/issues/2288)) ([#2289](https://github.com/isomorphic-git/isomorphic-git/issues/2289)) ([556ba32](https://github.com/isomorphic-git/isomorphic-git/commit/556ba32cf1160244fad58df1a3ea9f6c89417cc4))

## [5.0.12](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.11...5.0.12) (2026-02-22)


### Bug Fixes

* **deps:** bump @oclif/core from 4.8.0 to 4.8.1 ([#2097](https://github.com/jayree/sfdx-plugin-manifest/issues/2097)) ([cda02f8](https://github.com/jayree/sfdx-plugin-manifest/commit/cda02f80a04795572392726ec087631d25c7270d))
  * **deps:** bump minimatch from 9.0.5 to 10.2.1 ([2815e37](https://github.com/oclif/core/commit/2815e37400a21c6fed2174bdac2e36a1188cfb4a))

## [5.0.11](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.10...5.0.11) (2026-02-21)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.3.6 to 5.3.7 ([#2095](https://github.com/jayree/sfdx-plugin-manifest/issues/2095)) ([ee9b4da](https://github.com/jayree/sfdx-plugin-manifest/commit/ee9b4da25e2ef32006ded0e7ed1efe8c76bc3e06))
  * Unexport `X2jOptions` at declaration site by @Drarig29 in https://github.com/NaturalIntelligence/fast-xml-parser/pull/787
  * @Drarig29 made their first contribution in https://github.com/NaturalIntelligence/fast-xml-parser/pull/787

## [5.0.10](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.9...5.0.10) (2026-02-19)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.24 to 1.2.25 ([#2093](https://github.com/jayree/sfdx-plugin-manifest/issues/2093)) ([50384cf](https://github.com/jayree/sfdx-plugin-manifest/commit/50384cf14f79a269ae3238b4e8aaf6d2dcfd4294))
  * **deps:** bump marked from 17.0.2 to 17.0.3 ([#907](https://github.com/jayree/changelog/issues/907)) ([7ac2fa6](https://github.com/jayree/changelog/commit/7ac2fa6c6f0eaef97053b0f4b163897b086cb6dc))

## [5.0.9](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.8...5.0.9) (2026-02-19)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2092](https://github.com/jayree/sfdx-plugin-manifest/issues/2092)) ([76df844](https://github.com/jayree/sfdx-plugin-manifest/commit/76df8446c470c5430aeaf0ba178d594247e255e5))
  * **deps:** bump fast-xml-parser from 5.3.4 to 5.3.6 ([#1686](https://github.com/forcedotcom/source-deploy-retrieve/issues/1686)) ([3adb0ea](https://github.com/forcedotcom/source-deploy-retrieve/commit/3adb0eaa0e1aa8ed8c2fcc16fb046aa19a2e559f))
  * child types for getComponentFilenamesByNameAndType ([#1685](https://github.com/forcedotcom/source-deploy-retrieve/issues/1685)) ([cf97e86](https://github.com/forcedotcom/source-deploy-retrieve/commit/cf97e86f3d1a3dccf82817d1ee8603ec7bed99bd))

## [5.0.8](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.7...5.0.8) (2026-02-15)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.3.5 to 5.3.6 ([#2086](https://github.com/jayree/sfdx-plugin-manifest/issues/2086)) ([2c482a8](https://github.com/jayree/sfdx-plugin-manifest/commit/2c482a816f347d5619b887fc0490974a766e5078))

## [5.0.7](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.6...5.0.7) (2026-02-15)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2090](https://github.com/jayree/sfdx-plugin-manifest/issues/2090)) ([138bb0b](https://github.com/jayree/sfdx-plugin-manifest/commit/138bb0bf1de604f2065f60077f7c7b9d95ade313))
  * allow adding AABs to destructive manifests without compiling ([#1677](https://github.com/forcedotcom/source-deploy-retrieve/issues/1677)) ([7c4cf18](https://github.com/forcedotcom/source-deploy-retrieve/commit/7c4cf18f72e29f2fbab1a96a63c237c0b5735c93))
  * digitalExperiences create files to right folders @W-20967044@ ([#1680](https://github.com/forcedotcom/source-deploy-retrieve/issues/1680)) ([9c0b900](https://github.com/forcedotcom/source-deploy-retrieve/commit/9c0b9008484423beac3bb2ddeaf1e5433fc246e8))
  * remove validating AABs before deploying ([#1681](https://github.com/forcedotcom/source-deploy-retrieve/issues/1681)) ([cdfc9e1](https://github.com/forcedotcom/source-deploy-retrieve/commit/cdfc9e155b9621bb324223eac79a5ed18fc10819))

## [5.0.6](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.5...5.0.6) (2026-02-15)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.36.3 to 1.37.1 ([#2091](https://github.com/jayree/sfdx-plugin-manifest/issues/2091)) ([5a06db0](https://github.com/jayree/sfdx-plugin-manifest/commit/5a06db07959f2e612bc5b53495a6cbaba0b4dbec))
  * implement single commit cherry pick ([#2282](https://github.com/isomorphic-git/isomorphic-git/issues/2282)) ([ba6177f](https://github.com/isomorphic-git/isomorphic-git/commit/ba6177f052273ca850e95010d71c36cc748d11d2))
  * update sha.js closes [#2180](https://github.com/isomorphic-git/isomorphic-git/issues/2180) ([#2283](https://github.com/isomorphic-git/isomorphic-git/issues/2283)) ([e96e940](https://github.com/isomorphic-git/isomorphic-git/commit/e96e940300085ed565cfc937d7680e0fa3c32dfe))

## [5.0.5](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.4...5.0.5) (2026-02-15)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.23 to 1.2.24 ([#2087](https://github.com/jayree/sfdx-plugin-manifest/issues/2087)) ([e2bf298](https://github.com/jayree/sfdx-plugin-manifest/commit/e2bf2983d9b16ccebf5a3f69ef1d284d50304141))
  * **deps:** bump marked from 17.0.1 to 17.0.2 ([#898](https://github.com/jayree/changelog/issues/898)) ([b3f1a55](https://github.com/jayree/changelog/commit/b3f1a55734d74cbc19623839c4d964b133c993d7))
  * **deps:** bump semver from 7.7.3 to 7.7.4 ([#896](https://github.com/jayree/changelog/issues/896)) ([9151921](https://github.com/jayree/changelog/commit/9151921bd5234b2e520e02d6739c9197f53d569b))

## [5.0.4](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.3...5.0.4) (2026-02-15)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.25.1 to 8.26.0 ([#2085](https://github.com/jayree/sfdx-plugin-manifest/issues/2085)) ([1237e34](https://github.com/jayree/sfdx-plugin-manifest/commit/1237e34ebb4f889c9037c5375094e7eb9b5e2de3))
  * added JWT validation logic @W-20036916@ ([66100a6](https://github.com/forcedotcom/sfdx-core/commit/66100a6dc21cb5b39463ab262e36b9383b41ad48))
  * existing code now expects opaque tokense explicitly @W-20036916@ ([f7a2ed4](https://github.com/forcedotcom/sfdx-core/commit/f7a2ed4207e71bb751539b2b93396866385c73a2))
  * feedback on JWT validation @W-20036916@ ([ea6dd1a](https://github.com/forcedotcom/sfdx-core/commit/ea6dd1a1325dc33158dfad5b7812adac8ac2a7bc))
  * fixed JWT redaction @W-20036916@ ([fc0934c](https://github.com/forcedotcom/sfdx-core/commit/fc0934c48c89b59462db3de28b356b6cf2f71344))
  * jwt detection regex strictened @W-20036916@ ([fb739c9](https://github.com/forcedotcom/sfdx-core/commit/fb739c91f2d5a0cc43c7b5330068e123d02a48a0))
  * jwt redaction fixed further @W-20036916@ ([496fa99](https://github.com/forcedotcom/sfdx-core/commit/496fa99e6360ff8e0393dc1d89d57532f383fa5a))
  * jwt validation rejects expired tokens @W-20036916@ ([e6c72ae](https://github.com/forcedotcom/sfdx-core/commit/e6c72ae314f0e43d0914528daaa995454d3f384d))
  * laxed validation rules for JWT token @W-20036916@ ([f6214c8](https://github.com/forcedotcom/sfdx-core/commit/f6214c8005fe2a996b328a1a074a6c91f5af83d4))
  * rerunning CI ([8faa184](https://github.com/forcedotcom/sfdx-core/commit/8faa1845e983c143505cd5ed9d3c09a0a15f5371))
  * logger redacts jwt tokens @W-20036916@ ([6dd27ab](https://github.com/forcedotcom/sfdx-core/commit/6dd27ab5ea0807cc04a682f0c85382b70aab250e))

## [5.0.3](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.2...5.0.3) (2026-02-08)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.8.2 to 7.8.4 ([#2084](https://github.com/jayree/sfdx-plugin-manifest/issues/2084)) ([dfdfbaf](https://github.com/jayree/sfdx-plugin-manifest/commit/dfdfbaf4d40cafa1a010db564e06a0fd6d05f52f))
  * bump fast-xml-parser ([725560e](https://github.com/forcedotcom/source-tracking/commit/725560e71c105113a8f52402c082bfc267cf4c97))
  * remove unnecessary assertion ([aee4cab](https://github.com/forcedotcom/source-tracking/commit/aee4cab37c1c96a389006b6bd98b5e5a06212e11))
  * **deps:** bump lodash from 4.17.21 to 4.17.23 ([fa26ff0](https://github.com/forcedotcom/source-tracking/commit/fa26ff0ae83a0eb1048454b1a154f7297e33cdab))

## [5.0.2](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.1...5.0.2) (2026-02-08)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.3.4 to 5.3.5 ([#2083](https://github.com/jayree/sfdx-plugin-manifest/issues/2083)) ([148d3a3](https://github.com/jayree/sfdx-plugin-manifest/commit/148d3a36d2857498709d377d0f9b1929384359d8))
  * Add missing exports to fxp commonjs types by @jeremymeng in https://github.com/NaturalIntelligence/fast-xml-parser/pull/782
  * fix: Escape regex char in entity name
  * update strnum to 2.1.2
  * @jeremymeng made their first contribution in https://github.com/NaturalIntelligence/fast-xml-parser/pull/782

## [5.0.1](https://github.com/jayree/sfdx-plugin-manifest/compare/5.0.0...5.0.1) (2026-02-08)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.25.0 to 8.25.1 ([#2082](https://github.com/jayree/sfdx-plugin-manifest/issues/2082)) ([8b6a1ba](https://github.com/jayree/sfdx-plugin-manifest/commit/8b6a1ba882b82484e6cb8cd5946dd8f9e5cf9afd))
  * correctly handles empty deploy-cache.json file @W-19727166@ ([#1260](https://github.com/forcedotcom/sfdx-core/issues/1260)) ([4f9768b](https://github.com/forcedotcom/sfdx-core/commit/4f9768b388651d14d5f4d66f65cb86d1f9bda1a8))

## [5.0.0](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.130...5.0.0) (2026-02-02)


### ⚠ BREAKING CHANGES

* use fullPath to align with SDR (#2064)

### Bug Fixes

* use fullPath to align with SDR ([#2064](https://github.com/jayree/sfdx-plugin-manifest/issues/2064)) ([ba1e0e0](https://github.com/jayree/sfdx-plugin-manifest/commit/ba1e0e0ad9b0d1f60a1d678bab9f581dc4da082f))

## [4.0.130](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.129...4.0.130) (2026-02-01)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2079](https://github.com/jayree/sfdx-plugin-manifest/issues/2079)) ([2c4f3ea](https://github.com/jayree/sfdx-plugin-manifest/commit/2c4f3eacc31887eb5946991ea8d1f7654b53c3a6))
  * **deps:** bump fast-xml-parser from 4.5.3 to 5.3.4 ([#1678](https://github.com/forcedotcom/source-deploy-retrieve/issues/1678)) ([a392e59](https://github.com/forcedotcom/source-deploy-retrieve/commit/a392e59b355ee3fb367a91053c4e9e627be089f2))

## [4.0.129](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.128...4.0.129) (2026-01-30)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.3.3 to 5.3.4 ([#2076](https://github.com/jayree/sfdx-plugin-manifest/issues/2076)) ([722e65b](https://github.com/jayree/sfdx-plugin-manifest/commit/722e65b1454665139efe2bbf98193973f1af1c5a))
  *   fix: handle HTML numeric and hex entities when out of range

## [4.0.128](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.127...4.0.128) (2026-01-29)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.8.0 to 7.8.2 ([#2069](https://github.com/jayree/sfdx-plugin-manifest/issues/2069)) ([9db10fa](https://github.com/jayree/sfdx-plugin-manifest/commit/9db10fa7b7e23f7df5b855f72da7167d28e11968))
  * bump SDR to 12.31.5 ([12ed3c9](https://github.com/forcedotcom/source-tracking/commit/12ed3c98d715149ed12ea3608dc53ad82622fc12))
  * cwd-less relative paths on web ([dc26cce](https://github.com/forcedotcom/source-tracking/commit/dc26cce4bc4a2bcb3b2fb3e0b4592f7a9ef94993))
  * always clean up `pre` events W-20002028 ([#828](https://github.com/forcedotcom/source-tracking/issues/828)) ([1a83d93](https://github.com/forcedotcom/source-tracking/commit/1a83d93ad8ee0d1d67452448c9480bcd340977d9)), closes [#829](https://github.com/forcedotcom/source-tracking/issues/829)

## [4.0.127](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.126...4.0.127) (2026-01-29)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.36.2 to 1.36.3 ([#2075](https://github.com/jayree/sfdx-plugin-manifest/issues/2075)) ([63ee53d](https://github.com/jayree/sfdx-plugin-manifest/commit/63ee53d26111240c35717149d6e2bf08894f2339))
  * make `commit` update detached `HEAD` ([#2276](https://github.com/isomorphic-git/isomorphic-git/issues/2276)) ([f87ef9a](https://github.com/isomorphic-git/isomorphic-git/commit/f87ef9a12651aee5f8a652570f8744e89423affb))

## [4.0.126](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.125...4.0.126) (2026-01-29)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2073](https://github.com/jayree/sfdx-plugin-manifest/issues/2073)) ([b8d00dc](https://github.com/jayree/sfdx-plugin-manifest/commit/b8d00dcfb8a937c43fa0a2953d086f5cb662a4e9))
  * handle non-cwd environments (web) W-20783625 ([#1665](https://github.com/forcedotcom/source-deploy-retrieve/issues/1665)) ([d56b5b0](https://github.com/forcedotcom/source-deploy-retrieve/commit/d56b5b0503fca5989f969663b2c1dcb66fbb69f4))
  * removed WebApp support in DEB ([#1673](https://github.com/forcedotcom/source-deploy-retrieve/issues/1673)) ([5fbb781](https://github.com/forcedotcom/source-deploy-retrieve/commit/5fbb781cdf50578d433d8f1a206cf9e50680cd9b))
  * add finally block to refresh access token ([#1671](https://github.com/forcedotcom/source-deploy-retrieve/issues/1671)) ([22ffb04](https://github.com/forcedotcom/source-deploy-retrieve/commit/22ffb045e75dab288d821430d9863a789e09fcb3))
  * forceignore relative paths and 1 exception for extensions W-20965680 ([#1676](https://github.com/forcedotcom/source-deploy-retrieve/issues/1676)) ([d9655f0](https://github.com/forcedotcom/source-deploy-retrieve/commit/d9655f0983fcb1d8f4c234f680f701a9ea59b793))
  * catch 404 error and print nicer message ([#1670](https://github.com/forcedotcom/source-deploy-retrieve/issues/1670)) ([b20dad3](https://github.com/forcedotcom/source-deploy-retrieve/commit/b20dad3ce1fce73ea49a36d6a5c5302b3e9f8dca))

## [4.0.125](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.124...4.0.125) (2026-01-25)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.24.3 to 8.25.0 ([#2071](https://github.com/jayree/sfdx-plugin-manifest/issues/2071)) ([2511242](https://github.com/jayree/sfdx-plugin-manifest/commit/25112429c261bc9309fdcd4fb46e0007deebfbcc))
  * add scratch feature to schema ([a1dc7ef](https://github.com/forcedotcom/sfdx-core/commit/a1dc7ef4029dc93c85caa65c9ed7fe17b0be2aad))

## [4.0.124](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.123...4.0.124) (2026-01-25)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.36.1 to 1.36.2 ([#2067](https://github.com/jayree/sfdx-plugin-manifest/issues/2067)) ([14419a2](https://github.com/jayree/sfdx-plugin-manifest/commit/14419a2b83f8a93de1b65488d3b5e3eb54366491))
  * make `GitWalkerFs#content` handle symlinks correctly ([#2271](https://github.com/isomorphic-git/isomorphic-git/issues/2271)) ([667be27](https://github.com/isomorphic-git/isomorphic-git/commit/667be2725f2b33cf6da792be45b42ef9cddabec3))

## [4.0.123](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.122...4.0.123) (2026-01-22)


### Bug Fixes

* **deps:** bump lodash from 4.17.21 to 4.17.23 ([#2065](https://github.com/jayree/sfdx-plugin-manifest/issues/2065)) ([de09294](https://github.com/jayree/sfdx-plugin-manifest/commit/de09294e28352fd67933074328ca4b2e308fd5fe))

## [4.0.122](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.121...4.0.122) (2026-01-17)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.24.0 to 8.24.3 ([#2060](https://github.com/jayree/sfdx-plugin-manifest/issues/2060)) ([b765541](https://github.com/jayree/sfdx-plugin-manifest/commit/b7655413431394b07ad11ccb7486ddef5171828e))
  * avoid unnecessary config writes and add a test ([ab3ee5d](https://github.com/forcedotcom/sfdx-core/commit/ab3ee5d96dae63a211706fd0042bc5f0d568cdb5))
  * bump jsforce-node ([3161d3b](https://github.com/forcedotcom/sfdx-core/commit/3161d3b5c6a04424bcf366e6f69455259716cfc5))
  * bump jsforce-node ([#1256](https://github.com/forcedotcom/sfdx-core/issues/1256)) ([12f9396](https://github.com/forcedotcom/sfdx-core/commit/12f9396665a61342ba9d1875598cf6ccd185a27b))
  * support sandbox features as array or string ([#1254](https://github.com/forcedotcom/sfdx-core/issues/1254)) ([0d62ff7](https://github.com/forcedotcom/sfdx-core/commit/0d62ff7645a445f55b1f1a0bbcb95a2143be22c3))

## [4.0.121](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.120...4.0.121) (2026-01-10)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2053](https://github.com/jayree/sfdx-plugin-manifest/issues/2053)) ([fec6f18](https://github.com/jayree/sfdx-plugin-manifest/commit/fec6f1856695fb5ab08f7b803e4a2e32e435b11e))
  * **poll:** track consequent errors during polling W-18203875 ([#1663](https://github.com/forcedotcom/source-deploy-retrieve/issues/1663)) ([588ed78](https://github.com/forcedotcom/source-deploy-retrieve/commit/588ed78b28e2b486ee7ed2f5f8abd04dd1a13409))
  * use prod endpoint for AAB compilation @W-20819985@ ([#1666](https://github.com/forcedotcom/source-deploy-retrieve/issues/1666)) ([a032b29](https://github.com/forcedotcom/source-deploy-retrieve/commit/a032b29a9a2e4a29aa85ad89a1fb34ec1617550e)), closes [#1667](https://github.com/forcedotcom/source-deploy-retrieve/issues/1667)
  * add FlexcardDefinition to metadata registry ([#1669](https://github.com/forcedotcom/source-deploy-retrieve/issues/1669)) ([6c98cc9](https://github.com/forcedotcom/source-deploy-retrieve/commit/6c98cc91734434e81503542bc4fdf405731c8546))
  * bump jsforce-node ([c1471c8](https://github.com/forcedotcom/source-deploy-retrieve/commit/c1471c894686a18faa3a0d5b4b949a8209ca60b9))
  * revert PR 1667 ([#1668](https://github.com/forcedotcom/source-deploy-retrieve/issues/1668)) ([3387549](https://github.com/forcedotcom/source-deploy-retrieve/commit/33875498eddc4c24d825aec7458947537dd9366e))

## [4.0.120](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.119...4.0.120) (2026-01-05)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.22 to 1.2.23 ([#2051](https://github.com/jayree/sfdx-plugin-manifest/issues/2051)) ([abcdb0a](https://github.com/jayree/sfdx-plugin-manifest/commit/abcdb0a1beae1fbf8f94e73bdd272614fc448b67))
  * **deps:** bump fs-extra from 11.3.2 to 11.3.3 ([#868](https://github.com/jayree/changelog/issues/868)) ([adece49](https://github.com/jayree/changelog/commit/adece49d85964c1d2a0279e04556ef7f59ea9840))

## [4.0.119](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.118...4.0.119) (2025-12-21)


### Bug Fixes

* **deps:** bump fs-extra from 11.3.2 to 11.3.3 ([#2045](https://github.com/jayree/sfdx-plugin-manifest/issues/2045)) ([dca285e](https://github.com/jayree/sfdx-plugin-manifest/commit/dca285e171d1032215781112785e831ed7db81ad))
  *   Fix copying symlink when destination is a symlink to the same target ([#1019](https://redirect.github.com/jprichardson/node-fs-extra/issues/1019), [#1060](https://redirect.github.com/jprichardson/node-fs-extra/pull/1060))

## [4.0.118](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.117...4.0.118) (2025-12-14)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2040](https://github.com/jayree/sfdx-plugin-manifest/issues/2040)) ([672180c](https://github.com/jayree/sfdx-plugin-manifest/commit/672180cc6387a2952fe94932af654574768eabd8))
  * @W-19995019 Adding support for integArtifactDef type ([#1658](https://github.com/forcedotcom/source-deploy-retrieve/issues/1658)) ([e997a49](https://github.com/forcedotcom/source-deploy-retrieve/commit/e997a4929d2d9c474f08d5103f495654eb7fcc9a))

## [4.0.117](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.116...4.0.117) (2025-12-14)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.3.2 to 5.3.3 ([#2041](https://github.com/jayree/sfdx-plugin-manifest/issues/2041)) ([9275a06](https://github.com/jayree/sfdx-plugin-manifest/commit/9275a06321fa698cb1f373b07791f2bb2decddb2))
  *   fix [#775](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/775): transformTagName with allowBooleanAttributes adds an unnecessary attribute

## [4.0.116](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.115...4.0.116) (2025-12-14)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.36.0 to 1.36.1 ([#2039](https://github.com/jayree/sfdx-plugin-manifest/issues/2039)) ([ffb44c4](https://github.com/jayree/sfdx-plugin-manifest/commit/ffb44c41432918688998651e2ca28f06936cdd08))
  * In FileSystem.js, special-case the cp command ([#2264](https://github.com/isomorphic-git/isomorphic-git/issues/2264)) ([dd54d92](https://github.com/isomorphic-git/isomorphic-git/commit/dd54d92a4f4db6f828ed85acf3cbc697b643e14c))

## [4.0.115](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.114...4.0.115) (2025-12-09)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.7.0 to 7.8.0 ([#2037](https://github.com/jayree/sfdx-plugin-manifest/issues/2037)) ([b7b28a4](https://github.com/jayree/sfdx-plugin-manifest/commit/b7b28a406d35c8ee11a389da0b003837d6a8fb25))
  * reread remote like you can local W-20175985 ([#825](https://github.com/forcedotcom/source-tracking/issues/825)) ([2b0e97e](https://github.com/forcedotcom/source-tracking/commit/2b0e97e3b591075247309f212b11ea94d718607d))

## [4.0.114](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.113...4.0.114) (2025-12-09)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.21 to 1.2.22 ([#2036](https://github.com/jayree/sfdx-plugin-manifest/issues/2036)) ([6a6b50a](https://github.com/jayree/sfdx-plugin-manifest/commit/6a6b50ae98377a2032c4183d646861fcf0039a31))
  * **deps:** bump jws from 3.2.2 to 3.2.3 ([#855](https://github.com/jayree/changelog/issues/855)) ([f5326e5](https://github.com/jayree/changelog/commit/f5326e51b0bb22b26d5407bdbdf17d1d914b4e40))

## [4.0.113](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.112...4.0.113) (2025-12-09)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2033](https://github.com/jayree/sfdx-plugin-manifest/issues/2033)) ([8879922](https://github.com/jayree/sfdx-plugin-manifest/commit/887992229b8a80909e34e9c077da3d2144cde6ee))
  * **deps:** bump jws from 3.2.2 to 3.2.3 ([#1654](https://github.com/forcedotcom/source-deploy-retrieve/issues/1654)) ([eb1f904](https://github.com/forcedotcom/source-deploy-retrieve/commit/eb1f90427e4c61845fc9464fafeaeb8a8dd20313))
  * forceIgnore issues debug logs when files are ignored @W-19470890@ ([#1656](https://github.com/forcedotcom/source-deploy-retrieve/issues/1656)) ([74774dc](https://github.com/forcedotcom/source-deploy-retrieve/commit/74774dc39dbcc668494633923fcb3f51deae5409))

## [4.0.112](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.111...4.0.112) (2025-12-09)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.35.1 to 1.36.0 ([#2038](https://github.com/jayree/sfdx-plugin-manifest/issues/2038)) ([9fd4aa1](https://github.com/jayree/sfdx-plugin-manifest/commit/9fd4aa1dbb2b3fc008c109d0a09bf95dd1ba7bb5))
  * Support git commands run in submodules ([#2090](https://github.com/isomorphic-git/isomorphic-git/issues/2090)) ([8e331cc](https://github.com/isomorphic-git/isomorphic-git/commit/8e331cccbfeb69dce2a9ea3ace26e3ea6d79a5fd))

## [4.0.111](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.110...4.0.111) (2025-12-07)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.23.4 to 8.24.0 ([#2031](https://github.com/jayree/sfdx-plugin-manifest/issues/2031)) ([68101d1](https://github.com/jayree/sfdx-plugin-manifest/commit/68101d1ca6dfcb201bbda591c2d9307a44d80fe7))
  * add sfdx-project/scratch-def schemas W-20268457 ([#1249](https://github.com/forcedotcom/sfdx-core/issues/1249)) ([82a26a0](https://github.com/forcedotcom/sfdx-core/commit/82a26a0215e11809c6fd76ae6ee45d5407640c05)), closes [#1250](https://github.com/forcedotcom/sfdx-core/issues/1250)
  * move schema for project/scratch-def into this repo ([55a6e54](https://github.com/forcedotcom/sfdx-core/commit/55a6e5473461825c9b1b71999fb935134948dd4a))
  * script to update features ([38c0bc3](https://github.com/forcedotcom/sfdx-core/commit/38c0bc3f4a7ae0add4603f834f65f5f33ea43414))
  * script to update settings with their documentation ([cd498fd](https://github.com/forcedotcom/sfdx-core/commit/cd498fd7209b932971fd7b2e63b14aefc78fb224))
  * bump jsonwebtoken for security fix ([f049410](https://github.com/forcedotcom/sfdx-core/commit/f0494102b08cfc33695a09459c285c4f2882e5c0))
  * **auth:** log scopes associated to the access token ([7ec3bea](https://github.com/forcedotcom/sfdx-core/commit/7ec3bea7dc8778aaef5925876244f03d8534c1b9))
  * bump jwa ([65d1f7e](https://github.com/forcedotcom/sfdx-core/commit/65d1f7eaaac54d867993f39569f58c864e7c7eac))
  * `refreshAuth` does a `GET` request W-19992404 ([#1248](https://github.com/forcedotcom/sfdx-core/issues/1248)) ([e245a66](https://github.com/forcedotcom/sfdx-core/commit/e245a66fca535d2c3e81a937063d540d5a879465)), closes [#1252](https://github.com/forcedotcom/sfdx-core/issues/1252)
  * correctly classify even with space ([59f492e](https://github.com/forcedotcom/sfdx-core/commit/59f492e9b2a283f500992781c59022ec8e059dad))

## [4.0.110](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.109...4.0.110) (2025-12-04)


### Bug Fixes

* **deps:** bump jws from 3.2.2 to 3.2.3 ([#2030](https://github.com/jayree/sfdx-plugin-manifest/issues/2030)) ([0dea52b](https://github.com/jayree/sfdx-plugin-manifest/commit/0dea52b016c6e9e69b58cf254fb8f41885dc648d))
  *   Fix advisory GHSA-869p-cjfg-cm3x: createSign and createVerify now require that a non empty secret is provided (via opts.secret, opts.privateKey or opts.key) when using HMAC algorithms.
  *   Upgrading JWA version to 1.4.2, addressing a compatibility issue for Node >= 25.
  *   Fix advisory GHSA-869p-cjfg-cm3x: createSign and createVerify now require that a non empty secret is provided (via opts.secret, opts.privateKey or opts.key) when using HMAC algorithms.
  *   Upgrading JWA version to 1.4.2, adressing a compatibility issue for Node >= 25.
  *   **BREAKING**: `jwt.verify` now requires an `algorithm` parameter, and `jws.createVerify` requires an `algorithm` option. The `"alg"` field signature headers is ignored. This mitigates a critical security flaw in the library which would allow an attacker to generate signatures with arbitrary contents that would be accepted by `jwt.verify`. See [https://auth0.com/blog/2015/03/31/critical-vulnerabilities-in-json-web-token-libraries/](https://auth0.com/blog/2015/03/31/critical-vulnerabilities-in-json-web-token-libraries/) for details.
  *   **BREAKING**: Default payload encoding changed from `binary` to `utf8`. `utf8` is a is a more sensible default than `binary` because many payloads, as far as I can tell, will contain user-facing strings that could be in any language. ([6b6de48](https://github.com/brianloveswords/node-jws/commit/6b6de48))
  *   Code reorganization, thanks [`@​fearphage`](https://github.com/fearphage)! ([7880050](https://github.com/brianloveswords/node-jws/commit/7880050))
  *   Option in all relevant methods for `encoding`. For those few users that might be depending on a `binary` encoding of the messages, this is for them. ([6b6de48](https://github.com/brianloveswords/node-jws/commit/6b6de48))

## [4.0.109](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.108...4.0.109) (2025-12-02)


### Bug Fixes

* **deps:** bump mdast-util-to-hast from 13.2.0 to 13.2.1 ([#2029](https://github.com/jayree/sfdx-plugin-manifest/issues/2029)) ([c2c8b10](https://github.com/jayree/sfdx-plugin-manifest/commit/c2c8b1003e49ac4cc27ae32184694f63ea2d925e))
  * ab3a795 Fix support for spaces in class names
  * efb5312 Refactor to use `@import`s
  * a5bc210 Add declaration maps

## [4.0.108](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.107...4.0.108) (2025-11-30)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.20 to 1.2.21 ([#2025](https://github.com/jayree/sfdx-plugin-manifest/issues/2025)) ([01b79e5](https://github.com/jayree/sfdx-plugin-manifest/commit/01b79e58da58a52197fc474e678761f4c43eeb52))
  * **deps:** bump marked from 17.0.0 to 17.0.1 ([#848](https://github.com/jayree/changelog/issues/848)) ([bb56199](https://github.com/jayree/changelog/commit/bb5619980b32768dea121329fe90b3beb2c54db9))

## [4.0.107](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.106...4.0.107) (2025-11-30)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.5 to 12.2.6 ([#2028](https://github.com/jayree/sfdx-plugin-manifest/issues/2028)) ([eb2ac32](https://github.com/jayree/sfdx-plugin-manifest/commit/eb2ac3209eb1c5085c5f73e5096ecfb2c7bdb081))
  * **deps:** bump @inquirer/confirm from 3.1.22 to 3.2.0 ([b9e2fcf](https://github.com/salesforcecli/sf-plugins-core/commit/b9e2fcfa0ef6e715f6521add7ad5d12ca52b1989))

## [4.0.106](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.105...4.0.106) (2025-11-25)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.6.0 to 7.7.0 ([#2023](https://github.com/jayree/sfdx-plugin-manifest/issues/2023)) ([db33533](https://github.com/jayree/sfdx-plugin-manifest/commit/db33533b59310c16f603bba1128ea08f0fb81885))
  * tree/path for all metadataResolver use W-20175875 ([#821](https://github.com/forcedotcom/source-tracking/issues/821)) ([21f06fe](https://github.com/forcedotcom/source-tracking/commit/21f06fe0658b4179a4f7e5d75fbfdb736fbe7848))

## [4.0.105](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.104...4.0.105) (2025-11-25)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2022](https://github.com/jayree/sfdx-plugin-manifest/issues/2022)) ([0ce7604](https://github.com/jayree/sfdx-plugin-manifest/commit/0ce7604d444ca36291c796e45ff4e6378d4c6abe))
  * renaming ExtlClntAppCanvasStngs to ExtlClntAppCanvasSettings ([#1652](https://github.com/forcedotcom/source-deploy-retrieve/issues/1652)) ([f5a3672](https://github.com/forcedotcom/source-deploy-retrieve/commit/f5a367219fbd0bf75b14bd7918dd6ed9ee921773))

## [4.0.104](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.103...4.0.104) (2025-11-22)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2013](https://github.com/jayree/sfdx-plugin-manifest/issues/2013)) ([0ad2905](https://github.com/jayree/sfdx-plugin-manifest/commit/0ad2905925c860d20b154f7647f802a72d31dab0))
  * web compatibility W-20175875 ([#1650](https://github.com/forcedotcom/source-deploy-retrieve/issues/1650)) ([f350cd6](https://github.com/forcedotcom/source-deploy-retrieve/commit/f350cd6e719e0aa8c05335e34fd642a0226e6cd9))
  * handling desktop non-matching cwd scenarios for projectPath W-20292997 ([#1651](https://github.com/forcedotcom/source-deploy-retrieve/issues/1651)) ([59d93b7](https://github.com/forcedotcom/source-deploy-retrieve/commit/59d93b78f8ddef70123053425b378f189c92c3ea))

## [4.0.103](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.102...4.0.103) (2025-11-22)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.19 to 1.2.20 ([#2015](https://github.com/jayree/sfdx-plugin-manifest/issues/2015)) ([d9ba9e6](https://github.com/jayree/sfdx-plugin-manifest/commit/d9ba9e6a2527edb9a366f266023730b7011e0b93))
  * **deps:** bump js-yaml from 4.1.0 to 4.1.1 ([#841](https://github.com/jayree/changelog/issues/841)) ([696db4c](https://github.com/jayree/changelog/commit/696db4cc7062a2a1c332775710ba8b7eb9932591))
  * **deps:** bump marked from 16.4.1 to 17.0.0 ([#839](https://github.com/jayree/changelog/issues/839)) ([0190356](https://github.com/jayree/changelog/commit/019035667b93ae8fba5e44b3f51b9f3044690e8d))
* **deps:** bump fast-xml-parser from 5.3.1 to 5.3.2 ([#2016](https://github.com/jayree/sfdx-plugin-manifest/issues/2016)) ([49af389](https://github.com/jayree/sfdx-plugin-manifest/commit/49af3896473980cd0f3f6af9b7df11c10fcc1eda))
  *   fix for import statement for v6

## [4.0.102](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.101...4.0.102) (2025-11-22)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.35.0 to 1.35.1 ([#2014](https://github.com/jayree/sfdx-plugin-manifest/issues/2014)) ([90fce3e](https://github.com/jayree/sfdx-plugin-manifest/commit/90fce3eb3f5d0805a182d1bdc4085ce1d183ba96))
  * fix readTree error ([#2248](https://github.com/isomorphic-git/isomorphic-git/issues/2248)) ([24f7cc9](https://github.com/isomorphic-git/isomorphic-git/commit/24f7cc9c9ebc3908f70cd7e82a772c36d0d61f5d))

## [4.0.101](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.100...4.0.101) (2025-11-13)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2002](https://github.com/jayree/sfdx-plugin-manifest/issues/2002)) ([5a92a4f](https://github.com/jayree/sfdx-plugin-manifest/commit/5a92a4fc3db0b76781f587d73c629ef9ab53b137))
  * Support web app bundle @W-20091482 ([#1646](https://github.com/forcedotcom/source-deploy-retrieve/issues/1646)) ([d1ec3da](https://github.com/forcedotcom/source-deploy-retrieve/commit/d1ec3dacc686f55764cee510aeeff382f31b0eaf))

## [4.0.100](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.99...4.0.100) (2025-11-13)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2001](https://github.com/jayree/sfdx-plugin-manifest/issues/2001)) ([0bced1e](https://github.com/jayree/sfdx-plugin-manifest/commit/0bced1eb062422aa68af6a83b547f0aa97b34385))
  * added RunRelevantTests test-level @W-20152151@ ([#1644](https://github.com/forcedotcom/source-deploy-retrieve/issues/1644)) ([96a176f](https://github.com/forcedotcom/source-deploy-retrieve/commit/96a176f7bc28d3671a9f50a89079373ffe1fcea9))
  * add support for `DataObjectSearchIndexConf` metadata ([#1649](https://github.com/forcedotcom/source-deploy-retrieve/issues/1649)) ([46a3b00](https://github.com/forcedotcom/source-deploy-retrieve/commit/46a3b00b45c833728ebba6d734e975fd73f610c1))
  * add support for `LightningOutApp` metadata ([#1648](https://github.com/forcedotcom/source-deploy-retrieve/issues/1648)) ([bdc1fb0](https://github.com/forcedotcom/source-deploy-retrieve/commit/bdc1fb057c5ce5a325c296fb4a0999e3ced26b55))

## [4.0.99](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.98...4.0.99) (2025-11-11)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.5.2 to 7.6.0 ([#1999](https://github.com/jayree/sfdx-plugin-manifest/issues/1999)) ([632d320](https://github.com/jayree/sfdx-plugin-manifest/commit/632d3209aea900222f16d9c933fbaf4dabe37778))
  * construct a tree container from the project path for cmp resolver W-20175875 ([#820](https://github.com/forcedotcom/source-tracking/issues/820)) ([b9597d2](https://github.com/forcedotcom/source-tracking/commit/b9597d275d1474aa195dc895a35253b2041e9525))

## [4.0.98](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.97...4.0.98) (2025-11-11)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#2000](https://github.com/jayree/sfdx-plugin-manifest/issues/2000)) ([e8a99be](https://github.com/jayree/sfdx-plugin-manifest/commit/e8a99be1aff0f507a4744451b18f99f1658ee70e))
  * web support without cwd W-20175875 ([#1647](https://github.com/forcedotcom/source-deploy-retrieve/issues/1647)) ([6dd7c70](https://github.com/forcedotcom/source-deploy-retrieve/commit/6dd7c708defdd064ac34ba77d154cc91ab2cee2b))

## [4.0.97](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.96...4.0.97) (2025-11-09)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.34.2 to 1.35.0 ([#1997](https://github.com/jayree/sfdx-plugin-manifest/issues/1997)) ([eedaae9](https://github.com/jayree/sfdx-plugin-manifest/commit/eedaae9125c11016d03622bfd4bdc8ffa42f3fa5))
  * Migrate from BrowserFS to ZenFS ([#1996](https://github.com/isomorphic-git/isomorphic-git/issues/1996)) ([2e3274d](https://github.com/isomorphic-git/isomorphic-git/commit/2e3274ddf48686fc838775958428d08be77cb3c1))
  * Have build.test run build.pack as well ([#2238](https://github.com/isomorphic-git/isomorphic-git/issues/2238)) ([f16dd49](https://github.com/isomorphic-git/isomorphic-git/commit/f16dd49198c4a76b65d67f033d8defa0ebf3b086))

## [4.0.96](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.95...4.0.96) (2025-11-08)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1991](https://github.com/jayree/sfdx-plugin-manifest/issues/1991)) ([92171de](https://github.com/jayree/sfdx-plugin-manifest/commit/92171de6decb3a49e0f3c0e0bf05f950f8e74108))
  * add AccountPlanObjMeasCalcDef to metadata registry W-19623920 ([#1643](https://github.com/forcedotcom/source-deploy-retrieve/issues/1643)) ([f4e1d77](https://github.com/forcedotcom/source-deploy-retrieve/commit/f4e1d7777db91e9825da7c03355063e6cb98c8a9))

## [4.0.95](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.94...4.0.95) (2025-11-03)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.3.0 to 5.3.1 ([#1990](https://github.com/jayree/sfdx-plugin-manifest/issues/1990)) ([1d2d99f](https://github.com/jayree/sfdx-plugin-manifest/commit/1d2d99f78aaab42e3cae2d9f692f997a55647181))
  *   Performance improvement for stopNodes (By [Maciek Lamberski](https://github.com/macieklamberski))

## [4.0.94](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.93...4.0.94) (2025-11-02)


### Bug Fixes

* npmPublish ([8ca6adc](https://github.com/jayree/sfdx-plugin-manifest/commit/8ca6adc254789bba53acc356d5184063bda06e90))

## [4.0.93](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.92...4.0.93) (2025-11-02)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.5.1 to 7.5.2 ([#1985](https://github.com/jayree/sfdx-plugin-manifest/issues/1985)) ([7dffe8b](https://github.com/jayree/sfdx-plugin-manifest/commit/7dffe8b2f101d8e12f4c3fbb4648927c368c46ab))
  * **deps:** bump isomorphic-git from 1.34.0 to 1.34.2 ([714f524](https://github.com/forcedotcom/source-tracking/commit/714f5244ce8537f41f5f9a75c474efef11ab741e))

## [4.0.92](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.91...4.0.92) (2025-11-02)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.18 to 1.2.19 ([#1989](https://github.com/jayree/sfdx-plugin-manifest/issues/1989)) ([5614f99](https://github.com/jayree/sfdx-plugin-manifest/commit/5614f998f3cbfa361d60ee5dee76981ca548d69b))
  * **deps:** bump marked from 16.3.0 to 16.4.0 ([#814](https://github.com/jayree/changelog/issues/814)) ([43600ee](https://github.com/jayree/changelog/commit/43600ee43cd1ae6a8efd380a87999ebfebce19af))
  * **deps:** bump marked from 16.4.0 to 16.4.1 ([#824](https://github.com/jayree/changelog/issues/824)) ([4628b2c](https://github.com/jayree/changelog/commit/4628b2c0d75a3132d24ff5f11e85e1d86154ceaa))

## [4.0.91](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.90...4.0.91) (2025-10-30)


### Bug Fixes

* **deps:** bump @oclif/core from 4.7.2 to 4.8.0 ([#1977](https://github.com/jayree/sfdx-plugin-manifest/issues/1977)) ([39c4fdf](https://github.com/jayree/sfdx-plugin-manifest/commit/39c4fdf9f2acea57175899b4424facd6082b3fab))
  * show env in flag help ([97c0bde](https://github.com/oclif/core/commit/97c0bded336293f90aacbcf8255316fa0a1efe21))

## [4.0.90](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.89...4.0.90) (2025-10-30)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.23.3 to 8.23.4 ([#1976](https://github.com/jayree/sfdx-plugin-manifest/issues/1976)) ([3af69a8](https://github.com/jayree/sfdx-plugin-manifest/commit/3af69a8d238ff274c205fc144400df5de10e4a62))
  * add OAuth server default timeout W-19549750 ([#1245](https://github.com/forcedotcom/sfdx-core/issues/1245)) ([7889fda](https://github.com/forcedotcom/sfdx-core/commit/7889fda9b134c17e33543794bdc47195b3bb4e8c))
  * make oauth server timeout configurable ([#1246](https://github.com/forcedotcom/sfdx-core/issues/1246)) ([3a4658e](https://github.com/forcedotcom/sfdx-core/commit/3a4658e98fc81bf1db36864cba68a41d9aa16402))

## [4.0.89](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.88...4.0.89) (2025-10-30)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.34.0 to 1.34.2 ([#1978](https://github.com/jayree/sfdx-plugin-manifest/issues/1978)) ([efd8427](https://github.com/jayree/sfdx-plugin-manifest/commit/efd8427f9d2907adfa6a49d10f2fd070c02a6a0a))
  * fix header name in docs/onAuth.md ([#2225](https://github.com/isomorphic-git/isomorphic-git/issues/2225)) ([1e8e650](https://github.com/isomorphic-git/isomorphic-git/commit/1e8e65098878c15f817dc8f79f5159cf0df5a733))
  * improve fatal error message ([#2220](https://github.com/isomorphic-git/isomorphic-git/issues/2220)) ([ee6c7f5](https://github.com/isomorphic-git/isomorphic-git/commit/ee6c7f5fb9ed65ce6daaf77ff6977a934a9bc1e8))

## [4.0.88](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.87...4.0.88) (2025-10-30)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.5.0 to 7.5.1 ([#1975](https://github.com/jayree/sfdx-plugin-manifest/issues/1975)) ([ff07856](https://github.com/jayree/sfdx-plugin-manifest/commit/ff07856916de05ef8b86d2702fa290ad4d017e40))
  * **deps:** bump @salesforce/source-deploy-retrieve ([7cea2b3](https://github.com/forcedotcom/source-tracking/commit/7cea2b3b9eb805a73debb1971b55a3dca3e90699))

## [4.0.87](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.86...4.0.87) (2025-10-26)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.4.10 to 7.5.0 ([#1967](https://github.com/jayree/sfdx-plugin-manifest/issues/1967)) ([e2d13b9](https://github.com/jayree/sfdx-plugin-manifest/commit/e2d13b91ea07865a8806af76fd676dcd3ede93bf))
  * dependency updates and registry reuse W-19263112 ([#813](https://github.com/forcedotcom/source-tracking/issues/813)) ([2faf81d](https://github.com/forcedotcom/source-tracking/commit/2faf81d987bfe762891e695b5c7c195b1e763933))

## [4.0.86](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.85...4.0.86) (2025-10-26)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.4 to 12.2.5 ([#1971](https://github.com/jayree/sfdx-plugin-manifest/issues/1971)) ([f279bc9](https://github.com/jayree/sfdx-plugin-manifest/commit/f279bc9366d71eec8331e29347f565d574f47e97))
  * bump @oclif/table to 0.5.0 ([#690](https://github.com/salesforcecli/sf-plugins-core/issues/690)) ([e836c92](https://github.com/salesforcecli/sf-plugins-core/commit/e836c92edb24b682b0f0df7b5df60ec0ebcdda14))

## [4.0.85](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.84...4.0.85) (2025-10-23)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1968](https://github.com/jayree/sfdx-plugin-manifest/issues/1968)) ([177607a](https://github.com/jayree/sfdx-plugin-manifest/commit/177607a1a86b8ffcc959e20dddfd319d8ca6938a))
  * add FlowValueMap type to metadata registry W-20006675 ([#1642](https://github.com/forcedotcom/source-deploy-retrieve/issues/1642)) ([ecb131d](https://github.com/forcedotcom/source-deploy-retrieve/commit/ecb131d1f78bf96fa9e74955c9a64b3c709ba43a))
  * add ComputeExtension entity to metadata registry ([#1639](https://github.com/forcedotcom/source-deploy-retrieve/issues/1639)) ([26220de](https://github.com/forcedotcom/source-deploy-retrieve/commit/26220de087d76b9952f3950ba650968f0a9fb407))
  * web-scale-bug W-19982293 ([#1641](https://github.com/forcedotcom/source-deploy-retrieve/issues/1641)) ([8843ed6](https://github.com/forcedotcom/source-deploy-retrieve/commit/8843ed69574bce15175d2c3ad90639cb7ccbcd7b))
  * replace illegal chars in paths ([#1635](https://github.com/forcedotcom/source-deploy-retrieve/issues/1635)) ([2f3fb31](https://github.com/forcedotcom/source-deploy-retrieve/commit/2f3fb31f6e3089092fb561adee28f149a088e961))

## [4.0.84](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.83...4.0.84) (2025-10-23)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.23.2 to 8.23.3 ([#1966](https://github.com/jayree/sfdx-plugin-manifest/issues/1966)) ([a05865a](https://github.com/jayree/sfdx-plugin-manifest/commit/a05865a6d32224b0f36bf5e6783673ec9b33adb9))
  * bump salesforce/schemas ([cf6aaf3](https://github.com/forcedotcom/sfdx-core/commit/cf6aaf3b5f4567326644c61dda70700f993b2f48))
  * bump ts-types ([6ad56a9](https://github.com/forcedotcom/sfdx-core/commit/6ad56a9705989cd465e513cfd4c95fa6c2e774f7))
  * bump versions ([9920c39](https://github.com/forcedotcom/sfdx-core/commit/9920c394a3d1eb3368979b40b6764c1263ecdc11))
  * handle options object in readFile/readFileSync for isomorphic-git compatibility ([6239350](https://github.com/forcedotcom/sfdx-core/commit/623935073ffec748eb3e6472e374ebc0b673f130))
  * writefile api consistency ([fc8a88d](https://github.com/forcedotcom/sfdx-core/commit/fc8a88d352eac3f1fc2f0524c8c48cf2a0a89649))
  * only instantiate stateAggregator if no connection passed in ([6636048](https://github.com/forcedotcom/sfdx-core/commit/66360482aaf86101eb34361245a041216f616c71))

## [4.0.83](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.82...4.0.83) (2025-10-23)


### Bug Fixes

* **deps:** bump @oclif/core from 4.5.6 to 4.7.2 ([#1965](https://github.com/jayree/sfdx-plugin-manifest/issues/1965)) ([dea1603](https://github.com/jayree/sfdx-plugin-manifest/commit/dea16032d7c60603e0a58b0301ea3a7380781cbd))
  * support the 'combinable' & 'only' flag relationships ([#1487](https://github.com/oclif/core/issues/1487)) ([#1488](https://github.com/oclif/core/issues/1488)) ([d13b448](https://github.com/oclif/core/commit/d13b448f229f182b065e0847cf4b761b8f2cbbd8))
  * support allowNo with alias ([d6de26f](https://github.com/oclif/core/commit/d6de26fca79b63fac7b5f3d87f7d3a07bab7aa0a))
  * warn about unparsed arguments ([#1490](https://github.com/oclif/core/issues/1490)) ([5ad6bf0](https://github.com/oclif/core/commit/5ad6bf0dacd29519d724ebe0c695ceab4e4cfe13))
  * retain description when hiding summary in help ([#1493](https://github.com/oclif/core/issues/1493)) ([3647672](https://github.com/oclif/core/commit/36476723a934e6c1d4069a979da1ec4242f7e9eb))

## [4.0.82](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.81...4.0.82) (2025-10-16)


### Bug Fixes

* **deps:** bump @oclif/core from 4.5.5 to 4.5.6 ([#1963](https://github.com/jayree/sfdx-plugin-manifest/issues/1963)) ([71a4058](https://github.com/jayree/sfdx-plugin-manifest/commit/71a4058003173493de1144e5ee59b2689faa4c73))
  * first commit on custom autocomplete ([4bd2459](https://github.com/oclif/core/commit/4bd2459d0987b38a8334d024ba7630e7bb6861f2))
  * indicate whether an argument is optional in the help command ([#1453](https://github.com/oclif/core/issues/1453)) ([#1482](https://github.com/oclif/core/issues/1482)) ([94e46f8](https://github.com/oclif/core/commit/94e46f8d0405a4e0f6c008c8dfad6d70a8276e38))

## [4.0.81](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.80...4.0.81) (2025-10-11)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1957](https://github.com/jayree/sfdx-plugin-manifest/issues/1957)) ([d9241f4](https://github.com/jayree/sfdx-plugin-manifest/commit/d9241f4277987fd61fca89fc2524e35b01f284f5))
  * add DataMapper to registry ([#1629](https://github.com/forcedotcom/source-deploy-retrieve/issues/1629)) ([ec6b48a](https://github.com/forcedotcom/source-deploy-retrieve/commit/ec6b48a62c4ec96bb49b66e926ec4b9db057f5a7))
  * register IP entity [w-19860001] ([#1633](https://github.com/forcedotcom/source-deploy-retrieve/issues/1633)) ([06cf125](https://github.com/forcedotcom/source-deploy-retrieve/commit/06cf125e3e459c67d0a0dfe9508e19349aab15a9))  * Revert "@w-19860001: Registering Omnistudio Entities (#1630)" (#1631) ([a21f0de](https://github.com/forcedotcom/source-deploy-retrieve/commit/a21f0de1cd76c6ba45f6cffbcd51f575fcf9a876)), closes [#1630](https://github.com/forcedotcom/source-deploy-retrieve/issues/1630) [#1631](https://github.com/forcedotcom/source-deploy-retrieve/issues/1631)

## [4.0.80](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.79...4.0.80) (2025-10-05)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.33.2 to 1.34.0 ([#1952](https://github.com/jayree/sfdx-plugin-manifest/issues/1952)) ([6ab511b](https://github.com/jayree/sfdx-plugin-manifest/commit/6ab511b4812c4267874324acbe9b287effa0a5b6))
  * add 'create' operation to stash API ([#2211](https://github.com/isomorphic-git/isomorphic-git/issues/2211)) fix [#2207](https://github.com/isomorphic-git/isomorphic-git/issues/2207) ([c312c88](https://github.com/isomorphic-git/isomorphic-git/commit/c312c882113aed0c9ee09beee52ded9902383542))
  * fixes [#2138](https://github.com/isomorphic-git/isomorphic-git/issues/2138) stash push/pop issue with correct stash drop and adds regression test ([#2150](https://github.com/isomorphic-git/isomorphic-git/issues/2150)) ([555d7db](https://github.com/isomorphic-git/isomorphic-git/commit/555d7db7de81bc3e40ab339ad4756adb02f6686b))

## [4.0.79](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.78...4.0.79) (2025-10-05)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.23.1 to 8.23.2 ([#1954](https://github.com/jayree/sfdx-plugin-manifest/issues/1954)) ([57a984b](https://github.com/jayree/sfdx-plugin-manifest/commit/57a984b29ed29af21498f79634755571448350ff))
  * **deps:** bump @jsforce/jsforce-node from 3.10.4 to 3.10.8 ([cab85fd](https://github.com/forcedotcom/sfdx-core/commit/cab85fdde6929833c3ebb657586385fd25c66280))

## [4.0.78](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.77...4.0.78) (2025-10-05)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.2.5 to 5.3.0 ([#1951](https://github.com/jayree/sfdx-plugin-manifest/issues/1951)) ([dcdbbc2](https://github.com/jayree/sfdx-plugin-manifest/commit/dcdbbc280cde69bfe5ca8e3e6410c5d4a0ea1ea7))
  *   Use `Uint8Array` in place of `Buffer` in Parser

## [4.0.77](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.76...4.0.77) (2025-09-28)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.33.1 to 1.33.2 ([#1948](https://github.com/jayree/sfdx-plugin-manifest/issues/1948)) ([2e6d7c0](https://github.com/jayree/sfdx-plugin-manifest/commit/2e6d7c088dccd0280c1c21faecadb6d268dfe78b))
  * do not incorrectly mark valid ref names as invalid ([#2206](https://github.com/isomorphic-git/isomorphic-git/issues/2206)) ([ea52fe1](https://github.com/isomorphic-git/isomorphic-git/commit/ea52fe1738cd959fe082fdc821a71b1c7cc4603d))

## [4.0.76](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.75...4.0.76) (2025-09-22)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1945](https://github.com/jayree/sfdx-plugin-manifest/issues/1945)) ([79f1c98](https://github.com/jayree/sfdx-plugin-manifest/commit/79f1c98847b1716b9a0f6a87275d923236aa045e))

## [4.0.75](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.74...4.0.75) (2025-09-22)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.16 to 1.2.18 ([#1944](https://github.com/jayree/sfdx-plugin-manifest/issues/1944)) ([4f1be2b](https://github.com/jayree/sfdx-plugin-manifest/commit/4f1be2b6c1de9ae730e081b0799a5916ea345259))
  * **deps:** bump fs-extra from 11.3.1 to 11.3.2 ([#789](https://github.com/jayree/changelog/issues/789)) ([8ab0cf6](https://github.com/jayree/changelog/commit/8ab0cf6f724791573e78620fadec4a3555ff4af6))
  * **deps:** bump marked from 16.2.1 to 16.3.0 ([#790](https://github.com/jayree/changelog/issues/790)) ([b701c0e](https://github.com/jayree/changelog/commit/b701c0e1726574ec21cc26c1f10cc8a471981ae8))
  * **deps:** bump braces from 3.0.2 to 3.0.3 ([#794](https://github.com/jayree/changelog/issues/794)) ([6a3f1ad](https://github.com/jayree/changelog/commit/6a3f1ad6b2b22f4252063d2a019e17d852077f34))

## [4.0.74](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.73...4.0.74) (2025-09-21)


### Bug Fixes

* **deps:** bump @oclif/core from 4.5.3 to 4.5.4 ([#1941](https://github.com/jayree/sfdx-plugin-manifest/issues/1941)) ([17e461a](https://github.com/jayree/sfdx-plugin-manifest/commit/17e461ac3db8c06f13ac2e328ee8de49985d549c))
  * **deps:** bump debug from 4.4.1 to 4.4.3 ([922c216](https://github.com/oclif/core/commit/922c216dfa1501ca8d9ba6572a8ed1a560b06a0e))

## [4.0.73](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.72...4.0.73) (2025-09-14)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1936](https://github.com/jayree/sfdx-plugin-manifest/issues/1936)) ([7aad562](https://github.com/jayree/sfdx-plugin-manifest/commit/7aad562678ac71d9ece1bebbf46b703e2c6864f2))
  * **deps:** bump @salesforce/core from 8.23.0 to 8.23.1 ([#1620](https://github.com/forcedotcom/source-deploy-retrieve/issues/1620)) ([6f7d573](https://github.com/forcedotcom/source-deploy-retrieve/commit/6f7d573e63aca119eaa2ad9f83dcf3561b9bd08b))

## [4.0.72](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.71...4.0.72) (2025-09-12)


### Bug Fixes

* **deps:** bump @oclif/core from 4.5.2 to 4.5.3 ([#1935](https://github.com/jayree/sfdx-plugin-manifest/issues/1935)) ([901dda9](https://github.com/jayree/sfdx-plugin-manifest/commit/901dda9edee2b528d21ca73eb0897c2a433249d4))
  * **parser:** stdin compacting issue on multiline input ([#1459](https://github.com/oclif/core/issues/1459)) ([#1460](https://github.com/oclif/core/issues/1460)) ([cc15549](https://github.com/oclif/core/commit/cc1554911d14b85d7b8209a587f252732c3b78f1))

## [4.0.71](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.70...4.0.71) (2025-09-07)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1931](https://github.com/jayree/sfdx-plugin-manifest/issues/1931)) ([69e423f](https://github.com/jayree/sfdx-plugin-manifest/commit/69e423f59e29d6e7656d15631608fc03e5b4b1d2))
  * **deps:** bump @salesforce/core from 8.19.1 to 8.23.0 ([#1618](https://github.com/forcedotcom/source-deploy-retrieve/issues/1618)) ([5efb861](https://github.com/forcedotcom/source-deploy-retrieve/commit/5efb861014a9533290c9c5deb3962d212c8794f6))

## [4.0.70](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.69...4.0.70) (2025-09-07)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.23.0 to 8.23.1 ([#1929](https://github.com/jayree/sfdx-plugin-manifest/issues/1929)) ([3d94f0e](https://github.com/jayree/sfdx-plugin-manifest/commit/3d94f0ebbb174c36fbf4d8fb01bc69dce2cb9656))
  * **deps:** bump @salesforce/kit from 3.2.2 to 3.2.4 ([8766f50](https://github.com/forcedotcom/sfdx-core/commit/8766f502acfe6d56146905f4bb34a47f753cbc28))

## [4.0.69](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.68...4.0.69) (2025-09-05)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.2.3 to 3.2.4 ([#1923](https://github.com/jayree/sfdx-plugin-manifest/issues/1923)) ([ade9c34](https://github.com/jayree/sfdx-plugin-manifest/commit/ade9c34dfff2bcdb51badb489a33b33194a7d1c7))
  * oss compliance ([1d7cda1](https://github.com/forcedotcom/kit/commit/1d7cda148eeb233de0c52e7b9304cca211b3eebc))

## [4.0.68](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.67...4.0.68) (2025-09-05)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.15 to 1.2.16 ([#1920](https://github.com/jayree/sfdx-plugin-manifest/issues/1920)) ([b20fac3](https://github.com/jayree/sfdx-plugin-manifest/commit/b20fac3ddab352386f8080f89f2caadb45b1a681))
  * **deps:** bump marked from 16.2.0 to 16.2.1 ([#758](https://github.com/jayree/changelog/issues/758)) ([0ac48f0](https://github.com/jayree/changelog/commit/0ac48f0115066a8617c132becf7a69df4b725b1a))

## [4.0.67](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.66...4.0.67) (2025-09-05)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.22.0 to 8.23.0 ([#1921](https://github.com/jayree/sfdx-plugin-manifest/issues/1921)) ([ad43edf](https://github.com/jayree/sfdx-plugin-manifest/commit/ad43edf6b7670127b98d59735cb439c293ccdb68))
  * added commands for bundles ([ab33004](https://github.com/forcedotcom/sfdx-core/commit/ab330042a724d098d983335e0d364ab1a45f1a85))

## [4.0.66](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.65...4.0.66) (2025-09-05)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.4.9 to 7.4.10 ([#1922](https://github.com/jayree/sfdx-plugin-manifest/issues/1922)) ([53ecf61](https://github.com/jayree/sfdx-plugin-manifest/commit/53ecf615b60c4af4e2b2b79ade16ed92efc44550))
  * oss compliance ([286dc8d](https://github.com/forcedotcom/source-tracking/commit/286dc8d54aca1131dc60f47341bbe038b8559f57))

## [4.0.65](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.64...4.0.65) (2025-09-01)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1915](https://github.com/jayree/sfdx-plugin-manifest/issues/1915)) ([303f1ea](https://github.com/jayree/sfdx-plugin-manifest/commit/303f1ea843d165f1cafdd810d1c82eec8f1e75e2))
  * oss compliance ([#1615](https://github.com/forcedotcom/source-deploy-retrieve/issues/1615)) ([1da5df0](https://github.com/forcedotcom/source-deploy-retrieve/commit/1da5df0e637f26e02e0195ac8b7243cfbdc72534))

## [4.0.64](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.63...4.0.64) (2025-08-29)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1913](https://github.com/jayree/sfdx-plugin-manifest/issues/1913)) ([405b501](https://github.com/jayree/sfdx-plugin-manifest/commit/405b5010ad496e053d074b3dffb4e491d15ac3f1))
  * @W-19405722 - Cataloged Artifact Version directory ([#1614](https://github.com/forcedotcom/source-deploy-retrieve/issues/1614)) ([1ecacbf](https://github.com/forcedotcom/source-deploy-retrieve/commit/1ecacbf3e85921bb5ae4854ac4663277619ca433))

## [4.0.63](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.62...4.0.63) (2025-08-29)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.33.0 to 1.33.1 ([#1914](https://github.com/jayree/sfdx-plugin-manifest/issues/1914)) ([7a48b25](https://github.com/jayree/sfdx-plugin-manifest/commit/7a48b25170d18d3c947ad28a0e95ec4869bc968d))
  * update sha.js ([#2190](https://github.com/isomorphic-git/isomorphic-git/issues/2190)) ([4ede00f](https://github.com/isomorphic-git/isomorphic-git/commit/4ede00f7a4cc0dc2235a2fbedeb2c09a3bec82ce))

## [4.0.62](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.61...4.0.62) (2025-08-26)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.21.3 to 8.22.0 ([#1911](https://github.com/jayree/sfdx-plugin-manifest/issues/1911)) ([177a8f7](https://github.com/jayree/sfdx-plugin-manifest/commit/177a8f74f073e4ae3494c38b3cf8d8825071a5d7))
  * support code builder web auth ([a24a42e](https://github.com/forcedotcom/sfdx-core/commit/a24a42e7189e950ac4c67c5174350141fb76b372))
  * update messages and env vars ([086b9b3](https://github.com/forcedotcom/sfdx-core/commit/086b9b301c94aa0333212b607b00b8846e44aea1))
  * throw errors properly and fix logger ([33b0491](https://github.com/forcedotcom/sfdx-core/commit/33b0491bde35a8edff58befb509e0c32953c9b26))
  * correct redirect uri ([25cc593](https://github.com/forcedotcom/sfdx-core/commit/25cc5937d905be2f7737baf4218e2c2670a0447e))
  * update redirect uri ([baaf79f](https://github.com/forcedotcom/sfdx-core/commit/baaf79f7b7df4fc0c992cff242447eb6152617ac))

## [4.0.61](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.60...4.0.61) (2025-08-24)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.21.2 to 8.21.3 ([#1908](https://github.com/jayree/sfdx-plugin-manifest/issues/1908)) ([e835d43](https://github.com/jayree/sfdx-plugin-manifest/commit/e835d43f9dc79eae93c6c75a62e0929d339979f1))
  * **deps:** bump @jsforce/jsforce-node from 3.10.1 to 3.10.4 ([f3c408d](https://github.com/forcedotcom/sfdx-core/commit/f3c408dbc246ad8a352a071093ea23f3ff2e6dfc))

## [4.0.60](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.59...4.0.60) (2025-08-22)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.19.1 to 8.21.1 ([#1907](https://github.com/jayree/sfdx-plugin-manifest/issues/1907)) ([6279be1](https://github.com/jayree/sfdx-plugin-manifest/commit/6279be15fd6edc3b96aed84aab8727b307477a3d))
  * support code builder web auth ([a24a42e](https://github.com/forcedotcom/sfdx-core/commit/a24a42e7189e950ac4c67c5174350141fb76b372))
  * deprecate `DeviceOauthService` and types - W-19362390 ([#1227](https://github.com/forcedotcom/sfdx-core/issues/1227)) ([accb16c](https://github.com/forcedotcom/sfdx-core/commit/accb16c1e8fc6b7063e59eafcc9fc5a70b96831f))
  * support code builder web auth ([a24a42e](https://github.com/forcedotcom/sfdx-core/commit/a24a42e7189e950ac4c67c5174350141fb76b372))
  * add global to top-level exports ([1373c97](https://github.com/forcedotcom/sfdx-core/commit/1373c976500584eace12dad9613eb30d0ff8201d))
  * update redirect uri ([baaf79f](https://github.com/forcedotcom/sfdx-core/commit/baaf79f7b7df4fc0c992cff242447eb6152617ac))
  * **deps:** bump faye from 1.4.0 to 1.4.1 ([183ca70](https://github.com/forcedotcom/sfdx-core/commit/183ca70fc9420425096688fe703200e35418c217))
  * correct redirect uri ([25cc593](https://github.com/forcedotcom/sfdx-core/commit/25cc5937d905be2f7737baf4218e2c2670a0447e))
  * throw errors properly and fix logger ([33b0491](https://github.com/forcedotcom/sfdx-core/commit/33b0491bde35a8edff58befb509e0c32953c9b26))
  * correct redirect uri ([25cc593](https://github.com/forcedotcom/sfdx-core/commit/25cc5937d905be2f7737baf4218e2c2670a0447e))
  * update redirect uri ([baaf79f](https://github.com/forcedotcom/sfdx-core/commit/baaf79f7b7df4fc0c992cff242447eb6152617ac))

## [4.0.59](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.58...4.0.59) (2025-08-22)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1905](https://github.com/jayree/sfdx-plugin-manifest/issues/1905)) ([480663f](https://github.com/jayree/sfdx-plugin-manifest/commit/480663f6ec221b0a3c81c36f28fb9747cf88d3c1))
  * replace deprecated node FS prop W-19160014 ([#1607](https://github.com/forcedotcom/source-deploy-retrieve/issues/1607)) ([25ad04e](https://github.com/forcedotcom/source-deploy-retrieve/commit/25ad04e01763a2b747efcfc19279b0951837ab22))
  * add support for FieldMappingConfig and fieldMappingConfigItem ([#1608](https://github.com/forcedotcom/source-deploy-retrieve/issues/1608)) ([083f4c2](https://github.com/forcedotcom/source-deploy-retrieve/commit/083f4c27f8499e1aeaf32a6284f91d193b660a47))

## [4.0.58](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.57...4.0.58) (2025-08-22)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.14 to 1.2.15 ([#1904](https://github.com/jayree/sfdx-plugin-manifest/issues/1904)) ([283eec1](https://github.com/jayree/sfdx-plugin-manifest/commit/283eec1c6711ed253eac78b6d58f6e69b4fb8a28))
  * **deps:** bump marked from 16.1.2 to 16.2.0 ([#755](https://github.com/jayree/changelog/issues/755)) ([7275d9e](https://github.com/jayree/changelog/commit/7275d9e148ea24becea525e730962c2684ffdb38))

## [4.0.57](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.56...4.0.57) (2025-08-22)


### Bug Fixes

* **deps:** bump sha.js from 2.4.11 to 2.4.12 ([#1903](https://github.com/jayree/sfdx-plugin-manifest/issues/1903)) ([915b00c](https://github.com/jayree/sfdx-plugin-manifest/commit/915b00c5ca0553d033cca7adfa2226d564782b3e))

## [4.0.56](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.55...4.0.56) (2025-08-17)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1902](https://github.com/jayree/sfdx-plugin-manifest/issues/1902)) ([75c1878](https://github.com/jayree/sfdx-plugin-manifest/commit/75c1878ba70c4ed25fa547e3da5402d2fe97f5e3))
  * **deps:** bump @salesforce/types from 1.3.0 to 1.4.0 ([#1606](https://github.com/forcedotcom/source-deploy-retrieve/issues/1606)) ([243d156](https://github.com/forcedotcom/source-deploy-retrieve/commit/243d15686ca1e50cee685931795d6e424af29601))

## [4.0.55](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.54...4.0.55) (2025-08-17)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.32.3 to 1.33.0 ([#1898](https://github.com/jayree/sfdx-plugin-manifest/issues/1898)) ([3de3483](https://github.com/jayree/sfdx-plugin-manifest/commit/3de3483087141fc0d293120786b282829c43ebd2))
  * expose managers + some models ([#2139](https://github.com/isomorphic-git/isomorphic-git/issues/2139)) ([adfee07](https://github.com/isomorphic-git/isomorphic-git/commit/adfee074cf35c8face52ce0fdb9a455e048f8726))

## [4.0.54](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.53...4.0.54) (2025-08-14)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1896](https://github.com/jayree/sfdx-plugin-manifest/issues/1896)) ([018f18b](https://github.com/jayree/sfdx-plugin-manifest/commit/018f18b9900c44d8ad0405829f6291e5ca80c553))
  * add support for UiPreviewMessageTabDef - W-19327351 ([#1603](https://github.com/forcedotcom/source-deploy-retrieve/issues/1603)) ([60bf412](https://github.com/forcedotcom/source-deploy-retrieve/commit/60bf412c984d06ce31d649f67e9caabbc5aa6ff0))
  * **deps:** bump yaml from 2.7.1 to 2.8.1 ([#1602](https://github.com/forcedotcom/source-deploy-retrieve/issues/1602)) ([50444b3](https://github.com/forcedotcom/source-deploy-retrieve/commit/50444b3cd794db26c87e3a5c16c81330129b49e8))

## [4.0.53](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.52...4.0.53) (2025-08-08)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.18.7 to 8.19.1 ([#1891](https://github.com/jayree/sfdx-plugin-manifest/issues/1891)) ([f4f6f2c](https://github.com/jayree/sfdx-plugin-manifest/commit/f4f6f2c1682b515312994343e2548f1801a01f3c))
  * virtualized-fs ([8be04a2](https://github.com/forcedotcom/sfdx-core/commit/8be04a25944eac1c5d31275405de69aa5018bcd8))
  * bump jsforce ([#1223](https://github.com/forcedotcom/sfdx-core/issues/1223)) ([a7d0d1d](https://github.com/forcedotcom/sfdx-core/commit/a7d0d1dde4b9cc2be171777116e75e947382142b))

## [4.0.52](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.51...4.0.52) (2025-08-08)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.32.2 to 1.32.3 ([#1892](https://github.com/jayree/sfdx-plugin-manifest/issues/1892)) ([5b557af](https://github.com/jayree/sfdx-plugin-manifest/commit/5b557afd5d07fb466b5781abe3d5eecec58e361e))
  * improve hashblob performance up to 100% faster ([#2144](https://github.com/isomorphic-git/isomorphic-git/issues/2144)) ([a8551a8](https://github.com/isomorphic-git/isomorphic-git/commit/a8551a8cf21179814818a38599c52381ddb91023))

## [4.0.51](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.50...4.0.51) (2025-08-08)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.3 to 12.2.4 ([#1889](https://github.com/jayree/sfdx-plugin-manifest/issues/1889)) ([2284ebc](https://github.com/jayree/sfdx-plugin-manifest/commit/2284ebc2bafd9334f3cdfe76a3da08508039057b))
  * bump deps ([22387c3](https://github.com/salesforcecli/sf-plugins-core/commit/22387c3cdb67f39afe279caf790cd1ae489660cc))

## [4.0.50](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.49...4.0.50) (2025-08-08)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.12 to 1.2.14 ([#1887](https://github.com/jayree/sfdx-plugin-manifest/issues/1887)) ([d4ae391](https://github.com/jayree/sfdx-plugin-manifest/commit/d4ae3913d2f37f9c6f4e4329c797784dc34673f6))
  * **deps:** bump marked from 16.1.1 to 16.1.2 ([#729](https://github.com/jayree/changelog/issues/729)) ([bc72fb3](https://github.com/jayree/changelog/commit/bc72fb3c804e684256c017e980e8bb702707e513))
  * **deps:** bump fs-extra from 11.3.0 to 11.3.1 ([#738](https://github.com/jayree/changelog/issues/738)) ([d52629d](https://github.com/jayree/changelog/commit/d52629da858b26b82eb3c9551811466b6f1fbee3))

## [4.0.49](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.48...4.0.49) (2025-08-03)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1884](https://github.com/jayree/sfdx-plugin-manifest/issues/1884)) ([81a2d94](https://github.com/jayree/sfdx-plugin-manifest/commit/81a2d949810175d252c7df2aaeabddbd09d30be6))
  * add logs to detect forceignored files W-18715150 ([#1596](https://github.com/forcedotcom/source-deploy-retrieve/issues/1596)) ([3006ca0](https://github.com/forcedotcom/source-deploy-retrieve/commit/3006ca00584d2c6fa635536d15a329f0cbccbdcf))

## [4.0.48](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.47...4.0.48) (2025-08-03)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.18.5 to 8.18.7 ([#1886](https://github.com/jayree/sfdx-plugin-manifest/issues/1886)) ([8e7e70a](https://github.com/jayree/sfdx-plugin-manifest/commit/8e7e70a7ca2b32ba4ca3709bdb411c6cc174eeba))
  * **deps:** bump @salesforce/schemas from 1.9.0 to 1.9.1 ([5577f15](https://github.com/forcedotcom/sfdx-core/commit/5577f151a0cedc4191ff85d2cf391ab1d4310b11))
  * bump jsforce to drop old`form-data` version([#1220](https://github.com/forcedotcom/sfdx-core/issues/1220)) ([1ff4acd](https://github.com/forcedotcom/sfdx-core/commit/1ff4acdf67a49a117a1e05e1fe4e19b9bbaa30c4))

## [4.0.47](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.46...4.0.47) (2025-07-31)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.11 to 1.2.12 ([#1883](https://github.com/jayree/sfdx-plugin-manifest/issues/1883)) ([24c8249](https://github.com/jayree/sfdx-plugin-manifest/commit/24c82493bd15ca13aa6031252562a7e9e1e75c31))
  * **deps:** bump marked from 16.0.0 to 16.1.1 ([#720](https://github.com/jayree/changelog/issues/720)) ([507d3cb](https://github.com/jayree/changelog/commit/507d3cbd6baa58e3add7f4c704d627dcc74d1dca))

## [4.0.46](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.45...4.0.46) (2025-07-31)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1882](https://github.com/jayree/sfdx-plugin-manifest/issues/1882)) ([5736d3a](https://github.com/jayree/sfdx-plugin-manifest/commit/5736d3a8fa97f8a7056305350fc52508a7a1c374))
  * add new deploy status W-19159018 ([#1595](https://github.com/forcedotcom/source-deploy-retrieve/issues/1595)) ([44eb14e](https://github.com/forcedotcom/source-deploy-retrieve/commit/44eb14e5dae0af310405e7c27166a583509f5da4))

## [4.0.45](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.44...4.0.45) (2025-07-26)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.32.1 to 1.32.2 ([#1875](https://github.com/jayree/sfdx-plugin-manifest/issues/1875)) ([55a7d38](https://github.com/jayree/sfdx-plugin-manifest/commit/55a7d388e5eb2427fabda03439bf4ffbffa95b2a))
  * add support for subpath exports ([#2116](https://github.com/isomorphic-git/isomorphic-git/issues/2116)) ([f72bdc2](https://github.com/isomorphic-git/isomorphic-git/commit/f72bdc295114c8a9134038220588a724acaf2834))

## [4.0.44](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.43...4.0.44) (2025-07-26)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1874](https://github.com/jayree/sfdx-plugin-manifest/issues/1874)) ([10f1a84](https://github.com/jayree/sfdx-plugin-manifest/commit/10f1a849f1898d8c198217cb47ac29897c7e2143))
  * add `RuleLibraryDefinition` metadata type ([#1588](https://github.com/forcedotcom/source-deploy-retrieve/issues/1588)) ([d63a408](https://github.com/forcedotcom/source-deploy-retrieve/commit/d63a40880715c29af0cb8290a4d559c0a17d1a49))

## [4.0.43](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.42...4.0.43) (2025-07-26)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.18.3 to 8.18.5 ([#1876](https://github.com/jayree/sfdx-plugin-manifest/issues/1876)) ([442945c](https://github.com/jayree/sfdx-plugin-manifest/commit/442945cc275f5adaf2557b111cb4cab1c4cb2b04))
  * include status of the scratch creation in timeout  error W-18895089 ([#1207](https://github.com/forcedotcom/sfdx-core/issues/1207)) ([ff15205](https://github.com/forcedotcom/sfdx-core/commit/ff152055a6ae6325693471e47bb80e4dde4024e1))
  * update timeout error msg ([1590fda](https://github.com/forcedotcom/sfdx-core/commit/1590fda67ce79581d820c9b34a315eeec13b41e8))

## [4.0.42](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.41...4.0.42) (2025-07-24)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.4.7 to 7.4.9 ([#1865](https://github.com/jayree/sfdx-plugin-manifest/issues/1865)) ([2217e66](https://github.com/jayree/sfdx-plugin-manifest/commit/2217e664f7f1eff59993baf5debb47f0cefc651c))
  * handle case with leading seperator ([b749313](https://github.com/forcedotcom/source-tracking/commit/b7493137b84d56d2bfdc2c5405e2d6731a4348e1))
  * exit early if the file path is definitely not in the folder path ([c6c916c](https://github.com/forcedotcom/source-tracking/commit/c6c916c19e63d9c01654130e0fd909f971b77bd1))
  * getSequential avoid processing filePaths multiple times ([5d75b06](https://github.com/forcedotcom/source-tracking/commit/5d75b06716a91bad348d5948bf48f5662a043944))
  * **deps:** bump @salesforce/source-deploy-retrieve ([42facf5](https://github.com/forcedotcom/source-tracking/commit/42facf5794e4d2f9857d313aad7089c8cbe20dee))

## [4.0.41](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.40...4.0.41) (2025-07-24)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1873](https://github.com/jayree/sfdx-plugin-manifest/issues/1873)) ([9671edc](https://github.com/jayree/sfdx-plugin-manifest/commit/9671edc80f1ef23945c9f91f7b43233d5f5bc47a))
  * for W-19029417 - fix finalzing MDAPI state ([#1585](https://github.com/forcedotcom/source-deploy-retrieve/issues/1585)) ([66d6cf0](https://github.com/forcedotcom/source-deploy-retrieve/commit/66d6cf0ec2b9243d2be55acdac68e84198fc48b3))
  * **deps:** bump form-data from 4.0.0 to 4.0.4 ([#1592](https://github.com/forcedotcom/source-deploy-retrieve/issues/1592)) ([461fcbf](https://github.com/forcedotcom/source-deploy-retrieve/commit/461fcbf63baf6c01b705da4bf8ef4fa98b4bd646))
  * **deps:** bump tough-cookie from 4.1.2 to 5.1.2 ([#1586](https://github.com/forcedotcom/source-deploy-retrieve/issues/1586)) ([d603807](https://github.com/forcedotcom/source-deploy-retrieve/commit/d603807273b466b90f24da8e8eb33ca3c34c18c2))
  * W-18991079 - filter out empty dirs when resolving components from path ([#1589](https://github.com/forcedotcom/source-deploy-retrieve/issues/1589)) ([25899bd](https://github.com/forcedotcom/source-deploy-retrieve/commit/25899bde11907509393030892ab83e68e38f18ca))
  * **deps:** bump braces from 3.0.2 to 3.0.3 ([#1587](https://github.com/forcedotcom/source-deploy-retrieve/issues/1587)) ([3b5cf33](https://github.com/forcedotcom/source-deploy-retrieve/commit/3b5cf3303400259b494fcf45294d3921eb678761))

## [4.0.40](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.39...4.0.40) (2025-07-24)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.18.1 to 8.18.3 ([#1870](https://github.com/jayree/sfdx-plugin-manifest/issues/1870)) ([a742fd4](https://github.com/jayree/sfdx-plugin-manifest/commit/a742fd4961b5720ae8eb5f5ad7677d7d91d90e0d))
  * package.json & yarn.lock to reduce vulnerabilities ([072f2cb](https://github.com/forcedotcom/sfdx-core/commit/072f2cbb05c7c14278c402bbcf17314ebc40b098))
  * examples/package.json & examples/yarn.lock to reduce vulnerabilities ([e7a30b6](https://github.com/forcedotcom/sfdx-core/commit/e7a30b684adbc8f27f63327ea847f65463e6b881))

## [4.0.39](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.38...4.0.39) (2025-07-24)


### Bug Fixes

* align with module updates ([#1868](https://github.com/jayree/sfdx-plugin-manifest/issues/1868)) ([77ccf02](https://github.com/jayree/sfdx-plugin-manifest/commit/77ccf02836869222fd13f01f1d5f08b86a55ab43))

## [4.0.38](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.37...4.0.38) (2025-07-12)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.17.0 to 8.18.1 ([#1854](https://github.com/jayree/sfdx-plugin-manifest/issues/1854)) ([241cc23](https://github.com/jayree/sfdx-plugin-manifest/commit/241cc239ab0bfc0b74d6962c53326cb4a1c00452))
  * **org:** add `frontdoor` methods @W-18944112@ ([#1209](https://github.com/forcedotcom/sfdx-core/issues/1209)) ([7b3292b](https://github.com/forcedotcom/sfdx-core/commit/7b3292b78f226bdf61d3487a58002686ec148d83))
  * trigger release for [#1209](https://github.com/forcedotcom/sfdx-core/issues/1209) ([7c69c9a](https://github.com/forcedotcom/sfdx-core/commit/7c69c9a20a13cfe490b61e53f89beb7cd55fa29e))

## [4.0.37](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.36...4.0.37) (2025-07-12)


### Bug Fixes

* **deps:** bump @oclif/core from 4.4.1 to 4.5.0 ([#1855](https://github.com/jayree/sfdx-plugin-manifest/issues/1855)) ([5e19d8c](https://github.com/jayree/sfdx-plugin-manifest/commit/5e19d8c488ee79fb62a5dfa1c8a8c2d79e6398d0))
  * add error & Command to finally hook options ([#1422](https://github.com/oclif/core/issues/1422)) ([9dd3bca](https://github.com/oclif/core/commit/9dd3bcac43a3f40fb5cd07abc2d1b9415091d82a)), closes [#1417](https://github.com/oclif/core/issues/1417)

## [4.0.36](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.35...4.0.36) (2025-07-12)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1852](https://github.com/jayree/sfdx-plugin-manifest/issues/1852)) ([836980c](https://github.com/jayree/sfdx-plugin-manifest/commit/836980c409a93bb118271440f429eec13739e0e4))
  * add externalstorageprvdconfig to metadata registry ([#1581](https://github.com/forcedotcom/source-deploy-retrieve/issues/1581)) ([ab25cf1](https://github.com/forcedotcom/source-deploy-retrieve/commit/ab25cf14bab0de27ce9659438bd23e28b6b803a8))

## [4.0.35](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.34...4.0.35) (2025-07-06)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.10 to 1.2.11 ([#1847](https://github.com/jayree/sfdx-plugin-manifest/issues/1847)) ([1f62b94](https://github.com/jayree/sfdx-plugin-manifest/commit/1f62b943c28cabc54aa32fad9080dad83bc60f30))
  * **deps:** bump marked from 15.0.12 to 16.0.0 ([6235c07](https://github.com/jayree/changelog/commit/6235c070ac7a9ef069d8102d75b9034e26b55b4b))

## [4.0.34](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.33...4.0.34) (2025-07-06)


### Bug Fixes

* **deps:** bump @oclif/core from 4.4.0 to 4.4.1 ([#1849](https://github.com/jayree/sfdx-plugin-manifest/issues/1849)) ([e4dae1c](https://github.com/jayree/sfdx-plugin-manifest/commit/e4dae1ce18f98a6cc8f113fe45802726c398be1d))
  * do not list hidden arguments in usage ([#1412](https://github.com/oclif/core/issues/1412)) ([#1413](https://github.com/oclif/core/issues/1413)) ([33d8dda](https://github.com/oclif/core/commit/33d8dda070c1c19275cf1118a8b5ae7c792a93a3))

## [4.0.33](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.32...4.0.33) (2025-07-01)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1842](https://github.com/jayree/sfdx-plugin-manifest/issues/1842)) ([3482aa5](https://github.com/jayree/sfdx-plugin-manifest/commit/3482aa57482b8c80a1c8e67a8f77cfc77ad2881b))
  * add ApiNamedQuery to metadataRegistry ([#1580](https://github.com/forcedotcom/source-deploy-retrieve/issues/1580)) ([f9de27e](https://github.com/forcedotcom/source-deploy-retrieve/commit/f9de27e0143dd3c740441d20ce69c4ee6ce22ce9))

## [4.0.32](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.31...4.0.32) (2025-06-29)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.32.0 to 1.32.1 ([#1839](https://github.com/jayree/sfdx-plugin-manifest/issues/1839)) ([4d05a7f](https://github.com/jayree/sfdx-plugin-manifest/commit/4d05a7fdb234c73963d9efb793579cb46a45bcc2))
  * mergeTree handles modifications in both trees ([#2122](https://github.com/isomorphic-git/isomorphic-git/issues/2122)) ([186b428](https://github.com/isomorphic-git/isomorphic-git/commit/186b42824afcdfb1f4ff392727f2cb58e9244ecf))

## [4.0.31](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.30...4.0.31) (2025-06-29)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.4.6 to 7.4.7 ([#1841](https://github.com/jayree/sfdx-plugin-manifest/issues/1841)) ([8d01078](https://github.com/jayree/sfdx-plugin-manifest/commit/8d01078c47fdb33359bfbd4a0e10ae3025720349))
  * **deps:** bump @salesforce/core from 8.14.0 to 8.15.0 ([5013f3c](https://github.com/forcedotcom/source-tracking/commit/5013f3cd590e9a24ecab4da1375bd55f73dfd566))

## [4.0.30](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.29...4.0.30) (2025-06-27)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.2 to 12.2.3 ([#1836](https://github.com/jayree/sfdx-plugin-manifest/issues/1836)) ([b2c5741](https://github.com/jayree/sfdx-plugin-manifest/commit/b2c5741b44ff619294c0e5a6915ee02031b51a77))
  * update to latest sfdx-core ([cacc018](https://github.com/salesforcecli/sf-plugins-core/commit/cacc018ac5a9bc1a372096d4fa5f2caad715409e))

## [4.0.29](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.28...4.0.29) (2025-06-27)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.31.0 to 1.32.0 ([#1837](https://github.com/jayree/sfdx-plugin-manifest/issues/1837)) ([20ff4c5](https://github.com/jayree/sfdx-plugin-manifest/commit/20ff4c514f177a9cf208ecfec379a699d8a48834))
  * (merge --allow-unrelated-histories) adding parameter to merge unrelated branches ([#2121](https://github.com/isomorphic-git/isomorphic-git/issues/2121)) ([77715e1](https://github.com/isomorphic-git/isomorphic-git/commit/77715e192bb189cb6e0ec24755723b643289093c))
  * Handling of deleted trees on checkout ([#2114](https://github.com/isomorphic-git/isomorphic-git/issues/2114)) ([c247e5b](https://github.com/isomorphic-git/isomorphic-git/commit/c247e5b1ce8b52964a3e2487ffeafc3376fee980))

## [4.0.28](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.27...4.0.28) (2025-06-27)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.14.0 to 8.15.0 ([#1838](https://github.com/jayree/sfdx-plugin-manifest/issues/1838)) ([351dbea](https://github.com/jayree/sfdx-plugin-manifest/commit/351dbea9e81257988fc10682b114e0f900cad915))
  * add features query ([52d7356](https://github.com/forcedotcom/sfdx-core/commit/52d7356d76f57f6d56cb31c3ffbb7041b48c8e5d))
  * add query function ([b1b1f7e](https://github.com/forcedotcom/sfdx-core/commit/b1b1f7e426c4cb8002933e498d27d314f1ca869b))
  * ensure that colored logs are on by default ([#1206](https://github.com/forcedotcom/sfdx-core/issues/1206)) ([c393593](https://github.com/forcedotcom/sfdx-core/commit/c393593bbf6ceef4dbeae1758c730b42bc0cea47))
  * add feature to org test ([783854c](https://github.com/forcedotcom/sfdx-core/commit/783854cfd63ea8d480216c1a81230c23c04f55fb))
  * add validation and XOR types ([7cf7b75](https://github.com/forcedotcom/sfdx-core/commit/7cf7b756ea932183bc1f2f45b3a01b0ad0e84642))
  * array in test format ([4827231](https://github.com/forcedotcom/sfdx-core/commit/4827231fe71b60a9207cf2d383d210b141ae5132))
  * remove query function and add sandboxinfo field ([a972c87](https://github.com/forcedotcom/sfdx-core/commit/a972c87583d95a3fbc2adf4a81a7f207b3601b45))

## [4.0.27](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.26...4.0.27) (2025-06-21)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.4.4 to 7.4.6 ([#1829](https://github.com/jayree/sfdx-plugin-manifest/issues/1829)) ([8069fe6](https://github.com/jayree/sfdx-plugin-manifest/commit/8069fe67f7162a26d2e72c5416a0a00140fee22e))
  * **deps:** bump @salesforce/source-deploy-retrieve ([1b98aa9](https://github.com/forcedotcom/source-tracking/commit/1b98aa9e70589b8895d1d78029d7bbc86a3e55cb))
  * **deps:** bump @oclif/core from 4.3.3 to 4.4.0 ([c1a4d58](https://github.com/forcedotcom/source-tracking/commit/c1a4d581faa15302c0442c7e5e5cde3d061fb8b4))

## [4.0.26](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.25...4.0.26) (2025-06-19)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.30.3 to 1.31.0 ([#1826](https://github.com/jayree/sfdx-plugin-manifest/issues/1826)) ([cf48364](https://github.com/jayree/sfdx-plugin-manifest/commit/cf483649f5ae753522d7df0475c7a3f7851ba482))
  * Non-blocking checkout ([#2108](https://github.com/isomorphic-git/isomorphic-git/issues/2108)) ([a9a76e4](https://github.com/isomorphic-git/isomorphic-git/commit/a9a76e4f58aaef2dbe91b8cd285aa8c0a032e2b4))

## [4.0.25](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.24...4.0.25) (2025-06-19)


### Bug Fixes

* **deps:** bump @oclif/core from 4.3.3 to 4.4.0 ([#1828](https://github.com/jayree/sfdx-plugin-manifest/issues/1828)) ([9020d27](https://github.com/jayree/sfdx-plugin-manifest/commit/9020d27496a1689f0b6869379aea71935879f3ba))
  * add tar flags config ([#1400](https://github.com/oclif/core/issues/1400)) ([1923c0f](https://github.com/oclif/core/commit/1923c0f95de747a88c328dcbe28a313d7cf14431))

## [4.0.24](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.23...4.0.24) (2025-06-19)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1825](https://github.com/jayree/sfdx-plugin-manifest/issues/1825)) ([6e409b7](https://github.com/jayree/sfdx-plugin-manifest/commit/6e409b76a76492bbea6aebd55bf4877d6c48d987))
  * add data connector to metadata registry - W-18773468 ([#1578](https://github.com/forcedotcom/source-deploy-retrieve/issues/1578)) ([4fc8ff0](https://github.com/forcedotcom/source-deploy-retrieve/commit/4fc8ff026190aabe55e911cf0c2eb07bde87dc96))
  * track string replacements W-18794860 ([#1577](https://github.com/forcedotcom/source-deploy-retrieve/issues/1577)) ([7a65b44](https://github.com/forcedotcom/source-deploy-retrieve/commit/7a65b4497637b0e9b3ebfae9aa50f894bb21a4e7))

## [4.0.23](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.22...4.0.23) (2025-06-15)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.30.2 to 1.30.3 ([#1822](https://github.com/jayree/sfdx-plugin-manifest/issues/1822)) ([0733f6c](https://github.com/jayree/sfdx-plugin-manifest/commit/0733f6c7ec9ecac43548f782d3591eb97a378ead))
  * merging when file is deleted from both branches ([#2111](https://github.com/isomorphic-git/isomorphic-git/issues/2111)) ([3d19f88](https://github.com/isomorphic-git/isomorphic-git/commit/3d19f88ba9dbe420dc00d6da799999b10444790c))

## [4.0.22](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.21...4.0.22) (2025-06-15)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.4.1 to 7.4.4 ([#1818](https://github.com/jayree/sfdx-plugin-manifest/issues/1818)) ([4e72a3a](https://github.com/jayree/sfdx-plugin-manifest/commit/4e72a3a45938d64695897b5c22574139b26635fc))
  * **deps:** bump @salesforce/source-deploy-retrieve ([1d1c339](https://github.com/forcedotcom/source-tracking/commit/1d1c3399a6c95c910a3949442ba8ea905bd50d6f))
  * **deps:** bump @oclif/core from 4.3.2 to 4.3.3 ([9dbfefb](https://github.com/forcedotcom/source-tracking/commit/9dbfefbf2f5cb4fd31f8ed1e46b8e83bc0d079ea))
  * **deps:** bump @salesforce/core from 8.12.0 to 8.14.0 ([2a14479](https://github.com/forcedotcom/source-tracking/commit/2a144790f5b4845a30ed540c0ce9b1bb208d0b6c))

## [4.0.21](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.20...4.0.21) (2025-06-13)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.12.0 to 8.13.0 ([#1815](https://github.com/jayree/sfdx-plugin-manifest/issues/1815)) ([c0a6642](https://github.com/jayree/sfdx-plugin-manifest/commit/c0a6642ddb4c0367e96e72b29b92b30e3cadc261))
  * **auth:** link connected apps to a user W-18394868 ([#1188](https://github.com/forcedotcom/sfdx-core/issues/1188)) ([9c369a4](https://github.com/forcedotcom/sfdx-core/commit/9c369a481d586b397f1e76ca467cc688586b2cc7))

## [4.0.20](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.19...4.0.20) (2025-06-13)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1816](https://github.com/jayree/sfdx-plugin-manifest/issues/1816)) ([9becc03](https://github.com/jayree/sfdx-plugin-manifest/commit/9becc0392c54688fbc1b9d43e90daeed2831ffcd))
  * Add ExtlClntAppCanvasStngs to metadata registry - W-18734168 ([#1575](https://github.com/forcedotcom/source-deploy-retrieve/issues/1575)) ([7daea8a](https://github.com/forcedotcom/source-deploy-retrieve/commit/7daea8acb9bc166a1fd62055142b54596b3df800))

## [4.0.19](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.18...4.0.19) (2025-06-13)


### Bug Fixes

* **deps:** bump @oclif/core from 4.3.2 to 4.3.3 ([#1814](https://github.com/jayree/sfdx-plugin-manifest/issues/1814)) ([b19591c](https://github.com/jayree/sfdx-plugin-manifest/commit/b19591c096d632995218dc7f777fdd6985fff356))
  * **deps:** bump tinyglobby from 0.2.13 to 0.2.14 ([#1393](https://github.com/oclif/core/issues/1393)) ([53a7354](https://github.com/oclif/core/commit/53a7354cc571e112973332e97064bd55603b3a28))

## [4.0.18](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.17...4.0.18) (2025-06-08)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.2.4 to 5.2.5 ([#1811](https://github.com/jayree/sfdx-plugin-manifest/issues/1811)) ([20c1ef9](https://github.com/jayree/sfdx-plugin-manifest/commit/20c1ef96dfcf63d0d0590d77bb5576326ab130dd))
  *   Inform user to use [fxp-cli](https://github.com/NaturalIntelligence/fxp-cli) instead of in-built CLI feature
  *   Export typings for direct use

## [4.0.17](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.16...4.0.17) (2025-06-07)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.25 to 7.4.1 ([#1804](https://github.com/jayree/sfdx-plugin-manifest/issues/1804)) ([8941af1](https://github.com/jayree/sfdx-plugin-manifest/commit/8941af1c792184f1141481d14218bef832c16bb9))
  * remove beta and add opt-out - W-18024242 ([#778](https://github.com/forcedotcom/source-tracking/issues/778)) ([e125198](https://github.com/forcedotcom/source-tracking/commit/e1251981688e0157196c97ad98eef86d09272e8a))
  * **deps:** bump @oclif/core from 4.2.10 to 4.3.0 ([e368681](https://github.com/forcedotcom/source-tracking/commit/e3686811ad34504c149c68c43f5e210aed18d8f0))

## [4.0.16](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.15...4.0.16) (2025-06-07)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.2.3 to 5.2.4 ([#1803](https://github.com/jayree/sfdx-plugin-manifest/issues/1803)) ([bc24a2f](https://github.com/jayree/sfdx-plugin-manifest/commit/bc24a2f989a12984fdeb848cac5da335e6f72aa3))
  *   fix ([#747](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/747)): fix EMPTY and ANY with ELEMENT in DOCTYPE

## [4.0.15](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.14...4.0.15) (2025-06-07)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1802](https://github.com/jayree/sfdx-plugin-manifest/issues/1802)) ([f5c8fc6](https://github.com/jayree/sfdx-plugin-manifest/commit/f5c8fc691eb35378ec05f0211c44c5066737b24b))
  * change map to use name#type for key  @W-18476014@ ([#1571](https://github.com/forcedotcom/source-deploy-retrieve/issues/1571)) ([eda47ea](https://github.com/forcedotcom/source-deploy-retrieve/commit/eda47ea00933fc659d0f220211998488341fa394))
  * include parent in manifest when retrieving - W-18650723 ([#1568](https://github.com/forcedotcom/source-deploy-retrieve/issues/1568)) ([db8cb3e](https://github.com/forcedotcom/source-deploy-retrieve/commit/db8cb3e85c7a06b0d0ab5d54e05fdb900c907c75))

## [4.0.14](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.13...4.0.14) (2025-06-07)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.11.4 to 8.12.0 ([#1809](https://github.com/jayree/sfdx-plugin-manifest/issues/1809)) ([64da31b](https://github.com/jayree/sfdx-plugin-manifest/commit/64da31b7f20fa80182d02a55d207a82ebbe35c8a))
  * browser uses generic keychain ([19a4c04](https://github.com/forcedotcom/sfdx-core/commit/19a4c048227ac3d7fce14ee331af5edcf37a6e08))
  * config locking and domain works for web ([0f03f71](https://github.com/forcedotcom/sfdx-core/commit/0f03f71e66badc3a35cc11650eab1852c0b26c0b))
  * detect browsers ([f60917e](https://github.com/forcedotcom/sfdx-core/commit/f60917e8eefa1244ea291b4fcfb4e0c10032ca61))

## [4.0.13](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.12...4.0.13) (2025-06-02)


### Reverts

* Revert "chore: fix perfScaleNut (#1784)" ([0d0960a](https://github.com/jayree/sfdx-plugin-manifest/commit/0d0960a2f941102523177a6d7abc4ca5561c00c8)), closes [#1784](https://github.com/jayree/sfdx-plugin-manifest/issues/1784)

## [4.0.12](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.11...4.0.12) (2025-05-29)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.11.3 to 8.11.4 ([#1794](https://github.com/jayree/sfdx-plugin-manifest/issues/1794)) ([3b582b4](https://github.com/jayree/sfdx-plugin-manifest/commit/3b582b4252e14cc33cc5541c84131f6888fbcafd))
  * deploy org settings with REST API if set in config ([b1a089f](https://github.com/forcedotcom/sfdx-core/commit/b1a089febfaf050e1b65d1f4751e7b42fc087136))

## [4.0.11](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.10...4.0.11) (2025-05-25)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.11.1 to 8.11.3 ([#1792](https://github.com/jayree/sfdx-plugin-manifest/issues/1792)) ([6b29d7b](https://github.com/jayree/sfdx-plugin-manifest/commit/6b29d7b5e649a735145e2ebba3ae18a9a028a450))
  * **deps:** bump pino from 9.4.0 to 9.7.0 ([4aa4887](https://github.com/forcedotcom/sfdx-core/commit/4aa48876ec94a1ecedeefa7eeb388b467548dda0))
  * **deps:** bump pino-pretty from 11.2.2 to 11.3.0 ([18ef1a4](https://github.com/forcedotcom/sfdx-core/commit/18ef1a4467eb968283c80b729281145cd3abea35))

## [4.0.10](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.9...4.0.10) (2025-05-23)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.30.1 to 1.30.2 ([#1790](https://github.com/jayree/sfdx-plugin-manifest/issues/1790)) ([46d51b3](https://github.com/jayree/sfdx-plugin-manifest/commit/46d51b3670d035e7210e350a26a61bb1ee49e0d3))
  * mergeTree returns undefined when a directory in deleted in a branch and updated in the other ([#2062](https://github.com/isomorphic-git/isomorphic-git/issues/2062)) ([0f302a9](https://github.com/isomorphic-git/isomorphic-git/commit/0f302a9dd09b31b46fe98aa32acc667f15896da7)), closes [#1999](https://github.com/isomorphic-git/isomorphic-git/issues/1999)

## [4.0.9](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.8...4.0.9) (2025-05-23)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.11.0 to 8.11.1 ([#1789](https://github.com/jayree/sfdx-plugin-manifest/issues/1789)) ([8082b02](https://github.com/jayree/sfdx-plugin-manifest/commit/8082b02b886379066a9e819ca760de506bc889e0))
  * bump jsforce ([#1191](https://github.com/forcedotcom/sfdx-core/issues/1191)) ([1cbf553](https://github.com/forcedotcom/sfdx-core/commit/1cbf5535406f5d60df89a4fb42c2d7921d86f530))

## [4.0.8](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.7...4.0.8) (2025-05-22)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1788](https://github.com/jayree/sfdx-plugin-manifest/issues/1788)) ([f11a558](https://github.com/jayree/sfdx-plugin-manifest/commit/f11a558b975119b994038bdc9c41d425cc08c348))
  * update directory for PricingRecipe definition - W-18560199 ([#1565](https://github.com/forcedotcom/source-deploy-retrieve/issues/1565)) ([3f2e83a](https://github.com/forcedotcom/source-deploy-retrieve/commit/3f2e83a5bbf84c17144e6b4b5423e8923dca12a9))

## [4.0.7](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.6...4.0.7) (2025-05-22)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.9 to 1.2.10 ([#1787](https://github.com/jayree/sfdx-plugin-manifest/issues/1787)) ([0b78474](https://github.com/jayree/sfdx-plugin-manifest/commit/0b78474f62676d94a97236d85b7d0f9541f2201a))
  * **deps:** bump debug from 4.4.0 to 4.4.1 ([#660](https://github.com/jayree/changelog/issues/660)) ([b98b4b6](https://github.com/jayree/changelog/commit/b98b4b685a1fcbd5d7e8099229e6118d8e2917b4))
  * **deps:** bump marked from 15.0.11 to 15.0.12 ([#669](https://github.com/jayree/changelog/issues/669)) ([d945332](https://github.com/jayree/changelog/commit/d945332cf5f05d5a81d54a84dcc69d52e1565c97))
  * **deps:** bump semver from 7.7.1 to 7.7.2 ([#664](https://github.com/jayree/changelog/issues/664)) ([9a411b0](https://github.com/jayree/changelog/commit/9a411b051d1b17467a76ef6a8027a9a0d40492ff))

## [4.0.6](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.5...4.0.6) (2025-05-17)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.24 to 7.3.25 ([#1783](https://github.com/jayree/sfdx-plugin-manifest/issues/1783)) ([a67d463](https://github.com/jayree/sfdx-plugin-manifest/commit/a67d463e558f70485a28b56082cac8e55d0f734a))
  * **deps:** bump @salesforce/source-deploy-retrieve ([1087c10](https://github.com/forcedotcom/source-tracking/commit/1087c10b0dc4b01b68eef1c9e91f867c178a8804))

## [4.0.5](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.4...4.0.5) (2025-05-16)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.1 to 12.2.2 ([#1782](https://github.com/jayree/sfdx-plugin-manifest/issues/1782)) ([8e84e79](https://github.com/jayree/sfdx-plugin-manifest/commit/8e84e796a63ce02866175e72777d93fb4eeb0437))
  * pretty-print `MULTIPLE_API_ERROR` data ([#677](https://github.com/salesforcecli/sf-plugins-core/issues/677)) ([5d193cf](https://github.com/salesforcecli/sf-plugins-core/commit/5d193cf4a7aa59dac2506ea81f3d11dd9f93b6b4)), closes [#680](https://github.com/salesforcecli/sf-plugins-core/issues/680)

## [4.0.4](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.3...4.0.4) (2025-05-16)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.10.3 to 8.11.0 ([#1781](https://github.com/jayree/sfdx-plugin-manifest/issues/1781)) ([3e8f71d](https://github.com/jayree/sfdx-plugin-manifest/commit/3e8f71dd1f48924c2ea4dfff60b277360e7409bd))
  * add test for multiple tokens ([dfa31fa](https://github.com/forcedotcom/sfdx-core/commit/dfa31fad697865ed9abbd82f714fa3e4a276cde3))
  * actionTokens print twice ([d3db445](https://github.com/forcedotcom/sfdx-core/commit/d3db445402ea7fd1aaced5589deed1c889c33b9c))

## [4.0.3](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.2...4.0.3) (2025-05-13)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1780](https://github.com/jayree/sfdx-plugin-manifest/issues/1780)) ([2ab6f91](https://github.com/jayree/sfdx-plugin-manifest/commit/2ab6f9163c3a4a5ef377bd9e4c2d6e2685372ff4))
  * add DAM metadata types ([#1561](https://github.com/forcedotcom/source-deploy-retrieve/issues/1561)) ([015e5c3](https://github.com/forcedotcom/source-deploy-retrieve/commit/015e5c3e325f2cc70d5615c45d6daaf6f657a84d))

## [4.0.2](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.1...4.0.2) (2025-05-11)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.23 to 7.3.24 ([#1776](https://github.com/jayree/sfdx-plugin-manifest/issues/1776)) ([70243c6](https://github.com/jayree/sfdx-plugin-manifest/commit/70243c6079b090e7ab5db107a6c19493d0b14957))
  * **deps:** bump @salesforce/source-deploy-retrieve ([7f5d447](https://github.com/forcedotcom/source-tracking/commit/7f5d44799e59bb564bea6bd4b8b818d6b3954cd5))

## [4.0.1](https://github.com/jayree/sfdx-plugin-manifest/compare/4.0.0...4.0.1) (2025-05-11)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.2.2 to 5.2.3 ([#1779](https://github.com/jayree/sfdx-plugin-manifest/issues/1779)) ([cb5c441](https://github.com/jayree/sfdx-plugin-manifest/commit/cb5c441ae79182965392d5ee0e2c3c8daf6cbfd6))
  *   fix ([#747](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/747)): support EMPTY and ANY with ELEMENT in DOCTYPE

## [4.0.0](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.25...4.0.0) (2025-05-08)


### ⚠ BREAKING CHANGES

* remove flag deprecations (#1775)

### Features

* remove flag deprecations ([#1775](https://github.com/jayree/sfdx-plugin-manifest/issues/1775)) ([c725b37](https://github.com/jayree/sfdx-plugin-manifest/commit/c725b3774537052c4b3855405a0abe374b6f7031))

## [3.7.25](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.24...3.7.25) (2025-05-08)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.8 to 1.2.9 ([#1774](https://github.com/jayree/sfdx-plugin-manifest/issues/1774)) ([9d5843c](https://github.com/jayree/sfdx-plugin-manifest/commit/9d5843c6d183d1c2dd65d3de0a73e859efbb3712))
  * **deps:** bump marked from 15.0.10 to 15.0.11 ([#649](https://github.com/jayree/changelog/issues/649)) ([102d5d8](https://github.com/jayree/changelog/commit/102d5d845a4c18124dff1d64d4288127322b3956))
  * **deps:** bump marked from 15.0.8 to 15.0.10 ([#642](https://github.com/jayree/changelog/issues/642)) ([448d17e](https://github.com/jayree/changelog/commit/448d17ecbe2eba4b407a6ebff291c44dd1dd01c2))



## [3.7.24](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.23...3.7.24) (2025-05-08)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.10.2 to 8.10.3 ([#1773](https://github.com/jayree/sfdx-plugin-manifest/issues/1773)) ([146ec6a](https://github.com/jayree/sfdx-plugin-manifest/commit/146ec6a9b94bd308d4fa85a280080f7f63cd9a2f))
  * examples/package.json & examples/yarn.lock to reduce vulnerabilities ([584b91a](https://github.com/forcedotcom/sfdx-core/commit/584b91a74216975e6a11d08151262ae596c17d3a))



## [3.7.23](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.22...3.7.23) (2025-05-05)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1769](https://github.com/jayree/sfdx-plugin-manifest/issues/1769)) ([cdb2f88](https://github.com/jayree/sfdx-plugin-manifest/commit/cdb2f88a13417493a688cec64a6924973882899a))
  * modify beta2 permset transformer and finalizer - W-18308093 ([#1554](https://github.com/forcedotcom/source-deploy-retrieve/issues/1554)) ([fe87d7e](https://github.com/forcedotcom/source-deploy-retrieve/commit/fe87d7eb69f222300d3c8abe749b857a71060387))



## [3.7.22](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.21...3.7.22) (2025-05-05)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.2.1 to 5.2.2 ([#1771](https://github.com/jayree/sfdx-plugin-manifest/issues/1771)) ([45c8feb](https://github.com/jayree/sfdx-plugin-manifest/commit/45c8feb06457f14ba3e05c29a225225c8f65c5c0))
  *   fix ([#746](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/746)): update strnum to fix parsing issues related to enotations



## [3.7.21](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.20...3.7.21) (2025-05-04)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.10.1 to 8.10.2 ([#1764](https://github.com/jayree/sfdx-plugin-manifest/issues/1764)) ([12fd9cd](https://github.com/jayree/sfdx-plugin-manifest/commit/12fd9cd579587e521991f7e6a5eb8aa99e6ec1d8))
  * **deps:** bump @jsforce/jsforce-node from 3.7.0 to 3.8.1 ([8c0aa9a](https://github.com/forcedotcom/sfdx-core/commit/8c0aa9a1bb409e7792f8d8fb6c989047db3cc675))



## [3.7.20](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.19...3.7.20) (2025-05-02)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.10.0 to 8.10.1 ([#1761](https://github.com/jayree/sfdx-plugin-manifest/issues/1761)) ([62b0b6d](https://github.com/jayree/sfdx-plugin-manifest/commit/62b0b6d6808df8d400f2d3aa492a5d655be8a710))
  * add generateApiName method to utils ([d409f4c](https://github.com/forcedotcom/sfdx-core/commit/d409f4c179b529c95bc79afe0345d0465ee21488))



## [3.7.19](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.18...3.7.19) (2025-04-29)


### Bug Fixes

* **deps:** bump @oclif/core from 4.2.10 to 4.3.0 ([#1760](https://github.com/jayree/sfdx-plugin-manifest/issues/1760)) ([5b5cadc](https://github.com/jayree/sfdx-plugin-manifest/commit/5b5cadc9d4d900988c8c3d020f49cd5a0fdcdca7))
  * add generic for extending `Hooks` on `config.runHook` ([#1359](https://github.com/oclif/core/issues/1359)) ([#1362](https://github.com/oclif/core/issues/1362)) ([667e396](https://github.com/oclif/core/commit/667e39644c01937de913c1888339a52df4164881))



## [3.7.18](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.17...3.7.18) (2025-04-25)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.22 to 7.3.23 ([#1755](https://github.com/jayree/sfdx-plugin-manifest/issues/1755)) ([9d8a0bd](https://github.com/jayree/sfdx-plugin-manifest/commit/9d8a0bdce7012d1b0a33e8f25830930f1877121b))
  * add a unit test ([2b78c40](https://github.com/forcedotcom/source-tracking/commit/2b78c401594f175c05eea8b0aa02f8f02c286985))
  * lint ([a6d9ae9](https://github.com/forcedotcom/source-tracking/commit/a6d9ae9eef3a06d9090f1e50f17c6acbce73942f))
  * keep caches from growing unbounded in multitenant environments ([824f902](https://github.com/forcedotcom/source-tracking/commit/824f902beeadd75be1811e33d3911fdabbff4053))
  * keep caches from growing unbounded in multitenant environments ([824f902](https://github.com/forcedotcom/source-tracking/commit/824f902beeadd75be1811e33d3911fdabbff4053))



## [3.7.17](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.16...3.7.17) (2025-04-23)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.2.0 to 5.2.1 ([#1754](https://github.com/jayree/sfdx-plugin-manifest/issues/1754)) ([a85c342](https://github.com/jayree/sfdx-plugin-manifest/commit/a85c342620d0690883afd63169723cb78212649d))
  *   fix: read DOCTYPE entity value correctly
  *   read DOCTYPE NOTATION, ELEMENT exp but not using read values



## [3.7.16](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.15...3.7.16) (2025-04-18)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1747](https://github.com/jayree/sfdx-plugin-manifest/issues/1747)) ([66a5661](https://github.com/jayree/sfdx-plugin-manifest/commit/66a5661d352319a89d88003fe4f923002dc78d82))
  * support GenAiPlanner and GenAiPlannerBundle for agent pseudotype ([#1542](https://github.com/forcedotcom/source-deploy-retrieve/issues/1542)) ([5319627](https://github.com/forcedotcom/source-deploy-retrieve/commit/53196270d3a9e05be204b7c1b7c8d30a07a5fdc2))
  * add support for WorkflowFlowAutomation ([#1547](https://github.com/forcedotcom/source-deploy-retrieve/issues/1547)) ([e79be42](https://github.com/forcedotcom/source-deploy-retrieve/commit/e79be4220358e97551f4b3c956dda6ddd4717dc1))



## [3.7.15](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.14...3.7.15) (2025-04-18)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.9.0 to 8.9.1 ([#1748](https://github.com/jayree/sfdx-plugin-manifest/issues/1748)) ([32b6713](https://github.com/jayree/sfdx-plugin-manifest/commit/32b67137b21f12b44a5acee70fc1656073b62d59))
  * cache regex per debug level ([13c20a7](https://github.com/forcedotcom/sfdx-core/commit/13c20a7f82589c156af436dbd30e39a11b99bcb8))



## [3.7.14](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.13...3.7.14) (2025-04-12)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.20 to 7.3.22 ([#1742](https://github.com/jayree/sfdx-plugin-manifest/issues/1742)) ([7e56258](https://github.com/jayree/sfdx-plugin-manifest/commit/7e562588016db4694e407ac830a9a8c13443dbb6))
  * **deps:** bump @salesforce/source-deploy-retrieve ([38fa498](https://github.com/forcedotcom/source-tracking/commit/38fa498156b4f0081f2f3643821e2f6bcfeeabcc))
  * **deps:** bump @oclif/core from 4.2.9 to 4.2.10 ([c39152a](https://github.com/forcedotcom/source-tracking/commit/c39152a6aea19e39a23d5cf3825228fc090a7dd8))



## [3.7.13](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.12...3.7.13) (2025-04-10)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1741](https://github.com/jayree/sfdx-plugin-manifest/issues/1741)) ([e63d7f8](https://github.com/jayree/sfdx-plugin-manifest/commit/e63d7f8145709345fc61fc44b12c6bd40b357702))
  * add support for rootTypesWithDependencies to RetrieveRequest ([#1541](https://github.com/forcedotcom/source-deploy-retrieve/issues/1541)) ([eceed3f](https://github.com/forcedotcom/source-deploy-retrieve/commit/eceed3fdde919723dc8bd1e83f414c3d3f7e7c4d))



## [3.7.12](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.11...3.7.12) (2025-04-09)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.7 to 1.2.8 ([#1740](https://github.com/jayree/sfdx-plugin-manifest/issues/1740)) ([8b5bbff](https://github.com/jayree/sfdx-plugin-manifest/commit/8b5bbffcb509c6baabdfc252092a341736ed4219))
  * use local marked-terminal ([117bc13](https://github.com/jayree/changelog/commit/117bc13dbb7ba2c695a5caa10a9c99f7c0e20524))



## [3.7.11](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.10...3.7.11) (2025-04-09)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.19 to 7.3.20 ([#1739](https://github.com/jayree/sfdx-plugin-manifest/issues/1739)) ([26760da](https://github.com/jayree/sfdx-plugin-manifest/commit/26760dae666e82155c6f4b51db01e2fcd4ecb8f1))
  * bump libs ([7f531ba](https://github.com/forcedotcom/source-tracking/commit/7f531ba41d9c3a6c8b928b831a88d22448df7cd3))



## [3.7.10](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.9...3.7.10) (2025-04-09)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.8.7 to 8.9.0 ([#1738](https://github.com/jayree/sfdx-plugin-manifest/issues/1738)) ([2dcf891](https://github.com/jayree/sfdx-plugin-manifest/commit/2dcf8914209378e9ba0056cc53ff9d4e49c76732))
  * add polling for `scratchOrgResume`  ([#1177](https://github.com/forcedotcom/sfdx-core/issues/1177)) ([c3c0b80](https://github.com/forcedotcom/sfdx-core/commit/c3c0b80337e3a65c9d82cc729be38211893ed699))



## [3.7.9](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.8...3.7.9) (2025-04-09)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1737](https://github.com/jayree/sfdx-plugin-manifest/issues/1737)) ([2254fd8](https://github.com/jayree/sfdx-plugin-manifest/commit/2254fd83df0ebc495e4a632bfe98759b02ef01a1))
  * .customPermissions vs .customPermission (the MD type) ([#1534](https://github.com/forcedotcom/source-deploy-retrieve/issues/1534)) ([5bc32c8](https://github.com/forcedotcom/source-deploy-retrieve/commit/5bc32c8de7a5709d309044dbec7c9c31e8f92884))
  * exclude folder when folder content is excluded from org connection ([#1535](https://github.com/forcedotcom/source-deploy-retrieve/issues/1535)) ([5b44448](https://github.com/forcedotcom/source-deploy-retrieve/commit/5b444488e84b30c854e5b59710668b40c55ba477))



## [3.7.8](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.7...3.7.8) (2025-04-06)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1734](https://github.com/jayree/sfdx-plugin-manifest/issues/1734)) ([fa4371f](https://github.com/jayree/sfdx-plugin-manifest/commit/fa4371fe04e31c74cc332cb833f0172bf5cbc9f4))
  * **deps:** bump yaml from 2.7.0 to 2.7.1 ([#1540](https://github.com/forcedotcom/source-deploy-retrieve/issues/1540)) ([ecf6570](https://github.com/forcedotcom/source-deploy-retrieve/commit/ecf65700d89aef968ede6ae20a62d40a8a60702b))



## [3.7.7](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.6...3.7.7) (2025-04-05)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1731](https://github.com/jayree/sfdx-plugin-manifest/issues/1731)) ([ac53d97](https://github.com/jayree/sfdx-plugin-manifest/commit/ac53d9788949d4363b4db4cfd3606cf83291ef17))
  * suffix should be genAiPlannerBundle ([#1537](https://github.com/forcedotcom/source-deploy-retrieve/issues/1537)) ([62a889e](https://github.com/forcedotcom/source-deploy-retrieve/commit/62a889e4bf431400df4ed30f2e117bc1859d18f8))
  * add support for GenAiPlannerBundle ([#1536](https://github.com/forcedotcom/source-deploy-retrieve/issues/1536)) ([580ada7](https://github.com/forcedotcom/source-deploy-retrieve/commit/580ada785c5de9540f351d29f51f9c2c04ccba2a))



## [3.7.6](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.5...3.7.6) (2025-04-04)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.1.0 to 5.2.0 ([#1730](https://github.com/jayree/sfdx-plugin-manifest/issues/1730)) ([5aea760](https://github.com/jayree/sfdx-plugin-manifest/commit/5aea7607ae29c09eff0a0a9c6132781ea6230276))
  *   feat: support metadata on nodes ([#593](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/593)) (By [Steven R. Loomis](https://github.com/srl295))



## [3.7.5](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.4...3.7.5) (2025-04-02)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.0.9 to 5.1.0 ([#1727](https://github.com/jayree/sfdx-plugin-manifest/issues/1727)) ([b175452](https://github.com/jayree/sfdx-plugin-manifest/commit/b1754520c194cc6224b6fa9a541e2b7c9e8c7780))
  *   feat: declare package as side-effect free ([#738](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/738)) (By [Thomas Bouffard](https://github.com/tbouffard))
  *   fix cjs build mode
  *   fix builder return type to string



## [3.7.4](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.3...3.7.4) (2025-03-30)


### Bug Fixes

* update workflow env variable ([7c6b9e8](https://github.com/jayree/sfdx-plugin-manifest/commit/7c6b9e8d0cff7a4d4a458c0cf7c0addfed88ccb6))



## [3.7.3](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.2...3.7.3) (2025-03-30)


### Bug Fixes

* use pre-commit hook ([686aacc](https://github.com/jayree/sfdx-plugin-manifest/commit/686aaccf4da1d4c2aa70274e0633436b54c1cb5b))



## [3.7.2](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.1...3.7.2) (2025-03-27)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1719](https://github.com/jayree/sfdx-plugin-manifest/issues/1719)) ([9b8ad0f](https://github.com/jayree/sfdx-plugin-manifest/commit/9b8ad0f973d134492f45b76c67ad5eed1b67b87a))
  * add checkDeployStatus for REST ([#1529](https://github.com/forcedotcom/source-deploy-retrieve/issues/1529)) ([2cfe5f4](https://github.com/forcedotcom/source-deploy-retrieve/commit/2cfe5f46216eb0f001e38d0d7c86b523d8c78344))
  * add metadata support for FieldServiceMobileConfig ([7a529f7](https://github.com/forcedotcom/source-deploy-retrieve/commit/7a529f735f8a856e4b56211509a58ff741961ed0))



## [3.7.1](https://github.com/jayree/sfdx-plugin-manifest/compare/3.7.0...3.7.1) (2025-03-27)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.6 to 1.2.7 ([#1717](https://github.com/jayree/sfdx-plugin-manifest/issues/1717)) ([163b44c](https://github.com/jayree/sfdx-plugin-manifest/commit/163b44cd5db90b4dacd697ccc192e29e5faec857))
  * revert marked, marked-terminal ([4a2990d](https://github.com/jayree/changelog/commit/4a2990d81418becd6ae8d4212150ed53de68254e))



# [3.7.0](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.73...3.7.0) (2025-03-27)


### Features

* update changelog details ([13accda](https://github.com/jayree/sfdx-plugin-manifest/commit/13accda5de55688f5abba31542d2415a1c729de2))



## [3.6.73](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.72...3.6.73) (2025-03-24)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.29.0 to 1.30.1 ([#1706](https://github.com/jayree/sfdx-plugin-manifest/issues/1706)) ([d4a7e21](https://github.com/jayree/sfdx-plugin-manifest/commit/d4a7e218cb5bfe5d03684545fb623887ff56faec))
  * perf: cache git config (statusMatrix ~20% faster) ([#2023](https://github.com/isomorphic-git/isomorphic-git/issues/2023)) ([4b6453e](https://github.com/isomorphic-git/isomorphic-git/commit/4b6453e3ae2bb6fe0ad9f2d524d96cd8dd53d1e0))
  * perf: general performance improvements ([#2063](https://github.com/isomorphic-git/isomorphic-git/issues/2063)) ([2e32ed2](https://github.com/isomorphic-git/isomorphic-git/commit/2e32ed29c92e2bffefa898126924c3cd4506bfa5))



## [3.6.72](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.71...3.6.72) (2025-03-21)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.18 to 7.3.19 ([#1708](https://github.com/jayree/sfdx-plugin-manifest/issues/1708)) ([2418392](https://github.com/jayree/sfdx-plugin-manifest/commit/2418392e77f76ab6625af3098ca3e02c7d0a28f2))
  * bump SDR version to 12.16.8 ([b7798ba](https://github.com/forcedotcom/source-tracking/commit/b7798ba23614c96713de9ae4273c099fcbf2a5f7))
  * bump SDR version to 12.16.9 ([5e02c95](https://github.com/forcedotcom/source-tracking/commit/5e02c9577c3d3798202e99f7cb3427ae02a7389b))



## [3.6.71](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.70...3.6.71) (2025-03-21)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.2.0 to 12.2.1 ([#1705](https://github.com/jayree/sfdx-plugin-manifest/issues/1705)) ([fc7891b](https://github.com/jayree/sfdx-plugin-manifest/commit/fc7891b8104ae2df01705896ae79e30cfb70c3c1))
  * update libs ([174d277](https://github.com/salesforcecli/sf-plugins-core/commit/174d277f422561d6d089809e8439fb18f6e86707))



## [3.6.70](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.69...3.6.70) (2025-03-21)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1707](https://github.com/jayree/sfdx-plugin-manifest/issues/1707)) ([babbc14](https://github.com/jayree/sfdx-plugin-manifest/commit/babbc14ba427296866dfe4d38d22b1470c60b1e8))
  * add call center in wildcard and name support ([#1525](https://github.com/forcedotcom/source-deploy-retrieve/issues/1525)) ([785592a](https://github.com/forcedotcom/source-deploy-retrieve/commit/785592a5621b02b472b17a41034577c376f7edc3))



## [3.6.69](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.68...3.6.69) (2025-03-21)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.8.5 to 8.8.6 ([#1704](https://github.com/jayree/sfdx-plugin-manifest/issues/1704)) ([16e62ff](https://github.com/jayree/sfdx-plugin-manifest/commit/16e62ff4bb80251873e94a07919a8e23943605f2))
  * better error handling when reading auth files ([621bd53](https://github.com/forcedotcom/sfdx-core/commit/621bd53c4d74cab8f4271539a92bb17742feda33))



## [3.6.68](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.67...3.6.68) (2025-03-16)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.0.8 to 5.0.9 ([#1701](https://github.com/jayree/sfdx-plugin-manifest/issues/1701)) ([d9a806f](https://github.com/jayree/sfdx-plugin-manifest/commit/d9a806f35525d83b6845ef2e0cb4ffd0ab8b3442))
  *   fix: support numeric entities with values over 0xFFFF ([#726](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/726)) (By (Marc Durdin)\[https://github.com/mcdurdin\])
  *   fix: update strnum to fix parsing 0 if skiplike option is used



## [3.6.67](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.66...3.6.67) (2025-03-16)


### Bug Fixes

* **deps:** bump @oclif/core from 4.2.9 to 4.2.10 ([#1702](https://github.com/jayree/sfdx-plugin-manifest/issues/1702)) ([e031c7a](https://github.com/jayree/sfdx-plugin-manifest/commit/e031c7af7ca4ad8b9bca93ddd91f61ebdbe64023))
  * export validate from the Parse module ([#1331](https://github.com/oclif/core/issues/1331)) ([2fd297d](https://github.com/oclif/core/commit/2fd297d6071e442a4c11013502c7e68cdfeb128b))



## [3.6.66](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.65...3.6.66) (2025-03-16)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.16 to 7.3.18 ([#1700](https://github.com/jayree/sfdx-plugin-manifest/issues/1700)) ([110385c](https://github.com/jayree/sfdx-plugin-manifest/commit/110385c41787f752c2b20cf3ebc9d74d64c2cedc))
  * bump deps ([9e507c5](https://github.com/forcedotcom/source-tracking/commit/9e507c5e06aab181bf42d5c92b6cb5df5eb104b0))
  * **deps:** bump fast-xml-parser from 4.5.1 to 4.5.3 ([cc38783](https://github.com/forcedotcom/source-tracking/commit/cc38783a71c208b490408d3cb4a68a08ca95719e))



## [3.6.65](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.64...3.6.65) (2025-03-16)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1698](https://github.com/jayree/sfdx-plugin-manifest/issues/1698)) ([cf2f9ae](https://github.com/jayree/sfdx-plugin-manifest/commit/cf2f9aeb37ec5d50d881289038cdf48c87ec9e36))
  * add support for data object build org template ([#1524](https://github.com/forcedotcom/source-deploy-retrieve/issues/1524)) ([5943f1d](https://github.com/forcedotcom/source-deploy-retrieve/commit/5943f1d637d773f9f08f6b01a27936fe309be463)), closes [#1489](https://github.com/forcedotcom/source-deploy-retrieve/issues/1489)
  * **deps:** bump yaml from 2.6.1 to 2.7.0 ([#1527](https://github.com/forcedotcom/source-deploy-retrieve/issues/1527)) ([aceea65](https://github.com/forcedotcom/source-deploy-retrieve/commit/aceea652d0a92980ba02812f7c1df946cb81c476))
  * use concat rather than array spreading ([57c5d54](https://github.com/forcedotcom/source-deploy-retrieve/commit/57c5d5417889fc5adc85fefa10fd8d51ed81702d))



## [3.6.64](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.63...3.6.64) (2025-03-10)


### Bug Fixes

* **deps:** bump @oclif/core from 4.2.8 to 4.2.9 ([#1691](https://github.com/jayree/sfdx-plugin-manifest/issues/1691)) ([db43086](https://github.com/jayree/sfdx-plugin-manifest/commit/db430869209e34582b5126c34344b56e829e5c17))
  * **deps:** bump ansis from 3.16.0 to 3.17.0 ([83b4db2](https://github.com/oclif/core/commit/83b4db257094b1bbd7987339572a2b7adbb2560c))



## [3.6.63](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.62...3.6.63) (2025-03-10)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1692](https://github.com/jayree/sfdx-plugin-manifest/issues/1692)) ([4e4b898](https://github.com/jayree/sfdx-plugin-manifest/commit/4e4b898e4c5a84aa4f9c845f8a881ab921ff2721))
  * **deps:** bump @salesforce/core from 8.8.3 to 8.8.5 ([#1522](https://github.com/forcedotcom/source-deploy-retrieve/issues/1522)) ([6c35189](https://github.com/forcedotcom/source-deploy-retrieve/commit/6c351897f57efcb64ed536d6092231cabd9d2710))
  * @W-17936678 - Rename AnnotationExtensionSet metadata type to InvocabeActionExtension ([#1520](https://github.com/forcedotcom/source-deploy-retrieve/issues/1520)) ([3279c43](https://github.com/forcedotcom/source-deploy-retrieve/commit/3279c439ba14245bf32b1f6b48980e84ef8059c6))
  * **@W-17943542:** fix content path for inline media file inside nested folders ([#1518](https://github.com/forcedotcom/source-deploy-retrieve/issues/1518)) ([bdfd128](https://github.com/forcedotcom/source-deploy-retrieve/commit/bdfd12868fce434b5f62bbaeda7440850c57c037))



## [3.6.62](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.61...3.6.62) (2025-03-10)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.8.4 to 8.8.5 ([#1687](https://github.com/jayree/sfdx-plugin-manifest/issues/1687)) ([332f1f1](https://github.com/jayree/sfdx-plugin-manifest/commit/332f1f12331f4f37b6da8b0c490d65b0b545db7e))
  * create .sfdx if necessary for alias file ([f50f491](https://github.com/forcedotcom/sfdx-core/commit/f50f491019cfe683fb76a4d60f71b1549eb597ba))



## [3.6.61](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.60...3.6.61) (2025-03-02)


### Bug Fixes

* **deps:** bump fast-xml-parser from 5.0.6 to 5.0.8 ([#1684](https://github.com/jayree/sfdx-plugin-manifest/issues/1684)) ([7807af8](https://github.com/jayree/sfdx-plugin-manifest/commit/7807af8c58355ea422437b84a84bdf95920d2dea))
  *   fix parsing 0 if skiplike option is used.
  *   updating strnum dependency
  *   fix ([#724](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/724)) typings for cjs.



## [3.6.60](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.59...3.6.60) (2025-03-02)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.1.4 to 12.2.0 ([#1683](https://github.com/jayree/sfdx-plugin-manifest/issues/1683)) ([8a7555b](https://github.com/jayree/sfdx-plugin-manifest/commit/8a7555b1f2a26b13d5e6bfab3ac378b6fbb3df16))
  * add a preview state for commands ([00d2d8a](https://github.com/salesforcecli/sf-plugins-core/commit/00d2d8a7a94a2a9a194c9173702a35f1423d0776))



## [3.6.59](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.58...3.6.59) (2025-03-02)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1682](https://github.com/jayree/sfdx-plugin-manifest/issues/1682)) ([553c877](https://github.com/jayree/sfdx-plugin-manifest/commit/553c87709a5e2a87aec2a8225fbb152120aa303a))
  * **@W-17728287:** introducing lwc content type in site metadata ([#1513](https://github.com/forcedotcom/source-deploy-retrieve/issues/1513)) ([7d9b736](https://github.com/forcedotcom/source-deploy-retrieve/commit/7d9b7366afcd2d2afb00cee2cd8d213312d174da))
  * handle +100K comps when resolving from org W-17876861 ([#1511](https://github.com/forcedotcom/source-deploy-retrieve/issues/1511)) ([7b2207b](https://github.com/forcedotcom/source-deploy-retrieve/commit/7b2207b1249704e0b77b75b8432c9040d86255f3))
  * **deps:** bump fast-xml-parser from 4.5.1 to 4.5.3 ([#1514](https://github.com/forcedotcom/source-deploy-retrieve/issues/1514)) ([f8862cd](https://github.com/forcedotcom/source-deploy-retrieve/commit/f8862cd9ceaca4a0c61752a173796215b41bf192))
  * Add LifeSciConfigCategory and LifeSciConfigRecord ([#1505](https://github.com/forcedotcom/source-deploy-retrieve/issues/1505)) ([0f72bfd](https://github.com/forcedotcom/source-deploy-retrieve/commit/0f72bfde8c4d14cc681e4b871bf96e9cfab1affb))



## [3.6.58](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.57...3.6.58) (2025-03-02)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.8.3 to 8.8.4 ([#1681](https://github.com/jayree/sfdx-plugin-manifest/issues/1681)) ([5655f7d](https://github.com/jayree/sfdx-plugin-manifest/commit/5655f7d5abbde26927640b882f74d840e3826056))
  * don't lock directory ([#1169](https://github.com/forcedotcom/sfdx-core/issues/1169)) ([c569237](https://github.com/forcedotcom/sfdx-core/commit/c569237e3e63b95d137e56c7f2bb9ea241dd07c8))



## [3.6.57](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.56...3.6.57) (2025-02-23)


### Bug Fixes

* **deps:** bump fast-xml-parser from 4.5.1 to 5.0.6 ([#1672](https://github.com/jayree/sfdx-plugin-manifest/issues/1672)) ([a527ac7](https://github.com/jayree/sfdx-plugin-manifest/commit/a527ac7c91103a016ee50b88df1ee4ea6fc91418))
  *   fix cli output (By [Angel Delgado](https://github.com/angeld7))
  *   remove multiple JSON parsing
  *   fix parsing of string starting with 'e' or 'E' by updating strnum
  *   fix CLI to support all the versions of node js when displaying library version.
  *   fix CJS import in v5
  *   by fixing webpack config
  *   Using strnum ESM module
  *   new fixes in strum may break your experience
  *   fix: include CommonJS resources in the npm package [#714](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/714) (By [Thomas Bouffard](https://github.com/tbouffard))
  *   fix: move babel deps to dev deps
  *   fix syntax error for CLI command
  *   ESM support
  *   no change in the functionality, syntax, APIs, options, or documentation.
  *   Fix null CDATA to comply with undefined behavior ([#701](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/701)) (By [Matthieu BOHEAS](https://github.com/Kelgors))
  *   Fix(performance): Update check for leaf node in saveTextToParentTag function in OrderedObjParser.js ([#707](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/707)) (By [...](https://github.com/tomingtoming))
  *   Fix: emit full JSON string from CLI when no output filename specified ([#710](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/710)) (By [Matt Benson](https://github.com/mbenson))



## [3.6.56](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.55...3.6.56) (2025-02-23)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.5 to 1.2.6 ([#1674](https://github.com/jayree/sfdx-plugin-manifest/issues/1674)) ([8ae931a](https://github.com/jayree/sfdx-plugin-manifest/commit/8ae931a1f95295bd31eb47bc6467782ef8d41859))
  * **deps:** bump marked from 12.0.2 to 15.0.7 ([#576](https://github.com/jayree/changelog/issues/576)) ([83a8112](https://github.com/jayree/changelog/commit/83a8112fe027cd50a4335ef8f9175f6ba64bd8bb))



## [3.6.55](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.54...3.6.55) (2025-02-23)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.8.2 to 8.8.3 ([#1669](https://github.com/jayree/sfdx-plugin-manifest/issues/1669)) ([4ed0fed](https://github.com/jayree/sfdx-plugin-manifest/commit/4ed0fede5f6b41a3319593bc795b26a5519a89be))
  * jwt logging ([9ebbe71](https://github.com/forcedotcom/sfdx-core/commit/9ebbe7116f8c1b3a378362cfe0249d8137866cf2))
  * bump jsforce ([#1167](https://github.com/forcedotcom/sfdx-core/issues/1167)) ([d9cef22](https://github.com/forcedotcom/sfdx-core/commit/d9cef22c188f036564cc5d350e14e520321523a3))



## [3.6.54](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.53...3.6.54) (2025-02-23)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.15 to 7.3.16 ([#1668](https://github.com/jayree/sfdx-plugin-manifest/issues/1668)) ([9b36db9](https://github.com/jayree/sfdx-plugin-manifest/commit/9b36db9b171088c9d87baa7fcda9265d75bf5b89))
  * **deps:** bump @oclif/core from 4.2.6 to 4.2.7 ([91b7ea4](https://github.com/forcedotcom/source-tracking/commit/91b7ea4333820eafe994112c7886938cdbdd96fe))



## [3.6.53](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.52...3.6.53) (2025-02-16)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.12 to 7.3.15 ([#1663](https://github.com/jayree/sfdx-plugin-manifest/issues/1663)) ([94fc240](https://github.com/jayree/sfdx-plugin-manifest/commit/94fc240183d7a39e345c7ef7c980a09965b6d812))
  * avoid stale org tokens ([#737](https://github.com/forcedotcom/source-tracking/issues/737)) ([2f1f8da](https://github.com/forcedotcom/source-tracking/commit/2f1f8daef8f74b320dc2898406f7f24b92e7572f))
  * bump sdr to 12.14.8 ([e3b911c](https://github.com/forcedotcom/source-tracking/commit/e3b911caa4e18bc9aedcbb9f4430cc51ee13dfcc))
  * **deps:** bump @salesforce/source-deploy-retrieve ([acbf389](https://github.com/forcedotcom/source-tracking/commit/acbf389ae4242004b7ca853c53d0877da47ebe96))



## [3.6.52](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.51...3.6.52) (2025-02-16)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1667](https://github.com/jayree/sfdx-plugin-manifest/issues/1667)) ([a3e7895](https://github.com/jayree/sfdx-plugin-manifest/commit/a3e78950c564a88d6ed812498166d048cf176b4e))
  * **@W-17522423:** enable 2gp and source tracking for contenttypebundle ([#1506](https://github.com/forcedotcom/source-deploy-retrieve/issues/1506)) ([e2c8edf](https://github.com/forcedotcom/source-deploy-retrieve/commit/e2c8edf4640dab77ac4908ade0eaae25f633463f))
  * add support for type `AnnotationExtensionSet` ([#1503](https://github.com/forcedotcom/source-deploy-retrieve/issues/1503)) ([9ac85ca](https://github.com/forcedotcom/source-deploy-retrieve/commit/9ac85cab79bea23a6f2f655e26b05849100ad021))
  * **mdTypes:** update tua viz metadata types ([#1504](https://github.com/forcedotcom/source-deploy-retrieve/issues/1504)) ([a204d2c](https://github.com/forcedotcom/source-deploy-retrieve/commit/a204d2c678133104bc933889979113fc903df720))
  * **mdTypes:** update tua assets md types directory names ([#1508](https://github.com/forcedotcom/source-deploy-retrieve/issues/1508)) ([5fa0408](https://github.com/forcedotcom/source-deploy-retrieve/commit/5fa0408b8a8bc391dfac85451dd2e98ef8291221))



## [3.6.51](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.50...3.6.51) (2025-02-09)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.4 to 1.2.5 ([#1658](https://github.com/jayree/sfdx-plugin-manifest/issues/1658)) ([cc23d18](https://github.com/jayree/sfdx-plugin-manifest/commit/cc23d186d4689270ea8ccc34bf721d68ab5f11e4))
  * **deps:** bump debug from 4.3.6 to 4.3.7 ([#458](https://github.com/jayree/changelog/issues/458)) ([c0d27e4](https://github.com/jayree/changelog/commit/c0d27e4ff59530d7e7ddb1cda35e7e7f32bd9bcf))
  * **deps:** bump debug from 4.3.7 to 4.4.0 ([#534](https://github.com/jayree/changelog/issues/534)) ([fd17a5b](https://github.com/jayree/changelog/commit/fd17a5b0babd86a959155bddd0598314c6dd6fb8))
  * **deps:** bump fs-extra from 11.2.0 to 11.3.0 ([#551](https://github.com/jayree/changelog/issues/551)) ([79ee0ac](https://github.com/jayree/changelog/commit/79ee0acb9288a8b719a6b16bd0056902b4db253a))
  * **deps:** bump marked-terminal from 6.3.0 to 7.3.0 ([#561](https://github.com/jayree/changelog/issues/561)) ([35e20ec](https://github.com/jayree/changelog/commit/35e20ecc5b77286224d20ef49d3c5967a2f12fcf))
  * **deps:** bump semver from 7.6.3 to 7.7.0 ([#566](https://github.com/jayree/changelog/issues/566)) ([86e1999](https://github.com/jayree/changelog/commit/86e199952d0042aa30abcc2799b0a1e481aca566))
  * **deps:** bump semver from 7.7.0 to 7.7.1 ([#570](https://github.com/jayree/changelog/issues/570)) ([00bb1d8](https://github.com/jayree/changelog/commit/00bb1d8c72502a044b7f48ab7dcb8167bbbd79b1))



## [3.6.50](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.49...3.6.50) (2025-02-09)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1660](https://github.com/jayree/sfdx-plugin-manifest/issues/1660)) ([6dd1cc5](https://github.com/jayree/sfdx-plugin-manifest/commit/6dd1cc5cfc578dcdf50cbde7fc258a7a8ad5fe9f))
  * check for sourcepath length ([932992e](https://github.com/forcedotcom/source-deploy-retrieve/commit/932992e836b70978883a20a3a4ce4507d9ed0ebc))
  * filter types combined with source dir ([7cec15a](https://github.com/forcedotcom/source-deploy-retrieve/commit/7cec15a0390e2a235f0232ae4f46c86b5f021fa5))
  * limit CSB sourcepath with metadata.excluded ([ac40090](https://github.com/forcedotcom/source-deploy-retrieve/commit/ac40090a49f22befcb332639ea057d0d255e7563))
  * build DE source path for merge ([79159bc](https://github.com/forcedotcom/source-deploy-retrieve/commit/79159bcc36a67617a8e0bd77be12a45366e623a9))
  * properly merge DE ([5c63b44](https://github.com/forcedotcom/source-deploy-retrieve/commit/5c63b44f623e2a9fa391b6ed157da40b8a08dea6))
  * add genAiFunction bundle type W-17750901 ([#1499](https://github.com/forcedotcom/source-deploy-retrieve/issues/1499)) ([fcf6662](https://github.com/forcedotcom/source-deploy-retrieve/commit/fcf66621c9a7255e479e5969933ea94c2d0381eb))
  * properly merge `DigitalExperience` components W-16646427 ([#1496](https://github.com/forcedotcom/source-deploy-retrieve/issues/1496)) ([251278f](https://github.com/forcedotcom/source-deploy-retrieve/commit/251278f94f00ea8a6604b79ab5e589983897f18e))



## [3.6.49](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.48...3.6.49) (2025-02-09)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.1.3 to 12.1.4 ([#1661](https://github.com/jayree/sfdx-plugin-manifest/issues/1661)) ([507b53e](https://github.com/jayree/sfdx-plugin-manifest/commit/507b53ed900b9d5cff3f77536fe4dfea0212caa9))
  * bump oclif/table ([a0930bb](https://github.com/salesforcecli/sf-plugins-core/commit/a0930bb14cb72c5abfd815505503968707c34f2f))



## [3.6.48](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.47...3.6.48) (2025-02-02)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.9 to 7.3.12 ([#1650](https://github.com/jayree/sfdx-plugin-manifest/issues/1650)) ([84e1ce9](https://github.com/jayree/sfdx-plugin-manifest/commit/84e1ce93c53aaf34ead070d35547cd8eab1fce00))
  * use newer org, not from RSTS's cached singletons ([2e99f07](https://github.com/forcedotcom/source-tracking/commit/2e99f072f3751cc558df86d972a2ff040307b26c))
  * **deps:** bump @oclif/core from 4.2.3 to 4.2.4 ([3c7861f](https://github.com/forcedotcom/source-tracking/commit/3c7861f764f409dccc4b1c1ba0e33ad165ab8e3a))
  * bump sdr to pick up esr preset ([#736](https://github.com/forcedotcom/source-tracking/issues/736)) ([3af321f](https://github.com/forcedotcom/source-tracking/commit/3af321fedb23c847a14ff4b3306e2db101963382))
  * **deps:** bump @salesforce/source-deploy-retrieve ([b151f09](https://github.com/forcedotcom/source-tracking/commit/b151f0950b6a647fee252bd7fbf782b10d20a117))



## [3.6.47](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.46...3.6.47) (2025-02-02)


### Bug Fixes

* **deps:** bump @oclif/core from 4.2.4 to 4.2.6 ([#1651](https://github.com/jayree/sfdx-plugin-manifest/issues/1651)) ([1de3c08](https://github.com/jayree/sfdx-plugin-manifest/commit/1de3c085e90f42b66b0b6c3400696e9f87e89aab))
  * **deps:** bump ansis from 3.9.0 to 3.10.0 ([0c3b168](https://github.com/oclif/core/commit/0c3b1685bbc130f88533c6429a212460cfa022f7))
  * **W-17692101:** migrate to eslint 9 ([#1305](https://github.com/oclif/core/issues/1305)) ([e42713c](https://github.com/oclif/core/commit/e42713cc5b5965e9ed5ac1f696609ca33922d03d))



## [3.6.46](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.45...3.6.46) (2025-02-02)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1645](https://github.com/jayree/sfdx-plugin-manifest/issues/1645)) ([824fbb9](https://github.com/jayree/sfdx-plugin-manifest/commit/824fbb9210306039a913271c43736677a03d6917))



## [3.6.45](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.44...3.6.45) (2025-01-26)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.1.2 to 12.1.3 ([#1641](https://github.com/jayree/sfdx-plugin-manifest/issues/1641)) ([c6d78a0](https://github.com/jayree/sfdx-plugin-manifest/commit/c6d78a050fbaa7903a8fd82ce173b7a77f75254d))
  * **deps:** bump @oclif/core from 4.0.34 to 4.2.4 ([e08c708](https://github.com/salesforcecli/sf-plugins-core/commit/e08c7080b5f90ac51c8aa0868f051463ab32bfb3))



## [3.6.44](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.43...3.6.44) (2025-01-26)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1639](https://github.com/jayree/sfdx-plugin-manifest/issues/1639)) ([1a433df](https://github.com/jayree/sfdx-plugin-manifest/commit/1a433dfbc10815f26791de5bbe55154b8a5c1e0a))
  * add decomposition preset for external service registration ([#1493](https://github.com/forcedotcom/source-deploy-retrieve/issues/1493)) ([dc7d20e](https://github.com/forcedotcom/source-deploy-retrieve/commit/dc7d20ebfc8f63d902ff32716d65231533c0868b)), closes [#1475](https://github.com/forcedotcom/source-deploy-retrieve/issues/1475) [#1467](https://github.com/forcedotcom/source-deploy-retrieve/issues/1467) [#1472](https://github.com/forcedotcom/source-deploy-retrieve/issues/1472) [#1478](https://github.com/forcedotcom/source-deploy-retrieve/issues/1478) [#1479](https://github.com/forcedotcom/source-deploy-retrieve/issues/1479) [#1480](https://github.com/forcedotcom/source-deploy-retrieve/issues/1480) [#1485](https://github.com/forcedotcom/source-deploy-retrieve/issues/1485) [#1490](https://github.com/forcedotcom/source-deploy-retrieve/issues/1490) [#1492](https://github.com/forcedotcom/source-deploy-retrieve/issues/1492)



## [3.6.43](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.42...3.6.43) (2025-01-23)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.8 to 7.3.9 ([#1637](https://github.com/jayree/sfdx-plugin-manifest/issues/1637)) ([a24cc91](https://github.com/jayree/sfdx-plugin-manifest/commit/a24cc91ff974fa248574389852dcb4f523ead749))
  * bump SDR version to 12.12.4 ([78ae905](https://github.com/forcedotcom/source-tracking/commit/78ae9052a09d964923c5a94f309a539629886609))



## [3.6.42](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.41...3.6.42) (2025-01-23)


### Bug Fixes

* **deps:** bump @oclif/core from 4.2.3 to 4.2.4 ([#1635](https://github.com/jayree/sfdx-plugin-manifest/issues/1635)) ([bfc3411](https://github.com/jayree/sfdx-plugin-manifest/commit/bfc3411b5806d8253f6d6bd100e08e9896db3c16))
  * **deps:** bump ansis from 3.8.1 to 3.9.0 ([#1298](https://github.com/oclif/core/issues/1298)) ([aefdbf8](https://github.com/oclif/core/commit/aefdbf8e2aeba79af078371b894daa0233678dd2))



## [3.6.41](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.40...3.6.41) (2025-01-23)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1638](https://github.com/jayree/sfdx-plugin-manifest/issues/1638)) ([0ba98fa](https://github.com/jayree/sfdx-plugin-manifest/commit/0ba98fa7e5396424444c73c6eb95194912e568ee))
  * sf cmd support for lightning type bundle ([#1487](https://github.com/forcedotcom/source-deploy-retrieve/issues/1487)) ([0821764](https://github.com/forcedotcom/source-deploy-retrieve/commit/082176475dfb73096e3b0d70dbeb988788ae6845))



## [3.6.40](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.39...3.6.40) (2025-01-20)


### Bug Fixes

* remove default value for output-dir parameter ([97c0ce3](https://github.com/jayree/sfdx-plugin-manifest/commit/97c0ce3b9279ad4e5cea9cf943b7b65a915b59a7))



## [3.6.39](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.38...3.6.39) (2025-01-19)


### Bug Fixes

* refactor outputPath ([#1624](https://github.com/jayree/sfdx-plugin-manifest/issues/1624)) ([9054fb6](https://github.com/jayree/sfdx-plugin-manifest/commit/9054fb67fb602c142cf74f230cbcc5cac9e1d34e))



## [3.6.38](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.37...3.6.38) (2025-01-19)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.6 to 7.3.8 ([#1633](https://github.com/jayree/sfdx-plugin-manifest/issues/1633)) ([07e5c0b](https://github.com/jayree/sfdx-plugin-manifest/commit/07e5c0b70b9661e7fa982a56a0934f84218482a6))
  * reused instances don't keep cache ([3814cd7](https://github.com/forcedotcom/source-tracking/commit/3814cd735874922f1ded867fc295c7a438df3279))
  * **deps:** bump @salesforce/core from 8.8.0 to 8.8.2 ([071355c](https://github.com/forcedotcom/source-tracking/commit/071355cec8c03a75aebd10d04baef530fa1bf32a))



## [3.6.37](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.36...3.6.37) (2025-01-19)


### Bug Fixes

* **deps:** bump fs-extra from 11.2.0 to 11.3.0 ([#1629](https://github.com/jayree/sfdx-plugin-manifest/issues/1629)) ([bdddc45](https://github.com/jayree/sfdx-plugin-manifest/commit/bdddc45aaea9e718f6d73a45cb0a96ec4080843f))
  *   Add promise support for newer `fs` methods ([#1044](https://redirect.github.com/jprichardson/node-fs-extra/issues/1044), [#1045](https://redirect.github.com/jprichardson/node-fs-extra/pull/1045))
  *   Use `fs.opendir` in `copy()`/`copySync()` for better perf/scalability ([#972](https://redirect.github.com/jprichardson/node-fs-extra/issues/972), [#1028](https://redirect.github.com/jprichardson/node-fs-extra/pull/1028))



## [3.6.36](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.35...3.6.36) (2025-01-19)


### Bug Fixes

* **deps:** bump @oclif/core from 4.2.2 to 4.2.3 ([#1628](https://github.com/jayree/sfdx-plugin-manifest/issues/1628)) ([4292e6d](https://github.com/jayree/sfdx-plugin-manifest/commit/4292e6d50066e1e9973667e09fe52af78bd414ca))
  * **deps:** bump ansis from 3.6.0 to 3.8.1 ([#1292](https://github.com/oclif/core/issues/1292)) ([3fdceb9](https://github.com/oclif/core/commit/3fdceb9f5e47ad9ff3b88da8e8ebfe1feb10b3ef))



## [3.6.35](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.34...3.6.35) (2025-01-17)


### Bug Fixes

* respect sourceBehaviorOptions ([#1623](https://github.com/jayree/sfdx-plugin-manifest/issues/1623)) ([0a2011b](https://github.com/jayree/sfdx-plugin-manifest/commit/0a2011b483241df7e64b15284037ccf74fdebb6b))



## [3.6.34](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.33...3.6.34) (2025-01-12)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 12.12.1 to 12.12.3 ([#1621](https://github.com/jayree/sfdx-plugin-manifest/issues/1621)) ([c9555a9](https://github.com/jayree/sfdx-plugin-manifest/commit/c9555a967b6bf52e20760c3b978771a2ebf5f414))
  * sharing rule children are now addressable in the beta preset ([#1482](https://github.com/forcedotcom/source-deploy-retrieve/issues/1482)) ([c0d834c](https://github.com/forcedotcom/source-deploy-retrieve/commit/c0d834c8ffe60dc9f9e4a10b8e638d7e60ca4256))
  * populate manifestComponents consistently ([#1481](https://github.com/forcedotcom/source-deploy-retrieve/issues/1481)) ([84ba5bd](https://github.com/forcedotcom/source-deploy-retrieve/commit/84ba5bd74bdcb447e7d6bedd94a00be6d84df19b))



## [3.6.33](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.32...3.6.33) (2025-01-10)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1618](https://github.com/jayree/sfdx-plugin-manifest/issues/1618)) ([3638143](https://github.com/jayree/sfdx-plugin-manifest/commit/36381434e1f009b1797acd6fa86e53da9dfb25d0))
  * **mdTypes:** register tua viz and ws metadata types ([#1479](https://github.com/forcedotcom/source-deploy-retrieve/issues/1479)) ([11a98b6](https://github.com/forcedotcom/source-deploy-retrieve/commit/11a98b67d196774c333c2680483513a80fd2720f))
  * resolve strict dirs before suffixes for potential metadata files ([#1480](https://github.com/forcedotcom/source-deploy-retrieve/issues/1480)) ([50cb744](https://github.com/forcedotcom/source-deploy-retrieve/commit/50cb7443c20ed3fe1c3f2eb36db63e45ccbdcb5e))



## [3.6.32](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.31...3.6.32) (2025-01-08)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.5 to 7.3.6 ([#1613](https://github.com/jayree/sfdx-plugin-manifest/issues/1613)) ([9af0c97](https://github.com/jayree/sfdx-plugin-manifest/commit/9af0c97b049540e94a35db10fc4d1c3f97650839))
  * bump SDR to 12.11.2 ([2039169](https://github.com/forcedotcom/source-tracking/commit/20391692493b2606ca70e5d7be707983a940a1d9))
  * correct import for sinon ([db7e7ca](https://github.com/forcedotcom/source-tracking/commit/db7e7ca07fc6b0128ae0786a62849507a4f4e19c))



## [3.6.31](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.30...3.6.31) (2025-01-08)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 12.10.4 to 12.11.3 ([#1614](https://github.com/jayree/sfdx-plugin-manifest/issues/1614)) ([8011885](https://github.com/jayree/sfdx-plugin-manifest/commit/80118853bfeb64a450a748cfc922639cc082d3c5))
  * support throttling of listMetadata calls and queries; include and exclude metadata ([#1469](https://github.com/forcedotcom/source-deploy-retrieve/issues/1469)) ([ad4691f](https://github.com/forcedotcom/source-deploy-retrieve/commit/ad4691f3015c26254b83b74db0b40ebd6919852e))
  * add workflow flow actions to decomposed workflow preset and allow isAddressable ([#1467](https://github.com/forcedotcom/source-deploy-retrieve/issues/1467)) ([7558f5a](https://github.com/forcedotcom/source-deploy-retrieve/commit/7558f5a8a9a473d8fa7bf446878c3c158ac2aaec))
  * update snapshot ([#1478](https://github.com/forcedotcom/source-deploy-retrieve/issues/1478)) ([1ee89f6](https://github.com/forcedotcom/source-deploy-retrieve/commit/1ee89f6145dabffb2550cc6044c04b3d5c9ef6e7))



## [3.6.30](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.29...3.6.30) (2025-01-08)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.28.0 to 1.29.0 ([#1616](https://github.com/jayree/sfdx-plugin-manifest/issues/1616)) ([c295a5d](https://github.com/jayree/sfdx-plugin-manifest/commit/c295a5d864dc7a25aa720082af4a36b96ac58abc))
  * Expose list refs ([#1993](https://github.com/isomorphic-git/isomorphic-git/issues/1993)) ([d928302](https://github.com/isomorphic-git/isomorphic-git/commit/d9283029518d63bc7b3f32cfedc0616f26dc1608))



## [3.6.29](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.28...3.6.29) (2025-01-08)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.1.1 to 12.1.2 ([#1612](https://github.com/jayree/sfdx-plugin-manifest/issues/1612)) ([1ef0a03](https://github.com/jayree/sfdx-plugin-manifest/commit/1ef0a031d72efb0976119268ec84e1bfcdea4fb7))
  * bump oclif table ([c42c7d8](https://github.com/salesforcecli/sf-plugins-core/commit/c42c7d8eb71453a6528972c0c305c0039bd74c4b))



## [3.6.28](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.27...3.6.28) (2025-01-08)


### Bug Fixes

* remove 'bot' from child components replacement logic ([501dd54](https://github.com/jayree/sfdx-plugin-manifest/commit/501dd54bfc0b5e8f46a953e2f4642f9852566218))



## [3.6.27](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.26...3.6.27) (2025-01-08)


### Bug Fixes

* **deps:** bump @oclif/core from 4.2.0 to 4.2.2 ([#1615](https://github.com/jayree/sfdx-plugin-manifest/issues/1615)) ([25d1124](https://github.com/jayree/sfdx-plugin-manifest/commit/25d1124adadb8cb0f5438074235149b1b7b6e504))
  * **deps:** bump ansis from 3.4.0 to 3.5.2 ([#1282](https://github.com/oclif/core/issues/1282)) ([bc1580b](https://github.com/oclif/core/commit/bc1580b432d80b084cb7698c83341826de79a63d))
  * **deps:** bump ansis from 3.5.2 to 3.6.0 ([15feb6e](https://github.com/oclif/core/commit/15feb6ef88d229cabe6272eb013b3d26a8f88f12))



## [3.6.26](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.25...3.6.26) (2025-01-05)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.27.2 to 1.28.0 ([#1609](https://github.com/jayree/sfdx-plugin-manifest/issues/1609)) ([59884ce](https://github.com/jayree/sfdx-plugin-manifest/commit/59884cee9a0bcf8fa082450c053f9055084766fb))
  * git stash ([#1898](https://github.com/isomorphic-git/isomorphic-git/pull/1898)) ([513822043](https://github.com/isomorphic-git/isomorphic-git/commit/513822043c5f718e254b7f34ce4d2641468d8bce))
  * The file “index” couldn’t be opened because there is no such file on iOS device ([#1997](https://github.com/isomorphic-git/isomorphic-git/issues/1997)) ([8c81546](https://github.com/isomorphic-git/isomorphic-git/commit/8c81546e0a52af45f7d0b41db2581822b677eaeb))



## [3.6.25](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.24...3.6.25) (2025-01-05)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.4 to 7.3.5 ([#1608](https://github.com/jayree/sfdx-plugin-manifest/issues/1608)) ([f09379d](https://github.com/jayree/sfdx-plugin-manifest/commit/f09379d989899ab75a6e9ba95006386981105ab1))
  * **deps:** bump @salesforce/source-deploy-retrieve ([cb09e26](https://github.com/forcedotcom/source-tracking/commit/cb09e2689bba02c762e926d30a06fa939817fc72))



## [3.6.24](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.23...3.6.24) (2024-12-29)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1606](https://github.com/jayree/sfdx-plugin-manifest/issues/1606)) ([60e0a66](https://github.com/jayree/sfdx-plugin-manifest/commit/60e0a665550b24356242c2456f7b651e9f0fcad6))
  * support throttling of listMetadata calls and queries; include and exclude metadata ([56435ca](https://github.com/forcedotcom/source-deploy-retrieve/commit/56435cac62cafe9fb294993ca3c533dcf5543ab8))
  * **deps:** bump fast-xml-parser from 4.5.0 to 4.5.1 ([#1471](https://github.com/forcedotcom/source-deploy-retrieve/issues/1471)) ([eaaf4b5](https://github.com/forcedotcom/source-deploy-retrieve/commit/eaaf4b59ee560b0b11209db838cbe487d9641f29))



## [3.6.23](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.22...3.6.23) (2024-12-21)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.2 to 7.3.4 ([#1602](https://github.com/jayree/sfdx-plugin-manifest/issues/1602)) ([a3debcc](https://github.com/jayree/sfdx-plugin-manifest/commit/a3debcc0764bd093c1be2a0e0ed2dceb8f896a16))
  * **deps:** bump @oclif/core from 4.0.34 to 4.2.0 ([25c8ee2](https://github.com/forcedotcom/source-tracking/commit/25c8ee2bc79c3da90d6caab4298162f6463a68f2))
  * **deps:** bump fast-xml-parser from 4.5.0 to 4.5.1 ([f549b70](https://github.com/forcedotcom/source-tracking/commit/f549b709127adc22bd196f981db36a8a88888d75))



## [3.6.22](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.21...3.6.22) (2024-12-21)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.37 to 4.2.0 ([#1600](https://github.com/jayree/sfdx-plugin-manifest/issues/1600)) ([a7ab3d8](https://github.com/jayree/sfdx-plugin-manifest/commit/a7ab3d8173c43a78d6b4cc21b0ef4e95bb841486))
  * add atLeastOne flag property ([d4746f3](https://github.com/oclif/core/commit/d4746f31272e66fa33493c27799de04444e4a285))
  * add finally hook ([16901c3](https://github.com/oclif/core/commit/16901c3d2af42655f9605bd2b9ad1a608fb1f973))
  * export action from ux ([c7fad54](https://github.com/oclif/core/commit/c7fad547f318182effee3a3976220bdeb1b1e382))



## [3.6.21](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.20...3.6.21) (2024-12-21)


### Bug Fixes

* **deps:** bump fast-xml-parser from 4.5.0 to 4.5.1 ([#1601](https://github.com/jayree/sfdx-plugin-manifest/issues/1601)) ([babfd7c](https://github.com/jayree/sfdx-plugin-manifest/commit/babfd7c8837dfa80f67379f3b13861c9006c86b1))
  *   Fix empty tag key name for v5 ([#697](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/697)). no impact on v4
  *   Fixes entity parsing when used in strict mode ([#699](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/699))



## [3.6.20](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.19...3.6.20) (2024-12-14)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.3.1 to 7.3.2 ([#1595](https://github.com/jayree/sfdx-plugin-manifest/issues/1595)) ([98d09b1](https://github.com/jayree/sfdx-plugin-manifest/commit/98d09b10c5012957e5ac1a6dfc719ffa82a56f28))
  * **deps:** bump @salesforce/source-deploy-retrieve ([f876073](https://github.com/forcedotcom/source-tracking/commit/f876073b676e2314246f4f5cd86529b282cf807d))



## [3.6.19](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.18...3.6.19) (2024-12-14)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.1.0 to 12.1.1 ([#1592](https://github.com/jayree/sfdx-plugin-manifest/issues/1592)) ([574db8d](https://github.com/jayree/sfdx-plugin-manifest/commit/574db8d027458de523efbe46bf74140e44a8367a))
  * **deps:** bump @oclif/core from 4.0.32 to 4.0.34 ([1de3e14](https://github.com/salesforcecli/sf-plugins-core/commit/1de3e142685e279e344ef998b595dd391159fdc4))



## [3.6.18](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.17...3.6.18) (2024-12-14)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1594](https://github.com/jayree/sfdx-plugin-manifest/issues/1594)) ([0d99d31](https://github.com/jayree/sfdx-plugin-manifest/commit/0d99d313c2c5e5bd1723e9d0c5c289233c626943))



## [3.6.17](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.16...3.6.17) (2024-12-07)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.2.2 to 7.3.1 ([#1589](https://github.com/jayree/sfdx-plugin-manifest/issues/1589)) ([d0afb4e](https://github.com/jayree/sfdx-plugin-manifest/commit/d0afb4e92e17a99bf2cbde314c6a0227c31eb7e1))
  * query/store SourceMember modstore ([2568ca5](https://github.com/forcedotcom/source-tracking/commit/2568ca56ec045f29d1f94d024d426f0665ac2dfd))
  * pass full paths for file resolution ([ea41f30](https://github.com/forcedotcom/source-tracking/commit/ea41f30c8fbfed6f6c18ab5e5a7a7654424451d8))
  * **deps:** bump @oclif/core from 4.0.33 to 4.0.34 ([2dfd741](https://github.com/forcedotcom/source-tracking/commit/2dfd741d8e3527af247d7af48629edaa973b1ee7))



## [3.6.16](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.15...3.6.16) (2024-11-30)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.1.25 to 7.2.2 ([#1585](https://github.com/jayree/sfdx-plugin-manifest/issues/1585)) ([82756ae](https://github.com/jayree/sfdx-plugin-manifest/commit/82756ae60225d55053e05c9aae71b38c881282e4))
  * add memberIdOrName ([d5bf6c6](https://github.com/forcedotcom/source-tracking/commit/d5bf6c6464d27e6a1bc9753c2392ea6a2fc2aa0c))
  * more fields from sourceMember ([8096081](https://github.com/forcedotcom/source-tracking/commit/80960818bdc35617c8133bd9d519ce52dc379ec2))
  * query and cache usernames for ChangedBy ([bce2668](https://github.com/forcedotcom/source-tracking/commit/bce266886202edd4e1d7662ce3a760ae8dd4571c))
  * **deps:** bump @oclif/core from 4.0.32 to 4.0.33 ([3865d72](https://github.com/forcedotcom/source-tracking/commit/3865d72d07920f78871c91b26efddea8ef9917bc))
  * **deps:** bump isomorphic-git from 1.27.1 to 1.27.2 ([bb89f47](https://github.com/forcedotcom/source-tracking/commit/bb89f475e1805c045c6cb085a47be11275958b0e))



## [3.6.15](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.14...3.6.15) (2024-11-30)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.0.13 to 12.1.0 ([#1584](https://github.com/jayree/sfdx-plugin-manifest/issues/1584)) ([91970f9](https://github.com/jayree/sfdx-plugin-manifest/commit/91970f9e08a4b4e49207ea6e4934df4e18b0d9ed))
  * add makeTable method ([90e4de7](https://github.com/salesforcecli/sf-plugins-core/commit/90e4de770365a579719b1cb83188f8f2fa70d4f9))



## [3.6.14](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.13...3.6.14) (2024-11-26)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.27.1 to 1.27.2 ([#1582](https://github.com/jayree/sfdx-plugin-manifest/issues/1582)) ([cf9ac5f](https://github.com/jayree/sfdx-plugin-manifest/commit/cf9ac5f67fd5ec8c741b3c0e509ae019d62b3fb5))
  * refactor: use path.join from stdlib instead of custom join ([#1958](https://github.com/isomorphic-git/isomorphic-git/issues/1958)) ([632f67f](https://github.com/isomorphic-git/isomorphic-git/commit/632f67fa1ebd596e05afa592ed3843f89acfa5c2))



## [3.6.13](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.12...3.6.13) (2024-11-23)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.32 to 4.0.33 ([#1577](https://github.com/jayree/sfdx-plugin-manifest/issues/1577)) ([3893950](https://github.com/jayree/sfdx-plugin-manifest/commit/3893950d1be1bc15beda290de6c7d0ead321b470))
  * **deps:** bump cross-spawn from 7.0.3 to 7.0.6 ([dfd138e](https://github.com/oclif/core/commit/dfd138e17338cd578215669e684a638e204d227e))



## [3.6.12](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.11...3.6.12) (2024-11-23)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.0.11 to 12.0.13 ([#1572](https://github.com/jayree/sfdx-plugin-manifest/issues/1572)) ([359ef67](https://github.com/jayree/sfdx-plugin-manifest/commit/359ef67dfba8498092ab780695b4694a0f056095))
  * **deps:** bump @oclif/core from 4.0.27 to 4.0.32 ([38e68fb](https://github.com/salesforcecli/sf-plugins-core/commit/38e68fbcd21be95ffa4c818cc63089c3f963329b))
  * **deps:** bump cross-spawn from 7.0.3 to 7.0.5 ([f26bcd0](https://github.com/salesforcecli/sf-plugins-core/commit/f26bcd09c55d456c01848b95b5f294fcbbd28633))



## [3.6.11](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.10...3.6.11) (2024-11-23)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.1.23 to 7.1.25 ([#1571](https://github.com/jayree/sfdx-plugin-manifest/issues/1571)) ([0d191ae](https://github.com/jayree/sfdx-plugin-manifest/commit/0d191aefea17984a077dd52116495ad1ff395851))
  * **deps:** bump @oclif/core from 4.0.31 to 4.0.32 ([57aa4e7](https://github.com/forcedotcom/source-tracking/commit/57aa4e7b64cdd60d852cc83c8790bc6dede4a213))
  * **deps:** bump @salesforce/source-deploy-retrieve ([89917f6](https://github.com/forcedotcom/source-tracking/commit/89917f6fda76bd385180b27347f8b9ac2640b1d6))



## [3.6.10](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.9...3.6.10) (2024-11-16)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.1.22 to 7.1.23 ([#1566](https://github.com/jayree/sfdx-plugin-manifest/issues/1566)) ([2d0c6db](https://github.com/jayree/sfdx-plugin-manifest/commit/2d0c6db8159ae3e3d49014d41ac298a359b26840))
  * **deps:** bump cross-spawn from 7.0.3 to 7.0.5 ([daaf7db](https://github.com/forcedotcom/source-tracking/commit/daaf7dbf6d7a16f997969fdc9e53f018aae1cc82))



## [3.6.9](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.8...3.6.9) (2024-11-16)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.1.21 to 7.1.22 ([#1561](https://github.com/jayree/sfdx-plugin-manifest/issues/1561)) ([e8c4102](https://github.com/jayree/sfdx-plugin-manifest/commit/e8c4102cf9ff5f8618b6ee98cf5cb04653126617))
  * **deps:** bump @salesforce/core from 8.6.4 to 8.8.0 ([496ba9c](https://github.com/forcedotcom/source-tracking/commit/496ba9c85657b1711d185023aa827a99b944382c))



## [3.6.8](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.7...3.6.8) (2024-11-16)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.31 to 4.0.32 ([#1560](https://github.com/jayree/sfdx-plugin-manifest/issues/1560)) ([487c558](https://github.com/jayree/sfdx-plugin-manifest/commit/487c5582ab7af2e308668b05369d6439ca909a40))
  * add env var to disable link warning ([df48c93](https://github.com/oclif/core/commit/df48c93730712a728e56f63987ae67cc5f83be2d))



## [3.6.7](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.6...3.6.7) (2024-11-16)


### Bug Fixes

* **deps:** bump cross-spawn from 7.0.3 to 7.0.5 ([#1564](https://github.com/jayree/sfdx-plugin-manifest/issues/1564)) ([1feb2a0](https://github.com/jayree/sfdx-plugin-manifest/commit/1feb2a0943d811872301ad155752584bc31e65a9))
  *   fix escaping bug introduced by backtracking ([640d391](https://github.com/moxystudio/node-cross-spawn/commit/640d391fde65388548601d95abedccc12943374f))



## [3.6.6](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.5...3.6.6) (2024-11-09)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.1.20 to 7.1.21 ([#1555](https://github.com/jayree/sfdx-plugin-manifest/issues/1555)) ([c739966](https://github.com/jayree/sfdx-plugin-manifest/commit/c739966b3b451cdc3acf86c8e5752235c751b595))
  * **deps:** bump @salesforce/source-deploy-retrieve ([68e767f](https://github.com/forcedotcom/source-tracking/commit/68e767f917d0923fcad8b2900c1f090612087451))



## [3.6.5](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.4...3.6.5) (2024-11-02)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.1.17 to 7.1.20 ([#1548](https://github.com/jayree/sfdx-plugin-manifest/issues/1548)) ([b2fe402](https://github.com/jayree/sfdx-plugin-manifest/commit/b2fe402b2e94b11573725b672870def1509d8386))
  * **deps:** bump @oclif/core from 4.0.23 to 4.0.31 ([7ba0bcc](https://github.com/forcedotcom/source-tracking/commit/7ba0bcc31df315a5a2bbd1b94897affc512f1476))
  * **deps:** bump @salesforce/source-deploy-retrieve ([3d7ddad](https://github.com/forcedotcom/source-tracking/commit/3d7ddad6ffb317f9db0f19bae6e537afc6bef946))
  * **deps:** bump @salesforce/core from 8.6.2 to 8.6.4 ([52f721a](https://github.com/forcedotcom/source-tracking/commit/52f721a5bade15d8233bffa588ff17da6c3d82ef))



## [3.6.4](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.3...3.6.4) (2024-11-02)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.0.9 to 12.0.11 ([#1550](https://github.com/jayree/sfdx-plugin-manifest/issues/1550)) ([c06b4f2](https://github.com/jayree/sfdx-plugin-manifest/commit/c06b4f28c06cb459e2c0f2f982d61d79048cd552))
  * bump oclif/table ([65e21e4](https://github.com/salesforcecli/sf-plugins-core/commit/65e21e4927a12f5c840b7e9d96056fde07cf510d))
  * bump oclif/table ([#643](https://github.com/salesforcecli/sf-plugins-core/issues/643)) ([a10aec6](https://github.com/salesforcecli/sf-plugins-core/commit/a10aec6087036c5ff42bdeaaf1b5f76e17125a5b))



## [3.6.3](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.2...3.6.3) (2024-11-02)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.30 to 4.0.31 ([#1549](https://github.com/jayree/sfdx-plugin-manifest/issues/1549)) ([34d1edb](https://github.com/jayree/sfdx-plugin-manifest/commit/34d1edb625cec20af554149148778486f93315d8))
  * Revert "fix: bump is-wsl to v3 (#1211)" (#1235) ([fa76792](https://github.com/oclif/core/commit/fa767920b23e802e60c512fa42179aca0deffd12)), closes [#1211](https://github.com/oclif/core/issues/1211) [#1235](https://github.com/oclif/core/issues/1235)



## [3.6.2](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.1...3.6.2) (2024-11-02)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.6.3 to 8.6.4 ([#1545](https://github.com/jayree/sfdx-plugin-manifest/issues/1545)) ([6cd437a](https://github.com/jayree/sfdx-plugin-manifest/commit/6cd437aaf72a2a83c93ee38ed9f919cb756f3116))
  * bump jsforce ([b21bebd](https://github.com/forcedotcom/sfdx-core/commit/b21bebde1507675f3652a3c59a30a207c10c7393))
  * bump pjson version ([37e777e](https://github.com/forcedotcom/sfdx-core/commit/37e777e769fcf2db8a3982b5d8e18438a9275749))



## [3.6.1](https://github.com/jayree/sfdx-plugin-manifest/compare/3.6.0...3.6.1) (2024-11-02)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1544](https://github.com/jayree/sfdx-plugin-manifest/issues/1544)) ([0731bec](https://github.com/jayree/sfdx-plugin-manifest/commit/0731bec8ceaa7e6a387c1364b64aa5d986cd6702))
  * Adds a new metadata bundle type for AppFrameworkTemplates ([#1442](https://github.com/forcedotcom/source-deploy-retrieve/issues/1442)) ([699cf7a](https://github.com/forcedotcom/source-deploy-retrieve/commit/699cf7ad1b60c7e1e97d32016a34587a342a6eda))
  * force new release ([#1450](https://github.com/forcedotcom/source-deploy-retrieve/issues/1450)) ([d2da656](https://github.com/forcedotcom/source-deploy-retrieve/commit/d2da656507e6e23c5bbc1e3f4527f8037245e6f5))



# [3.6.0](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.33...3.6.0) (2024-10-27)


### Features

* use isomorphic-git cache ([996ad86](https://github.com/jayree/sfdx-plugin-manifest/commit/996ad8682f4168f23ba1490fc7483a1ec00a8a0b))



## [3.5.33](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.32...3.5.33) (2024-10-26)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.0.7 to 12.0.9 ([#1539](https://github.com/jayree/sfdx-plugin-manifest/issues/1539)) ([c54b639](https://github.com/jayree/sfdx-plugin-manifest/commit/c54b639286c2904bf2d1c2283355211dc6716ee0))
  * bump oclif/table ([6ed3d12](https://github.com/salesforcecli/sf-plugins-core/commit/6ed3d121868607aa3a056f7dda247ed7f61e3225))
  * bump oclif/table ([6ebe4d1](https://github.com/salesforcecli/sf-plugins-core/commit/6ebe4d1ae99fbff6232f9799e57b4c06fbd7c7c9))



## [3.5.32](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.31...3.5.32) (2024-10-23)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.29 to 4.0.30 ([#1536](https://github.com/jayree/sfdx-plugin-manifest/issues/1536)) ([8fa6a2a](https://github.com/jayree/sfdx-plugin-manifest/commit/8fa6a2aabf336d3fe4e3c910e7764f8382abc3bf))
  * fix aliases in config.commandIDs missing the default topic separator ([#1229](https://github.com/oclif/core/issues/1229)) ([#1230](https://github.com/oclif/core/issues/1230)) ([f86d9f7](https://github.com/oclif/core/commit/f86d9f736e40abb345dc9f261efb7aa5068d8a97))



## [3.5.31](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.30...3.5.31) (2024-10-23)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 12.0.4 to 12.0.7 ([#1537](https://github.com/jayree/sfdx-plugin-manifest/issues/1537)) ([d91f640](https://github.com/jayree/sfdx-plugin-manifest/commit/d91f640cb433fc481fa576ec08b7773ef5375958))
  * export makeTable ([5fb127e](https://github.com/salesforcecli/sf-plugins-core/commit/5fb127e0a061d6127fcad7e005fc1b6679afa73d))
  * bump oclif/table ([4831534](https://github.com/salesforcecli/sf-plugins-core/commit/4831534b9d672ad855a6ad78ac1bf42fc012929f))
  * Revert "fix: export makeTable" ([897e2ae](https://github.com/salesforcecli/sf-plugins-core/commit/897e2aefb0c04d48914a224626b45d1f4ebb15e0))



## [3.5.30](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.29...3.5.30) (2024-10-23)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 11.3.12 to 12.0.4 ([#1535](https://github.com/jayree/sfdx-plugin-manifest/issues/1535)) ([ee977f8](https://github.com/jayree/sfdx-plugin-manifest/commit/ee977f851abe33d1b9a8da6f4efb9d58429cdbeb))
  * bump @oclif/table [skip-validate-pr] ([#641](https://github.com/salesforcecli/sf-plugins-core/issues/641)) ([1a2a5b4](https://github.com/salesforcecli/sf-plugins-core/commit/1a2a5b424458be5c2e240809c59eb594f2b0597c))
  * upgrade oclif/table ([20ccfcf](https://github.com/salesforcecli/sf-plugins-core/commit/20ccfcf2e5fe31c41bd01b582b482541b9d2b6cc))
  * bump oclif/table ([d670456](https://github.com/salesforcecli/sf-plugins-core/commit/d670456dd788e0f1143981503dcc41fc26e487a3))
  * bump oclif/table ([d0db256](https://github.com/salesforcecli/sf-plugins-core/commit/d0db256602407694106bcebf817af19b459b31bb))
  * feat!: use @oclif/table (#635) ([402831e](https://github.com/salesforcecli/sf-plugins-core/commit/402831ebf6f7e6ca9894ed8ad074c2ebde3df60f)), closes [#635](https://github.com/salesforcecli/sf-plugins-core/issues/635)



## [3.5.29](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.28...3.5.29) (2024-10-19)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 12.8.0 to 12.8.1 ([#1531](https://github.com/jayree/sfdx-plugin-manifest/issues/1531)) ([4793c60](https://github.com/jayree/sfdx-plugin-manifest/commit/4793c601a18ca2ba0d31421bf2b54197398857ba))
  * **deps:** bump @salesforce/core from 8.6.1 to 8.6.2 ([#1438](https://github.com/forcedotcom/source-deploy-retrieve/issues/1438)) ([ec8dd01](https://github.com/forcedotcom/source-deploy-retrieve/commit/ec8dd013d420c894e33f9300f531ef95f0771ebd))



## [3.5.28](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.27...3.5.28) (2024-10-19)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.28 to 4.0.29 ([#1525](https://github.com/jayree/sfdx-plugin-manifest/issues/1525)) ([f31b351](https://github.com/jayree/sfdx-plugin-manifest/commit/f31b3516941f6e6b8b94e457665b426e7ea0f42f))
  * improve solution for handling circular json ([#1222](https://github.com/oclif/core/issues/1222)) ([9073052](https://github.com/oclif/core/commit/90730524f2e695dce3dc2b87ec43e480f0dcdd54))



## [3.5.27](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.26...3.5.27) (2024-10-13)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.27 to 4.0.28 ([#1524](https://github.com/jayree/sfdx-plugin-manifest/issues/1524)) ([0b4508a](https://github.com/jayree/sfdx-plugin-manifest/commit/0b4508a872066dae0fddc76ad955898e285d8e26))
  * remove circular references when colorizing json ([de9ed4e](https://github.com/oclif/core/commit/de9ed4e236b0f0db82ce84ee6ff22e356d5dd9dd))



## [3.5.26](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.25...3.5.26) (2024-10-10)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 12.7.4 to 12.8.0 ([#1520](https://github.com/jayree/sfdx-plugin-manifest/issues/1520)) ([3678e31](https://github.com/jayree/sfdx-plugin-manifest/commit/3678e31e8ce4b972f8a238253cee95994c7949cd))
  * add deploy size and count warnings ([#1435](https://github.com/forcedotcom/source-deploy-retrieve/issues/1435)) ([3ebdc07](https://github.com/forcedotcom/source-deploy-retrieve/commit/3ebdc078704ccacd67de180862f0e9e05bfd62b2))



## [3.5.25](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.24...3.5.25) (2024-10-10)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.6.1 to 8.6.2 ([#1521](https://github.com/jayree/sfdx-plugin-manifest/issues/1521)) ([3bdecb2](https://github.com/jayree/sfdx-plugin-manifest/commit/3bdecb24cf352376a1c4e921b312e0af3bcd7bdb))
  * better scratch org create authentication and lint fixes ([#1147](https://github.com/forcedotcom/sfdx-core/issues/1147)) ([8d8360b](https://github.com/forcedotcom/sfdx-core/commit/8d8360b78fbc3f2219c164734fdbe2913b0af615))



## [3.5.24](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.23...3.5.24) (2024-10-06)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 11.3.10 to 11.3.12 ([#1516](https://github.com/jayree/sfdx-plugin-manifest/issues/1516)) ([4c70a32](https://github.com/jayree/sfdx-plugin-manifest/commit/4c70a32c0383b0ff45e637dfe505db470fd5c92f))
  * **deps:** bump @oclif/core from 4.0.19 to 4.0.27 ([a1b993b](https://github.com/salesforcecli/sf-plugins-core/commit/a1b993b8cbfa18cde15f3ac33cc4de17922f347c))
  * **deps:** bump @salesforce/kit from 3.2.2 to 3.2.3 ([bc828da](https://github.com/salesforcecli/sf-plugins-core/commit/bc828da0f7502b25269c522542a35fd1485c197e))



## [3.5.23](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.22...3.5.23) (2024-10-05)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.1.16 to 7.1.17 ([#1510](https://github.com/jayree/sfdx-plugin-manifest/issues/1510)) ([93a4b93](https://github.com/jayree/sfdx-plugin-manifest/commit/93a4b934999e4d9e7cb8a746fc57ae7421f39130))
  * **deps:** bump @salesforce/source-deploy-retrieve from 12.7.1 to 12.7.4 ([a896a15](https://github.com/forcedotcom/source-tracking/commit/a896a15f0410d90e40dc612b3feb01383e28a85e))



## [3.5.22](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.21...3.5.22) (2024-10-05)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 12.7.2 to 12.7.4 ([#1511](https://github.com/jayree/sfdx-plugin-manifest/issues/1511)) ([a40547a](https://github.com/jayree/sfdx-plugin-manifest/commit/a40547a46d3110d8c98ce7732ba6caff7ee110bb))
  * calculate if parent exists, return path to be calculated ([#1431](https://github.com/forcedotcom/source-deploy-retrieve/issues/1431)) ([755f89c](https://github.com/forcedotcom/source-deploy-retrieve/commit/755f89cef02f2c97da76341eb019f95c8ef52c19))
  * adding new saml plugin to eca ([#1430](https://github.com/forcedotcom/source-deploy-retrieve/issues/1430)) ([eb567e8](https://github.com/forcedotcom/source-deploy-retrieve/commit/eb567e88dbb579c0e83a20dcc329646f093b6c31))



## [3.5.21](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.20...3.5.21) (2024-09-29)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 12.7.1 to 12.7.2 ([#1508](https://github.com/jayree/sfdx-plugin-manifest/issues/1508)) ([36eb3ad](https://github.com/jayree/sfdx-plugin-manifest/commit/36eb3adfbf111863910c23b0b18e69bde442965e))
  * **deps:** bump @salesforce/core from 8.5.7 to 8.6.1 ([#1428](https://github.com/forcedotcom/source-deploy-retrieve/issues/1428)) ([81a4103](https://github.com/forcedotcom/source-deploy-retrieve/commit/81a41035c6085ae696adc6d980bd022cdec6c7ce))



## [3.5.20](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.19...3.5.20) (2024-09-28)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.1.14 to 7.1.16 ([#1499](https://github.com/jayree/sfdx-plugin-manifest/issues/1499)) ([8bb0695](https://github.com/jayree/sfdx-plugin-manifest/commit/8bb06954e9d613c9ce1455f13b410e36af6b9947))
  * **deps:** bump @oclif/core from 4.0.20 to 4.0.23 ([f041783](https://github.com/forcedotcom/source-tracking/commit/f0417833a6ca297c452c2ed0e524543ac976f8c2))
  * resolve fullname correctly for EmailTemplateFolder ([478b648](https://github.com/forcedotcom/source-tracking/commit/478b648059ea8fd84350339b4d5a52d94a002b67))



## [3.5.19](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.18...3.5.19) (2024-09-28)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.22 to 4.0.23 ([#1497](https://github.com/jayree/sfdx-plugin-manifest/issues/1497)) ([4c5832b](https://github.com/jayree/sfdx-plugin-manifest/commit/4c5832b327640f9912edad22fc51f33dcb25d761))
  * warn about node version mismatch ([#1198](https://github.com/oclif/core/issues/1198)) ([ae2ceac](https://github.com/oclif/core/commit/ae2ceac79feea1d7c5acce7fbfdfae0a63711f6d))



## [3.5.18](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.17...3.5.18) (2024-09-20)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 12.6.3 to 12.7.1 ([#1496](https://github.com/jayree/sfdx-plugin-manifest/issues/1496)) ([108b87f](https://github.com/jayree/sfdx-plugin-manifest/commit/108b87f0a70eaf30b13b148396e9f5ceb2dc5f7e))
  * Wr/decompose permission sets ([#1412](https://github.com/forcedotcom/source-deploy-retrieve/issues/1412)) ([3650332](https://github.com/forcedotcom/source-deploy-retrieve/commit/3650332d16b61b7588bd3ef7bc14ec1354ff6110))
  * **deps:** bump @salesforce/core from 8.5.4 to 8.5.7 ([#1421](https://github.com/forcedotcom/source-deploy-retrieve/issues/1421)) ([b18de44](https://github.com/forcedotcom/source-deploy-retrieve/commit/b18de440a0f2d453332193490f1b9bd63f747c35))
  * add ExtlClntAppPushSettings and ExtlClntAppPushConfigurablePolicies ([#1424](https://github.com/forcedotcom/source-deploy-retrieve/issues/1424)) ([8fa28a1](https://github.com/forcedotcom/source-deploy-retrieve/commit/8fa28a11025c4ddb7ea87705ff69368fdbb68a33))



## [3.5.17](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.16...3.5.17) (2024-09-14)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 11.3.7 to 11.3.10 ([#1491](https://github.com/jayree/sfdx-plugin-manifest/issues/1491)) ([efede01](https://github.com/jayree/sfdx-plugin-manifest/commit/efede01b907d18174cd71b95b5907686f0e46132))
  * **deps:** bump @salesforce/kit from 3.2.1 to 3.2.2 ([914c19b](https://github.com/salesforcecli/sf-plugins-core/commit/914c19b07d566551f16977353b0844b52a3f6d17))
  * **deps:** bump @inquirer/password from 2.1.22 to 2.2.0 ([3f5c38e](https://github.com/salesforcecli/sf-plugins-core/commit/3f5c38ebed98c220bf3e2e440ccdca02834b74dc))
  * **deps:** bump path-to-regexp from 1.8.0 to 1.9.0 ([9b404b6](https://github.com/salesforcecli/sf-plugins-core/commit/9b404b6c2b529bf24445a44a3c7828a5edada3dc))



## [3.5.16](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.15...3.5.16) (2024-09-14)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.21 to 4.0.22 ([#1493](https://github.com/jayree/sfdx-plugin-manifest/issues/1493)) ([bc67f1e](https://github.com/jayree/sfdx-plugin-manifest/commit/bc67f1eb9e4cfa4aaf640ab4242d8a2380e31722))
  * **deps:** bump path-to-regexp from 6.2.1 to 6.3.0 ([d051b64](https://github.com/oclif/core/commit/d051b64cbb541184ff20c77f2ff85945d2e316aa))



## [3.5.15](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.14...3.5.15) (2024-09-14)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 12.6.2 to 12.6.3 ([#1490](https://github.com/jayree/sfdx-plugin-manifest/issues/1490)) ([073c5ac](https://github.com/jayree/sfdx-plugin-manifest/commit/073c5ac71c67b406221c10aa39eaef4026a64b20))
  * append forward slash to folder types manifest entries ([#1407](https://github.com/forcedotcom/source-deploy-retrieve/issues/1407)) ([4d35ce3](https://github.com/forcedotcom/source-deploy-retrieve/commit/4d35ce333d59ec18ac9fe3ca730dbd2dd34f06ff))



## [3.5.14](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.13...3.5.14) (2024-09-14)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.5.4 to 8.5.7 ([#1485](https://github.com/jayree/sfdx-plugin-manifest/issues/1485)) ([2b29d1f](https://github.com/jayree/sfdx-plugin-manifest/commit/2b29d1fc2dc1c60304dbf8125b66d6957ac0b348))
  * **deps:** bump pino from 9.3.2 to 9.4.0 ([bb3dcff](https://github.com/forcedotcom/sfdx-core/commit/bb3dcffded446a4454d099a72565d66b1dd43c72))
  * update error message for sfdx auth url ([96f1dd4](https://github.com/forcedotcom/sfdx-core/commit/96f1dd4745074262ee763e5ef4c2a1be7bd0944b))
  * **deps:** bump path-to-regexp from 1.8.0 to 1.9.0 ([7aacd1f](https://github.com/forcedotcom/sfdx-core/commit/7aacd1f99f1a15079f3da509ec9a516ac21fa1cd))



## [3.5.13](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.12...3.5.13) (2024-09-07)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.1.10 to 7.1.14 ([#1478](https://github.com/jayree/sfdx-plugin-manifest/issues/1478)) ([badbb8b](https://github.com/jayree/sfdx-plugin-manifest/commit/badbb8bc4d8a4778ad81cd07a4031fbc77a7eb25))
  * support `SF_` and `SFDX_` prefixed env vars ([#668](https://github.com/forcedotcom/source-tracking/issues/668)) ([c64812e](https://github.com/forcedotcom/source-tracking/commit/c64812eba4fe9093bf322ae5f118dd526a787840))
  * **deps:** bump fast-xml-parser from 4.4.1 to 4.5.0 ([cffcbfe](https://github.com/forcedotcom/source-tracking/commit/cffcbfe2c07aef5efcefce5e43a8b391c75b8a2e))
  * **deps:** bump @oclif/core from 4.0.18 to 4.0.19 ([aefa86c](https://github.com/forcedotcom/source-tracking/commit/aefa86c0fd3d829396e126141d40358eb094bcb7))
  * **deps:** bump @oclif/core from 4.0.19 to 4.0.20 ([21ed1dd](https://github.com/forcedotcom/source-tracking/commit/21ed1dd58f6735988e22225608e09e7ef504bdd9))



## [3.5.12](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.11...3.5.12) (2024-09-07)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.5.3 to 8.5.4 ([#1477](https://github.com/jayree/sfdx-plugin-manifest/issues/1477)) ([dfc0e83](https://github.com/jayree/sfdx-plugin-manifest/commit/dfc0e83fdc8214629714c73a29ddccb5af48b621))
  * correct message ([ab29957](https://github.com/forcedotcom/sfdx-core/commit/ab2995758aecc1e5723c8dcc8e75abee6916fed8))
  * **env:** support more `SF_` source-tracking vars ([e9bff6b](https://github.com/forcedotcom/sfdx-core/commit/e9bff6be88da830634c7c8adaccd00e26bfe2323))



## [3.5.11](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.10...3.5.11) (2024-09-07)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.19 to 4.0.21 ([#1476](https://github.com/jayree/sfdx-plugin-manifest/issues/1476)) ([9a62436](https://github.com/jayree/sfdx-plugin-manifest/commit/9a6243630b41def82d5e046073a67de4f43f63cf))
  * **deps:** bump debug from 4.3.6 to 4.3.7 ([839ab85](https://github.com/oclif/core/commit/839ab85290eaf6281527462fb585366c77953e59))
  * handle large throughput writes ([5e336ce](https://github.com/oclif/core/commit/5e336cea259d33bc9e43c7656eb29ceff8f6e5c9))



## [3.5.10](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.9...3.5.10) (2024-09-02)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.3 to 1.2.4 ([#1470](https://github.com/jayree/sfdx-plugin-manifest/issues/1470)) ([a72ad86](https://github.com/jayree/sfdx-plugin-manifest/commit/a72ad86307c0aad524ab933e97353dbfc7daf542))
  * revert marked, marked-terminal ([926afd8](https://github.com/jayree/changelog/commit/926afd8af4696108570564544ebb53e8232bf923))



## [3.5.9](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.8...3.5.9) (2024-09-02)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 11.3.6 to 11.3.7 ([#1473](https://github.com/jayree/sfdx-plugin-manifest/issues/1473)) ([1e8192f](https://github.com/jayree/sfdx-plugin-manifest/commit/1e8192f635ca0b712ac6e440cb40991654d49fc8))
  * **deps:** bump @salesforce/core from 8.4.0 to 8.5.1 ([67752d2](https://github.com/salesforcecli/sf-plugins-core/commit/67752d2b7b27fc2356624e18cd54df91888f80bc))



## [3.5.8](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.7...3.5.8) (2024-09-02)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 12.6.0 to 12.6.2 ([#1475](https://github.com/jayree/sfdx-plugin-manifest/issues/1475)) ([c0c751c](https://github.com/jayree/sfdx-plugin-manifest/commit/c0c751c39daf485de5dda036386b294653abeb12))
  * **deps:** bump @salesforce/kit from 3.2.1 to 3.2.2 ([#1409](https://github.com/forcedotcom/source-deploy-retrieve/issues/1409)) ([97e0a37](https://github.com/forcedotcom/source-deploy-retrieve/commit/97e0a37e58e6c5c29afcf9828f6f42118947357d))
  * **deps:** bump @salesforce/core from 8.4.0 to 8.5.2 ([#1411](https://github.com/forcedotcom/source-deploy-retrieve/issues/1411)) ([d832460](https://github.com/forcedotcom/source-deploy-retrieve/commit/d832460895818acd1f5247a5b6e9829299dfd2d6))



## [3.5.7](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.6...3.5.7) (2024-09-02)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.5.1 to 8.5.3 ([#1469](https://github.com/jayree/sfdx-plugin-manifest/issues/1469)) ([adf989f](https://github.com/jayree/sfdx-plugin-manifest/commit/adf989ff251a790486b2afe9e5c70d70e062ec43))
  * **deps:** bump @salesforce/kit from 3.1.6 to 3.2.2 ([665258c](https://github.com/forcedotcom/sfdx-core/commit/665258c9a310da6bc96219c877adf3983b44bd6e))
  * **env:** support more `SF_` source-tracking vars ([e9bff6b](https://github.com/forcedotcom/sfdx-core/commit/e9bff6be88da830634c7c8adaccd00e26bfe2323))
  * **deps:** bump @jsforce/jsforce-node from 3.4.0 to 3.4.1 ([95de99e](https://github.com/forcedotcom/sfdx-core/commit/95de99e99211f04da907d82eeecf205f05138706))



## [3.5.6](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.5...3.5.6) (2024-08-31)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 11.3.4 to 11.3.6 ([#1458](https://github.com/jayree/sfdx-plugin-manifest/issues/1458)) ([7490f2b](https://github.com/jayree/sfdx-plugin-manifest/commit/7490f2b8f545cef782560a10c6bc3fa315db16d3))
  * **deps:** bump @oclif/core from 4.0.17 to 4.0.19 ([7fd3002](https://github.com/salesforcecli/sf-plugins-core/commit/7fd3002e72be6dfc5e3e2ab5e4aac933cbcc7c79))
  * **deps:** bump micromatch from 4.0.5 to 4.0.8 ([7ddcc48](https://github.com/salesforcecli/sf-plugins-core/commit/7ddcc480f956a7a8b5ef5884f1784127c741bfd7))



## [3.5.5](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.4...3.5.5) (2024-08-31)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.1.9 to 7.1.10 ([#1466](https://github.com/jayree/sfdx-plugin-manifest/issues/1466)) ([89495a2](https://github.com/jayree/sfdx-plugin-manifest/commit/89495a26589ea85b132d83a488ca1338109e86f1))
  * **deps:** bump @oclif/core from 4.0.17 to 4.0.18 ([b942a68](https://github.com/forcedotcom/source-tracking/commit/b942a689bb35cfd120eff78d5d7893a8d29907b6))



## [3.5.4](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.3...3.5.4) (2024-08-31)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.2 to 1.2.3 ([#1463](https://github.com/jayree/sfdx-plugin-manifest/issues/1463)) ([ad2ef43](https://github.com/jayree/sfdx-plugin-manifest/commit/ad2ef4357d6fab26f6e22bf6194caa548bae42cb))
  * **deps:** bump marked from 12.0.2 to 13.0.3 ([#432](https://github.com/jayree/changelog/issues/432)) ([19c8dc8](https://github.com/jayree/changelog/commit/19c8dc8e50d6dcdf09d147ac82a389345c56c0e1))



## [3.5.3](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.2...3.5.3) (2024-08-31)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.2.1 to 3.2.2 ([#1464](https://github.com/jayree/sfdx-plugin-manifest/issues/1464)) ([7fdc994](https://github.com/jayree/sfdx-plugin-manifest/commit/7fdc99491c4886cdb3ed1c6359ed8ecf202e0a77))
  * **deps:** bump micromatch from 4.0.4 to 4.0.8 ([8c7443b](https://github.com/forcedotcom/kit/commit/8c7443b0fd5c63cc68a1d92990536f07ea6b302a))



## [3.5.2](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.1...3.5.2) (2024-08-31)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.4.0 to 8.5.1 ([#1465](https://github.com/jayree/sfdx-plugin-manifest/issues/1465)) ([9654dbe](https://github.com/jayree/sfdx-plugin-manifest/commit/9654dbead897ce6444479388bf311a6bed434833))
  * workspaces support for myDomain checks ([81dcfb3](https://github.com/forcedotcom/sfdx-core/commit/81dcfb3228bb39b511fbc0eb821592d2fbde2f39))
  * **deps:** bump micromatch from 4.0.7 to 4.0.8 ([8b75440](https://github.com/forcedotcom/sfdx-core/commit/8b75440b8047cd8aa0c34bcaf345544837e2b67a))



## [3.5.1](https://github.com/jayree/sfdx-plugin-manifest/compare/3.5.0...3.5.1) (2024-08-31)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 12.5.1 to 12.6.0 ([#1460](https://github.com/jayree/sfdx-plugin-manifest/issues/1460)) ([f687c9b](https://github.com/jayree/sfdx-plugin-manifest/commit/f687c9bdced89faf119921360dda725b9f4741cd))
  * make deploy zip size and zip file count available ([#1403](https://github.com/forcedotcom/source-deploy-retrieve/issues/1403)) ([755c283](https://github.com/forcedotcom/source-deploy-retrieve/commit/755c2839798ae48cca70d3f42bb997811a06d520))



# [3.5.0](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.15...3.5.0) (2024-08-28)


### Features

* support decomposeCustomLabelsBeta2 ([#1457](https://github.com/jayree/sfdx-plugin-manifest/issues/1457)) ([a40b089](https://github.com/jayree/sfdx-plugin-manifest/commit/a40b08920d53fc4e3e2e59997e3532a58f04b586))



## [3.4.15](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.14...3.4.15) (2024-08-24)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.18 to 4.0.19 ([#1454](https://github.com/jayree/sfdx-plugin-manifest/issues/1454)) ([f7ac75f](https://github.com/jayree/sfdx-plugin-manifest/commit/f7ac75f43462131567ea0829dbff550a6a45a425))
  * **deps:** bump micromatch from 4.0.7 to 4.0.8 ([eb2aa14](https://github.com/oclif/core/commit/eb2aa14f4d75728f740ea0fe6ac2796d9323c315))



## [3.4.14](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.13...3.4.14) (2024-08-24)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.1.7 to 7.1.9 ([#1455](https://github.com/jayree/sfdx-plugin-manifest/issues/1455)) ([07da22a](https://github.com/jayree/sfdx-plugin-manifest/commit/07da22a191dc9ffb47dba48ce9468ddb6a10c27b))
  * **deps:** bump micromatch from 4.0.5 to 4.0.8 ([cb034f8](https://github.com/forcedotcom/source-tracking/commit/cb034f891f0c345abd85311b4e4e227528fee3f2))
  * **deps:** bump @salesforce/source-deploy-retrieve from 12.4.0 to 12.5.1 ([9d01874](https://github.com/forcedotcom/source-tracking/commit/9d0187416a0c93f34691895d2c4a0189990cbd8e))



## [3.4.13](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.12...3.4.13) (2024-08-23)


### Bug Fixes

* **deps:** bump micromatch from 4.0.5 to 4.0.8 ([#1452](https://github.com/jayree/sfdx-plugin-manifest/issues/1452)) ([c8bb76d](https://github.com/jayree/sfdx-plugin-manifest/commit/c8bb76dbaa3659dd91c1d93a6a82b04f644d75a6))
  *   backported CVE-2024-4067 fix (from v4.0.6) over to 4.x branch



## [3.4.12](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.11...3.4.12) (2024-08-23)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 11.3.2 to 11.3.4 ([#1449](https://github.com/jayree/sfdx-plugin-manifest/issues/1449)) ([9fa0a68](https://github.com/jayree/sfdx-plugin-manifest/commit/9fa0a681d958a779242c2f3729d9dcc377fbc332))
  * different approach ([af10b81](https://github.com/salesforcecli/sf-plugins-core/commit/af10b816888bc83cca4a8abe5b182ee1481a64b5))
  * add MultiStageOutput ([39ac67e](https://github.com/salesforcecli/sf-plugins-core/commit/39ac67e1337a038dec36c895bb31aef55b600ab3))
  * **deps:** bump @salesforce/core from 8.3.0 to 8.4.0 ([f7bb948](https://github.com/salesforcecli/sf-plugins-core/commit/f7bb948fbef9f01ce2a63fba7408735642b37ba3))
  * stop multistage before it starts ([01f2d2b](https://github.com/salesforcecli/sf-plugins-core/commit/01f2d2b7c7b6eee7d1dc377af6bf9fa37078dc2f))
  * **deps:** bump @oclif/core from 4.0.15 to 4.0.17 ([f48187f](https://github.com/salesforcecli/sf-plugins-core/commit/f48187f1a0a61d05e94f78d9a208ac0d5b8b05bb))



## [3.4.11](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.10...3.4.11) (2024-08-23)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 12.4.0 to 12.5.1 ([#1448](https://github.com/jayree/sfdx-plugin-manifest/issues/1448)) ([a3664f4](https://github.com/jayree/sfdx-plugin-manifest/commit/a3664f43d17e86fe7015e9ba7822bab24b66eaca))
  * mdTypes from core export ([#1398](https://github.com/forcedotcom/source-deploy-retrieve/issues/1398)) ([d1e6357](https://github.com/forcedotcom/source-deploy-retrieve/commit/d1e6357bdecbb0da4f79759abba34e563ab8344e))
  * **deps:** bump ignore from 5.3.1 to 5.3.2 ([#1402](https://github.com/forcedotcom/source-deploy-retrieve/issues/1402)) ([e83f3bb](https://github.com/forcedotcom/source-deploy-retrieve/commit/e83f3bb821315abaa9876f8b7ef8f4056be2385c))
  * genAiFunction changes structure to be a bundle ([#1404](https://github.com/forcedotcom/source-deploy-retrieve/issues/1404)) ([a55223f](https://github.com/forcedotcom/source-deploy-retrieve/commit/a55223f581a71fe4b7a8cec51266510686e2df20))



## [3.4.10](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.9...3.4.10) (2024-08-23)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.17 to 4.0.18 ([#1447](https://github.com/jayree/sfdx-plugin-manifest/issues/1447)) ([969f181](https://github.com/jayree/sfdx-plugin-manifest/commit/969f181c032728495d38ca0549d11d7d29c77322))
  * **ts-path:** use file url to import `tsx` at runtime ([#1171](https://github.com/oclif/core/issues/1171)) ([be3f6e9](https://github.com/oclif/core/commit/be3f6e9c2a028d87a154ade81d032b311b2ca24f))



## [3.4.9](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.8...3.4.9) (2024-08-16)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.1.5 to 7.1.7 ([#1444](https://github.com/jayree/sfdx-plugin-manifest/issues/1444)) ([690648b](https://github.com/jayree/sfdx-plugin-manifest/commit/690648b303c4d293b1c341975a5a33110bede650))
  * limit special label handling to original (non-preset) ([e13297c](https://github.com/forcedotcom/source-tracking/commit/e13297c4643217f698b9777d2ee3e24f045717c5))
  * reuse already-generated registry for metadataKeys ([dcbe398](https://github.com/forcedotcom/source-tracking/commit/dcbe398bdb4578cf993f823c40655ece5901ee5d))
  * limit special label handling to original (non-preset) ([e13297c](https://github.com/forcedotcom/source-tracking/commit/e13297c4643217f698b9777d2ee3e24f045717c5))
  * reuse already-generated registry for metadataKeys ([dcbe398](https://github.com/forcedotcom/source-tracking/commit/dcbe398bdb4578cf993f823c40655ece5901ee5d))
  * look for xformer on labels parent type ([0e6b593](https://github.com/forcedotcom/source-tracking/commit/0e6b593e69db8bc7351555968f01ebdb7be6192c))



## [3.4.8](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.7...3.4.8) (2024-08-16)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 11.3.0 to 11.3.2 ([#1443](https://github.com/jayree/sfdx-plugin-manifest/issues/1443)) ([8f5e553](https://github.com/jayree/sfdx-plugin-manifest/commit/8f5e5535acab928462485d15c1f95ee3f159b346))
  * **deps:** bump @inquirer/confirm from 3.1.20 to 3.1.22 ([c7eaca6](https://github.com/salesforcecli/sf-plugins-core/commit/c7eaca66336be3ce3353d65bb2bee28ba0d0aa15))
  * **deps:** bump @inquirer/password from 2.1.20 to 2.1.22 ([f79d72b](https://github.com/salesforcecli/sf-plugins-core/commit/f79d72b849df2dd535b9e23fa36bd6ffede3c98d))



## [3.4.7](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.6...3.4.7) (2024-08-16)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.1 to 1.2.2 ([#1441](https://github.com/jayree/sfdx-plugin-manifest/issues/1441)) ([572ccfe](https://github.com/jayree/sfdx-plugin-manifest/commit/572ccfe3ffb879eade1e0a49dd7bc995ce09dfcf))
  * **deps:** bump debug from 4.3.5 to 4.3.6 ([#428](https://github.com/jayree/changelog/issues/428)) ([6b85f55](https://github.com/jayree/changelog/commit/6b85f55312d330cf6ec90100fa96e6b5cc12957a))
  * **deps:** bump semver from 7.6.2 to 7.6.3 ([#418](https://github.com/jayree/changelog/issues/418)) ([2baaf9a](https://github.com/jayree/changelog/commit/2baaf9a78638824967753ed454c62bbbd6a708ea))



## [3.4.6](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.5...3.4.6) (2024-08-16)


### Bug Fixes

* new sdr-extra exports ([9ee6e28](https://github.com/jayree/sfdx-plugin-manifest/commit/9ee6e280e2ee3afbd6b5e32b790eb1d79c7a6dd3))



## [3.4.5](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.4...3.4.5) (2024-08-10)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1426](https://github.com/jayree/sfdx-plugin-manifest/issues/1426)) ([0691d28](https://github.com/jayree/sfdx-plugin-manifest/commit/0691d28fa047fd1dc6d04a8eaa17eb165f35cc77))
  * **deps:** bump fast-xml-parser from 4.3.6 to 4.4.1 ([#1386](https://github.com/forcedotcom/source-deploy-retrieve/issues/1386)) ([049b8d9](https://github.com/forcedotcom/source-deploy-retrieve/commit/049b8d9dadb073e17954f9f7293f7dfbae6e8a58))



## [3.4.4](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.3...3.4.4) (2024-08-10)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.2.8 to 8.3.0 ([#1433](https://github.com/jayree/sfdx-plugin-manifest/issues/1433)) ([13c3570](https://github.com/jayree/sfdx-plugin-manifest/commit/13c357033963d942023c08931059a254e6223b98))
  * allow $schema prop on scratch org def ([#1124](https://github.com/forcedotcom/sfdx-core/issues/1124)) ([bbf56f0](https://github.com/forcedotcom/sfdx-core/commit/bbf56f0a1b9c841c82575b1180a4667d4db7f025))
  * wait to read until file is unlocked ([#1116](https://github.com/forcedotcom/sfdx-core/issues/1116)) ([e4a703f](https://github.com/forcedotcom/sfdx-core/commit/e4a703f7bbd4bcf2e15da166fcf8d8b745fe146b))



## [3.4.3](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.2...3.4.3) (2024-08-10)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 11.2.4 to 11.3.0 ([#1435](https://github.com/jayree/sfdx-plugin-manifest/issues/1435)) ([9aa49b2](https://github.com/jayree/sfdx-plugin-manifest/commit/9aa49b2cfbe694ba9414a64e3757fe36ea807ea6))
  * flush intra-command warnings at the end ([68cafb3](https://github.com/salesforcecli/sf-plugins-core/commit/68cafb3d953ab4c58e50c43e7b84533a341dec6f))
  * **deps:** bump @inquirer/confirm from 3.1.17 to 3.1.20 ([0c946a7](https://github.com/salesforcecli/sf-plugins-core/commit/0c946a7d6248ab7b926496de6830461a131a0b69))
  * **deps:** bump @salesforce/ts-types from 2.0.11 to 2.0.12 ([c378319](https://github.com/salesforcecli/sf-plugins-core/commit/c378319b5d98cf466fec91e995b7d2aa0f269cb8))
  * correct method signature ([df4b2b7](https://github.com/salesforcecli/sf-plugins-core/commit/df4b2b73bb1a110377cd71ac4a6e017fc707991a))
  * **deps:** bump @inquirer/password from 2.1.18 to 2.1.20 ([adcaab1](https://github.com/salesforcecli/sf-plugins-core/commit/adcaab1cb003c21d97616dad517398d45c9f5555))
  * **deps:** bump @salesforce/kit from 3.1.6 to 3.2.1 ([f1d288a](https://github.com/salesforcecli/sf-plugins-core/commit/f1d288a804eed011517a93a0416f59eab9e5ccf4))



## [3.4.2](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.1...3.4.2) (2024-08-10)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.2.0 to 3.2.1 ([#1429](https://github.com/jayree/sfdx-plugin-manifest/issues/1429)) ([4c34863](https://github.com/jayree/sfdx-plugin-manifest/commit/4c348639d69eac26b64ba6ea228021eae2f0b866))
  * **deps:** bump @salesforce/ts-types from 2.0.11 to 2.0.12 ([b587347](https://github.com/forcedotcom/kit/commit/b5873476a30d8ae5669df8920ca5f4e0684f1017))



## [3.4.1](https://github.com/jayree/sfdx-plugin-manifest/compare/3.4.0...3.4.1) (2024-08-10)


### Bug Fixes

* **deps:** bump @salesforce/source-tracking from 7.1.4 to 7.1.5 ([#1424](https://github.com/jayree/sfdx-plugin-manifest/issues/1424)) ([060e1f9](https://github.com/jayree/sfdx-plugin-manifest/commit/060e1f97f7342f6a5845eee70b86db678e07d9d0))
  * **deps:** bump fast-xml-parser from 4.4.0 to 4.4.1 ([4c532e5](https://github.com/forcedotcom/source-tracking/commit/4c532e52722858712153bb03fa7824ee688a20ec))



# [3.4.0](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.28...3.4.0) (2024-08-04)


### Features

* **manifest:git:diff:** new moved files detection ([#1392](https://github.com/jayree/sfdx-plugin-manifest/issues/1392)) ([3ca21a7](https://github.com/jayree/sfdx-plugin-manifest/commit/3ca21a7bcae522953098c4839a1f096e2f8b834e))



## [3.3.28](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.27...3.3.28) (2024-08-03)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 11.2.1 to 11.2.4 ([#1418](https://github.com/jayree/sfdx-plugin-manifest/issues/1418)) ([1ce46b1](https://github.com/jayree/sfdx-plugin-manifest/commit/1ce46b12647deb1a2e5054fb234bbfc6ca0b1c4b))
  * remove dead code ([#598](https://github.com/salesforcecli/sf-plugins-core/issues/598)) ([cfd04e8](https://github.com/salesforcecli/sf-plugins-core/commit/cfd04e86b2e5a88742735690520df4e387e2b8e2))
  * **deps:** bump @inquirer/confirm from 3.1.16 to 3.1.17 ([5e580c0](https://github.com/salesforcecli/sf-plugins-core/commit/5e580c0efe38ca7014459fcdf49288ed7195bd6c))
  * **deps:** bump ansis from 3.2.1 to 3.3.2 ([e1cec43](https://github.com/salesforcecli/sf-plugins-core/commit/e1cec43d9b7b421fa057021987313f011137bfa2))
* **deps:** bump @salesforce/source-deploy-retrieve from 12.1.8 to 12.1.11 ([#1411](https://github.com/jayree/sfdx-plugin-manifest/issues/1411)) ([5fb3351](https://github.com/jayree/sfdx-plugin-manifest/commit/5fb3351edc2dfe49c18b83cc98eee32b51c4a2ed))
  * recurse through dirs then files ([#1381](https://github.com/forcedotcom/source-deploy-retrieve/issues/1381)) ([f2e79c3](https://github.com/forcedotcom/source-deploy-retrieve/commit/f2e79c3153f9a07f2aaf581ecd4d1b14ea0c0715))
  * manifests for custom object can omit parent ([#1375](https://github.com/forcedotcom/source-deploy-retrieve/issues/1375)) ([8fd9c9e](https://github.com/forcedotcom/source-deploy-retrieve/commit/8fd9c9ec57a8502234c9c2abe0cd528e5107844b))
  * use jsforce's `cancelDeploy` method ([#1380](https://github.com/forcedotcom/source-deploy-retrieve/issues/1380)) ([7d644f2](https://github.com/forcedotcom/source-deploy-retrieve/commit/7d644f215d7c0bcfe413d1fcfafc10122b17a412))



## [3.3.27](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.26...3.3.27) (2024-08-03)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.16 to 4.0.17 ([#1420](https://github.com/jayree/sfdx-plugin-manifest/issues/1420)) ([2bb8261](https://github.com/jayree/sfdx-plugin-manifest/commit/2bb82612f59a5208a2e2013332b7d02b61920e0f))
  * **deps:** bump ansis from 3.3.1 to 3.3.2 ([081e8bc](https://github.com/oclif/core/commit/081e8bc6f4e13118c4b377e3b15f40658695bbda))



## [3.3.26](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.25...3.3.26) (2024-08-03)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.1.6 to 3.2.0 ([#1419](https://github.com/jayree/sfdx-plugin-manifest/issues/1419)) ([7c320c5](https://github.com/jayree/sfdx-plugin-manifest/commit/7c320c56f690b99000f2771e753710a9c299a395))
  * support native ES Error ([#325](https://github.com/forcedotcom/kit/issues/325)) ([652c0d6](https://github.com/forcedotcom/kit/commit/652c0d6d6867a3eff58c62dc3672867481375228))



## [3.3.25](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.24...3.3.25) (2024-08-03)


### Bug Fixes

* **deps:** bump fast-xml-parser from 4.4.0 to 4.4.1 ([#1412](https://github.com/jayree/sfdx-plugin-manifest/issues/1412)) ([96f7d91](https://github.com/jayree/sfdx-plugin-manifest/commit/96f7d91c3b01c439aca0ccc1f0e63becc160e530))
  *   v5 fix: maximum length limit to currency value
  *   fix [#634](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/634): build attributes with oneListGroup and attributesGroupName ([#653](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/653))(By [Andreas Naziris](https://github.com/a-rasin))
  *   fix: get oneListGroup to work as expected for array of strings ([#662](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/662))(By [Andreas Naziris](https://github.com/a-rasin))



## [3.3.24](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.23...3.3.24) (2024-08-03)


### Bug Fixes

* **deps:** bump @salesforce/ts-types from 2.0.10 to 2.0.12 ([#1415](https://github.com/jayree/sfdx-plugin-manifest/issues/1415)) ([d19a5cd](https://github.com/jayree/sfdx-plugin-manifest/commit/d19a5cd7748d421bdcb30181cff8c81446e4003c))
  * **deps:** devScripts update ([#306](https://github.com/forcedotcom/ts-types/issues/306)) ([baf2277](https://github.com/forcedotcom/ts-types/commit/baf22772314019f9ae48c5700d03112ec6160aff))
  * typedoc update ([#307](https://github.com/forcedotcom/ts-types/issues/307)) ([2aebc45](https://github.com/forcedotcom/ts-types/commit/2aebc453f0bc57e206d762d3d5332966dc85b7c1))



## [3.3.23](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.22...3.3.23) (2024-07-27)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.12 to 4.0.16 ([#1405](https://github.com/jayree/sfdx-plugin-manifest/issues/1405)) ([edf3310](https://github.com/jayree/sfdx-plugin-manifest/commit/edf3310b37da5c1718c88248658fadbbf6bc4636))
  * husky 9.1.1 fix ([#1147](https://github.com/oclif/core/issues/1147)) ([cd3720f](https://github.com/oclif/core/commit/cd3720f9722b619be229b1605f354020c44df21e))
  * **deps:** bump ansis from 3.2.1 to 3.3.1 ([a0eba0a](https://github.com/oclif/core/commit/a0eba0abec7aa297fe0fc38ea60e9f26f4ce7166))
  * **deps:** bump requirejs from 2.3.6 to 2.3.7 ([216d8e7](https://github.com/oclif/core/commit/216d8e7a050c7bd4cdba82c6920c6e9744186ed2))
  * ignore escaped delimiters ([#1148](https://github.com/oclif/core/issues/1148)) ([a41962a](https://github.com/oclif/core/commit/a41962af85fb9d84040614c4a1aab7a8e4c7d4af))



## [3.3.22](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.21...3.3.22) (2024-07-27)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 11.2.0 to 11.2.1 ([#1403](https://github.com/jayree/sfdx-plugin-manifest/issues/1403)) ([df0df67](https://github.com/jayree/sfdx-plugin-manifest/commit/df0df67f6891b921413ffa283b90dfc1293c8f55))
  * **deps:** bump @inquirer/confirm from 3.1.14 to 3.1.16 ([7bcb372](https://github.com/salesforcecli/sf-plugins-core/commit/7bcb3724b0f4301dec8f9e53156ebaec27f9938b))



## [3.3.21](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.20...3.3.21) (2024-07-27)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.2.1 to 8.2.3 ([#1408](https://github.com/jayree/sfdx-plugin-manifest/issues/1408)) ([a196703](https://github.com/jayree/sfdx-plugin-manifest/commit/a196703fd1fc8399b061354331c722a7703b699e))
  * wrap-error-like-objects ([#1108](https://github.com/forcedotcom/sfdx-core/issues/1108)) ([e0c5eca](https://github.com/forcedotcom/sfdx-core/commit/e0c5eca7e4f9e6ef05c1f0daaa8506ffe491256e))
  * **deps:** bump @jsforce/jsforce-node from 3.2.3 to 3.2.4 ([5f92923](https://github.com/forcedotcom/sfdx-core/commit/5f92923e7a481b26c6ac4a5537e7c0f3db80b5e9))



## [3.3.20](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.19...3.3.20) (2024-07-20)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 11.1.6 to 11.2.0 ([#1397](https://github.com/jayree/sfdx-plugin-manifest/issues/1397)) ([c76049d](https://github.com/jayree/sfdx-plugin-manifest/commit/c76049de14991efdfbb4e1daa5026121d71ed492))
  * parse error messages to suggest correct flag value usage ([05c25ba](https://github.com/salesforcecli/sf-plugins-core/commit/05c25ba9fe3d8eff16207fc36a94e6e5d996b9d1))
  * **deps:** bump @oclif/core from 4.0.8 to 4.0.12 ([26004af](https://github.com/salesforcecli/sf-plugins-core/commit/26004af618653526b9bb3cf1f41b672965df076e))
  * **deps:** bump string-width from 7.1.0 to 7.2.0 ([7157212](https://github.com/salesforcecli/sf-plugins-core/commit/715721279849e07b70d71433226436cfeb5eae9d))
  * **deps:** bump ansis from 3.2.0 to 3.2.1 ([7240349](https://github.com/salesforcecli/sf-plugins-core/commit/724034987eb101cd66eb83074f574e44b1a96fd9))



## [3.3.19](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.18...3.3.19) (2024-07-20)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 12.1.5 to 12.1.8 ([#1394](https://github.com/jayree/sfdx-plugin-manifest/issues/1394)) ([944d83a](https://github.com/jayree/sfdx-plugin-manifest/commit/944d83ab4e6705aa68e2bf632be0832938d4ca0b))
  * remove top-level metadata types mlmodel, modelconnection and modelschema ([#1369](https://github.com/forcedotcom/source-deploy-retrieve/issues/1369)) ([e3b4285](https://github.com/forcedotcom/source-deploy-retrieve/commit/e3b4285698f7af94ba2a5189c236960e22220232))
  * only read multiple custom labels files once during conversion ([#1368](https://github.com/forcedotcom/source-deploy-retrieve/issues/1368)) ([d5606ba](https://github.com/forcedotcom/source-deploy-retrieve/commit/d5606ba8ce1d22553f00af5d9b2569f0266c1e24))
  * handle nulls/undefined in template literal ([#1370](https://github.com/forcedotcom/source-deploy-retrieve/issues/1370)) ([2f8dac3](https://github.com/forcedotcom/source-deploy-retrieve/commit/2f8dac3ce0ed143be8985f0e419e69e5a8db5c04))



## [3.3.18](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.17...3.3.18) (2024-07-13)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.8 to 4.0.12 ([#1389](https://github.com/jayree/sfdx-plugin-manifest/issues/1389)) ([db256c9](https://github.com/jayree/sfdx-plugin-manifest/commit/db256c9b3328b1f178bd84953e23161de2fe978d))
  * use colorize to ensure proper TTY detection ([8a5d71f](https://github.com/oclif/core/commit/8a5d71f93104ce17555adc28998db0520a2a7187))
  * correctly identify powershell on windows ([#1134](https://github.com/oclif/core/issues/1134)) ([bcec7df](https://github.com/oclif/core/commit/bcec7dfbcb27579ddd312f8ebda5a7b6c0829e98))
  * export ArgDefinition ([#1137](https://github.com/oclif/core/issues/1137)) ([db8d951](https://github.com/oclif/core/commit/db8d9513862d9702cb573d5d0544e0e164427032))
  * **deps:** bump ansis from 3.2.0 to 3.2.1 ([0d84684](https://github.com/oclif/core/commit/0d846842dea1c1963c93d4581d2211eb1a16ba14))



## [3.3.17](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.16...3.3.17) (2024-07-13)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.27.0 to 1.27.1 ([#1386](https://github.com/jayree/sfdx-plugin-manifest/issues/1386)) ([407f809](https://github.com/jayree/sfdx-plugin-manifest/commit/407f8095d431754b36b6b86fb1435f3b72b6eb2a))
  * don't access process without check ([#1951](https://github.com/isomorphic-git/isomorphic-git/issues/1951)) ([9103da5](https://github.com/isomorphic-git/isomorphic-git/commit/9103da548885b85dff89183d9ba654d23c6c3b09))



## [3.3.16](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.15...3.3.16) (2024-07-13)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 11.1.2 to 11.1.6 ([#1388](https://github.com/jayree/sfdx-plugin-manifest/issues/1388)) ([6a33b7e](https://github.com/jayree/sfdx-plugin-manifest/commit/6a33b7ebbd03a5d523d9c5cb0771bf631928eecc))
  * **deps:** bump @oclif/core from 4.0.6 to 4.0.8 ([defa00d](https://github.com/salesforcecli/sf-plugins-core/commit/defa00d258b91c47f83b388c0d5fb3ebbcd8b678))
  * **deps:** bump @inquirer/confirm from 3.1.9 to 3.1.14 ([9bf97de](https://github.com/salesforcecli/sf-plugins-core/commit/9bf97dec0aa8594ce9719f5d0920b118b6b695d1))
  * **deps:** bump @inquirer/password from 2.1.9 to 2.1.14 ([7ec06cf](https://github.com/salesforcecli/sf-plugins-core/commit/7ec06cfe57e662f2dcf7fa94b024afddd0dac162))
  * **deps:** bump @salesforce/core from 8.0.3 to 8.1.1 ([937ae20](https://github.com/salesforcecli/sf-plugins-core/commit/937ae2048ba57f457dd99d51030ee21b39db580b))



## [3.3.15](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.14...3.3.15) (2024-07-06)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.7 to 4.0.8 ([#1375](https://github.com/jayree/sfdx-plugin-manifest/issues/1375)) ([48efac3](https://github.com/jayree/sfdx-plugin-manifest/commit/48efac33257ae8e0d2b52f667573c91fd726657b))
  * **deps:** bump minimatch from 9.0.4 to 9.0.5 ([#1126](https://github.com/oclif/core/issues/1126)) ([ab337cf](https://github.com/oclif/core/commit/ab337cfd14dea9c0a8449921904beb6945c3dc22))



## [3.3.14](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.13...3.3.14) (2024-07-06)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 12.1.4 to 12.1.5 ([#1381](https://github.com/jayree/sfdx-plugin-manifest/issues/1381)) ([f062153](https://github.com/jayree/sfdx-plugin-manifest/commit/f06215311c8afa765ade23de90b1e20fa454dc8e))



## [3.3.13](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.12...3.3.13) (2024-07-06)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.26.3 to 1.27.0 ([#1379](https://github.com/jayree/sfdx-plugin-manifest/issues/1379)) ([3a187c4](https://github.com/jayree/sfdx-plugin-manifest/commit/3a187c46026fad0efd22e89fa45d107ae571bf5d))
  * commit --amend ([#1949](https://github.com/isomorphic-git/isomorphic-git/issues/1949)) ([988efd0](https://github.com/isomorphic-git/isomorphic-git/commit/988efd0fb9c5d9512cb5b8ff6882f0fda645df7e))
  * deleteBranch should remove branch config ([#1946](https://github.com/isomorphic-git/isomorphic-git/issues/1946)) ([fa4eab6](https://github.com/isomorphic-git/isomorphic-git/commit/fa4eab6a3c8b80d8011e124f8d4eb7fb1222814f))
  * push tag: do not update remote ref ([#1948](https://github.com/isomorphic-git/isomorphic-git/issues/1948)) ([017052c](https://github.com/isomorphic-git/isomorphic-git/commit/017052ceb400842fce448cb777208c326e3ae5dc))



## [3.3.12](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.11...3.3.12) (2024-07-06)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.1.0 to 8.1.1 ([#1376](https://github.com/jayree/sfdx-plugin-manifest/issues/1376)) ([6213348](https://github.com/jayree/sfdx-plugin-manifest/commit/6213348f41662c2abd5a19d2871f6834e187d4e7))
  * allow for undefined uniqueListerners ([5c6779c](https://github.com/forcedotcom/sfdx-core/commit/5c6779c31ecead10ab68f6a3e3f9619e8706f7d2))



## [3.3.11](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.10...3.3.11) (2024-06-29)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.6 to 4.0.7 ([#1373](https://github.com/jayree/sfdx-plugin-manifest/issues/1373)) ([cdce3de](https://github.com/jayree/sfdx-plugin-manifest/commit/cdce3de43f6136fb78599b036e26ab996905f438))
  * ignore cache when reading user pjson ([#1124](https://github.com/oclif/core/issues/1124)) ([6038c5c](https://github.com/oclif/core/commit/6038c5c34aca5442e2034c6c574f9c20150bb2f9)), closes [#1125](https://github.com/oclif/core/issues/1125)



## [3.3.10](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.9...3.3.10) (2024-06-29)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 12.0.1 to 12.1.4 ([#1374](https://github.com/jayree/sfdx-plugin-manifest/issues/1374)) ([97e8aeb](https://github.com/jayree/sfdx-plugin-manifest/commit/97e8aeb59e67a26b9bde3bde9cdd31f06deb3138))
  * guarantee fileResponseSuccess has a path ([#1358](https://github.com/forcedotcom/source-deploy-retrieve/issues/1358)) ([9a1d565](https://github.com/forcedotcom/source-deploy-retrieve/commit/9a1d565fcbbcda5a7935c8b207f40548e65247d6))
  * definition/version types  ([#1357](https://github.com/forcedotcom/source-deploy-retrieve/issues/1357)) ([3448e89](https://github.com/forcedotcom/source-deploy-retrieve/commit/3448e89f1c8ff6b672114901cee5376014b6d907))
  * **deps:** devScripts update ([#1354](https://github.com/forcedotcom/source-deploy-retrieve/issues/1354)) ([9d08882](https://github.com/forcedotcom/source-deploy-retrieve/commit/9d08882fec55bd9b9e2df36fbb318b45e83b3057))
  * change error message, add UT ([#1355](https://github.com/forcedotcom/source-deploy-retrieve/issues/1355)) ([1e34691](https://github.com/forcedotcom/source-deploy-retrieve/commit/1e346913f63145363cb323592e70824cc76c4e51))
  * use import rather than fs read ([#1359](https://github.com/forcedotcom/source-deploy-retrieve/issues/1359)) ([db46af6](https://github.com/forcedotcom/source-deploy-retrieve/commit/db46af6a19f3479126b7c88f117b07253a4a21f7))
  * bump minimatch to latest major version ([#1360](https://github.com/forcedotcom/source-deploy-retrieve/issues/1360)) ([5686c7c](https://github.com/forcedotcom/source-deploy-retrieve/commit/5686c7c32e49fac89549e1f166400df698eb65dd))



## [3.3.9](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.8...3.3.9) (2024-06-29)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.26.2 to 1.26.3 ([#1371](https://github.com/jayree/sfdx-plugin-manifest/issues/1371)) ([0d59371](https://github.com/jayree/sfdx-plugin-manifest/commit/0d59371f9756de5de0b137d6f29e9e4a886d9fb4))
  * update Github App auth details in `onAuth` docs ([#1940](https://github.com/isomorphic-git/isomorphic-git/issues/1940)) ([7d34886](https://github.com/isomorphic-git/isomorphic-git/commit/7d34886d7834b596689f9b0bb1d3ff2d6b548d9d))



## [3.3.8](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.7...3.3.8) (2024-06-23)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.25.10 to 1.26.2 ([#1368](https://github.com/jayree/sfdx-plugin-manifest/issues/1368)) ([24a0fea](https://github.com/jayree/sfdx-plugin-manifest/commit/24a0fea23d8e56e17b8e21cafd39862bf5ce83ce))
  * **checkout, clone, push:** Add 'onPrePush' and 'onPostCheckout' ([#1797](https://github.com/isomorphic-git/isomorphic-git/issues/1797)) ([d361301](https://github.com/isomorphic-git/isomorphic-git/commit/d3613013b15a4b78be01d3cc3192ac4e4e659107))
  * Added new docs when using bundlers ([#1914](https://github.com/isomorphic-git/isomorphic-git/issues/1914)) ([fcaf7cb](https://github.com/isomorphic-git/isomorphic-git/commit/fcaf7cb5cff401e6a956a89453708ead7453c7a5))
  * Revert "refactor: use `path.join` from `stdlib` instead of custom join ([#1861](https://github.com/isomorphic-git/isomorphic-git/issues/1861))" ([#1937](https://github.com/isomorphic-git/isomorphic-git/issues/1937)) ([59254b5](https://github.com/isomorphic-git/isomorphic-git/commit/59254b5b4f32e3600347cd32f34323900da67c79))
  * readObject when reading from packed objects with format `wrapped` ([#1935](https://github.com/isomorphic-git/isomorphic-git/issues/1935)) ([85bde9d](https://github.com/isomorphic-git/isomorphic-git/commit/85bde9df84ae348a7be485dca6fec0931d5b1fc7))



## [3.3.7](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.6...3.3.7) (2024-06-22)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.2.0 to 1.2.1 ([#1359](https://github.com/jayree/sfdx-plugin-manifest/issues/1359)) ([a725cdd](https://github.com/jayree/sfdx-plugin-manifest/commit/a725cdd1cca71024e3a4414955867267ca9c67a4))
  * **deps:** bump marked-terminal from 7.0.0 to 7.1.0 ([#393](https://github.com/jayree/changelog/issues/393)) ([bca5f76](https://github.com/jayree/changelog/commit/bca5f767f9607b6fe763eddf8e130db2153bf415))
* **deps:** bump @salesforce/core from 7.4.1 to 8.0.3 ([#1358](https://github.com/jayree/sfdx-plugin-manifest/issues/1358)) ([e2f7aa8](https://github.com/jayree/sfdx-plugin-manifest/commit/e2f7aa8104fdb6a0bb7773138b6aac3d62731060))
  * only require packageDir, not NamedPackageDir ([6b4b308](https://github.com/forcedotcom/sfdx-core/commit/6b4b3082fd348f5b659731e9185d2163d641de44))
  * bump major ([#1091](https://github.com/forcedotcom/sfdx-core/issues/1091)) ([69e6a5c](https://github.com/forcedotcom/sfdx-core/commit/69e6a5cef8cec642f97fce670850c9512d14cc04))
  * compile error TS2589 - Type instantiation is excessively deep and possibly infinite ([6b4aa8a](https://github.com/forcedotcom/sfdx-core/commit/6b4aa8a43d1c9d60460c39bc4077404380bb8699))
  * sfProject types matches schemas repo ([82fee15](https://github.com/forcedotcom/sfdx-core/commit/82fee154bab78d5019ee06a8b5343996b6befb0e))
  * allow uppercase keys inside project.plugins ([5b112f8](https://github.com/forcedotcom/sfdx-core/commit/5b112f8c124a2c19dc1a090b97bb32a20cc11d83))
  * **deps:** bump ajv from 8.15.0 to 8.16.0 ([f96c9fa](https://github.com/forcedotcom/sfdx-core/commit/f96c9faf8b0e96014b0b5558dc5dfa187cd41f15))
* **deps:** bump @salesforce/sf-plugins-core from 11.0.1 to 11.1.2 ([#1353](https://github.com/jayree/sfdx-plugin-manifest/issues/1353)) ([4283333](https://github.com/jayree/sfdx-plugin-manifest/commit/4283333e339380ce78ef78eef0be525238601e3a))
  * better error handling in SfCommand.catch ([c093c8f](https://github.com/salesforcecli/sf-plugins-core/commit/c093c8f0c2ff3e0e93141c179c00040392c6be35))
  * **deps:** bump @oclif/core from 4.0.3 to 4.0.6 ([f509a69](https://github.com/salesforcecli/sf-plugins-core/commit/f509a69b3d22ca064fb7f251eaee4bb0bdbefe7f))
  * better typing ([c120a53](https://github.com/salesforcecli/sf-plugins-core/commit/c120a53ded4ae75d0f23f205a6bcfe7cdc957ef4))
  * handle oclif errors correctly ([2119353](https://github.com/salesforcecli/sf-plugins-core/commit/21193534582536e11cf31f41524958afb7178c8f))
* **deps:** bump @salesforce/source-deploy-retrieve from 11.6.7 to 12.0.1 ([#1354](https://github.com/jayree/sfdx-plugin-manifest/issues/1354)) ([91f0484](https://github.com/jayree/sfdx-plugin-manifest/commit/91f0484cce528d8f3a310b0548f75904bbb303a3))
  * cause next major release ([#1350](https://github.com/forcedotcom/source-deploy-retrieve/issues/1350)) ([734cc64](https://github.com/forcedotcom/source-deploy-retrieve/commit/734cc6421946d62afd3d0c346ecfd5190f19b256))
  * Remove ExpressionSetDefinitionVersion to not allow user to deploy it explicitly ([#1340](https://github.com/forcedotcom/source-deploy-retrieve/issues/1340)) ([0385acc](https://github.com/forcedotcom/source-deploy-retrieve/commit/0385acc8a6c563c63a8e2d43170cccf9bd83bec5))
  * **deps:** bump kit et al ([#1345](https://github.com/forcedotcom/source-deploy-retrieve/issues/1345)) ([f18ddc8](https://github.com/forcedotcom/source-deploy-retrieve/commit/f18ddc87e81b54df977cabe9972efa8dc9a668ed))
  * class-scoped xml cache for recomposition ([#1348](https://github.com/forcedotcom/source-deploy-retrieve/issues/1348)) ([9fca2f3](https://github.com/forcedotcom/source-deploy-retrieve/commit/9fca2f32278bbcaf3caa66006dcacb72b77df0eb))



## [3.3.6](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.5...3.3.6) (2024-06-16)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 11.6.4 to 11.6.7 ([#1345](https://github.com/jayree/sfdx-plugin-manifest/issues/1345)) ([6af332e](https://github.com/jayree/sfdx-plugin-manifest/commit/6af332e8734bd5d336105c16b69842473a471563))
  * selectively write the parent ([f3cf83a](https://github.com/forcedotcom/source-deploy-retrieve/commit/f3cf83aebbe0f45f47b60e5935f5f272f3f5298a))
  * **deps:** devScripts update ([#1337](https://github.com/forcedotcom/source-deploy-retrieve/issues/1337)) ([efe70d4](https://github.com/forcedotcom/source-deploy-retrieve/commit/efe70d4f9e6b66e7010fc63603bb7ac78ff2df2c))
  * "did you mean" for project metadata detects mdapi format ([8830972](https://github.com/forcedotcom/source-deploy-retrieve/commit/88309728e9f9c11387b56ebbd63adcfc76f40ba3))



## [3.3.5](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.4...3.3.5) (2024-06-15)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 10.0.0 to 11.0.1 ([#1340](https://github.com/jayree/sfdx-plugin-manifest/issues/1340)) ([34e8a97](https://github.com/jayree/sfdx-plugin-manifest/commit/34e8a97319b5fc8261742064901ae8a1dd44fbdb))
  * **deps:** devScripts update ([#566](https://github.com/salesforcecli/sf-plugins-core/issues/566)) ([2b0e7a9](https://github.com/salesforcecli/sf-plugins-core/commit/2b0e7a98e43baf2b56eb286f877f28e50256ab84))



## [3.3.4](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.3...3.3.4) (2024-06-15)


### Bug Fixes

* **deps:** bump @oclif/core from 4.0.3 to 4.0.6 ([#1339](https://github.com/jayree/sfdx-plugin-manifest/issues/1339)) ([cd6903e](https://github.com/jayree/sfdx-plugin-manifest/commit/cd6903ef65baf3dc69425b0776d410c6d023ac39))
  * single command cli symbol on help output ([#1112](https://github.com/oclif/core/issues/1112)) ([5de6a40](https://github.com/oclif/core/commit/5de6a402129299a3b0d17dc6ddc2dc1cd82b6005))
  * use lilconfig ([#1108](https://github.com/oclif/core/issues/1108)) ([804db9b](https://github.com/oclif/core/commit/804db9b5a5c35a1d2cdc85d8635f61ca44a27e04))
  * **deps:** bump braces from 3.0.2 to 3.0.3 ([d20f082](https://github.com/oclif/core/commit/d20f082dea6f13d2c2f25c2cb68ee40f0ec170ec))



## [3.3.3](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.2...3.3.3) (2024-06-15)


### Bug Fixes

* **deps:** bump @salesforce/ts-types from 2.0.9 to 2.0.10 ([#1338](https://github.com/jayree/sfdx-plugin-manifest/issues/1338)) ([5e2ca86](https://github.com/jayree/sfdx-plugin-manifest/commit/5e2ca86c06a24b04de4b4d7fcbe858ebffe93465))
  * **deps:** bump braces from 3.0.2 to 3.0.3 ([a73e5ca](https://github.com/forcedotcom/ts-types/commit/a73e5ca88b18a5a96884e6e72dd9edb1d511cdf8))



## [3.3.2](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.1...3.3.2) (2024-06-12)


### Bug Fixes

* **deps:** bump braces from 3.0.2 to 3.0.3 ([#1335](https://github.com/jayree/sfdx-plugin-manifest/issues/1335)) ([ee27ef7](https://github.com/jayree/sfdx-plugin-manifest/commit/ee27ef7681baac10a6259c2d085dbf8ee1d65370))



## [3.3.1](https://github.com/jayree/sfdx-plugin-manifest/compare/3.3.0...3.3.1) (2024-06-12)


### Bug Fixes

* replace debug with logger ([#1334](https://github.com/jayree/sfdx-plugin-manifest/issues/1334)) ([5cad351](https://github.com/jayree/sfdx-plugin-manifest/commit/5cad351730293ac13251e8849f3d8d4b5b437598))



# [3.3.0](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.25...3.3.0) (2024-06-09)


### Features

* add core.autocrlf warning ([#1327](https://github.com/jayree/sfdx-plugin-manifest/issues/1327)) ([72cf5af](https://github.com/jayree/sfdx-plugin-manifest/commit/72cf5af6d6cb074de5931c353659bd1803d3dcb9))



## [3.2.25](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.24...3.2.25) (2024-06-09)


### Bug Fixes

* **deps:** bump @oclif/core from 3.26.6 to 4.0.3 ([#1331](https://github.com/jayree/sfdx-plugin-manifest/issues/1331)) ([c980fd9](https://github.com/jayree/sfdx-plugin-manifest/commit/c980fd9e9dd0c1bae69c1da1c6caa3f051a4f1ff))
  * added option to specify example flag value in docopts ([#1095](https://github.com/oclif/core/issues/1095)) ([0345ac3](https://github.com/oclif/core/commit/0345ac33bb8726c4d9870d4f2a8f3dcdee8bd07a)), closes [#1091](https://github.com/oclif/core/issues/1091)
  * support rc files ([#1067](https://github.com/oclif/core/issues/1067)) ([6af9c71](https://github.com/oclif/core/commit/6af9c71791e982c79a31036671df608d5787243f))
  * add customizable logger ([371edda](https://github.com/oclif/core/commit/371eddaf565f9c879446ac36bf2f739679edffa8))
  * remove native error logger ([af986c5](https://github.com/oclif/core/commit/af986c5882b2cdaa39eb48f7973db1212ecff21f))
  * slimmer ux ([#1056](https://github.com/oclif/core/issues/1056)) ([879cac9](https://github.com/oclif/core/commit/879cac9e753d852d0353a8233f327ff84c369de9))
  * slimmer ux module ([da97d98](https://github.com/oclif/core/commit/da97d987491d4f80113d785472b62687b014c069))
  * add customizable logger ([371edda](https://github.com/oclif/core/commit/371eddaf565f9c879446ac36bf2f739679edffa8))
  * remove native error logger ([af986c5](https://github.com/oclif/core/commit/af986c5882b2cdaa39eb48f7973db1212ecff21f))
  * support tsx for runtime transpilation ([a194aa6](https://github.com/oclif/core/commit/a194aa6cb6f391be259b559ab6fd7415c1294bc7))
  * remove baseFlags ([d062173](https://github.com/oclif/core/commit/d06217324d4270794dd07c6854505a5e61ebb986))
  * improved types and top-level exports ([#1076](https://github.com/oclif/core/issues/1076)) ([3f421e7](https://github.com/oclif/core/commit/3f421e79fe4924ed8f5b5faf7bb6fd71076dec4b))
  * support rc files ([#1067](https://github.com/oclif/core/issues/1067)) ([6af9c71](https://github.com/oclif/core/commit/6af9c71791e982c79a31036671df608d5787243f))
  * support tsx for runtime transpilation ([a194aa6](https://github.com/oclif/core/commit/a194aa6cb6f391be259b559ab6fd7415c1294bc7))
  * remove baseFlags ([d062173](https://github.com/oclif/core/commit/d06217324d4270794dd07c6854505a5e61ebb986))
  * improved types and top-level exports ([#1076](https://github.com/oclif/core/issues/1076)) ([3f421e7](https://github.com/oclif/core/commit/3f421e79fe4924ed8f5b5faf7bb6fd71076dec4b))
  * support rc files ([#1067](https://github.com/oclif/core/issues/1067)) ([6af9c71](https://github.com/oclif/core/commit/6af9c71791e982c79a31036671df608d5787243f))
  * add customizable logger ([371edda](https://github.com/oclif/core/commit/371eddaf565f9c879446ac36bf2f739679edffa8))
  * remove native error logger ([af986c5](https://github.com/oclif/core/commit/af986c5882b2cdaa39eb48f7973db1212ecff21f))
  * slimmer ux ([#1056](https://github.com/oclif/core/issues/1056)) ([879cac9](https://github.com/oclif/core/commit/879cac9e753d852d0353a8233f327ff84c369de9))
  * slimmer ux ([#1056](https://github.com/oclif/core/issues/1056)) ([879cac9](https://github.com/oclif/core/commit/879cac9e753d852d0353a8233f327ff84c369de9))
  * **deps:** bump debug from 4.3.4 to 4.3.5 ([#1093](https://github.com/oclif/core/issues/1093)) ([58b9fed](https://github.com/oclif/core/commit/58b9fed6c7b32026279afc707227aab8dfb4ef6f))
  * only replace command id in usage if it's at beginning of string ([#1090](https://github.com/oclif/core/issues/1090)) ([3916945](https://github.com/oclif/core/commit/391694559446ef82bc5fc307e6e9ff72e44f7558))
  * get core meta version ([#1094](https://github.com/oclif/core/issues/1094)) ([9639fd4](https://github.com/oclif/core/commit/9639fd421824f58fbd209b771f0bdd5eac0426d0))
  * cache child loggers ([2a9164d](https://github.com/oclif/core/commit/2a9164dabc8c814226a57b48729acbd9d3f838fd))
  * cache child loggers ([2a9164d](https://github.com/oclif/core/commit/2a9164dabc8c814226a57b48729acbd9d3f838fd))
  * revert ignoreDuplicates in warn ([0e99723](https://github.com/oclif/core/commit/0e997235d3fbbcccac74ad5673dc135b736fe408))
  * allow empty ux.stdout ([da1e4cb](https://github.com/oclif/core/commit/da1e4cbe8be3f724a3b264d7a2d813a6dcbcae95))
  * check supports-color in colorize ([ac32408](https://github.com/oclif/core/commit/ac3240885296774250a602df4fa42bbab6a566ae))
  * improve types and ProdOnlyCache ([e9c7ff7](https://github.com/oclif/core/commit/e9c7ff7108e17ee405572301962f28732dd4fa9d))
  * clarify types ([64b7669](https://github.com/oclif/core/commit/64b7669fa1373ef7b2eb10d0acb5038b29c91dca))
  * restore baseFlags support ([#1085](https://github.com/oclif/core/issues/1085)) ([b89d73d](https://github.com/oclif/core/commit/b89d73d7744cfe2f4dd0a020cb77a3bf63159a26))
  * update hook type ([29664ba](https://github.com/oclif/core/commit/29664ba39181e151ebdb97dcadcfeda46db2c32c))
  * export parser related types ([#1099](https://github.com/oclif/core/issues/1099)) ([0daafdd](https://github.com/oclif/core/commit/0daafdd47f4f7925502513dc9097193a691bad1f))
  * check supports-color in colorize ([ac32408](https://github.com/oclif/core/commit/ac3240885296774250a602df4fa42bbab6a566ae))
  * allow empty ux.stdout ([da1e4cb](https://github.com/oclif/core/commit/da1e4cbe8be3f724a3b264d7a2d813a6dcbcae95))
  * update hook type ([29664ba](https://github.com/oclif/core/commit/29664ba39181e151ebdb97dcadcfeda46db2c32c))
  * improve types and ProdOnlyCache ([e9c7ff7](https://github.com/oclif/core/commit/e9c7ff7108e17ee405572301962f28732dd4fa9d))
  * restore baseFlags support ([#1085](https://github.com/oclif/core/issues/1085)) ([b89d73d](https://github.com/oclif/core/commit/b89d73d7744cfe2f4dd0a020cb77a3bf63159a26))
  * clarify types ([64b7669](https://github.com/oclif/core/commit/64b7669fa1373ef7b2eb10d0acb5038b29c91dca))
  * revert ignoreDuplicates in warn ([0e99723](https://github.com/oclif/core/commit/0e997235d3fbbcccac74ad5673dc135b736fe408))
  * cache child loggers ([2a9164d](https://github.com/oclif/core/commit/2a9164dabc8c814226a57b48729acbd9d3f838fd))
  * parsed args regression ([#1096](https://github.com/oclif/core/issues/1096)) ([53f915b](https://github.com/oclif/core/commit/53f915b949596a0a30784586790f5cdee6a60426))
  * isolate supports-color for testing ([6f990b4](https://github.com/oclif/core/commit/6f990b4bc9425229ed563c88ab1a568c04e608a2))
  * add export for parser ([#1098](https://github.com/oclif/core/issues/1098)) ([f7bfc76](https://github.com/oclif/core/commit/f7bfc7607ecafbe669696b6b18a332af617dd981))
* **deps:** bump @salesforce/sf-plugins-core from 9.1.1 to 10.0.0 ([#1328](https://github.com/jayree/sfdx-plugin-manifest/issues/1328)) ([6100b80](https://github.com/jayree/sfdx-plugin-manifest/commit/6100b80490089c73a00db61086597133fcc1abde))
  * copy oclif/core ux methods ([#537](https://github.com/salesforcecli/sf-plugins-core/issues/537)) ([97f5584](https://github.com/salesforcecli/sf-plugins-core/commit/97f5584c88ada84688e0a5229f697f623fa81110))
  * remove csv, json and yaml from table options
  * chore: use ux.stdout from core
  * chore: bump @oclif/core
  * chore(release): 9.0.3-beta.0 [skip ci]
  * chore: bump @oclif/core
  * chore(release): 9.0.3-beta.1 [skip ci]
  * ci: update preBuildCommands
  * ci: update preBuildCommands
  * chore: bump core
  * chore: bump core
  * chore(release): 9.0.14-beta.1 [skip ci]
  * fix: core v4
  * chore(release): 9.1.1-beta.1 [skip ci]
  * test: dont rm oclif/core for external nuts
  * test: remove ocilf/core in prebuild
  * chore: make new major
  * chore(release): 10.0.0-beta.1 [skip ci]
  * chore: code review
  * style: todo for mutation bug
  * test: try slow integration test
  * chore: sfdx-core bump for xnuts
  * test: re-skip



## [3.2.24](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.23...3.2.24) (2024-06-08)


### Bug Fixes

* **deps:** bump @salesforce/core from 7.3.9 to 7.3.12 ([#1332](https://github.com/jayree/sfdx-plugin-manifest/issues/1332)) ([b199efe](https://github.com/jayree/sfdx-plugin-manifest/commit/b199efe39d411d090e712467d5841d0b59d041db))
  * only require packageDir, not NamedPackageDir ([6b4b308](https://github.com/forcedotcom/sfdx-core/commit/6b4b3082fd348f5b659731e9185d2163d641de44))
  * **deps:** bump ajv from 8.14.0 to 8.15.0 ([66208eb](https://github.com/forcedotcom/sfdx-core/commit/66208eb96499848030d960239bad99a6048d180d))
  * non-reference clone of transferred listeners ([#1080](https://github.com/forcedotcom/sfdx-core/issues/1080)) ([f5b2b02](https://github.com/forcedotcom/sfdx-core/commit/f5b2b02c77ffc572f25d39f663126eca977cb29b))
  * add a did you mean action to AuthInfo ([#1079](https://github.com/forcedotcom/sfdx-core/issues/1079)) ([da5483e](https://github.com/forcedotcom/sfdx-core/commit/da5483e7bbbdd1837f313d168fe5aeaa5e5ec016))
  * sfProject types matches schemas repo ([82fee15](https://github.com/forcedotcom/sfdx-core/commit/82fee154bab78d5019ee06a8b5343996b6befb0e))



## [3.2.23](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.22...3.2.23) (2024-06-01)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 9.0.12 to 9.1.1 ([#1323](https://github.com/jayree/sfdx-plugin-manifest/issues/1323)) ([95296c9](https://github.com/jayree/sfdx-plugin-manifest/commit/95296c9f059db4995ba11bd98a0f7ab60927a969))
  * copy oclif/core ux methods ([36d7506](https://github.com/salesforcecli/sf-plugins-core/commit/36d7506db725ae3e7f216cccd1daa7141fa27ec6))
  * use cli-progress instead of ux.progress ([4fa9d7e](https://github.com/salesforcecli/sf-plugins-core/commit/4fa9d7ed1cc8ce3e0b5af3f6e6dfcf7edec7ff1d))
  * remove csv, json and yaml from table options
  * copy oclif/core ux methods ([36d7506](https://github.com/salesforcecli/sf-plugins-core/commit/36d7506db725ae3e7f216cccd1daa7141fa27ec6))
  * use cli-progress instead of ux.progress ([4fa9d7e](https://github.com/salesforcecli/sf-plugins-core/commit/4fa9d7ed1cc8ce3e0b5af3f6e6dfcf7edec7ff1d))
  * remove csv, json and yaml from table options
  * add a default summary for optional orgs ([#560](https://github.com/salesforcecli/sf-plugins-core/issues/560)) ([8793406](https://github.com/salesforcecli/sf-plugins-core/commit/8793406075e6d753dd5137a5c7d1cbe759572c54))
  * **deps:** bump @salesforce/kit from 3.1.1 to 3.1.2 ([d0d50b1](https://github.com/salesforcecli/sf-plugins-core/commit/d0d50b1869f989b8f454fb097bce4c6c5835087d))
  * **deps:** major-version-inquirers, exit-code typing ([#561](https://github.com/salesforcecli/sf-plugins-core/issues/561)) ([91333cb](https://github.com/salesforcecli/sf-plugins-core/commit/91333cb39ed0683fb3835acd069e92374cfde6cd))
  * core v4 ([edf5d39](https://github.com/salesforcecli/sf-plugins-core/commit/edf5d394db058984a3ebd7ba35f6039498319ff8))
  * feat!: use next major of oclif/core ([18dcba8](https://github.com/salesforcecli/sf-plugins-core/commit/18dcba8f6d32c942bd9a88e7b55525aae52510e8))
  * **deps:** bump @salesforce/core from 7.3.8 to 7.3.9 ([b9f2198](https://github.com/salesforcecli/sf-plugins-core/commit/b9f2198749404b86b4d4011049754ea609736731))
  * feat!: use next major of oclif/core ([18dcba8](https://github.com/salesforcecli/sf-plugins-core/commit/18dcba8f6d32c942bd9a88e7b55525aae52510e8))



## [3.2.22](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.21...3.2.22) (2024-06-01)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 11.6.2 to 11.6.4 ([#1321](https://github.com/jayree/sfdx-plugin-manifest/issues/1321)) ([4ed4c18](https://github.com/jayree/sfdx-plugin-manifest/commit/4ed4c18205315137e1aa19f2feaa3ce81c1e13f0))
  * **deps:** bump @salesforce/core from 7.3.8 to 7.3.9 ([#1324](https://github.com/forcedotcom/source-deploy-retrieve/issues/1324)) ([7c6e3c8](https://github.com/forcedotcom/source-deploy-retrieve/commit/7c6e3c89b959938ce31c10ca0dd9bac463afadbb))
  * set forceIgnoredPaths on CS ([#1330](https://github.com/forcedotcom/source-deploy-retrieve/issues/1330)) ([f28206e](https://github.com/forcedotcom/source-deploy-retrieve/commit/f28206e4465a71c7bc50ee15d21bc8e8c00e33bd))



## [3.2.21](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.20...3.2.21) (2024-05-31)


### Bug Fixes

* **gitdiff:** optimize componentset filter ([7990cb3](https://github.com/jayree/sfdx-plugin-manifest/commit/7990cb3b795a81187fd9c4649ab85349e4cb0a14))



## [3.2.20](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.19...3.2.20) (2024-05-25)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 11.4.4 to 11.6.2 ([#1316](https://github.com/jayree/sfdx-plugin-manifest/issues/1316)) ([e7d01e2](https://github.com/jayree/sfdx-plugin-manifest/commit/e7d01e2eecd8282d480f33927bc6e83ed46141b2))
  * rename presets property ([#1312](https://github.com/forcedotcom/source-deploy-retrieve/issues/1312)) ([df722e3](https://github.com/forcedotcom/source-deploy-retrieve/commit/df722e3c67420b8ef65dd6832eb74d5b52ded54c))
  * **mdTypes:** add support for genAiFunction, genAiPlanner ([#1319](https://github.com/forcedotcom/source-deploy-retrieve/issues/1319)) ([01648b4](https://github.com/forcedotcom/source-deploy-retrieve/commit/01648b4e1254391a7ecf6e5aa4373bcf62aea802))
  * **mdTypes:** pluralize genai type dirs ([#1322](https://github.com/forcedotcom/source-deploy-retrieve/issues/1322)) ([faac5bc](https://github.com/forcedotcom/source-deploy-retrieve/commit/faac5bcac21dae01d051335e89441dd6c5aadc9f))



## [3.2.19](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.18...3.2.19) (2024-05-25)


### Bug Fixes

* **deps:** bump @salesforce/core from 7.3.8 to 7.3.9 ([#1317](https://github.com/jayree/sfdx-plugin-manifest/issues/1317)) ([6ac3099](https://github.com/jayree/sfdx-plugin-manifest/commit/6ac30999f69b7e64aa3a783bf85dfd7e873d5400))
  * **deps:** bump @salesforce/schemas from 1.7.0 to 1.9.0 ([0e3e42d](https://github.com/forcedotcom/sfdx-core/commit/0e3e42daf8d7bc0b03db32763a00963a84bb8854))



## [3.2.18](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.17...3.2.18) (2024-05-25)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 9.0.10 to 9.0.12 ([#1318](https://github.com/jayree/sfdx-plugin-manifest/issues/1318)) ([639789c](https://github.com/jayree/sfdx-plugin-manifest/commit/639789c8c7504e0337bc3ef4d2c252f8e0338423))
  * **deps:** bump @salesforce/core from 7.3.6 to 7.3.8 ([40ad682](https://github.com/salesforcecli/sf-plugins-core/commit/40ad6823a442d5778401e70b90f2684bf351f155))
  * propagate data from original error ([#553](https://github.com/salesforcecli/sf-plugins-core/issues/553)) ([e5df6e6](https://github.com/salesforcecli/sf-plugins-core/commit/e5df6e66b51bf75f2bb41a39d2578b63dfc45efb))



## [3.2.17](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.16...3.2.17) (2024-05-25)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.1.1 to 3.1.2 ([#1315](https://github.com/jayree/sfdx-plugin-manifest/issues/1315)) ([0348fd1](https://github.com/jayree/sfdx-plugin-manifest/commit/0348fd111460514cc6e318361c6f713324017cba))
  * map/set logging ([#317](https://github.com/forcedotcom/kit/issues/317)) ([fcb0973](https://github.com/forcedotcom/kit/commit/fcb0973cc2949a2d6d4028607fc0d5b5e0662ebc))



## [3.2.16](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.15...3.2.16) (2024-05-18)


### Bug Fixes

* **deps:** bump @salesforce/core from 7.3.6 to 7.3.8 ([#1312](https://github.com/jayree/sfdx-plugin-manifest/issues/1312)) ([0cc788c](https://github.com/jayree/sfdx-plugin-manifest/commit/0cc788c9552d2ae8037dd174db61b6ac7bf5191a))
  * use PlatformCLI not Platform CLI ([#1073](https://github.com/forcedotcom/sfdx-core/issues/1073)) ([281488f](https://github.com/forcedotcom/sfdx-core/commit/281488fb91620a2af062a8c8822fda5b909951a3))
  * add oauth options data to auth code exchange errors ([#1068](https://github.com/forcedotcom/sfdx-core/issues/1068)) ([ea859ed](https://github.com/forcedotcom/sfdx-core/commit/ea859edee8f6ff8b068433d66bd9606f1278b776))



## [3.2.15](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.14...3.2.15) (2024-05-18)


### Bug Fixes

* **deps:** bump fast-xml-parser from 4.3.6 to 4.4.0 ([#1310](https://github.com/jayree/sfdx-plugin-manifest/issues/1310)) ([a477a08](https://github.com/jayree/sfdx-plugin-manifest/commit/a477a08e214f08c25e52c7eb7d9e24ffde09d3a7))
  *   fix [#654](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/654): parse attribute list correctly for self closing stop node.
  *   fix: validator bug when closing tag is not opened. ([#647](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/647)) (By [Ryosuke Fukatani](https://github.com/RyosukeFukatani))
  *   fix [#581](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/581): typings; return type of `tagValueProcessor` & `attributeValueProcessor` ([#582](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/582)) (By monholm)



## [3.2.14](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.13...3.2.14) (2024-05-18)


### Reverts

* Revert "chore: schedule to combine releases" ([609e574](https://github.com/jayree/sfdx-plugin-manifest/commit/609e574919ccefab8e1b10b50469d7a89f5b0f94))



## [3.2.13](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.12...3.2.13) (2024-05-18)



## [3.2.12](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.11...3.2.12) (2024-05-17)



## [3.2.11](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.10...3.2.11) (2024-05-16)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 11.4.3 to 11.4.4 ([#1307](https://github.com/jayree/sfdx-plugin-manifest/issues/1307)) ([6976f82](https://github.com/jayree/sfdx-plugin-manifest/commit/6976f82c12131dab3ae77f8368d534b96f6d8b07))
  * if no component set to match against, skip checking server response ([#1311](https://github.com/forcedotcom/source-deploy-retrieve/issues/1311)) ([2d7fa28](https://github.com/forcedotcom/source-deploy-retrieve/commit/2d7fa28befcb9eea56ec339694604cac8000843f))



## [3.2.10](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.9...3.2.10) (2024-05-14)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.1.11 to 1.1.12 ([#1301](https://github.com/jayree/sfdx-plugin-manifest/issues/1301)) ([20cd78a](https://github.com/jayree/sfdx-plugin-manifest/commit/20cd78ada2cf8aab49303b68478bd757a7d3e0a1))
  * **deps:** bump marked from 12.0.1 to 12.0.2 ([#370](https://github.com/jayree/changelog/issues/370)) ([19ac50a](https://github.com/jayree/changelog/commit/19ac50a06584045202f3e204498b1b873a8dea3d))
  * **deps:** bump semver from 7.6.0 to 7.6.2 ([#371](https://github.com/jayree/changelog/issues/371)) ([daf4582](https://github.com/jayree/changelog/commit/daf4582df230488fa20c02f5eca7219d7abb4487))



## [3.2.9](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.8...3.2.9) (2024-05-14)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 9.0.7 to 9.0.10 ([#1304](https://github.com/jayree/sfdx-plugin-manifest/issues/1304)) ([e20ede9](https://github.com/jayree/sfdx-plugin-manifest/commit/e20ede95fc118882759f2c27536d7f839d2d411d))
  * **deps:** bump @oclif/core from 3.26.5 to 3.26.6 ([b7a9e82](https://github.com/salesforcecli/sf-plugins-core/commit/b7a9e8267f91c2df7cbb824931f7106e061c15da))
  * **deps:** bump @salesforce/core from 7.3.3 to 7.3.6 ([a5a936a](https://github.com/salesforcecli/sf-plugins-core/commit/a5a936aa6643b2124ccfcbfc4cdfd89151b07261))
  * **deps:** bump @salesforce/kit from 3.1.0 to 3.1.1 ([48d2a8c](https://github.com/salesforcecli/sf-plugins-core/commit/48d2a8c18616ae385e57b76026bcdc085a8c82f8))



## [3.2.8](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.7...3.2.8) (2024-05-14)


### Bug Fixes

* **deps:** bump @salesforce/core from 7.3.5 to 7.3.6 ([#1303](https://github.com/jayree/sfdx-plugin-manifest/issues/1303)) ([e5a6a92](https://github.com/jayree/sfdx-plugin-manifest/commit/e5a6a922fc89086255922e33d46d93fb13cf80ea))
  * **deps:** bump semver from 7.6.0 to 7.6.2 ([e5a480c](https://github.com/forcedotcom/sfdx-core/commit/e5a480c39b8bd84a5407e839c2cf54e13c676f08))



## [3.2.7](https://github.com/jayree/sfdx-plugin-manifest/compare/3.2.6...3.2.7) (2024-05-10)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 11.4.0 to 11.4.3 ([#1293](https://github.com/jayree/sfdx-plugin-manifest/issues/1293)) ([d8934b8](https://github.com/jayree/sfdx-plugin-manifest/commit/d8934b83732e1721cdf36da09413d8d769d3dea9))
  * use `projectDir` when getting API version ([#1307](https://github.com/forcedotcom/source-deploy-retrieve/issues/1307)) ([a79023a](https://github.com/forcedotcom/source-deploy-retrieve/commit/a79023afaf08fe702d98ae56f387c8c3d47229bb))
  * prevent empty parent xml overwrites ([#1308](https://github.com/forcedotcom/source-deploy-retrieve/issues/1308)) ([b8a8c7f](https://github.com/forcedotcom/source-deploy-retrieve/commit/b8a8c7f6a37c9418a4acd57965414ac4a95446f4))
  * md names handle spaces, colons, and both ([#1297](https://github.com/forcedotcom/source-deploy-retrieve/issues/1297)) ([76e9486](https://github.com/forcedotcom/source-deploy-retrieve/commit/76e9486ac642e59136dbd0133838349df56ac0f9))



## [3.2.6](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.2.5...3.2.6) (2024-05-10)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.25.9 to 1.25.10 ([#1291](https://github.com/jayree/sfdx-plugin-manifest/issues/1291)) ([719e2e2](https://github.com/jayree/sfdx-plugin-manifest/commit/719e2e2f228ff51599a0dc8fdda9d10a1f769273)), closes [#1294](https://github.com/jayree/sfdx-plugin-manifest/issues/1294)
  * Missing Buffer Error ([#1912](https://github.com/isomorphic-git/isomorphic-git/issues/1912)) ([54ec7d2](https://github.com/isomorphic-git/isomorphic-git/commit/54ec7d2967332bdf68a0fb0536ade7e043a94afc)), closes [#1855](https://github.com/isomorphic-git/isomorphic-git/issues/1855)



## [3.2.5](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.2.4...v3.2.5) (2024-05-07)


### Bug Fixes

* **deps:** bump @oclif/core from 3.26.5 to 3.26.6 ([#1280](https://github.com/jayree/sfdx-plugin-manifest/issues/1280)) ([62a77e7](https://github.com/jayree/sfdx-plugin-manifest/commit/62a77e79e72e9b71236c3d2b62251b2105832caf))
  * new "dont check npm" option for plugin-update  ([#1071](https://github.com/oclif/core/issues/1071)) ([9ccc797](https://github.com/oclif/core/commit/9ccc797c314d032daaee6ffd9a27da4dbbca882a))
* **deps:** bump @salesforce/core from 7.3.3 to 7.3.5 ([#1283](https://github.com/jayree/sfdx-plugin-manifest/issues/1283)) ([f11e010](https://github.com/jayree/sfdx-plugin-manifest/commit/f11e01066f3d6d34e2e5d4f9b978144fdcdf2bdd))
  * **deps:** bump ajv from 8.12.0 to 8.13.0 ([624a01d](https://github.com/forcedotcom/sfdx-core/commit/624a01d7acefdb0c537f954599de0d70fa0a6e05))
  * remove namespace if nonamespace option is set ([#1064](https://github.com/forcedotcom/sfdx-core/issues/1064)) ([f90ab68](https://github.com/forcedotcom/sfdx-core/commit/f90ab688658b8267f2cb1238fa90676d1f21d7af))
* **deps:** bump @salesforce/source-deploy-retrieve from 11.3.0 to 11.4.0 ([#1278](https://github.com/jayree/sfdx-plugin-manifest/issues/1278)) ([ce09d76](https://github.com/jayree/sfdx-plugin-manifest/commit/ce09d7634bf4189d336e3d92da9309fa5fd35521))
  * **mdTypes:** ForecastingGroup, SearchCustomization, SearchOrgWideObjectConfig, RetrievalSummaryDefinition ([#1306](https://github.com/forcedotcom/source-deploy-retrieve/issues/1306)) ([04d3318](https://github.com/forcedotcom/source-deploy-retrieve/commit/04d331828a68012537d990c81c996b3c0a88b632))
* **deps:** bump isomorphic-git from 1.25.8 to 1.25.9 ([#1281](https://github.com/jayree/sfdx-plugin-manifest/issues/1281)) ([8ff94bf](https://github.com/jayree/sfdx-plugin-manifest/commit/8ff94bf791ccb477f5196839c7ad5713610690ee))
  * handle non utf8 files with autocrlf correctly ([#1909](https://github.com/isomorphic-git/isomorphic-git/issues/1909)) ([79e29d0](https://github.com/isomorphic-git/isomorphic-git/commit/79e29d08d85a09bda12c313a92ea6725eb8ddb6d))



## [3.2.4](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.2.3...v3.2.4) (2024-05-04)


### Bug Fixes

* **deps:** bump isomorphic-git from 1.25.7 to 1.25.8 ([#1276](https://github.com/jayree/sfdx-plugin-manifest/issues/1276)) ([6ededfb](https://github.com/jayree/sfdx-plugin-manifest/commit/6ededfb9a93d3a3ad225863cdb148050e9ee6bc8))
  * fix statusMatrix with win32 linebreaks ([#1907](https://github.com/isomorphic-git/isomorphic-git/issues/1907)) ([2d0c021](https://github.com/isomorphic-git/isomorphic-git/commit/2d0c02178b01d192642830fd8e43924af6199c5f))
* fix statusMatrix with win32 linebreaks ([e0a72c7](https://github.com/jayree/sfdx-plugin-manifest/commit/e0a72c787c0fed70b48ca357487118e4f207db92))



## [3.2.3](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.2.2...v3.2.3) (2024-05-03)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 9.0.5 to 9.0.7 ([#1268](https://github.com/jayree/sfdx-plugin-manifest/issues/1268)) ([8e137b4](https://github.com/jayree/sfdx-plugin-manifest/commit/8e137b409d910c5fd64f27aa6e899e30b1ca9f98))
  * bump core version ([5d5f921](https://github.com/salesforcecli/sf-plugins-core/commit/5d5f92166618c2b0fbacca63dcda70ad8323e2c8))
  * **deps:** bump @oclif/core from 3.26.3 to 3.26.5 ([fde30fc](https://github.com/salesforcecli/sf-plugins-core/commit/fde30fc37a3d7f46249e580af252901ed2af59a3))
* **deps:** bump @salesforce/source-deploy-retrieve from 11.1.2 to 11.3.0 ([#1267](https://github.com/jayree/sfdx-plugin-manifest/issues/1267)) ([72cc880](https://github.com/jayree/sfdx-plugin-manifest/commit/72cc880c3d2897eaa821b0c6d53bda965253ea6d))
  * warn about legacy suffix use ([#1298](https://github.com/forcedotcom/source-deploy-retrieve/issues/1298)) ([6ad87d2](https://github.com/forcedotcom/source-deploy-retrieve/commit/6ad87d2db19ef72aa00878b94115d77813eb1f56))
  * warn about ignoring unpackaged ([#1301](https://github.com/forcedotcom/source-deploy-retrieve/issues/1301)) ([f81576f](https://github.com/forcedotcom/source-deploy-retrieve/commit/f81576f436429562574bae623a1b38666a97f65a))
  * preserve xml comments in decomposed files ([#1288](https://github.com/forcedotcom/source-deploy-retrieve/issues/1288)) ([ba1dc28](https://github.com/forcedotcom/source-deploy-retrieve/commit/ba1dc2843e2c3c6f776b2833c5578665901cfe7d))



## [3.2.2](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.2.1...v3.2.2) (2024-04-26)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 11.0.2 to 11.1.2 ([#1265](https://github.com/jayree/sfdx-plugin-manifest/issues/1265)) ([014e012](https://github.com/jayree/sfdx-plugin-manifest/commit/014e012d94084cfb29f84b3eb41ac09f50bd7849))
  * allow destructive changes with MetadataOptions ([#1294](https://github.com/forcedotcom/source-deploy-retrieve/issues/1294)) ([7dad1c7](https://github.com/forcedotcom/source-deploy-retrieve/commit/7dad1c7be70cfc6a50d78671d796753d9747154b))
  * forceignore ignores output file correctly - cleanup extra type d… ([#1295](https://github.com/forcedotcom/source-deploy-retrieve/issues/1295)) ([287b13e](https://github.com/forcedotcom/source-deploy-retrieve/commit/287b13e60549fc5bc5a104a4d15a0ff549301d3b))
  * from-org refactor ([#1296](https://github.com/forcedotcom/source-deploy-retrieve/issues/1296)) ([2fecb51](https://github.com/forcedotcom/source-deploy-retrieve/commit/2fecb513f4acd566c04671fa2917185e210257a2))



## [3.2.1](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.2.0...v3.2.1) (2024-04-22)


### Bug Fixes

* reuse RegistryAccess ([d354c79](https://github.com/jayree/sfdx-plugin-manifest/commit/d354c79df1cc8c6a5c0cb696599505b5e033f3d2))



# [3.2.0](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.66...v3.2.0) (2024-04-21)


### Bug Fixes

* **deps:** bump @salesforce/core from 7.3.0 to 7.3.1 ([#1256](https://github.com/jayree/sfdx-plugin-manifest/issues/1256)) ([1b5f1bc](https://github.com/jayree/sfdx-plugin-manifest/commit/1b5f1bcf97103f96c0f716dbff50454efae8ff48))
  * **deps:** bump @salesforce/kit from 3.1.0 to 3.1.1 ([bf1b11e](https://github.com/forcedotcom/sfdx-core/commit/bf1b11ed07c07db974a28487b7e472e3ac719adf))
* **deps:** bump @salesforce/sf-plugins-core from 9.0.4 to 9.0.5 ([#1263](https://github.com/jayree/sfdx-plugin-manifest/issues/1263)) ([548565f](https://github.com/jayree/sfdx-plugin-manifest/commit/548565f81cc2fa33be0c97c33e5412e7e48ef8a6))
  * **deps:** bump @salesforce/core from 7.2.0 to 7.3.0 ([2fcbbcb](https://github.com/salesforcecli/sf-plugins-core/commit/2fcbbcbba658e0bfc7abf71870c6d5c8ded4f0b0))
* **deps:** bump @salesforce/source-deploy-retrieve from 11.0.1 to 11.0.2 ([#1262](https://github.com/jayree/sfdx-plugin-manifest/issues/1262)) ([14b74c1](https://github.com/jayree/sfdx-plugin-manifest/commit/14b74c1c567b172d07cade365bc97b621e70aca9))
  * **deps:** bump @salesforce/core from 7.2.0 to 7.3.0 ([#1291](https://github.com/forcedotcom/source-deploy-retrieve/issues/1291)) ([69be659](https://github.com/forcedotcom/source-deploy-retrieve/commit/69be6596b28a65626c1d5c07ca91dcff38533a7e))


### Features

* support SDR presets ([fb13495](https://github.com/jayree/sfdx-plugin-manifest/commit/fb13495152a14d8269c74c35ede2c66f630a2951))



## [3.1.66](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.65...v3.1.66) (2024-04-19)


### Bug Fixes

* **deps:** bump @oclif/core from 3.26.2 to 3.26.4 ([#1252](https://github.com/jayree/sfdx-plugin-manifest/issues/1252)) ([89a9f20](https://github.com/jayree/sfdx-plugin-manifest/commit/89a9f20e46340853f7a055bebcabb3423ad73a66))
  * **deps:** bump ejs from 3.1.9 to 3.1.10 ([72dd869](https://github.com/oclif/core/commit/72dd869b54f49ac14cab7a0bd5409ec523ae4332))
  * **deps:** bump tar from 6.1.15 to 6.2.1 ([#1049](https://github.com/oclif/core/issues/1049)) ([6507e37](https://github.com/oclif/core/commit/6507e37007b565060aed26bfe9d5c371830d80cf))
* **deps:** bump @salesforce/core from 7.2.0 to 7.3.0 ([#1255](https://github.com/jayree/sfdx-plugin-manifest/issues/1255)) ([59c69bd](https://github.com/jayree/sfdx-plugin-manifest/commit/59c69bd06ce23097886b41a97ba202d042a6abac))
  * **scratch:** remove language restriction ([97e1989](https://github.com/forcedotcom/sfdx-core/commit/97e19891089d4189181eb54ce5edb3dc03fb12c2))
* **deps:** bump @salesforce/kit from 3.1.0 to 3.1.1 ([#1250](https://github.com/jayree/sfdx-plugin-manifest/issues/1250)) ([a95d9b6](https://github.com/jayree/sfdx-plugin-manifest/commit/a95d9b62fb0c9d5931aefa5c55df5b9a52179fd6))
  * regenerate lodash.js for prototype vuln ([#312](https://github.com/forcedotcom/kit/issues/312)) ([1827036](https://github.com/forcedotcom/kit/commit/1827036c8f259b5beb6fbb8b2ea5fa5b941eda83))
* **deps:** bump @salesforce/sf-plugins-core from 9.0.1 to 9.0.4 ([#1248](https://github.com/jayree/sfdx-plugin-manifest/issues/1248)) ([95ffed6](https://github.com/jayree/sfdx-plugin-manifest/commit/95ffed69f1c4780bac99c0050ce86622f9d9a46f))
  * copy oclif/core ux methods ([36d7506](https://github.com/salesforcecli/sf-plugins-core/commit/36d7506db725ae3e7f216cccd1daa7141fa27ec6))
  * use cli-progress instead of ux.progress ([4fa9d7e](https://github.com/salesforcecli/sf-plugins-core/commit/4fa9d7ed1cc8ce3e0b5af3f6e6dfcf7edec7ff1d))
  * remove csv, json and yaml from table options
  * **deps:** bump @salesforce/core from 7.0.0 to 7.2.0 ([16a502c](https://github.com/salesforcecli/sf-plugins-core/commit/16a502cab546abda960a06c26c31ccadfb8f5603))
  * **deps:** updates from devScripts ([#536](https://github.com/salesforcecli/sf-plugins-core/issues/536)) ([918f4c5](https://github.com/salesforcecli/sf-plugins-core/commit/918f4c5506a75d155d129c0674cc44b6da89ef79))
  * pass command id to sfCommandError event ([6a069af](https://github.com/salesforcecli/sf-plugins-core/commit/6a069af5d88456b6c3ea822973ec20af1dd8f1c8))
  * feat!: use next major of oclif/core ([18dcba8](https://github.com/salesforcecli/sf-plugins-core/commit/18dcba8f6d32c942bd9a88e7b55525aae52510e8))



## [3.1.65](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.64...v3.1.65) (2024-04-18)


### Bug Fixes

* isMarkedForDelete workaround ([7de2ab4](https://github.com/jayree/sfdx-plugin-manifest/commit/7de2ab478d17290cbe9a247e00125ddf0e88b3a4))
* use local fs if ref2 is not set ([f42e31b](https://github.com/jayree/sfdx-plugin-manifest/commit/f42e31bae165f0b4ca4fdae9caeffe95bc78470f))



## [3.1.64](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.63...v3.1.64) (2024-04-15)


### Bug Fixes

* child component resolution workaround ([c94e85a](https://github.com/jayree/sfdx-plugin-manifest/commit/c94e85a743858ad1f0a51993b9b2086ba63f3b94))
* **deps:** bump @salesforce/core from 6.7.6 to 7.2.0 ([#1236](https://github.com/jayree/sfdx-plugin-manifest/issues/1236)) ([048da02](https://github.com/jayree/sfdx-plugin-manifest/commit/048da02cd94246e38803174d2f342e1ef490b0d9))
  * export envVars top-level ([0ed5e69](https://github.com/forcedotcom/sfdx-core/commit/0ed5e694eca8653d34c91a8c97e9e950555b2a02))
  * export of scratchSettingsGenerator for pkg-library ([#1053](https://github.com/forcedotcom/sfdx-core/issues/1053)) ([920b5df](https://github.com/forcedotcom/sfdx-core/commit/920b5df712f6f75a3e00bf210ab146f388b04248))
  * let cause be unknown for constructor, create (like wrap) ([aed3f3c](https://github.com/forcedotcom/sfdx-core/commit/aed3f3c5323c1369e44fca9158516783be9395db))
  * sfError ([c8d9c1c](https://github.com/forcedotcom/sfdx-core/commit/c8d9c1c292e5fa5c72559c9fd1e7c399beb8517a))  * feat!: jsforce-node, top-level exports, improved sfError ([515011c](https://github.com/forcedotcom/sfdx-core/commit/515011ce231392480cae6f80a88cc540a11e78fd))
  * top-level exports will prevent imports from @salesforce/core/lib/etc
  * uses jsforce-node in place of jsforce
  * type changes for SFError
  * remove previously deprecated  checkLightningDomain, aliasAccessor
  * feat: sfError
  * chore: tsconfig changes to get es2022 error.cause (node 18+)
  * refactor: no mutate params, no NamedError
  * feat: let cause be unknown for constructor, create (like wrap)
  * chore: wrap an Error (so cause can be the original error)
  * chore: tsconfig for postcompile (doc)
  * docs: migrating
  * chore: top-level export of config
  * refactor: interface => type
  * refactor: simplify exports, add stateAggregator
  * chore: import default on messageTransformer
  * refactor: typing for sfError.getObject, omit undefined props
  * refactor: restore param mutation/side-effects
* **deps:** bump @salesforce/sf-plugins-core from 8.0.3 to 9.0.1 ([#1239](https://github.com/jayree/sfdx-plugin-manifest/issues/1239)) ([3358a98](https://github.com/jayree/sfdx-plugin-manifest/commit/3358a98a78bb8c256091daae28bb66e2879e1617))
  * extract handler transform for ut, handle undefined ([#530](https://github.com/salesforcecli/sf-plugins-core/issues/530)) ([7eb46a8](https://github.com/salesforcecli/sf-plugins-core/commit/7eb46a8d45f3663f4e28f57a070ac3f82a5ac156))
  * **deps:** bump @salesforce/core from 6.7.3 to 6.7.6 ([4ea81b6](https://github.com/salesforcecli/sf-plugins-core/commit/4ea81b62d2d72d1441744cc0a5443830e04b37d1))
  * feat!: jsforce-node ([8800eb1](https://github.com/salesforcecli/sf-plugins-core/commit/8800eb1f612c58ab3cde5ce88105f9a5e142ea90))
  * jsforce swap
  * feat!: jsforce-node (#529) ([8255b52](https://github.com/salesforcecli/sf-plugins-core/commit/8255b523efe70779d94746c644c08e211632ecad)), closes [#529](https://github.com/salesforcecli/sf-plugins-core/issues/529)
  * core7, jsforce-node
* **deps:** bump @salesforce/source-deploy-retrieve from 10.9.0 to 11.0.1 ([#1245](https://github.com/jayree/sfdx-plugin-manifest/issues/1245)) ([0f8c8b4](https://github.com/jayree/sfdx-plugin-manifest/commit/0f8c8b48dc0c2906723e662dbb9a437886dea0ad))
  * expand mdTransfer error ([#1275](https://github.com/forcedotcom/source-deploy-retrieve/issues/1275)) ([8e12937](https://github.com/forcedotcom/source-deploy-retrieve/commit/8e129376bf9fe7c83db2d6b6f4fd0fad1eea25bf))
  * **deps:** bump @salesforce/core from 7.0.0 to 7.2.0 ([#1281](https://github.com/forcedotcom/source-deploy-retrieve/issues/1281)) ([ac430f3](https://github.com/forcedotcom/source-deploy-retrieve/commit/ac430f3a0df0e70b6ef8f8c4778eaac9ca195af6))
  * feat!: sfdx-core7, jsforce-node (#1280) ([7d8d111](https://github.com/forcedotcom/source-deploy-retrieve/commit/7d8d11136b1917027d92ddd52220acd8879e5fc6)), closes [#1280](https://github.com/forcedotcom/source-deploy-retrieve/issues/1280)
  * sfdx-core7, jsforce-node



## [3.1.63](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.62...v3.1.63) (2024-04-12)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.1.10 to 1.1.11 ([#1234](https://github.com/jayree/sfdx-plugin-manifest/issues/1234)) ([6f5265d](https://github.com/jayree/sfdx-plugin-manifest/commit/6f5265dc862e65e66ad852b082d0198c0e228ea6))
  * **deps:** bump marked from 12.0.0 to 12.0.1 ([#347](https://github.com/jayree/changelog/issues/347)) ([28ba7cb](https://github.com/jayree/changelog/commit/28ba7cbdfae26590e289b12e73f65d624cc198de))
* **deps:** bump @oclif/core from 3.26.0 to 3.26.2 ([#1241](https://github.com/jayree/sfdx-plugin-manifest/issues/1241)) ([91b7219](https://github.com/jayree/sfdx-plugin-manifest/commit/91b7219356e2be6bf0abedaae0c549de9c02af22))
  * do not throw an error if a flag with allowStdin='only' is immediately followed by another flag ([#1046](https://github.com/oclif/core/issues/1046)) ([#1047](https://github.com/oclif/core/issues/1047)) ([f05b0c8](https://github.com/oclif/core/commit/f05b0c8119853b8a9de62d9076a42d8d93a94046))
  * **deps:** bump minimatch from 9.0.3 to 9.0.4 ([#1041](https://github.com/oclif/core/issues/1041)) ([87cd0e6](https://github.com/oclif/core/commit/87cd0e6cafba4e2d461a9a9d61f729e694091558))



## [3.1.62](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.61...v3.1.62) (2024-04-05)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.7.3 to 6.7.6 ([#1231](https://github.com/jayree/sfdx-plugin-manifest/issues/1231)) ([97b5cf3](https://github.com/jayree/sfdx-plugin-manifest/commit/97b5cf3b1da5871cf83c535338a96c09357c5bb1))
  * current linter standards, allow 2 ([20601d0](https://github.com/forcedotcom/sfdx-core/commit/20601d09a48a7dbba47cc7acbc318fd379a2351e))
  * **deps:** bump @salesforce/kit from 3.0.15 to 3.1.0 ([ad320e0](https://github.com/forcedotcom/sfdx-core/commit/ad320e0b1c23e19680e8aa933b8b56cf8ef51e88))
* **deps:** bump @salesforce/sf-plugins-core from 8.0.2 to 8.0.3 ([#1227](https://github.com/jayree/sfdx-plugin-manifest/issues/1227)) ([35065ff](https://github.com/jayree/sfdx-plugin-manifest/commit/35065ffd154ce7cc0083fa1bb28b2aa191d8ebdc))
  * **deps:** bump @salesforce/kit from 3.0.15 to 3.1.0 ([aa5166b](https://github.com/salesforcecli/sf-plugins-core/commit/aa5166b67e9e59547f7da1eb9c64d7b28c36e38b))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.6.1 to 10.9.0 ([#1228](https://github.com/jayree/sfdx-plugin-manifest/issues/1228)) ([e221886](https://github.com/jayree/sfdx-plugin-manifest/commit/e221886b35f26a2aec22e9394bbed405aeff871a))
  * variants instrumentation ([#1272](https://github.com/forcedotcom/source-deploy-retrieve/issues/1272)) ([1261096](https://github.com/forcedotcom/source-deploy-retrieve/commit/12610965bae0eed81e65f1fc81afffbddda7b024))
  * add AffinityScoreDefinition metadatatype ([#1267](https://github.com/forcedotcom/source-deploy-retrieve/issues/1267)) ([18ff186](https://github.com/forcedotcom/source-deploy-retrieve/commit/18ff186c48bc75619e4999fa4a67bb8566d368a5))
  * absolute paths for string replacements for out-of-project ([#1239](https://github.com/forcedotcom/source-deploy-retrieve/issues/1239)) ([0b3e75f](https://github.com/forcedotcom/source-deploy-retrieve/commit/0b3e75fcf4a9a689666672d917a88d889ca82961))
  * **deps:** bump fast-xml-parser from 4.3.5 to 4.3.6 ([#1258](https://github.com/forcedotcom/source-deploy-retrieve/issues/1258)) ([7c17d45](https://github.com/forcedotcom/source-deploy-retrieve/commit/7c17d4546b25c91cd0e0818715727151c85a0cb1))
  * throw on bad presets ([#1266](https://github.com/forcedotcom/source-deploy-retrieve/issues/1266)) ([0385629](https://github.com/forcedotcom/source-deploy-retrieve/commit/03856296edf3d36eeaa83350fcf95386469984ed))
  * suffix mismatch ([#1270](https://github.com/forcedotcom/source-deploy-retrieve/issues/1270)) ([15b1ec1](https://github.com/forcedotcom/source-deploy-retrieve/commit/15b1ec10ab639977a35c2c82b3055a6bc73c74d2))
* **deps:** bump isomorphic-git from 1.25.6 to 1.25.7 ([#1226](https://github.com/jayree/sfdx-plugin-manifest/issues/1226)) ([0427f7a](https://github.com/jayree/sfdx-plugin-manifest/commit/0427f7aea6ac0bc8381902d9ee561cc574e315b9))
  * handle no-refs response from git-upload-pack for git > 2.41.0 ([#1862](https://github.com/isomorphic-git/isomorphic-git/issues/1862)) ([112eb7a](https://github.com/isomorphic-git/isomorphic-git/commit/112eb7aae18a36b78eed42c77a143b581de59c5b))



## [3.1.61](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.60...v3.1.61) (2024-03-30)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 7.1.16 to 8.0.2 ([#1222](https://github.com/jayree/sfdx-plugin-manifest/issues/1222)) ([b8e2696](https://github.com/jayree/sfdx-plugin-manifest/commit/b8e2696df8184e5c31d45a61b442cd6640ee1639))
  * **deps:** bump @oclif/core from 3.23.0 to 3.26.0 ([09ac64c](https://github.com/salesforcecli/sf-plugins-core/commit/09ac64c6831207a83bd871f5b6602e7e7349ccff))
  * **deps:** bump @salesforce/core from 6.7.0 to 6.7.3 ([e09fc6a](https://github.com/salesforcecli/sf-plugins-core/commit/e09fc6a3cb01dba035c56bc126d9f31d99d94cc7))
  * feat!: add flags-dir base flag (#519) ([c8fd443](https://github.com/salesforcecli/sf-plugins-core/commit/c8fd44358a2ab39d49f8eb4f90f1631708179719)), closes [#519](https://github.com/salesforcecli/sf-plugins-core/issues/519)
  * SfCommand.baseFlags may cause compilation errors



## [3.1.60](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.59...v3.1.60) (2024-03-29)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.7.1 to 6.7.3 ([#1215](https://github.com/jayree/sfdx-plugin-manifest/issues/1215)) ([bc53c7a](https://github.com/jayree/sfdx-plugin-manifest/commit/bc53c7aa4fa736377e0132ba069293e2a722c8de))
  * **auth-server:** handle preflight requests ([#1040](https://github.com/forcedotcom/sfdx-core/issues/1040)) ([7a109d9](https://github.com/forcedotcom/sfdx-core/commit/7a109d9deb05fb583578b9e2e7dfb2f62aca3673))
  * updating CN Edition test references ([46ed37e](https://github.com/forcedotcom/sfdx-core/commit/46ed37eced4cf300ffab1aa967317149b644fc52))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.5.4 to 10.6.1 ([#1220](https://github.com/jayree/sfdx-plugin-manifest/issues/1220)) ([8137e8a](https://github.com/jayree/sfdx-plugin-manifest/commit/8137e8a8a4b65f5628c48ed824a25eadffd6a18d))
  * registryCustomizations ([#1217](https://github.com/forcedotcom/source-deploy-retrieve/issues/1217)) ([eaa37b2](https://github.com/forcedotcom/source-deploy-retrieve/commit/eaa37b2046f172b3f5183d516aa303975b9358ba))
  * **deps:** bump @salesforce/core from 6.7.1 to 6.7.3 ([#1264](https://github.com/forcedotcom/source-deploy-retrieve/issues/1264)) ([12079ae](https://github.com/forcedotcom/source-deploy-retrieve/commit/12079aef75b59413e05935b4e3bea382774da04c))
  * allow the same SC in delete and deploy manifests ([#1261](https://github.com/forcedotcom/source-deploy-retrieve/issues/1261)) ([d4c7f53](https://github.com/forcedotcom/source-deploy-retrieve/commit/d4c7f535ea7ed9f72cdc85d20cbbae5a3af12b78))
  * non-zip conversions return empty arrays for converted and deleted ([#1265](https://github.com/forcedotcom/source-deploy-retrieve/issues/1265)) ([06cc230](https://github.com/forcedotcom/source-deploy-retrieve/commit/06cc23016695f0c39df9b1699aea0583a0acbaaa))



## [3.1.59](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.58...v3.1.59) (2024-03-22)


### Bug Fixes

* **deps:** bump @oclif/core from 3.25.1 to 3.25.3 ([#1208](https://github.com/jayree/sfdx-plugin-manifest/issues/1208)) ([3c128f0](https://github.com/jayree/sfdx-plugin-manifest/commit/3c128f0c9c2c45f91dad025a0f9152f2b94d2dd6))
  * allow .tsx and .jsx help class files ([#1016](https://github.com/oclif/core/issues/1016)) ([0b7385f](https://github.com/oclif/core/commit/0b7385f4938368aa18110f1f79273d6476eb0ed7))
  * show options when required flag or arg is not given a value ([#1017](https://github.com/oclif/core/issues/1017)) ([003ad6f](https://github.com/oclif/core/commit/003ad6fc2d28a53db3335237de02aa244cb9cbec))
* **deps:** bump @salesforce/sf-plugins-core from 7.1.15 to 7.1.16 ([#1207](https://github.com/jayree/sfdx-plugin-manifest/issues/1207)) ([6f9dc06](https://github.com/jayree/sfdx-plugin-manifest/commit/6f9dc061149ae5815488930fce7d607feaa96643))
  * set defaultHelp on duration flag ([85a502a](https://github.com/salesforcecli/sf-plugins-core/commit/85a502af1494dc21f7c119be384ba573f4099c9c))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.5.2 to 10.5.4 ([#1209](https://github.com/jayree/sfdx-plugin-manifest/issues/1209)) ([0daddf7](https://github.com/jayree/sfdx-plugin-manifest/commit/0daddf7790ce34d443a7e955629e23bdf4bf1d94))
  * handle string replacements for individual custom labels ([#1257](https://github.com/forcedotcom/source-deploy-retrieve/issues/1257)) ([70571e8](https://github.com/forcedotcom/source-deploy-retrieve/commit/70571e8d43b6395b86dc31ad0103859536f554f5))
  * refactor for better typing and readability ([#1262](https://github.com/forcedotcom/source-deploy-retrieve/issues/1262)) ([8d89dbc](https://github.com/forcedotcom/source-deploy-retrieve/commit/8d89dbc9d925f4be5cf6ff71020293eba538450f))
* **deps:** bump fast-xml-parser from 4.3.5 to 4.3.6 ([#1211](https://github.com/jayree/sfdx-plugin-manifest/issues/1211)) ([246534e](https://github.com/jayree/sfdx-plugin-manifest/commit/246534e7ac5a45faa0880d221ec86ca92bdcc9a8))
  *   Add support for parsing HTML numeric entities ([#645](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/645)) (By [Jonas Schade](https://github.com/DerZade) )



## [3.1.58](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.57...v3.1.58) (2024-03-15)


### Bug Fixes

* **deps:** bump @oclif/core from 3.23.0 to 3.25.1 ([#1201](https://github.com/jayree/sfdx-plugin-manifest/issues/1201)) ([993693d](https://github.com/jayree/sfdx-plugin-manifest/commit/993693d1052a09ba511464a252d5f1431c130189))
  * print ellipsis on arg if static is false ([7a71524](https://github.com/oclif/core/commit/7a71524c88906d2fbbfd7ede8dd16175560c9461))
  * show truncated help on some errors ([#1004](https://github.com/oclif/core/issues/1004)) ([7133a97](https://github.com/oclif/core/commit/7133a9725c1308e6b203d7e6fc192f529a9f48d1))
  * use correct prop name ([a509fa4](https://github.com/oclif/core/commit/a509fa4f999511f767c3eb0afb1f37476da64213))
  * remove configured id from usage override ([#1012](https://github.com/oclif/core/issues/1012)) ([a8efedd](https://github.com/oclif/core/commit/a8efedde818f0e62577c39c470c7419cc25de255))
  * ensure string is passed to process.emitWarning ([#1015](https://github.com/oclif/core/issues/1015)) ([47081db](https://github.com/oclif/core/commit/47081db8dedacc2f553d53cd157f1db8cbd9ad2e))
* **deps:** bump @salesforce/core from 6.7.0 to 6.7.1 ([#1203](https://github.com/jayree/sfdx-plugin-manifest/issues/1203)) ([2203483](https://github.com/jayree/sfdx-plugin-manifest/commit/2203483eb4506a8e50ac0bd96d3e98606f15d693))
  * re-enable code challenge support ([#1035](https://github.com/forcedotcom/sfdx-core/issues/1035)) ([5786688](https://github.com/forcedotcom/sfdx-core/commit/5786688ac47fae008d31ca04f058efb932de88f7))
* **deps:** bump @salesforce/sf-plugins-core from 7.1.14 to 7.1.15 ([#1204](https://github.com/jayree/sfdx-plugin-manifest/issues/1204)) ([5b0284c](https://github.com/jayree/sfdx-plugin-manifest/commit/5b0284c0fa07e5e12359ab943bcf189a4d128efc))
  * **deps:** bump @oclif/core from 3.19.6 to 3.23.0 ([1d8370a](https://github.com/salesforcecli/sf-plugins-core/commit/1d8370a9c9c2ef9b45aba38b8bea8d34fca1a7f9))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.5.1 to 10.5.2 ([#1199](https://github.com/jayree/sfdx-plugin-manifest/issues/1199)) ([bc384f0](https://github.com/jayree/sfdx-plugin-manifest/commit/bc384f0356675caf98de300d466bce66a94acc9d))
  * metadataConverter writes zip to dir and works outside of project ([#1252](https://github.com/forcedotcom/source-deploy-retrieve/issues/1252)) ([d947fc6](https://github.com/forcedotcom/source-deploy-retrieve/commit/d947fc6c1e500f3688b8f0cf3a49e56da660afa0))



## [3.1.57](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.56...v3.1.57) (2024-03-08)


### Bug Fixes

* **deps:** bump @oclif/core from 3.20.0 to 3.23.0 ([#1193](https://github.com/jayree/sfdx-plugin-manifest/issues/1193)) ([f0ff7ad](https://github.com/jayree/sfdx-plugin-manifest/commit/f0ff7addc831ab64190cf6c190f0403e63986fc1))
  * allow pjson to be provided to Config ([57fec8c](https://github.com/oclif/core/commit/57fec8c668d9bc5d7657b43b6fe8ca2012bc6cb9))
  * bundle friendly ([d0aa430](https://github.com/oclif/core/commit/d0aa4305a761298d328a03af8467a9f2307b0afc))
  * add import strategy for command discovery ([2ca6815](https://github.com/oclif/core/commit/2ca68153f5cf8334fa6f6d207d6d3e66d0e807b9))
  * add new strategy for single command CLIs ([994bd0a](https://github.com/oclif/core/commit/994bd0aeb9ba3a7ff950bd791de170f45e41401c))
  * support plugins with wildcards ([966db94](https://github.com/oclif/core/commit/966db94f6f6e82630b2bf7eadf1d277ee0aa79c0))
  * deprecate ux module ([#1000](https://github.com/oclif/core/issues/1000)) ([503c7ae](https://github.com/oclif/core/commit/503c7ae39aa1e42cebf79bdd98c05d85c3721309))
  * add strategies for command discovery ([#945](https://github.com/oclif/core/issues/945)) ([eaf5a86](https://github.com/oclif/core/commit/eaf5a8692c85d37b1c1728230a851151a895704f))
  * make dir optional for execute ([394cbc6](https://github.com/oclif/core/commit/394cbc6643bee8ebcc2abe3ddab5969558c12719))
  * only register command ids if they have valid cmd ([488d4e2](https://github.com/oclif/core/commit/488d4e2409213c8ff650248c093fd8967db7227a))
  * update perf marker ([0073a78](https://github.com/oclif/core/commit/0073a78bffa125a401a44de08c5d78a1b4969504))
  * add missing files ([e142331](https://github.com/oclif/core/commit/e14233104df808cb30ded795d126afd83853b949))
  * explicit aliases ([2d1e018](https://github.com/oclif/core/commit/2d1e018a44303a19d692016f4bb182afcad204b0))
  * improve module load error handling ([#996](https://github.com/oclif/core/issues/996)) ([5cec2b2](https://github.com/oclif/core/commit/5cec2b20e637c536d2bbeefc1c6119676f65cfad))
  * allow arg to be empty string ([629d482](https://github.com/oclif/core/commit/629d482d0059486c78054a66983a3a228ece7993))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.5.0 to 10.5.1 ([#1190](https://github.com/jayree/sfdx-plugin-manifest/issues/1190)) ([b422cd3](https://github.com/jayree/sfdx-plugin-manifest/commit/b422cd312861f091f0e82486bde412044ec2e957))
  * **deps:** bump @salesforce/core from 6.5.5 to 6.7.0 ([#1250](https://github.com/forcedotcom/source-deploy-retrieve/issues/1250)) ([f36ce41](https://github.com/forcedotcom/source-deploy-retrieve/commit/f36ce416eeda7d5b3587d1e2ca3a54b21f22690b))



## [3.1.56](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.55...v3.1.56) (2024-03-01)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.1.9 to 1.1.10 ([#1184](https://github.com/jayree/sfdx-plugin-manifest/issues/1184)) ([91893b1](https://github.com/jayree/sfdx-plugin-manifest/commit/91893b1df0ae6b54825685307b690fb8cb5a1e94))
  * **deps:** bump marked from 11.1.0 to 11.1.1 ([#281](https://github.com/jayree/changelog/issues/281)) ([470e5a4](https://github.com/jayree/changelog/commit/470e5a4436ec5f4d4785a461dc3273333ceb00d4))
  * **deps:** bump marked from 11.1.1 to 11.2.0 ([#312](https://github.com/jayree/changelog/issues/312)) ([d39813f](https://github.com/jayree/changelog/commit/d39813f0d024617e4e3bbb49203d4f39a86e9918))
  * **deps:** bump marked from 11.2.0 to 12.0.0 ([#337](https://github.com/jayree/changelog/issues/337)) ([310f3b3](https://github.com/jayree/changelog/commit/310f3b3a9bad537511d8c106aa9ab970a7c1c0c3))
  * **deps:** bump marked-terminal from 6.2.0 to 7.0.0 ([#325](https://github.com/jayree/changelog/issues/325)) ([4abb2c4](https://github.com/jayree/changelog/commit/4abb2c4e3b054c50f41503cbad22b370f09ed8e2))
* **deps:** bump @salesforce/sf-plugins-core from 7.1.11 to 7.1.14 ([#1177](https://github.com/jayree/sfdx-plugin-manifest/issues/1177)) ([684312f](https://github.com/jayree/sfdx-plugin-manifest/commit/684312fd70cae4b7d58f879fd7d70b78c484e82a))
  * **deps:** bump @oclif/core from 3.19.2 to 3.19.6 ([2a134d1](https://github.com/salesforcecli/sf-plugins-core/commit/2a134d18ce18f96badf14dba042b2a1010ad843d))
  * **deps:** bump @salesforce/core from 6.5.4 to 6.5.6 ([655048a](https://github.com/salesforcecli/sf-plugins-core/commit/655048aa7000a520307fc7ac826bdabe8c242d38))
  * bump core to 6.6.0 ([58d2760](https://github.com/salesforcecli/sf-plugins-core/commit/58d2760481139a10b6b83e18c4fa9b42c8a8dcd5))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.4.0 to 10.5.0 ([#1176](https://github.com/jayree/sfdx-plugin-manifest/issues/1176)) ([44516ad](https://github.com/jayree/sfdx-plugin-manifest/commit/44516adce3f3b9c4759f9dc73442934e15547d34))
  *  add EnablementProgramDefiniton ([#1243](https://github.com/forcedotcom/source-deploy-retrieve/issues/1243)) ([1bf5c33](https://github.com/forcedotcom/source-deploy-retrieve/commit/1bf5c33a69866dea0a5ee424ad69d1f542b1b4be))
  * **deps:** bump fast-xml-parser from 4.3.4 to 4.3.5 ([#1244](https://github.com/forcedotcom/source-deploy-retrieve/issues/1244)) ([2484b4f](https://github.com/forcedotcom/source-deploy-retrieve/commit/2484b4f8f49ce273ecd9215f9000083a04325605))
  * **deps:** bump @salesforce/core from 6.5.3 to 6.5.5 ([#1245](https://github.com/forcedotcom/source-deploy-retrieve/issues/1245)) ([3f44568](https://github.com/forcedotcom/source-deploy-retrieve/commit/3f44568e85df74b84a665a534bac8c40bd8bcda0))



## [3.1.55](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.54...v3.1.55) (2024-02-23)


### Bug Fixes

* **deps:** bump @oclif/core from 3.19.2 to 3.19.5 ([#1170](https://github.com/jayree/sfdx-plugin-manifest/issues/1170)) ([c785dea](https://github.com/jayree/sfdx-plugin-manifest/commit/c785deabe56dd64f6d8cfd2cec8158b3af7e472f))
  * bundle friendly ([d0aa430](https://github.com/oclif/core/commit/d0aa4305a761298d328a03af8467a9f2307b0afc))
  * add import strategy for command discovery ([2ca6815](https://github.com/oclif/core/commit/2ca68153f5cf8334fa6f6d207d6d3e66d0e807b9))
  * add new strategy for single command CLIs ([994bd0a](https://github.com/oclif/core/commit/994bd0aeb9ba3a7ff950bd791de170f45e41401c))
  * **deps:** bump ip from 2.0.0 to 2.0.1 ([c2dcb43](https://github.com/oclif/core/commit/c2dcb4371a0468367677f0b575aad067e75c5136))
  * clear timeout when prompt times out ([#961](https://github.com/oclif/core/issues/961)) ([f5c698a](https://github.com/oclif/core/commit/f5c698af081d171f246fefc0d1509e4dd84d7e3a))
  * update perf marker ([0073a78](https://github.com/oclif/core/commit/0073a78bffa125a401a44de08c5d78a1b4969504))
  * allow long text in ux.prompt ([7d521b2](https://github.com/oclif/core/commit/7d521b2350e488bf5c1570f8f82bf7a582eea0d8))
  * update perf marker ([0073a78](https://github.com/oclif/core/commit/0073a78bffa125a401a44de08c5d78a1b4969504))
  * add missing files ([e142331](https://github.com/oclif/core/commit/e14233104df808cb30ded795d126afd83853b949))
  * explicit aliases ([2d1e018](https://github.com/oclif/core/commit/2d1e018a44303a19d692016f4bb182afcad204b0))
  * only set timeout for TTY ([8a97f20](https://github.com/oclif/core/commit/8a97f2087d07290474d9bf224057322ae2abe4bc))
* **deps:** bump @salesforce/core from 6.5.3 to 6.5.5 ([#1166](https://github.com/jayree/sfdx-plugin-manifest/issues/1166)) ([e9828e0](https://github.com/jayree/sfdx-plugin-manifest/commit/e9828e0417b4ffb1312c2e69dce41fb452625eb8))
  * **deps:** bump semver and @types/semver ([a868c32](https://github.com/forcedotcom/sfdx-core/commit/a868c3221038e6d925c481da803395e8285a5a6c))
  * **deps:** bump pino from 8.18.0 to 8.19.0 ([ff148e1](https://github.com/forcedotcom/sfdx-core/commit/ff148e118db7d5a144f0dc6e92239cbd8a39ca35))
* **deps:** bump @salesforce/sf-plugins-core from 7.1.9 to 7.1.11 ([#1171](https://github.com/jayree/sfdx-plugin-manifest/issues/1171)) ([bfdf4a6](https://github.com/jayree/sfdx-plugin-manifest/commit/bfdf4a644e55de2fdec9c283bc2ae012a5328908))
  * **deps:** bump @salesforce/core from 6.5.2 to 6.5.4 ([583997d](https://github.com/salesforcecli/sf-plugins-core/commit/583997d0ac117fefee276fd5792b49fe9aa7bb0c))
  * **deps:** bump @oclif/core from 3.19.1 to 3.19.2 ([2b624c6](https://github.com/salesforcecli/sf-plugins-core/commit/2b624c664315647934574af3592987b7836f3d13))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.3.9 to 10.4.0 ([#1172](https://github.com/jayree/sfdx-plugin-manifest/issues/1172)) ([0fd7e47](https://github.com/jayree/sfdx-plugin-manifest/commit/0fd7e47380992538a2eb37715e9546148c3063a0))
  * OauthTokenExchangeHandler, ActionableEventOrchDef, ActionableEventTypeDef, OmniExtTrackingDef ([#1241](https://github.com/forcedotcom/source-deploy-retrieve/issues/1241)) ([1423b76](https://github.com/forcedotcom/source-deploy-retrieve/commit/1423b7645e09f6983ca6449da1da3c5c42eb7d01))
  * **deps:** bump proxy-agent from 6.3.1 to 6.4.0 ([#1238](https://github.com/forcedotcom/source-deploy-retrieve/issues/1238)) ([819f4ce](https://github.com/forcedotcom/source-deploy-retrieve/commit/819f4ce6557438e86e9b3cd82d60e4308497d6a6))
* **deps:** bump isomorphic-git from 1.25.4 to 1.25.6 ([#1168](https://github.com/jayree/sfdx-plugin-manifest/issues/1168)) ([76f0498](https://github.com/jayree/sfdx-plugin-manifest/commit/76f04982b030ea16f887c8849618b45c2eb82dd5))
  * close the test compression stream ([#1865](https://github.com/isomorphic-git/isomorphic-git/issues/1865)) ([79a38e0](https://github.com/isomorphic-git/isomorphic-git/commit/79a38e017653a4dfe3b93e390bf3ffa73db42e82))
  * Add codespell: workflow, config and fix typos it finds ([#1843](https://github.com/isomorphic-git/isomorphic-git/issues/1843)) ([6170171](https://github.com/isomorphic-git/isomorphic-git/commit/617017108349c43b26a4c7d8a2331b83ca3c0f45))



## [3.1.54](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.53...v3.1.54) (2024-02-21)


### Bug Fixes

* **deps:** bump ip from 1.1.8 to 1.1.9 ([#1165](https://github.com/jayree/sfdx-plugin-manifest/issues/1165)) ([3bd0c16](https://github.com/jayree/sfdx-plugin-manifest/commit/3bd0c165719c5445864e7c52b34b6862f76f0107))



## [3.1.53](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.52...v3.1.53) (2024-02-16)


### Bug Fixes

* **deps:** bump @oclif/core from 3.19.1 to 3.19.2 ([#1159](https://github.com/jayree/sfdx-plugin-manifest/issues/1159)) ([7268795](https://github.com/jayree/sfdx-plugin-manifest/commit/7268795d1574851617bfbc13d37e0604d70ea188))
  * add import strategy for command discovery ([2ca6815](https://github.com/oclif/core/commit/2ca68153f5cf8334fa6f6d207d6d3e66d0e807b9))
  * add new strategy for single command CLIs ([994bd0a](https://github.com/oclif/core/commit/994bd0aeb9ba3a7ff950bd791de170f45e41401c))
  * bundle friendly ([d0aa430](https://github.com/oclif/core/commit/d0aa4305a761298d328a03af8467a9f2307b0afc))
  * allow long text in ux.prompt ([7d521b2](https://github.com/oclif/core/commit/7d521b2350e488bf5c1570f8f82bf7a582eea0d8))
  * add missing files ([e142331](https://github.com/oclif/core/commit/e14233104df808cb30ded795d126afd83853b949))
  * explicit aliases ([2d1e018](https://github.com/oclif/core/commit/2d1e018a44303a19d692016f4bb182afcad204b0))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.3.7 to 10.3.9 ([#1157](https://github.com/jayree/sfdx-plugin-manifest/issues/1157)) ([c6e38b4](https://github.com/jayree/sfdx-plugin-manifest/commit/c6e38b495af206b1b931a03b1941df18e60ad216))
  * defend against bad mdapi responses ([#1236](https://github.com/forcedotcom/source-deploy-retrieve/issues/1236)) ([d35911d](https://github.com/forcedotcom/source-deploy-retrieve/commit/d35911dda97c552f167c9ab7b3b9e818f7f4085b))
* **deps:** bump isomorphic-git from 1.25.3 to 1.25.4 ([#1163](https://github.com/jayree/sfdx-plugin-manifest/issues/1163)) ([e7f06bf](https://github.com/jayree/sfdx-plugin-manifest/commit/e7f06bf5dec9d5162b7edd2555701be88f366625))
  * `deflate` must clean up dangling resources ([#1864](https://github.com/isomorphic-git/isomorphic-git/issues/1864)) ([45bc531](https://github.com/isomorphic-git/isomorphic-git/commit/45bc531247cf4108cc4abb7b5d317b25311cdee4))



## [3.1.52](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.51...v3.1.52) (2024-02-09)


### Bug Fixes

* **deps:** bump @oclif/core from 3.18.2 to 3.19.1 ([#1152](https://github.com/jayree/sfdx-plugin-manifest/issues/1152)) ([ea9043c](https://github.com/jayree/sfdx-plugin-manifest/commit/ea9043c0334c91c8022e286b08a79c95d1a20f1d))
  * allow theme file to be configurable ([ab502b4](https://github.com/oclif/core/commit/ab502b4e151d854dacd6025fb1dd27bc94c2f154))
  * dont indent when no shor char ([03c597a](https://github.com/oclif/core/commit/03c597a851442be8785401680b89af295ed95e52))
  * merge default and user theme ([3798f4c](https://github.com/oclif/core/commit/3798f4cc4ec6165917b61c009ad7a044dc556b7a))
  * prefer user theme ([5eaed66](https://github.com/oclif/core/commit/5eaed66ead363e29c324ce171ef6ebe01e694ad9))
  * return undefined if no theme ([3cb3373](https://github.com/oclif/core/commit/3cb33734ff0a69e3d24f129ff210e8e52139002d))
  * **parser:** cache stdin value in global scope ([#935](https://github.com/oclif/core/issues/935)) ([c8bf886](https://github.com/oclif/core/commit/c8bf886c570ab4dc3b8a139be4a716d4e6a053af))
* **deps:** bump @salesforce/core from 6.5.1 to 6.5.3 ([#1151](https://github.com/jayree/sfdx-plugin-manifest/issues/1151)) ([d2252d7](https://github.com/jayree/sfdx-plugin-manifest/commit/d2252d728504419e426fa77978a5187d006108db))
  * remove unused env/config ([1c5bc73](https://github.com/forcedotcom/sfdx-core/commit/1c5bc739e3a930847e6e9f31e7e25cfc5f357909))
  * **deps:** bump pino from 8.17.2 to 8.18.0 ([5485a4d](https://github.com/forcedotcom/sfdx-core/commit/5485a4d72ecba6796165d35900c23d989a2ce6b8))
* **deps:** bump @salesforce/sf-plugins-core from 7.1.4 to 7.1.9 ([#1153](https://github.com/jayree/sfdx-plugin-manifest/issues/1153)) ([fb7fbb3](https://github.com/jayree/sfdx-plugin-manifest/commit/fb7fbb3977055cd2f7bfd635d8cec20773462801))
  * **deps:** bump @salesforce/core from 6.5.0 to 6.5.2 ([bcaad18](https://github.com/salesforcecli/sf-plugins-core/commit/bcaad1861656728f5d08a05e5889f375b339f6f6))
  * **deps:** bump @oclif/core from 3.18.1 to 3.18.2 ([3d66c60](https://github.com/salesforcecli/sf-plugins-core/commit/3d66c6063cb70c1e90675eb2ebd5a724e251d713))
  * bump oclif/core ([#497](https://github.com/salesforcecli/sf-plugins-core/issues/497)) ([ebba3ac](https://github.com/salesforcecli/sf-plugins-core/commit/ebba3ac983a3b3e9de78a39aa6355f723a935bd5)), closes [/github.com/oclif/core/blob/main/CHANGELOG.md#3191-2024-02-06](https://github.com//github.com/oclif/core/blob/main/CHANGELOG.md/issues/3191-2024-02-06)
  * **deps:** bump @inquirer/password from 1.1.14 to 1.1.16 ([5700f4c](https://github.com/salesforcecli/sf-plugins-core/commit/5700f4ce1dd1f6f459325d1277be154cb8a8279c))
  * **deps:** bump @inquirer/confirm from 2.0.15 to 2.0.17 ([fcbb1c1](https://github.com/salesforcecli/sf-plugins-core/commit/fcbb1c1c750b9387acc89cab74190285647e4b14))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.3.1 to 10.3.7 ([#1150](https://github.com/jayree/sfdx-plugin-manifest/issues/1150)) ([7348043](https://github.com/jayree/sfdx-plugin-manifest/commit/73480434cba5c84db4a95864284225954f152a1c))
  * decompose by any folder name ([#1233](https://github.com/forcedotcom/source-deploy-retrieve/issues/1233)) ([98901dd](https://github.com/forcedotcom/source-deploy-retrieve/commit/98901ddeac1d93d4093f4e9050a492bd8da6c029))
  * deployment of ESVersion,DMVersion ([#1160](https://github.com/forcedotcom/source-deploy-retrieve/issues/1160)) ([51007ae](https://github.com/forcedotcom/source-deploy-retrieve/commit/51007aef63c4d7422e3f1a271072c31bef1c88b5))
  * revert ESVersion,DMVersion ([#1160](https://github.com/forcedotcom/source-deploy-retrieve/issues/1160))" ([#1230](https://github.com/forcedotcom/source-deploy-retrieve/issues/1230)) ([0660e43](https://github.com/forcedotcom/source-deploy-retrieve/commit/0660e4316a1d2e606eeec9e4a446780875f9a99c))
  * **deps:** bump ignore from 5.3.0 to 5.3.1 ([#1228](https://github.com/forcedotcom/source-deploy-retrieve/issues/1228)) ([8d9f6e1](https://github.com/forcedotcom/source-deploy-retrieve/commit/8d9f6e1b404efc336761eb0f7b7ff53ca61ae8e9))
  * recompose decomposed xml using xmlElementName where it exists ([#1234](https://github.com/forcedotcom/source-deploy-retrieve/issues/1234)) ([4cf89e1](https://github.com/forcedotcom/source-deploy-retrieve/commit/4cf89e1f62a001d8006f165c014bfe7857f4bde0))
  * **deps:** bump fast-xml-parser from 4.3.2 to 4.3.4 ([#1227](https://github.com/forcedotcom/source-deploy-retrieve/issues/1227)) ([02554d5](https://github.com/forcedotcom/source-deploy-retrieve/commit/02554d564a4a1ed9cebfa194afa60da71f1573f1))



## [3.1.51](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.50...v3.1.51) (2024-02-02)


### Bug Fixes

* **deps:** bump @oclif/core from 3.18.1 to 3.18.2 ([#1146](https://github.com/jayree/sfdx-plugin-manifest/issues/1146)) ([19ef9f0](https://github.com/jayree/sfdx-plugin-manifest/commit/19ef9f0979819fec3678fc88efb67d1c8a6ef26b))
  * update keywords ([#933](https://github.com/oclif/core/issues/933)) ([a733b58](https://github.com/oclif/core/commit/a733b5866933a2df489678d64d6e0ad037241756))
* **deps:** bump @salesforce/source-deploy-retrieve ([#1147](https://github.com/jayree/sfdx-plugin-manifest/issues/1147)) ([e9630d5](https://github.com/jayree/sfdx-plugin-manifest/commit/e9630d50d2de5b4aa965b89321e2f18e43609972))
  * adding gen ai prompt template support ([ca3b440](https://github.com/forcedotcom/source-deploy-retrieve/commit/ca3b440352d006e5e69269597612e944fb0a9c9c))
  * **deps:** bump @salesforce/core from 6.4.7 to 6.5.1 ([#1222](https://github.com/forcedotcom/source-deploy-retrieve/issues/1222)) ([989b429](https://github.com/forcedotcom/source-deploy-retrieve/commit/989b429f2833141722f3ce259dd46875cb291e57))
  * override forceignore defaults ([#1224](https://github.com/forcedotcom/source-deploy-retrieve/issues/1224)) ([954097b](https://github.com/forcedotcom/source-deploy-retrieve/commit/954097b521e503e32973e0ab5396461e39453612))
* **deps:** bump fast-xml-parser from 4.3.3 to 4.3.4 ([#1145](https://github.com/jayree/sfdx-plugin-manifest/issues/1145)) ([647129a](https://github.com/jayree/sfdx-plugin-manifest/commit/647129a1fd3789bf41ae2fea91d8ea9216add0ac))
  *   fix: Don't escape entities in CDATA sections ([#633](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/633)) (By [wackbyte](https://github.com/wackbyte))



## [3.1.50](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.49...v3.1.50) (2024-01-29)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 5.0.13 to 7.1.4 ([#1143](https://github.com/jayree/sfdx-plugin-manifest/issues/1143)) ([12f9544](https://github.com/jayree/sfdx-plugin-manifest/commit/12f95447fa922a33906b432287a1fb5d90a8982c))
  * oclif error code handling ([61582b5](https://github.com/salesforcecli/sf-plugins-core/commit/61582b5612204eafc3fa75b23ad4190a22f40ee0))
  * bump to latest core lib ([74241bf](https://github.com/salesforcecli/sf-plugins-core/commit/74241bf1fdbeaf7b23fc03e716135cf6a4561400))
  * bump version of core to 6.5.0 ([1127b33](https://github.com/salesforcecli/sf-plugins-core/commit/1127b333decc35ee71e165e5d6f22d99e77f2610))
  * **deps:** bump @oclif/core from 3.16.0 to 3.18.1 ([4eb6d1e](https://github.com/salesforcecli/sf-plugins-core/commit/4eb6d1e349ab8bf39927fd6fedde1f918f981e31))
  * **deps:** bump @salesforce/core from 6.4.6 to 6.4.7 ([9e92dce](https://github.com/salesforcecli/sf-plugins-core/commit/9e92dceae70ca37ae30ed0f182cb97cf70513894))
  * feat!: use current inquirer ([9a89ae7](https://github.com/salesforcecli/sf-plugins-core/commit/9a89ae761661599d055c830066c959d171e6921d))
  * ESM-only
  * removes cross-cloud hooks (deployer, deauthorizer, etc)
  * removes Prompter module
  * remove option to barrel-import from Ux
  * feat!: use current inquirer (#479) ([77e33ab](https://github.com/salesforcecli/sf-plugins-core/commit/77e33ab1a0a88389895f882653036ace4d20db80)), closes [#479](https://github.com/salesforcecli/sf-plugins-core/issues/479)
  * ESM-only
  * removes cross-cloud hooks (deployer, deauthorizer, etc)
  * removes Prompter module
  * remove option to barrel-import from Ux
  * refactor: changes from live code review with Mike
  * chore: bump oclif/core
  * refactor: handing process error from QA
  * refactor: rename prompt stub for consistency
  * docs: prompts
  * chore: correct chalk types for esm/v5
  * chore(release): 5.0.14-dev.0 [skip ci]
  * refactor: move prompts to ux and export
  * test: add plugin-settings for xnuts
  * chore(release): 5.0.14-dev.1 [skip ci]
  * refactor: restore exported namespace merge
  * chore(release): 5.0.14-dev.2 [skip ci]
  * docs: migration doc
  * docs: pr feedback
  * chore: set major version



## [3.1.49](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.48...v3.1.49) (2024-01-26)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.4.7 to 6.5.1 ([#1140](https://github.com/jayree/sfdx-plugin-manifest/issues/1140)) ([f9ace4e](https://github.com/jayree/sfdx-plugin-manifest/commit/f9ace4eb95eec3273149bbda0f824af8f7d3d601))
  * **scratch:** add `org-capitalize-record-types` ([725bf67](https://github.com/forcedotcom/sfdx-core/commit/725bf67bf0c7b4ba274644581005ed921862da09))
  * **scratch:** add `org-capitalize-record-types` ([725bf67](https://github.com/forcedotcom/sfdx-core/commit/725bf67bf0c7b4ba274644581005ed921862da09))
  * emit warning if config var is unset ([fc32218](https://github.com/forcedotcom/sfdx-core/commit/fc3221886ed47d83999de102e7d76e82a29c0c0c))
  * properly handle undefined ([94fe825](https://github.com/forcedotcom/sfdx-core/commit/94fe825c8e4772bce6ed97f3ab6842e5011f7dd2))
  * correct typings for configStore `get` ([4dad8c7](https://github.com/forcedotcom/sfdx-core/commit/4dad8c75e38252d2ecafe1a4349cc5b0d19d68ac))
* **deps:** bump @salesforce/source-deploy-retrieve ([#1141](https://github.com/jayree/sfdx-plugin-manifest/issues/1141)) ([b320f4f](https://github.com/jayree/sfdx-plugin-manifest/commit/b320f4f894b711cafd389a8252a8ca63ccb2b1a6))
  * use appexchange org for last resort api version ([#1219](https://github.com/forcedotcom/source-deploy-retrieve/issues/1219)) ([c9f15b2](https://github.com/forcedotcom/source-deploy-retrieve/commit/c9f15b213af54577a3b09c762b89029cb515e463))
  * metadataRegistry entries for IdentityVerificationProcDev were incorrect. fixed ([#1221](https://github.com/forcedotcom/source-deploy-retrieve/issues/1221)) ([4acf942](https://github.com/forcedotcom/source-deploy-retrieve/commit/4acf94294be7a403c20d3231cb04b8a4153c8214))



## [3.1.48](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.47...v3.1.48) (2024-01-19)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([#1129](https://github.com/jayree/sfdx-plugin-manifest/issues/1129)) ([c4dd417](https://github.com/jayree/sfdx-plugin-manifest/commit/c4dd417eb1bb70306933ff5ac563044850837756))
  * **deps:** bump @salesforce/core from 6.4.4 to 6.4.7 ([#1212](https://github.com/forcedotcom/source-deploy-retrieve/issues/1212)) ([10107d1](https://github.com/forcedotcom/source-deploy-retrieve/commit/10107d15fe192e9294c6cb66c87358c801279b60))
  * add ExtlClntAppNotificationSettings to registry ([#1211](https://github.com/forcedotcom/source-deploy-retrieve/issues/1211)) ([3ed42c2](https://github.com/forcedotcom/source-deploy-retrieve/commit/3ed42c2e5cdfaca06acb0be3821d02905e2e5306))



## [3.1.47](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.46...v3.1.47) (2024-01-12)


### Bug Fixes

* **deps:** bump @oclif/core from 3.16.0 to 3.18.1 ([#1123](https://github.com/jayree/sfdx-plugin-manifest/issues/1123)) ([68018e3](https://github.com/jayree/sfdx-plugin-manifest/commit/68018e3dc38b2f210f1deab286563cd8cf0d333a))
  * no longer use tsconfck ([79c4028](https://github.com/oclif/core/commit/79c40280f5bb75fca271fabd921702347f54445a))
  * add node.options to pjson typings ([#919](https://github.com/oclif/core/issues/919)) ([42b113b](https://github.com/oclif/core/commit/42b113b1d462267150deff7568d2974efba7e0f6)), closes [oclif/oclif#1238](https://github.com/oclif/oclif/issues/1238)
  * make @types/cli-progress a dependency ([#922](https://github.com/oclif/core/issues/922)) ([6528850](https://github.com/oclif/core/commit/6528850442e7c537d089f119f3f71299a1b54e5b))
* **deps:** bump @salesforce/core from 6.4.4 to 6.4.7 ([#1128](https://github.com/jayree/sfdx-plugin-manifest/issues/1128)) ([b534e42](https://github.com/jayree/sfdx-plugin-manifest/commit/b534e4244fa8d9383b87d3a657f7db9e8920c360))
  * ignore requests for site icons ([aeab4a9](https://github.com/forcedotcom/sfdx-core/commit/aeab4a9eb0c11b987d9d20e217726688fbc3fd9b))
  * **deps:** bump pino from 8.16.2 to 8.17.2 ([c63976b](https://github.com/forcedotcom/sfdx-core/commit/c63976ba14a575f631ffad219d2022e7374755e3))
  * address review comments ([ea7ad36](https://github.com/forcedotcom/sfdx-core/commit/ea7ad36c65231b9a289c19f5dd185ca5bcf9c735))
  * better header check ([ae4757f](https://github.com/forcedotcom/sfdx-core/commit/ae4757f99746866b6bf0e73c4d8f5e9ac8e418c0))
  * handle html server response ([90d025d](https://github.com/forcedotcom/sfdx-core/commit/90d025d07e749499206c96f2eabe2055899f38cb))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.2.6 to 10.2.9 ([#1121](https://github.com/jayree/sfdx-plugin-manifest/issues/1121)) ([f56b815](https://github.com/jayree/sfdx-plugin-manifest/commit/f56b81505121044fc337b5018fc8fe5c213a81fe))
  * **deps:** bump @salesforce/core from 6.4.2 to 6.4.4 ([#1206](https://github.com/forcedotcom/source-deploy-retrieve/issues/1206)) ([5408f2b](https://github.com/forcedotcom/source-deploy-retrieve/commit/5408f2b308c9366063a1aef16397537c86ccd437))
  * add DataCalcInsightTemplate and DataKitObjectTemplate ([#1210](https://github.com/forcedotcom/source-deploy-retrieve/issues/1210)) ([cb845b3](https://github.com/forcedotcom/source-deploy-retrieve/commit/cb845b3759051438e3511530fefa36bdd0d189cd))
  * add the ExpressionSetObjectAlias metadata type ([#1209](https://github.com/forcedotcom/source-deploy-retrieve/issues/1209)) ([896ec32](https://github.com/forcedotcom/source-deploy-retrieve/commit/896ec326982fdeea91feb03b2fd39e47bf407b29))
* **deps:** bump fast-xml-parser from 4.3.2 to 4.3.3 ([#1122](https://github.com/jayree/sfdx-plugin-manifest/issues/1122)) ([57b66e6](https://github.com/jayree/sfdx-plugin-manifest/commit/57b66e65b60b727eb421ea914dfa40fbd5371098))
  *   Remove unnecessary regex
* **deps:** bump isomorphic-git from 1.25.2 to 1.25.3 ([#1117](https://github.com/jayree/sfdx-plugin-manifest/issues/1117)) ([5a20134](https://github.com/jayree/sfdx-plugin-manifest/commit/5a201340320d1e312edd5da14a08aeff24c8df74))
  * `normalizePath` performance ([#1853](https://github.com/isomorphic-git/isomorphic-git/issues/1853)) ([5331049](https://github.com/isomorphic-git/isomorphic-git/commit/53310498e9dd84a213197de2d69047ce733580e6))



## [3.1.46](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.45...v3.1.46) (2024-01-05)


### Bug Fixes

* **deps:** bump @oclif/core from 3.15.1 to 3.16.0 ([#1115](https://github.com/jayree/sfdx-plugin-manifest/issues/1115)) ([ea19bb1](https://github.com/jayree/sfdx-plugin-manifest/commit/ea19bb1baab3d23e6ca28e831e8bc8b288a8e28d))
  * add 'only' option to allowStdin ([#900](https://github.com/oclif/core/issues/900)) ([4f7346e](https://github.com/oclif/core/commit/4f7346e2ebcbf72181f147e38a7d94bcd443c08b))
* **deps:** bump @salesforce/core from 6.4.2 to 6.4.4 ([#1114](https://github.com/jayree/sfdx-plugin-manifest/issues/1114)) ([d0b60a6](https://github.com/jayree/sfdx-plugin-manifest/commit/d0b60a6d8692468a7f60738e083ae9c50a801c2b))
  * **deps:** bump pino-pretty from 10.3.0 to 10.3.1 ([e68014a](https://github.com/forcedotcom/sfdx-core/commit/e68014a992b8a6b7c7b5ff5f35bc5a2e238d834c))
  * remove slash char from error message ([1bb300b](https://github.com/forcedotcom/sfdx-core/commit/1bb300b2bb9f4990c6e19b9b8c33453416c24c95))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.2.5 to 10.2.6 ([#1111](https://github.com/jayree/sfdx-plugin-manifest/issues/1111)) ([f26104f](https://github.com/jayree/sfdx-plugin-manifest/commit/f26104f6d11d7afa7b2d9aeafd869c22328160eb))
  * Qa/1202 - add support for ExtDataTranObjectTemplate and ExtDataTranFieldTemplate ([#1203](https://github.com/forcedotcom/source-deploy-retrieve/issues/1203)) ([f4d03d8](https://github.com/forcedotcom/source-deploy-retrieve/commit/f4d03d84821ae9179738f2a2c0f0c4a429c38a37))



## [3.1.45](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.44...v3.1.45) (2023-12-30)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 10.2.4 to 10.2.5 ([#1103](https://github.com/jayree/sfdx-plugin-manifest/issues/1103)) ([a65f5f6](https://github.com/jayree/sfdx-plugin-manifest/commit/a65f5f6f4a3bffab720fa86f086a85888a53e727))
  * **deps:** bump @salesforce/core from 6.4.1 to 6.4.2 ([#1198](https://github.com/forcedotcom/source-deploy-retrieve/issues/1198)) ([46d1082](https://github.com/forcedotcom/source-deploy-retrieve/commit/46d1082e80d8ca2d8e7080a6385e9f0b590567b8))



## [3.1.44](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.43...v3.1.44) (2023-12-29)


### Bug Fixes

* **deps:** bump @oclif/core from 3.15.0 to 3.15.1 ([#1102](https://github.com/jayree/sfdx-plugin-manifest/issues/1102)) ([8ab25f9](https://github.com/jayree/sfdx-plugin-manifest/commit/8ab25f968ef44b54bcf3217937d13e187e25f035))
  * **deps:** bump password-prompt from 1.1.2 to 1.1.3 ([39f8860](https://github.com/oclif/core/commit/39f8860e6da3b9bd98ed9c5357cbdbe66f73b186))
* **deps:** bump @salesforce/sf-plugins-core from 5.0.12 to 5.0.13 ([#1108](https://github.com/jayree/sfdx-plugin-manifest/issues/1108)) ([dd35bb5](https://github.com/jayree/sfdx-plugin-manifest/commit/dd35bb5263d584b3a038d323934adfd1442a717f))
  * **deps:** bump @oclif/core from 3.15.0 to 3.15.1 ([4bffa1e](https://github.com/salesforcecli/sf-plugins-core/commit/4bffa1e21f048f23edaf8200f8df2af2932751f0))
* **deps:** bump isomorphic-git from 1.25.1 to 1.25.2 ([#1105](https://github.com/jayree/sfdx-plugin-manifest/issues/1105)) ([4805e10](https://github.com/jayree/sfdx-plugin-manifest/commit/4805e1028c229cadb230f5d36541af2ada436310))
  * rethrow error if error is encountered when reading git-upload-pack response ([#1848](https://github.com/isomorphic-git/isomorphic-git/issues/1848)) ([ad9bc11](https://github.com/isomorphic-git/isomorphic-git/commit/ad9bc11e2df311da540330d2243cb3ba9dd5d47a)), closes [#1847](https://github.com/isomorphic-git/isomorphic-git/issues/1847)



## [3.1.43](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.42...v3.1.43) (2023-12-22)


### Bug Fixes

* **deps:** bump @oclif/core from 3.14.1 to 3.15.0 ([#1095](https://github.com/jayree/sfdx-plugin-manifest/issues/1095)) ([95c9d3b](https://github.com/jayree/sfdx-plugin-manifest/commit/95c9d3ba45b9895196d6d02f7ecf156b23563ec4))
  * add flagSortOrder to help options ([#896](https://github.com/oclif/core/issues/896)) ([3903720](https://github.com/oclif/core/commit/3903720377dde5c9f92d8c24f57cf9a32e516b3d))
* **deps:** bump @salesforce/core from 6.4.1 to 6.4.2 ([#1099](https://github.com/jayree/sfdx-plugin-manifest/issues/1099)) ([9cd95a3](https://github.com/jayree/sfdx-plugin-manifest/commit/9cd95a32ff340bfb14128cc071fca8666f82f291))
  * **deps:** bump pino-pretty from 10.2.3 to 10.3.0 ([f7da5be](https://github.com/forcedotcom/sfdx-core/commit/f7da5be9a1384e56a60363ff04906fd7bd15de61))
* **deps:** bump @salesforce/sf-plugins-core from 5.0.10 to 5.0.12 ([#1100](https://github.com/jayree/sfdx-plugin-manifest/issues/1100)) ([6651c4e](https://github.com/jayree/sfdx-plugin-manifest/commit/6651c4e0ebda19aed282cbee8b9f9646ab983ebe))
  * **deps:** bump @salesforce/core from 6.2.2 to 6.4.1 ([2dbb56f](https://github.com/salesforcecli/sf-plugins-core/commit/2dbb56f27cffbae304ad3989d1b3b4177f80fa4d))
  * **deps:** bump @oclif/core from 3.14.1 to 3.15.0 ([9ebc68b](https://github.com/salesforcecli/sf-plugins-core/commit/9ebc68bbf48ffff0f5e1df5d03a941399dbb84b9))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.2.1 to 10.2.4 ([#1097](https://github.com/jayree/sfdx-plugin-manifest/issues/1097)) ([4945344](https://github.com/jayree/sfdx-plugin-manifest/commit/4945344ade07aa9a184ab7a0306b5e499208caba))
  * change mdcoverage url for getCurrentApiVersion ([#1191](https://github.com/forcedotcom/source-deploy-retrieve/issues/1191)) ([ff82bb9](https://github.com/forcedotcom/source-deploy-retrieve/commit/ff82bb963a3f847023ade67de8e0b5c09038b5aa))
  * implicit dependency ([#1192](https://github.com/forcedotcom/source-deploy-retrieve/issues/1192)) ([d691e5e](https://github.com/forcedotcom/source-deploy-retrieve/commit/d691e5e1eedb348584820e2cd16a86d8ac890043))
  * **deps:** bump @salesforce/core from 6.4.0 to 6.4.1 ([#1193](https://github.com/forcedotcom/source-deploy-retrieve/issues/1193)) ([94dca14](https://github.com/forcedotcom/source-deploy-retrieve/commit/94dca14ca2205c347fff194370562fad895954df))



## [3.1.42](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.41...v3.1.42) (2023-12-15)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.1.8 to 1.1.9 ([#1091](https://github.com/jayree/sfdx-plugin-manifest/issues/1091)) ([c1d11a2](https://github.com/jayree/sfdx-plugin-manifest/commit/c1d11a2e0b3a6db3623236b955d757bf2a9ce654))
  * **deps:** bump fs-extra from 11.1.1 to 11.2.0 ([#250](https://github.com/jayree/changelog/issues/250)) ([8e43d10](https://github.com/jayree/changelog/commit/8e43d1044640f8758850d5abe793223513fc9c93))
* **deps:** bump @salesforce/core from 6.4.0 to 6.4.1 ([#1090](https://github.com/jayree/sfdx-plugin-manifest/issues/1090)) ([36e3870](https://github.com/jayree/sfdx-plugin-manifest/commit/36e3870d584c6555177dee7b058661392005ab28))
  * update max query limit env var ([7b42e94](https://github.com/forcedotcom/sfdx-core/commit/7b42e949a88885c9eea236d667e07aa10a411b49))
* **deps:** bump @salesforce/sf-plugins-core from 5.0.8 to 5.0.10 ([#1093](https://github.com/jayree/sfdx-plugin-manifest/issues/1093)) ([6b3cf85](https://github.com/jayree/sfdx-plugin-manifest/commit/6b3cf85ed849038f708ab533dd9f3a8247850e7b))
  * check oclif exit code first ([#466](https://github.com/salesforcecli/sf-plugins-core/issues/466)) ([6ac36aa](https://github.com/salesforcecli/sf-plugins-core/commit/6ac36aacaaf67b6222c91584c367ef3c49c01069))
  * allow zero default duration flags ([#470](https://github.com/salesforcecli/sf-plugins-core/issues/470)) ([fdc04b8](https://github.com/salesforcecli/sf-plugins-core/commit/fdc04b88bf45567b1b6476f807989a8b39936ed1))



## [3.1.41](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.40...v3.1.41) (2023-12-11)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 5.0.7 to 5.0.8 ([#1080](https://github.com/jayree/sfdx-plugin-manifest/issues/1080)) ([bc0df6b](https://github.com/jayree/sfdx-plugin-manifest/commit/bc0df6b90161f3f3bfbc8d9f927326cbfdaadd4b))
  * **deps:** bump @oclif/core from 3.12.0 to 3.14.1 ([07586fd](https://github.com/salesforcecli/sf-plugins-core/commit/07586fda0b8e22a8f5c1b93a3d4f9708e22a62e0))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.2.0 to 10.2.1 ([#1082](https://github.com/jayree/sfdx-plugin-manifest/issues/1082)) ([c7a8e40](https://github.com/jayree/sfdx-plugin-manifest/commit/c7a8e407bb86a38c9190ba910d976a17f70d9f63))
  * **deps:** bump @salesforce/core from 6.2.2 to 6.4.0 ([#1189](https://github.com/forcedotcom/source-deploy-retrieve/issues/1189)) ([2c72ce9](https://github.com/forcedotcom/source-deploy-retrieve/commit/2c72ce9628fb37c6d5ebe2cd94e647c777538951))



## [3.1.40](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.39...v3.1.40) (2023-12-08)


### Bug Fixes

* **deps:** bump @oclif/core from 3.13.1 to 3.14.1 ([#1072](https://github.com/jayree/sfdx-plugin-manifest/issues/1072)) ([87dddfa](https://github.com/jayree/sfdx-plugin-manifest/commit/87dddfa82727eb69be986f9d4bfa7ac419503200))
  * allowStdin option for flags ([#894](https://github.com/oclif/core/issues/894)) ([#895](https://github.com/oclif/core/issues/895)) ([379e940](https://github.com/oclif/core/commit/379e9401f8c8f7400be71e2e45c65fd6564a8c21))
  * add exit codes to different flag validation errors ([#861](https://github.com/oclif/core/issues/861)) ([1c841bf](https://github.com/oclif/core/commit/1c841bf296f89529183a182433ce2baddc697072))
  * peserve original error coming from failed flag parsing ([#897](https://github.com/oclif/core/issues/897)) ([a7a3bba](https://github.com/oclif/core/commit/a7a3bbabdf2a6cce19dd86583ca91409e0de3123))
* **deps:** bump @salesforce/core from 6.2.2 to 6.3.0 ([#1070](https://github.com/jayree/sfdx-plugin-manifest/issues/1070)) ([d4739db](https://github.com/jayree/sfdx-plugin-manifest/commit/d4739dbec3b0a468f69477cd5a0248d73dba6529))
  * return a value, use that instead of mutating state ([b311cb1](https://github.com/forcedotcom/sfdx-core/commit/b311cb1a9340e9494c8deff127900d04f921aab8))
  * set some known props during scratch org creation ([447b070](https://github.com/forcedotcom/sfdx-core/commit/447b070d02badbe488f20c961b8db79ac6e9aef9))
  * return a value, use that instead of mutating state ([b311cb1](https://github.com/forcedotcom/sfdx-core/commit/b311cb1a9340e9494c8deff127900d04f921aab8))
  * set some known props during scratch org creation ([447b070](https://github.com/forcedotcom/sfdx-core/commit/447b070d02badbe488f20c961b8db79ac6e9aef9))
  * jsdoc error ([985c2f6](https://github.com/forcedotcom/sfdx-core/commit/985c2f6b8fa90ee5302ecb84a07df8c4e2f214a4))
  * only hit server for undefined values, not false ([c0f3845](https://github.com/forcedotcom/sfdx-core/commit/c0f3845de26400381ee953782444abfdbaa530b9))
  * backward logic on scratch/sbox ([98762d5](https://github.com/forcedotcom/sfdx-core/commit/98762d510ad9fab37ede32a0670bf85a9fe9ab8f))
  * backward logic on scratch/sbox ([98762d5](https://github.com/forcedotcom/sfdx-core/commit/98762d510ad9fab37ede32a0670bf85a9fe9ab8f))
  * jsdoc error ([985c2f6](https://github.com/forcedotcom/sfdx-core/commit/985c2f6b8fa90ee5302ecb84a07df8c4e2f214a4))
  * only hit server for undefined values, not false ([c0f3845](https://github.com/forcedotcom/sfdx-core/commit/c0f3845de26400381ee953782444abfdbaa530b9))
* **deps:** bump @salesforce/sf-plugins-core from 5.0.5 to 5.0.7 ([#1074](https://github.com/jayree/sfdx-plugin-manifest/issues/1074)) ([f5f21a8](https://github.com/jayree/sfdx-plugin-manifest/commit/f5f21a87ce1201a49f7540847df20d3b9587a722))
  * **deps:** bump @salesforce/core from 6.2.0 to 6.2.2 ([#463](https://github.com/salesforcecli/sf-plugins-core/issues/463)) ([50ec705](https://github.com/salesforcecli/sf-plugins-core/commit/50ec7058542e22f3a167fcf41f848350618a5795))
  * preserve oclif exit code ([#460](https://github.com/salesforcecli/sf-plugins-core/issues/460)) ([8a3c370](https://github.com/salesforcecli/sf-plugins-core/commit/8a3c370096f970b7bac8e8dabe1384bc1239a441))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.0.3 to 10.2.0 ([#1069](https://github.com/jayree/sfdx-plugin-manifest/issues/1069)) ([4946e9b](https://github.com/jayree/sfdx-plugin-manifest/commit/4946e9bbb6168ca5a335d9cad9de65d59cbf1186))
  * build ComponentSet using metadata and an org connection ([#1182](https://github.com/forcedotcom/source-deploy-retrieve/issues/1182)) ([d4d2b93](https://github.com/forcedotcom/source-deploy-retrieve/commit/d4d2b93847c264cf303bdd81fac906364e09fc16))
  * 3 entities for Service Catalog Eligibility Rules ([#1185](https://github.com/forcedotcom/source-deploy-retrieve/issues/1185)) ([a1e0a58](https://github.com/forcedotcom/source-deploy-retrieve/commit/a1e0a58ade6de0449f70bfbb00184134afa99df4))
  * **deps:** bump @salesforce/core from 6.2.0 to 6.2.2 ([#1184](https://github.com/forcedotcom/source-deploy-retrieve/issues/1184)) ([db6e0e8](https://github.com/forcedotcom/source-deploy-retrieve/commit/db6e0e85b36fbde5acdf5164a6ed4ee63a7713b1))
* **deps:** bump isomorphic-git from 1.25.0 to 1.25.1 ([#1073](https://github.com/jayree/sfdx-plugin-manifest/issues/1073)) ([b272fea](https://github.com/jayree/sfdx-plugin-manifest/commit/b272fea9253ad12a6e53a13a6eac1dbee0b08a39))
  * Handle promise resolution/rejection ([#1845](https://github.com/isomorphic-git/isomorphic-git/issues/1845)) ([fb5ed3a](https://github.com/isomorphic-git/isomorphic-git/commit/fb5ed3ad8ba6e6b5c944bd620b9be02f7494e321))



## [3.1.39](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.38...v3.1.39) (2023-12-01)


### Bug Fixes

* **deps:** bump @oclif/core from 3.12.0 to 3.13.1 ([#1060](https://github.com/jayree/sfdx-plugin-manifest/issues/1060)) ([742ce04](https://github.com/jayree/sfdx-plugin-manifest/commit/742ce045a49cfee7bebb954b79af7e66f55ffb7e))
  * add 'multipleNonGreedy' flag option to assign only one value per multiple flag ([#880](https://github.com/oclif/core/issues/880)) ([#889](https://github.com/oclif/core/issues/889)) ([354cead](https://github.com/oclif/core/commit/354cead9ae44ac8036911fce8ba94f085294ceb9))
  * command not found on empty arg ([#887](https://github.com/oclif/core/issues/887)) ([#888](https://github.com/oclif/core/issues/888)) ([a8ca6cc](https://github.com/oclif/core/commit/a8ca6cc495d7aeba2b276477ab8217ec22f0ce63))
  * cache this.commandsDir ([#891](https://github.com/oclif/core/issues/891)) ([7b217a4](https://github.com/oclif/core/commit/7b217a45aac2aa44bc696054924ef2280ecdc944))
* **deps:** bump @salesforce/core from 6.2.0 to 6.2.2 ([#1061](https://github.com/jayree/sfdx-plugin-manifest/issues/1061)) ([a319f24](https://github.com/jayree/sfdx-plugin-manifest/commit/a319f2491f93c03843e0c2675e12d52e414f3593))
  * set some known props during scratch org creation ([447b070](https://github.com/forcedotcom/sfdx-core/commit/447b070d02badbe488f20c961b8db79ac6e9aef9))
  * bump jsforce ([#1001](https://github.com/forcedotcom/sfdx-core/issues/1001)) ([bc5a6f0](https://github.com/forcedotcom/sfdx-core/commit/bc5a6f08c25087fb8f63a49882ade9e1a7a63bbc))
  * **deps:** bump @types/semver from 7.5.5 to 7.5.6 ([c12440d](https://github.com/forcedotcom/sfdx-core/commit/c12440de94c8479f4a885157082ee28065e43cff))
  * jsdoc error ([985c2f6](https://github.com/forcedotcom/sfdx-core/commit/985c2f6b8fa90ee5302ecb84a07df8c4e2f214a4))
  * only hit server for undefined values, not false ([c0f3845](https://github.com/forcedotcom/sfdx-core/commit/c0f3845de26400381ee953782444abfdbaa530b9))
* **deps:** bump @salesforce/sf-plugins-core from 5.0.3 to 5.0.5 ([#1064](https://github.com/jayree/sfdx-plugin-manifest/issues/1064)) ([9f11d36](https://github.com/jayree/sfdx-plugin-manifest/commit/9f11d367bbc2effcfc6a467e6efdd78a5ee4198c))
  * **deps:** bump @salesforce/core from 6.1.3 to 6.2.0 ([23ee019](https://github.com/salesforcecli/sf-plugins-core/commit/23ee019ace63b3d6bf4c1752fd93d5cba78ec002))
  * **deps:** bump @oclif/core from 3.11.0 to 3.12.0 ([eb7289d](https://github.com/salesforcecli/sf-plugins-core/commit/eb7289ddbb4f60a1cdffe176badb58e14eb20cf3))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.0.2 to 10.0.3 ([#1063](https://github.com/jayree/sfdx-plugin-manifest/issues/1063)) ([2a78146](https://github.com/jayree/sfdx-plugin-manifest/commit/2a78146096d9f2853582f54999e25e0201e39857))
  * **deps:** bump @salesforce/core from 6.1.3 to 6.2.0 ([#1181](https://github.com/forcedotcom/source-deploy-retrieve/issues/1181)) ([125e7cf](https://github.com/forcedotcom/source-deploy-retrieve/commit/125e7cf639240bbae6d97b5661d5ee430934e6e2))
* **deps:** bump fs-extra from 11.1.1 to 11.2.0 ([#1066](https://github.com/jayree/sfdx-plugin-manifest/issues/1066)) ([f4ea024](https://github.com/jayree/sfdx-plugin-manifest/commit/f4ea024419bb6385f75936fa83636662a1c9e156))
  *   Copy directory contents in parallel for better performance ([#1026](https://redirect.github.com/jprichardson/node-fs-extra/pull/1026))
  *   Refactor internal code to use `async`/`await` ([#1020](https://redirect.github.com/jprichardson/node-fs-extra/issues/1020))



## [3.1.38](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.37...v3.1.38) (2023-11-24)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.1.7 to 1.1.8 ([#1052](https://github.com/jayree/sfdx-plugin-manifest/issues/1052)) ([b2536dc](https://github.com/jayree/sfdx-plugin-manifest/commit/b2536dc69b0228f8561540121ace7038e06cc675))
  * **deps:** bump marked and marked-terminal ([#245](https://github.com/jayree/changelog/issues/245)) ([7a95019](https://github.com/jayree/changelog/commit/7a95019c6d168c490c9206599b689a4152a5ca9a))
  * **deps:** bump marked from 9.1.0 to 9.1.1 ([#185](https://github.com/jayree/changelog/issues/185)) ([ffad74a](https://github.com/jayree/changelog/commit/ffad74a7149d32fcb150a653f4a168d70ae213d3))
  * **deps:** bump marked from 9.1.1 to 9.1.2 ([#199](https://github.com/jayree/changelog/issues/199)) ([ce9ce42](https://github.com/jayree/changelog/commit/ce9ce42462c937a7ead34f5cfacb0bdbeae33f86))
  * **deps:** bump marked from 9.1.2 to 9.1.5 ([#219](https://github.com/jayree/changelog/issues/219)) ([638a956](https://github.com/jayree/changelog/commit/638a956885856383fc81b1c5d7d3a0e263167d21))
  * **deps:** bump marked from 9.1.5 to 9.1.6 ([#233](https://github.com/jayree/changelog/issues/233)) ([996e0d9](https://github.com/jayree/changelog/commit/996e0d98e285c2dcf4725abc5286922530e183a3))
* **deps:** bump @oclif/core from 3.11.0 to 3.12.0 ([#1058](https://github.com/jayree/sfdx-plugin-manifest/issues/1058)) ([7f17c3a](https://github.com/jayree/sfdx-plugin-manifest/commit/7f17c3aaa4f9ecee1352430c10cd127d683130f8))
  * enable themes ([#852](https://github.com/oclif/core/issues/852)) ([fc3d81e](https://github.com/oclif/core/commit/fc3d81e2dc5865022bfdb0357c5fe200227baebd))
  * use chalk for standard colors ([52f2240](https://github.com/oclif/core/commit/52f2240959f9236a22f79dec8a44093d5685fe3f))
  * enable themes ([#852](https://github.com/oclif/core/issues/852)) ([#862](https://github.com/oclif/core/issues/862)) ([da2bd5b](https://github.com/oclif/core/commit/da2bd5b30edc1d4c682e440e31f115471ed469e4))
  * always convert to hex ([171c983](https://github.com/oclif/core/commit/171c983bcd8a64203922b2ba567c72bf50b9f2df))
  * change http to https in order to pass lockfile-check workflow ([#869](https://github.com/oclif/core/issues/869)) ([8cd05e4](https://github.com/oclif/core/commit/8cd05e4725aa5a3090434dc180e51d3977293294))
  * https in yarn.lock ([418d124](https://github.com/oclif/core/commit/418d124ea77137688842bdd17b40ad0e32796818))
  * prepare for plugin-theme ([31604f8](https://github.com/oclif/core/commit/31604f8b24f11a77b84577089b360c5ba7105222))
  * remove standardized id from usage string ([cd746a6](https://github.com/oclif/core/commit/cd746a65e0915c906864fd76e0aa71d8f7f9584b))
  * streamline coloring ([295dd30](https://github.com/oclif/core/commit/295dd30777301bc93108440c4eef34cbf0bf2c84))
  * support more chalk standards ([0194eaa](https://github.com/oclif/core/commit/0194eaa8bdf77f3f88cc35c36995330791b51414))
* **deps:** bump @salesforce/core from 6.1.3 to 6.2.0 ([#1055](https://github.com/jayree/sfdx-plugin-manifest/issues/1055)) ([5eb1259](https://github.com/jayree/sfdx-plugin-manifest/commit/5eb12595089cc9671e483ff19dd4f72d1682f032))
  * generic type for sfError.data ([49beee5](https://github.com/forcedotcom/sfdx-core/commit/49beee53824a843a53e44e6b78f38b628b4eb0f8))
  * **deps:** bump pino from 8.16.1 to 8.16.2 ([44678d4](https://github.com/forcedotcom/sfdx-core/commit/44678d4b8a7d1c5d89c67070807c324165c267fb))
* **deps:** bump @salesforce/sf-plugins-core from 5.0.1 to 5.0.3 ([#1057](https://github.com/jayree/sfdx-plugin-manifest/issues/1057)) ([f4d4a64](https://github.com/jayree/sfdx-plugin-manifest/commit/f4d4a64a67c587293989be9210a3864bb4b010ee))
  * docs about required flags that read from config ([#455](https://github.com/salesforcecli/sf-plugins-core/issues/455)) ([ca7b8d5](https://github.com/salesforcecli/sf-plugins-core/commit/ca7b8d52251665fba661a4412cff0a14001c1066))
  * **deps:** bump @salesforce/core from 6.1.0 to 6.1.3 ([6b2edde](https://github.com/salesforcecli/sf-plugins-core/commit/6b2eddeeae28291bc179e3f3f881475b78d52b58))
* **deps:** bump @salesforce/source-deploy-retrieve from 10.0.0 to 10.0.2 ([#1054](https://github.com/jayree/sfdx-plugin-manifest/issues/1054)) ([7c855f0](https://github.com/jayree/sfdx-plugin-manifest/commit/7c855f0f947dffbbc4fbce95c778c5ca99c74adb))
  * **deps:** bump @salesforce/core from 6.1.0 to 6.1.3 ([#1178](https://github.com/forcedotcom/source-deploy-retrieve/issues/1178)) ([4b42925](https://github.com/forcedotcom/source-deploy-retrieve/commit/4b429251bae7b3075b198a20c55fd0c9fc040632))
  * **deps:** bump ignore from 5.2.4 to 5.3.0 ([#1177](https://github.com/forcedotcom/source-deploy-retrieve/issues/1177)) ([009bce2](https://github.com/forcedotcom/source-deploy-retrieve/commit/009bce2ee2d71cb76e7c9ddb159438577a69ab7b))



## [3.1.37](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.36...v3.1.37) (2023-11-17)


### Bug Fixes

* **deps:** bump @oclif/core from 3.10.8 to 3.11.0 ([#1050](https://github.com/jayree/sfdx-plugin-manifest/issues/1050)) ([b49762d](https://github.com/jayree/sfdx-plugin-manifest/commit/b49762d952ce6608ec387b46dad61f05d0695e42))
  * indent all flags with no char below each other ([#863](https://github.com/oclif/core/issues/863)) ([#872](https://github.com/oclif/core/issues/872)) ([0fcd6ed](https://github.com/oclif/core/commit/0fcd6edc12e839a2b6ef9cf33550862840547fbf))
* **deps:** bump @salesforce/sf-plugins-core from 4.1.0 to 5.0.1 ([#1047](https://github.com/jayree/sfdx-plugin-manifest/issues/1047)) ([51e4530](https://github.com/jayree/sfdx-plugin-manifest/commit/51e4530dee59a3d923c0b22ea923fb389b09dd5f))
  * add ctrl+c 130 listener ([#445](https://github.com/salesforcecli/sf-plugins-core/issues/445)) ([6b005cb](https://github.com/salesforcecli/sf-plugins-core/commit/6b005cb91c54956d44b9f0e8d6b895308c267118))
  * **perf:** 2 fs ops in parallel ([#446](https://github.com/salesforcecli/sf-plugins-core/issues/446)) ([a6aa122](https://github.com/salesforcecli/sf-plugins-core/commit/a6aa12229e229a7bdc537187a7fa90bf5afaf4bc))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.8.5 to 10.0.0 ([#1043](https://github.com/jayree/sfdx-plugin-manifest/issues/1043)) ([7ed9e90](https://github.com/jayree/sfdx-plugin-manifest/commit/7ed9e902fa7e15881160ea589d8804d6083d9ad6))
  * **lint:** current linter rules ([#1159](https://github.com/forcedotcom/source-deploy-retrieve/issues/1159)) ([5ae721a](https://github.com/forcedotcom/source-deploy-retrieve/commit/5ae721ad469c0cc3d8a9697e9b69ad1f4dec1eeb))
  * feat!: require node18, use core6 ([6af3a90](https://github.com/forcedotcom/source-deploy-retrieve/commit/6af3a9004f7cb89ae02dee2259ec0f80b16f7b90))
  * require node18+
  * chore: core6



## [3.1.36](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.35...v3.1.36) (2023-11-10)


### Bug Fixes

* **deps:** bump @oclif/core from 3.10.0 to 3.10.8 ([#1040](https://github.com/jayree/sfdx-plugin-manifest/issues/1040)) ([7338899](https://github.com/jayree/sfdx-plugin-manifest/commit/73388998c532297008bc50d8707f9ea453165361))
  * dont drop ts-node options if there are no extends ([#853](https://github.com/oclif/core/issues/853)) ([039b42a](https://github.com/oclif/core/commit/039b42a9dcfb8e1bd953820bf65d7c9ddbbf9740))
  * **deps:** bump postcss from 8.4.30 to 8.4.31 ([#809](https://github.com/oclif/core/issues/809)) ([fd938d3](https://github.com/oclif/core/commit/fd938d3a91f58cad5c59286815567a0cff14b69d))
  * check for ENOENT code ([44fb9dc](https://github.com/oclif/core/commit/44fb9dc40a307ea1656e726806b62c9d165ae32f))
  * handle non-existent tsconfig ([0b15536](https://github.com/oclif/core/commit/0b15536b1b021eec182b18e99d5ab2b6c9deacd3))
  * support jsonc tsconfig ([026f835](https://github.com/oclif/core/commit/026f8358006eea5651961070d77105111e1a37a2))
  * use tsconfck to handle json-c ([7f0c9f0](https://github.com/oclif/core/commit/7f0c9f0a78c9d4f78bbdcc8b174aef01a007a918))
  * **deps:** bump get-func-name from 2.0.0 to 2.0.2 ([#796](https://github.com/oclif/core/issues/796)) ([a6c5f3c](https://github.com/oclif/core/commit/a6c5f3c18721b0f2893ea17eb4eb9cc4c2774869))
  * handle undefined flags in help ([bd5a38f](https://github.com/oclif/core/commit/bd5a38f3abb05586b71b2bbe8c202987f38ba5da))
  * extra parens in debug logs ([81c9efc](https://github.com/oclif/core/commit/81c9efcb1a042344761bbea01f12e54e39190c59))
  * move up prod check in tsPath ([#858](https://github.com/oclif/core/issues/858)) ([204de58](https://github.com/oclif/core/commit/204de58ddd158e10943007d50c658e0e1ef81d4f))
  * improve plugin loading performance ([#856](https://github.com/oclif/core/issues/856)) ([3c17c24](https://github.com/oclif/core/commit/3c17c24b3955c9d74e462790c3cf0a46908a2b85)), closes [#857](https://github.com/oclif/core/issues/857)
* **deps:** bump @salesforce/sf-plugins-core from 4.0.0 to 4.1.0 ([#1036](https://github.com/jayree/sfdx-plugin-manifest/issues/1036)) ([e01d041](https://github.com/jayree/sfdx-plugin-manifest/commit/e01d04100e024e60b321eac25738041acf90b20f))
  * export inquirer Separator ([616b781](https://github.com/salesforcecli/sf-plugins-core/commit/616b781bab8f55914f54374f8fdd6af0aaa7f57c))
  * export inquirer Separator ([#443](https://github.com/salesforcecli/sf-plugins-core/issues/443)) ([cb58076](https://github.com/salesforcecli/sf-plugins-core/commit/cb58076f8dcc7c2d8b273a450e9dfafa06d76426))
  * mode @types/inquirer to deps ([f2c1543](https://github.com/salesforcecli/sf-plugins-core/commit/f2c15436592da07b5060e195d62ef0e63b536e10))
  * export from index ([c173249](https://github.com/salesforcecli/sf-plugins-core/commit/c173249219ffecbaa07eade25a83411613b44255))
  * export from index ([c8870ce](https://github.com/salesforcecli/sf-plugins-core/commit/c8870ce59f4749769fe4ad8888c3ba01bbc1b632))
  * finally got it right ([d4c0974](https://github.com/salesforcecli/sf-plugins-core/commit/d4c0974c0c1d0f04c9702396c4c2f857e5962fae))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.8.3 to 9.8.5 ([#1042](https://github.com/jayree/sfdx-plugin-manifest/issues/1042)) ([cca0ba4](https://github.com/jayree/sfdx-plugin-manifest/commit/cca0ba4e0860c6b057141e3c63d8af90eb900a5c))
  * **deps:** bump @salesforce/core from 5.3.16 to 5.3.17 ([#1166](https://github.com/forcedotcom/source-deploy-retrieve/issues/1166)) ([11030af](https://github.com/forcedotcom/source-deploy-retrieve/commit/11030afdd4b698dcdc887c1c3860d421a0692248))
  * catch decoding errors ([#1167](https://github.com/forcedotcom/source-deploy-retrieve/issues/1167)) ([15f1137](https://github.com/forcedotcom/source-deploy-retrieve/commit/15f11371e3f9142da08341d47718745e4c740480))



## [3.1.35](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.34...v3.1.35) (2023-11-03)


### Bug Fixes

* **deps:** bump @oclif/core from 3.9.0 to 3.10.0 ([#1024](https://github.com/jayree/sfdx-plugin-manifest/issues/1024)) ([5fb3da9](https://github.com/jayree/sfdx-plugin-manifest/commit/5fb3da931de703222ef12274f3355953fdf0ac7d))
  * read extended tsconfigs ([#845](https://github.com/oclif/core/issues/845)) ([59145ee](https://github.com/oclif/core/commit/59145ee40ec33f70aec3fb79c1431de19e7fb041))
  * support `hasDynamicHelp` for v2 commands ([#844](https://github.com/oclif/core/issues/844)) ([1b1e053](https://github.com/oclif/core/commit/1b1e053e47e3e5dcd529db3d0fe8a9dd282c56bf))
  * restore exit(0) behavior ([0c3fdd7](https://github.com/oclif/core/commit/0c3fdd7a7e3bfe605274d69894e9a2fba8c2e3d7))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.7.28 to 9.8.3 ([#1023](https://github.com/jayree/sfdx-plugin-manifest/issues/1023)) ([0b25dbb](https://github.com/jayree/sfdx-plugin-manifest/commit/0b25dbb956faa284d607f80972a95ce2435e23b8))
  * replaces unzipper library with jszip ([#1086](https://github.com/forcedotcom/source-deploy-retrieve/issues/1086)) ([6bc0c12](https://github.com/forcedotcom/source-deploy-retrieve/commit/6bc0c12bc2cdb4cfe5f49c2b460843baf39ed388))
  * Wr/coft mpd ([#1146](https://github.com/forcedotcom/source-deploy-retrieve/issues/1146)) ([7fdfd33](https://github.com/forcedotcom/source-deploy-retrieve/commit/7fdfd337d843e95babc950c628c371eccd8d7e7c))
  * **deps:** bump @salesforce/ts-types from 2.0.8 to 2.0.9 ([#1155](https://github.com/forcedotcom/source-deploy-retrieve/issues/1155)) ([04af179](https://github.com/forcedotcom/source-deploy-retrieve/commit/04af17922d850cd385d31dae226568cba43cc30b))
  * add support for more metadata types ([#1161](https://github.com/forcedotcom/source-deploy-retrieve/issues/1161)) ([b4748aa](https://github.com/forcedotcom/source-deploy-retrieve/commit/b4748aae6811f23828804a9fd0a891ec43651faa))
  * support metadata type managedEventSubscription ([#1162](https://github.com/forcedotcom/source-deploy-retrieve/issues/1162)) ([8afad5a](https://github.com/forcedotcom/source-deploy-retrieve/commit/8afad5a2859255a1d88744a07ba0f55bb3c1585b))
* **deps:** bump isomorphic-git from 1.24.5 to 1.25.0 ([#1033](https://github.com/jayree/sfdx-plugin-manifest/issues/1033)) ([3ed7370](https://github.com/jayree/sfdx-plugin-manifest/commit/3ed737084a38f525446c5e5d69677293b1c3cfe9))
  * **add:** Merge deletions support ([#1836](https://github.com/isomorphic-git/isomorphic-git/issues/1836)) ([90ea0e3](https://github.com/isomorphic-git/isomorphic-git/commit/90ea0e34f6bb0956858213281fafff0fd8e94309))



## [3.1.34](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.33...v3.1.34) (2023-10-27)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 9.7.27 to 9.7.28 ([#1009](https://github.com/jayree/sfdx-plugin-manifest/issues/1009)) ([b547805](https://github.com/jayree/sfdx-plugin-manifest/commit/b547805fe8b60d328c6ddfd89942095eaa172ce6))
  * **deps:** bump @salesforce/core from 5.3.9 to 5.3.10 ([#1149](https://github.com/forcedotcom/source-deploy-retrieve/issues/1149)) ([d0d02e7](https://github.com/forcedotcom/source-deploy-retrieve/commit/d0d02e75f951e518f893c1f32b31aa93fd2ee8a4))



## [3.1.33](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.32...v3.1.33) (2023-10-20)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 9.7.24 to 9.7.27 ([#999](https://github.com/jayree/sfdx-plugin-manifest/issues/999)) ([c8d9028](https://github.com/jayree/sfdx-plugin-manifest/commit/c8d902837491d0f8a4c64864cb3e22df37a9e017))
  * component set maps treat encoded and decoded keys as the same ([#1138](https://github.com/forcedotcom/source-deploy-retrieve/issues/1138)) ([7fe0bab](https://github.com/forcedotcom/source-deploy-retrieve/commit/7fe0bab1d6815afa3daad7ed0a3cac4f5808ea20))
  * **deps:** bump @salesforce/kit from 3.0.11 to 3.0.13 ([#1141](https://github.com/forcedotcom/source-deploy-retrieve/issues/1141)) ([1963957](https://github.com/forcedotcom/source-deploy-retrieve/commit/1963957cd41dc982ceb3b19d4258d70796589976))
  * remove duplicates from file responses ([#1137](https://github.com/forcedotcom/source-deploy-retrieve/issues/1137)) ([a8b4ebf](https://github.com/forcedotcom/source-deploy-retrieve/commit/a8b4ebf14b9441c21bfc53514208e2b22c084ae3))



## [3.1.32](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.31...v3.1.32) (2023-10-19)


### Bug Fixes

* **deps:** bump @babel/traverse from 7.21.4 to 7.23.2 ([#990](https://github.com/jayree/sfdx-plugin-manifest/issues/990)) ([131e3da](https://github.com/jayree/sfdx-plugin-manifest/commit/131e3da3f67d28dc076aeee9644a1bbb44189613))
  * `babel-compat-data`
  * [#15598](https://github.com/babel/babel/pull/15598) fix: Not found `corejs3-shipped-proposals.json` ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-generator`, `babel-parser`, `babel-types`
  * [#15539](https://github.com/babel/babel/pull/15539) fix: Remove `mixins` and `implements` for `DeclareInterface` and `InterfaceDeclaration` ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-core`, `babel-generator`, `babel-plugin-transform-modules-commonjs`, `babel-plugin-transform-react-jsx`
  * [#15515](https://github.com/babel/babel/pull/15515) fix: `)` position with `createParenthesizedExpressions` ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-preset-env`
  * [#15580](https://github.com/babel/babel/pull/15580) Add syntax import meta to preset env ([@JLHwung](https://github.com/JLHwung))
  * `babel-types`
  * [#15546](https://github.com/babel/babel/pull/15546) Improve the layout of generated validators ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-core`
  * [#15535](https://github.com/babel/babel/pull/15535) Use `lt` instead of `lte` to check TS version for .cts config ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-core`
  * [#15575](https://github.com/babel/babel/pull/15575) Use synchronous `import.meta.resolve` ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-helper-fixtures`, `babel-preset-typescript`
  * [#15568](https://github.com/babel/babel/pull/15568) Handle `.overrides` and `.env` when resolving plugins/presets from fixture options ([@JLHwung](https://github.com/JLHwung))
  * `babel-helper-create-class-features-plugin`, `babel-helper-create-regexp-features-plugin`
  * [#15548](https://github.com/babel/babel/pull/15548) Use `semver` package to compare versions ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-preset-env`, `babel-standalone`
  * [#15675](https://github.com/babel/babel/pull/15675) Fix using `syntax-unicode-sets-regex` in standalone ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-core`
  * [#15683](https://github.com/babel/babel/pull/15683) Suggest `-transform-` when resolving missing plugins ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-parser`
  * [#15631](https://github.com/babel/babel/pull/15631) rescan gt token at the end of type args parsing ([@JLHwung](https://github.com/JLHwung))
  * `babel-generator`
  * [#15569](https://github.com/babel/babel/pull/15569) Fix indentation when `retainLines` is `true` ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-template`
  * [#15534](https://github.com/babel/babel/pull/15534) fix: Template `export { x }` stuck in infinite loop ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-compat-data`, `babel-preset-env`
  * [#15606](https://github.com/babel/babel/pull/15606) fix: enable transform-block-scoping with generators feature (#12806) ([@IlyaSemenov](https://github.com/IlyaSemenov))
  * `babel-compat-data`, `babel-helper-compilation-targets`, `babel-preset-env`
  * [#15727](https://github.com/babel/babel/pull/15727) Add opera mobile compat data ([@JLHwung](https://github.com/JLHwung))
  * `babel-plugin-transform-optional-chaining`
  * [#15739](https://github.com/babel/babel/pull/15739) Fix transform of `delete a?.b` in function params ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-helper-split-export-declaration`, `babel-plugin-transform-modules-commonjs`
  * [#15736](https://github.com/babel/babel/pull/15736) fix: Default export for duplicate names ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-compat-data`, `babel-preset-env`
  * [#15726](https://github.com/babel/babel/pull/15726) update compat-data sources ([@JLHwung](https://github.com/JLHwung))
  * `babel-helpers`, `babel-plugin-proposal-explicit-resource-management`, `babel-runtime-corejs3`, `babel-runtime`
  * [#15705](https://github.com/babel/babel/pull/15705) Fix handling of sync error in `@@asyncDispose` ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-standalone`
  * [#15707](https://github.com/babel/babel/pull/15707) fix: Support transforming Explicit Resource Management in `stage-2` ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-core`
  * [#15626](https://github.com/babel/babel/pull/15626) fix: Works correctly with `--frozen-intrinsics` ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-helper-create-class-features-plugin`, `babel-plugin-transform-classes`
  * [#15700](https://github.com/babel/babel/pull/15700) Minor class transform cleanups ([@JLHwung](https://github.com/JLHwung))
  * `babel-plugin-bugfix-v8-spread-parameters-in-optional-chaining`, `babel-plugin-transform-class-properties`, `babel-plugin-transform-optional-chaining`, `babel-plugin-transform-typescript`
  * [#15740](https://github.com/babel/babel/pull/15740) Compress output for optional chain with multiple `?.` ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-plugin-proposal-destructuring-private`, `babel-plugin-proposal-do-expressions`, `babel-plugin-proposal-pipeline-operator`, `babel-plugin-transform-class-properties`, `babel-plugin-transform-nullish-coalescing-operator`, `babel-plugin-transform-optional-chaining`, `babel-plugin-transform-private-property-in-object`, `babel-traverse`
  * [#15741](https://github.com/babel/babel/pull/15741) Inject tmp vars in the params list of IIFEs when possible ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-plugin-transform-typescript`
  * [#15882](https://github.com/babel/babel/pull/15882) Fix: fully remove TS nested type-only exported namespaces ([@yangguansen](https://github.com/yangguansen))
  * `babel-types`
  * [#15867](https://github.com/babel/babel/pull/15867) fix: definition of TS function type params ([@danez](https://github.com/danez))
  * `babel-plugin-transform-async-generator-functions`, `babel-plugin-transform-class-static-block`, `babel-plugin-transform-dynamic-import`, `babel-plugin-transform-export-namespace-from`, `babel-plugin-transform-json-strings`, `babel-plugin-transform-logical-assignment-operators`, `babel-plugin-transform-nullish-coalescing-operator`, `babel-plugin-transform-numeric-separator`, `babel-plugin-transform-object-rest-spread`, `babel-plugin-transform-optional-catch-binding`, `babel-plugin-transform-optional-chaining`, `babel-plugin-transform-private-property-in-object`
  * [#15858](https://github.com/babel/babel/pull/15858) fix(standalone): strip archived syntax plugins ([@JLHwung](https://github.com/JLHwung))
  * `babel-core`
  * [#15850](https://github.com/babel/babel/pull/15850) Support configuring cache in ESM configs ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-parser`
  * [#10940](https://github.com/babel/babel/pull/10940) Do not record trailing comma pos when `maybeAsyncArrow: false` ([@JLHwung](https://github.com/JLHwung))
  * `babel-core`, `babel-helper-compilation-targets`, `babel-parser`, `babel-plugin-proposal-destructuring-private`, `babel-plugin-syntax-decorators`, `babel-preset-env`, `babel-preset-react`, `babel-register`, `babel-traverse`, `babel-types`
  * [#15872](https://github.com/babel/babel/pull/15872) enable jest/no-standalone-expect ([@JLHwung](https://github.com/JLHwung))
  * `babel-core`, `babel-helpers`, `babel-plugin-transform-async-generator-functions`, `babel-plugin-transform-modules-commonjs`, `babel-plugin-transform-regenerator`, `babel-preset-env`, `babel-runtime-corejs2`, `babel-runtime-corejs3`, `babel-runtime`
  * [#15833](https://github.com/babel/babel/pull/15833) bump json5, terser and webpack, further minimize babel helpers ([@JLHwung](https://github.com/JLHwung))
  * Other
  * [#15846](https://github.com/babel/babel/pull/15846) Use Babel 8.0 alpha to build babel ([@JLHwung](https://github.com/JLHwung))
  * [#15856](https://github.com/babel/babel/pull/15856) Exclude redundant files from publish process ([@JLHwung](https://github.com/JLHwung))
  * `babel-plugin-bugfix-v8-spread-parameters-in-optional-chaining`, `babel-plugin-transform-class-properties`, `babel-plugin-transform-classes`, `babel-plugin-transform-optional-chaining`, `babel-preset-env`
  * [#15871](https://github.com/babel/babel/pull/15871) Simplify `?.` output when chain result is ignored ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-parser`, `babel-plugin-transform-typescript`
  * [#15497](https://github.com/babel/babel/pull/15497) [ts] Support `import ... =` and `export =` in scripts ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-compat-data`, `babel-core`, `babel-plugin-proposal-unicode-sets-regex`, `babel-plugin-transform-unicode-sets-regex`, `babel-preset-env`, `babel-standalone`
  * [#15636](https://github.com/babel/babel/pull/15636) Add `unicode-sets-regex` transform to `preset-env` ([@JLHwung](https://github.com/JLHwung))
  * `babel-helpers`, `babel-plugin-proposal-explicit-resource-management`, `babel-plugin-transform-runtime`, `babel-runtime-corejs2`, `babel-runtime-corejs3`, `babel-runtime`, `babel-standalone`
  * [#15633](https://github.com/babel/babel/pull/15633) Implement transform support for `using` declarations ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-plugin-proposal-import-attributes-to-assertions`
  * [#15620](https://github.com/babel/babel/pull/15620) Create `@babel/plugin-proposal-import-attributes-to-assertions` ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-core`, `babel-generator`, `babel-parser`, `babel-plugin-syntax-import-attributes`, `babel-preset-env`, `babel-standalone`, `babel-types`
  * [#15536](https://github.com/babel/babel/pull/15536) Add support for the updated import attributes proposal ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-generator`, `babel-parser`, `babel-traverse`, `babel-types`
  * [#15520](https://github.com/babel/babel/pull/15520) Parse `await using` declarations ([@JLHwung](https://github.com/JLHwung))
  * `babel-core`, `babel-helper-create-regexp-features-plugin`, `babel-parser`
  * [#15638](https://github.com/babel/babel/pull/15638) Enable regexp unicode sets parsing by default ([@JLHwung](https://github.com/JLHwung))
  * `babel-helpers`, `babel-plugin-proposal-decorators`, `babel-plugin-syntax-decorators`, `babel-runtime-corejs2`, `babel-runtime-corejs3`, `babel-runtime`
  * [#15570](https://github.com/babel/babel/pull/15570) Add decorators version `2023-05` ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-plugin-transform-react-constant-elements`, `babel-plugin-transform-react-jsx`, `babel-traverse`, `babel-types`
  * [#15549](https://github.com/babel/babel/pull/15549) Improve type definitions for validators ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-parser`
  * [#15630](https://github.com/babel/babel/pull/15630) Unify parsing of import/export modifiers (type/typeof/module) ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-compat-data`, `babel-helper-transform-fixture-test-runner`, `babel-node`, `babel-plugin-proposal-decorators`, `babel-plugin-proposal-duplicate-named-capturing-groups-regex`, `babel-plugin-transform-async-generator-functions`, `babel-plugin-transform-named-capturing-groups-regex`, `babel-plugin-transform-runtime`, `babel-preset-env`, `babel-runtime-corejs3`
  * [#15531](https://github.com/babel/babel/pull/15531) Allow polyfill providers to specify custom `@babel/runtime` pkg ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-core`, `babel-plugin-proposal-async-generator-functions`, `babel-plugin-proposal-class-properties`, `babel-plugin-proposal-class-static-block`, `babel-plugin-proposal-decorators`, `babel-plugin-proposal-dynamic-import`, `babel-plugin-proposal-export-namespace-from`, `babel-plugin-proposal-function-sent`, `babel-plugin-proposal-json-strings`, `babel-plugin-proposal-logical-assignment-operators`, `babel-plugin-proposal-nullish-coalescing-operator`, `babel-plugin-proposal-numeric-separator`, `babel-plugin-proposal-object-rest-spread`, `babel-plugin-proposal-optional-catch-binding`, `babel-plugin-proposal-optional-chaining`, `babel-plugin-proposal-pipeline-operator`, `babel-plugin-proposal-private-methods`, `babel-plugin-proposal-private-property-in-object`, `babel-plugin-proposal-unicode-property-regex`, `babel-preset-env`, `babel-standalone`
  * [#15614](https://github.com/babel/babel/pull/15614) Rename `-proposal-`s that became standard to `-transform-` ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-preset-env`
  * [#15658](https://github.com/babel/babel/pull/15658) Workaround for broken babel-preset-react-app ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-core`, `babel-traverse`
  * [#15754](https://github.com/babel/babel/pull/15754) Revert "Use `NodePath#hub` as part of the paths cache key" ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-parser`
  * [#15602](https://github.com/babel/babel/pull/15602) Remove `using await` restriction in explicitResourceManagement ([@JLHwung](https://github.com/JLHwung))
  * `babel-helper-create-class-features-plugin`, `babel-helper-create-regexp-features-plugin`
  * [#15605](https://github.com/babel/babel/pull/15605) Fix backward compat for semver checks in class&regexp feat plugins ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-generator`
  * [#15719](https://github.com/babel/babel/pull/15719) fix: Avoid internally generating negative source maps columns ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-core`, `babel-traverse`
  * [#15725](https://github.com/babel/babel/pull/15725) Use `NodePath#hub` as part of the paths cache key ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * Other
  * [#15747](https://github.com/babel/babel/pull/15747) fix: export `meta` from `eslint-parser/experimental-worker` ([@JLHwung](https://github.com/JLHwung))
  * `babel-core`, `babel-traverse`
  * [#15702](https://github.com/babel/babel/pull/15702) Refactor visitors merging ([@nullableVoidPtr](https://github.com/nullableVoidPtr))
  * `babel-traverse`
  * [#16033](https://github.com/babel/babel/pull/16033) Only evaluate own String/Number/Math methods ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-preset-typescript`
  * [#16022](https://github.com/babel/babel/pull/16022) Rewrite `.tsx` extension when using `rewriteImportExtensions` ([@jimmydief](https://github.com/jimmydief))
  * `babel-helpers`
  * [#16017](https://github.com/babel/babel/pull/16017) Fix: fallback to typeof when toString is applied to incompatible object ([@JLHwung](https://github.com/JLHwung))
  * `babel-helpers`, `babel-plugin-transform-modules-commonjs`, `babel-runtime-corejs2`, `babel-runtime-corejs3`, `babel-runtime`
  * [#16025](https://github.com/babel/babel/pull/16025) Avoid override mistake in namespace imports ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-parser`
  * [#15935](https://github.com/babel/babel/pull/15935) fix: `__esModule` is missing from published `@babel/parser` ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-traverse`
  * [#15936](https://github.com/babel/babel/pull/15936) Skip deprecation warning tests when in a folder named `@babel` ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-plugin-proposal-import-wasm-source`, `babel-plugin-syntax-import-source`, `babel-plugin-transform-dynamic-import`
  * [#15870](https://github.com/babel/babel/pull/15870) Support transforming `import source` for wasm ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-helper-module-transforms`, `babel-helpers`, `babel-plugin-proposal-import-defer`, `babel-plugin-syntax-import-defer`, `babel-plugin-transform-modules-commonjs`, `babel-runtime-corejs2`, `babel-runtime-corejs3`, `babel-runtime`, `babel-standalone`
  * [#15878](https://github.com/babel/babel/pull/15878) Implement `import defer` proposal transform support ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-generator`, `babel-parser`, `babel-types`
  * [#15845](https://github.com/babel/babel/pull/15845) Implement `import defer` parsing support ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * [#15829](https://github.com/babel/babel/pull/15829) Add parsing support for the "source phase imports" proposal ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-generator`, `babel-helper-module-transforms`, `babel-parser`, `babel-plugin-transform-dynamic-import`, `babel-plugin-transform-modules-amd`, `babel-plugin-transform-modules-commonjs`, `babel-plugin-transform-modules-systemjs`, `babel-traverse`, `babel-types`
  * [#15682](https://github.com/babel/babel/pull/15682) Add `createImportExpressions` parser option ([@JLHwung](https://github.com/JLHwung))
  * `babel-standalone`
  * [#15671](https://github.com/babel/babel/pull/15671) Pass through nonce to the transformed script element ([@JLHwung](https://github.com/JLHwung))
  * `babel-helper-function-name`, `babel-helper-member-expression-to-functions`, `babel-helpers`, `babel-parser`, `babel-plugin-proposal-destructuring-private`, `babel-plugin-proposal-optional-chaining-assign`, `babel-plugin-syntax-optional-chaining-assign`, `babel-plugin-transform-destructuring`, `babel-plugin-transform-optional-chaining`, `babel-runtime-corejs2`, `babel-runtime-corejs3`, `babel-runtime`, `babel-standalone`, `babel-types`
  * [#15751](https://github.com/babel/babel/pull/15751) Add support for optional chain in assignments ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-helpers`, `babel-plugin-proposal-decorators`
  * [#15895](https://github.com/babel/babel/pull/15895) Implement the "decorator metadata" proposal ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-traverse`, `babel-types`
  * [#15893](https://github.com/babel/babel/pull/15893) Add `t.buildUndefinedNode` ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-preset-typescript`
  * [#15913](https://github.com/babel/babel/pull/15913) Add `rewriteImportExtensions` option to TS preset ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-parser`
  * [#15896](https://github.com/babel/babel/pull/15896) Allow TS tuples to have both labeled and unlabeled elements ([@yukukotani](https://github.com/yukukotani))
  * `babel-plugin-transform-block-scoping`
  * [#15962](https://github.com/babel/babel/pull/15962) fix: `transform-block-scoping` captures the variables of the method in the loop ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-traverse`
  * [#15797](https://github.com/babel/babel/pull/15797) Expand evaluation of global built-ins in `@babel/traverse` ([@lorenzoferre](https://github.com/lorenzoferre))
  * `babel-plugin-proposal-explicit-resource-management`
  * [#15985](https://github.com/babel/babel/pull/15985) Improve source maps for blocks with `using` declarations ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-core`, `babel-helper-module-transforms`, `babel-plugin-transform-async-to-generator`, `babel-plugin-transform-classes`, `babel-plugin-transform-dynamic-import`, `babel-plugin-transform-function-name`, `babel-plugin-transform-modules-amd`, `babel-plugin-transform-modules-commonjs`, `babel-plugin-transform-modules-umd`, `babel-plugin-transform-parameters`, `babel-plugin-transform-react-constant-elements`, `babel-plugin-transform-react-inline-elements`, `babel-plugin-transform-runtime`, `babel-plugin-transform-typescript`, `babel-preset-env`
  * [#15984](https://github.com/babel/babel/pull/15984) Inline `exports.XXX =` update in simple variable declarations ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-traverse`
  * [#15649](https://github.com/babel/babel/pull/15649) Set `shorthand: false` when renaming an identifier inside an object property ([@coderaiser](https://github.com/coderaiser))
  * `babel-types`
  * [#15666](https://github.com/babel/babel/pull/15666) Add missing `attributes`/`assertions` to `VISITOR_KEYS` ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-parser`
  * [#15667](https://github.com/babel/babel/pull/15667) Mark `assert` attributes with `extra.deprecatedAssertSyntax` ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-helper-validator-identifier`
  * [#15973](https://github.com/babel/babel/pull/15973) Remove special-casing of U+200C and U+200D ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-plugin-transform-dotall-regex`
  * [#15974](https://github.com/babel/babel/pull/15974) Update Unicode test fixtures ([@JLHwung](https://github.com/JLHwung))
  * `babel-helper-remap-async-to-generator`, `babel-helper-wrap-function`, `babel-plugin-proposal-explicit-resource-management`, `babel-plugin-proposal-function-sent`, `babel-plugin-transform-async-generator-functions`, `babel-plugin-transform-async-to-generator`, `babel-plugin-transform-block-scoping`, `babel-plugin-transform-class-properties`, `babel-plugin-transform-classes`, `babel-plugin-transform-parameters`, `babel-plugin-transform-runtime`, `babel-preset-env`
  * [#15979](https://github.com/babel/babel/pull/15979) Revert "Improve output when wrapping functions" ([@jjonescz](https://github.com/jjonescz))
  * `babel-plugin-transform-typescript`
  * [#15799](https://github.com/babel/babel/pull/15799) [ts] Strip type-only namespaces ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * [#15798](https://github.com/babel/babel/pull/15798) [ts] Fix compiling extended exported nested namespace ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-helper-create-class-features-plugin`, `babel-plugin-proposal-decorators`, `babel-plugin-proposal-destructuring-private`, `babel-plugin-transform-class-properties`, `babel-plugin-transform-class-static-block`, `babel-plugin-transform-new-target`, `babel-plugin-transform-private-methods`, `babel-preset-env`
  * [#15701](https://github.com/babel/babel/pull/15701) Memoize class binding when compiling private methods and static elements ([@JLHwung](https://github.com/JLHwung))
  * `babel-cli`
  * [#15824](https://github.com/babel/babel/pull/15824) Add `meta` object to `@babel/eslint-plugin` ([@JLHwung](https://github.com/JLHwung))
  * `babel-traverse`, `babel-types`
  * [#15661](https://github.com/babel/babel/pull/15661) Improve the type definition of `path.isX` ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-generator`, `babel-types`
  * [#15776](https://github.com/babel/babel/pull/15776) improve SourceLocation typing ([@JLHwung](https://github.com/JLHwung))
  * Other
  * [#15818](https://github.com/babel/babel/pull/15818) build: generate flow typings in prepublish job ([@JLHwung](https://github.com/JLHwung))
  * [#15777](https://github.com/babel/babel/pull/15777) chore: bump dev dependencies and remove .eslintignore ([@JLHwung](https://github.com/JLHwung))
  * `babel-cli`, `babel-core`, `babel-generator`, `babel-helper-builder-react-jsx`, `babel-preset-env`, `babel-standalone`
  * [#15794](https://github.com/babel/babel/pull/15794) Enable `@typescript-eslint/no-redundant-type-constituents` rule ([@JLHwung](https://github.com/JLHwung))
  * `babel-helper-compilation-targets`
  * [#15811](https://github.com/babel/babel/pull/15811) Remove `@babel/core` peerDep from `helper-compilation-targets` ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-parser`
  * [#15793](https://github.com/babel/babel/pull/15793) Use const enum in babel-parser ([@JLHwung](https://github.com/JLHwung))
  * `babel-plugin-transform-runtime`, `babel-traverse`, `babel-types`
  * [#15716](https://github.com/babel/babel/pull/15716) chore: Use `typescript-eslint@v6` with reworked configs ([@JoshuaKGoldberg](https://github.com/JoshuaKGoldberg))
  * `babel-plugin-transform-block-scoping`, `babel-plugin-transform-parameters`, `babel-plugin-transform-regenerator`
  * [#15746](https://github.com/babel/babel/pull/15746) Reduce `transform-block-scoping` loops output size ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-core`
  * [#15923](https://github.com/babel/babel/pull/15923) Only perform config loading re-entrancy check for cjs ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * _Every package_
  * [#15892](https://github.com/babel/babel/pull/15892) Add explicit `.ts`/`.js` extension to all imports in `src` ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-plugin-transform-runtime`, `babel-preset-env`, `babel-runtime-corejs2`
  * [#15660](https://github.com/babel/babel/pull/15660) Fix importing symbol polyfill in `@babel/runtime-corejs2` ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-helper-validator-identifier`
  * [#15957](https://github.com/babel/babel/pull/15957) Update identifier name definitions to Unicode 15.1 ([@JLHwung](https://github.com/JLHwung))
  * `babel-helper-module-transforms`, `babel-plugin-transform-modules-amd`, `babel-plugin-transform-modules-commonjs`, `babel-plugin-transform-modules-umd`
  * [#15898](https://github.com/babel/babel/pull/15898) Fix transform of named import with shadowed namespace import ([@dhlolo](https://github.com/dhlolo))
  * [#15965](https://github.com/babel/babel/pull/15965) Revert Node.js 20.6.0 bug workaround ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-plugin-transform-optional-chaining`
  * [#15888](https://github.com/babel/babel/pull/15888) Fix optional chain optimization in sequence expression ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-helper-fixtures`, `babel-plugin-proposal-function-bind`, `babel-plugin-transform-modules-commonjs`, `babel-preset-env`
  * [#15890](https://github.com/babel/babel/pull/15890) Improve helper-fixtures ([@JLHwung](https://github.com/JLHwung))
  * `babel-parser`
  * [#15901](https://github.com/babel/babel/pull/15901) Revert "Do not record trailing comma pos when `maybeAsyncArrow: false`" ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-preset-env`
  * [#15907](https://github.com/babel/babel/pull/15907) Avoid dynamic require call in preset-env ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-parser`
  * [#15884](https://github.com/babel/babel/pull/15884) Simplify parser errors creation ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-core`, `babel-helper-compilation-targets`, `babel-helper-simple-access`, `babel-parser`, `babel-plugin-syntax-decorators`, `babel-preset-env`, `babel-preset-flow`, `babel-preset-react`, `babel-preset-typescript`, `babel-traverse`, `babel-types`
  * [#15902](https://github.com/babel/babel/pull/15902) extract more test helpers to repo-utils ([@JLHwung](https://github.com/JLHwung))
  * `babel-core`
  * [#15947](https://github.com/babel/babel/pull/15947) Fix compatibility with Node.js 20.6 ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-helper-module-transforms`, `babel-plugin-transform-modules-commonjs`
  * [#15941](https://github.com/babel/babel/pull/15941) Fix compiling duplicate ns imports to lazy CommonJS ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))
  * `babel-types`
  * [#15920](https://github.com/babel/babel/pull/15920) Make `ClassDeclaration["id"]` optional in babel-types ([@jordanbtucker](https://github.com/jordanbtucker))
  * `babel-helper-remap-async-to-generator`, `babel-helper-wrap-function`, `babel-plugin-proposal-explicit-resource-management`, `babel-plugin-proposal-function-sent`, `babel-plugin-transform-async-generator-functions`, `babel-plugin-transform-async-to-generator`, `babel-plugin-transform-block-scoping`, `babel-plugin-transform-class-properties`, `babel-plugin-transform-classes`, `babel-plugin-transform-parameters`, `babel-plugin-transform-runtime`, `babel-preset-env`
  * [#15922](https://github.com/babel/babel/pull/15922) Improve output when wrapping functions (e.g. `async` functions) ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-plugin-transform-typescript`
  * [#15774](https://github.com/babel/babel/pull/15774) fix: `Infinity` in enums ([@liuxingbaoyu](https://github.com/liuxingbaoyu))
  * `babel-helper-module-transforms`, `babel-helper-remap-async-to-generator`, `babel-helper-replace-supers`, `babel-helper-wrap-function`
  * [#15771](https://github.com/babel/babel/pull/15771) Simplify helper dependencies ([@JLHwung](https://github.com/JLHwung))
  * `babel-generator`
  * [#15757](https://github.com/babel/babel/pull/15757) `recordAndTupleSyntaxType` defaults to `"hash"` ([@coderaiser](https://github.com/coderaiser))
  * [#15748](https://github.com/babel/babel/pull/15748) Migrate to `eslint.config.js` ([@JLHwung](https://github.com/JLHwung))
  * [#15758](https://github.com/babel/babel/pull/15758) Use Prettier 3 stable ([@nicolo-ribaudo](https://github.com/nicolo-ribaudo))



## [3.1.31](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.30...v3.1.31) (2023-10-13)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.1.6 to 1.1.7 ([#981](https://github.com/jayree/sfdx-plugin-manifest/issues/981)) ([0a944d8](https://github.com/jayree/sfdx-plugin-manifest/commit/0a944d888677aa683bcc5a8f7721e1dea48d748c))
  * **deps:** bump marked from 5.1.2 to 9.1.0 ([#179](https://github.com/jayree/changelog/issues/179)) ([7d6cef1](https://github.com/jayree/changelog/commit/7d6cef139c85ce6a64a62597b32a6a3e6792e8e9))
* **deps:** bump @salesforce/sf-plugins-core from 3.1.25 to 4.0.0 ([#968](https://github.com/jayree/sfdx-plugin-manifest/issues/968)) ([4229dd1](https://github.com/jayree/sfdx-plugin-manifest/commit/4229dd1288117ccafc60a9ae5ad16c041e9561b9))
  * bump oclif/core ([958834a](https://github.com/salesforcecli/sf-plugins-core/commit/958834af2e052e5c8c3b185d36f8a543e8bcd425))
  * use oclif/core v3 ([d9284e1](https://github.com/salesforcecli/sf-plugins-core/commit/d9284e16f06ba8f0717bfc20992b1c9b36d63d81))
  * bump oclif/core ([958834a](https://github.com/salesforcecli/sf-plugins-core/commit/958834af2e052e5c8c3b185d36f8a543e8bcd425))
  * use oclif/core v3 ([d9284e1](https://github.com/salesforcecli/sf-plugins-core/commit/d9284e16f06ba8f0717bfc20992b1c9b36d63d81))
  * bump oclif/core ([958834a](https://github.com/salesforcecli/sf-plugins-core/commit/958834af2e052e5c8c3b185d36f8a543e8bcd425))
  * use oclif/core v3 ([d9284e1](https://github.com/salesforcecli/sf-plugins-core/commit/d9284e16f06ba8f0717bfc20992b1c9b36d63d81))
  * **deps:** bump @salesforce/kit from 3.0.11 to 3.0.13 ([2789a38](https://github.com/salesforcecli/sf-plugins-core/commit/2789a38bfefdec0edc6469d241a4e2eebbbcfdce))
  * **deps:** bump @salesforce/core from 5.2.10 to 5.3.1 ([a8ddfae](https://github.com/salesforcecli/sf-plugins-core/commit/a8ddfaeb26af68cb64ba2ffd32a37a2036e28ce2))
  * bump core ([7e57f8d](https://github.com/salesforcecli/sf-plugins-core/commit/7e57f8dc70cf3f192aafb0bb6a9de09974203c5a))
  * bump core ([f0257e4](https://github.com/salesforcecli/sf-plugins-core/commit/f0257e4fcc8013e41a8b088cc601734358dd9b90))
  * bump oclif/core ([8d340ce](https://github.com/salesforcecli/sf-plugins-core/commit/8d340ce7addd9fdb11de6ab6195b04eef5f924c5))
  * stop spinners on caught error ([c3242a7](https://github.com/salesforcecli/sf-plugins-core/commit/c3242a7127a2721eea60edad29f3ad72261a96e6))
  * **deps:** bump @salesforce/core from 5.2.1 to 5.2.6 ([3de9cb1](https://github.com/salesforcecli/sf-plugins-core/commit/3de9cb1401a23e139d505e566555df1393b29272))
  * **deps:** bump @oclif/core from 2.12.0 to 2.15.0 ([45a069c](https://github.com/salesforcecli/sf-plugins-core/commit/45a069c2e5f4e41c18069de99eec8656917a6ef3))
  * bump oclif/core ([8d340ce](https://github.com/salesforcecli/sf-plugins-core/commit/8d340ce7addd9fdb11de6ab6195b04eef5f924c5))
  * bump core ([7e57f8d](https://github.com/salesforcecli/sf-plugins-core/commit/7e57f8dc70cf3f192aafb0bb6a9de09974203c5a))
  * bump core ([f0257e4](https://github.com/salesforcecli/sf-plugins-core/commit/f0257e4fcc8013e41a8b088cc601734358dd9b90))
  * bump oclif/core ([8d340ce](https://github.com/salesforcecli/sf-plugins-core/commit/8d340ce7addd9fdb11de6ab6195b04eef5f924c5))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.7.22 to 9.7.24 ([#988](https://github.com/jayree/sfdx-plugin-manifest/issues/988)) ([c4a2700](https://github.com/jayree/sfdx-plugin-manifest/commit/c4a27002a00ef4570957deda6f310e3af1f2bf5a))
  * **deps:** bump fast-xml-parser from 4.2.7 to 4.3.2 ([#1134](https://github.com/forcedotcom/source-deploy-retrieve/issues/1134)) ([fdee418](https://github.com/forcedotcom/source-deploy-retrieve/commit/fdee41810a9cd053c192d5bd4ecc3d6dcb605271))
  * include line/col numbers in deploy failures ([#1130](https://github.com/forcedotcom/source-deploy-retrieve/issues/1130)) ([dc6320f](https://github.com/forcedotcom/source-deploy-retrieve/commit/dc6320fca42c89e315e70c5332f896ca1985681b))



## [3.1.30](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.29...v3.1.30) (2023-10-06)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.1.5 to 1.1.6 ([#971](https://github.com/jayree/sfdx-plugin-manifest/issues/971)) ([2a034b1](https://github.com/jayree/sfdx-plugin-manifest/commit/2a034b139db0f55ad912e3f1085d7ac300232622))
  * **deps:** bump marked-terminal from 5.2.0 to 6.0.0 ([#170](https://github.com/jayree/changelog/issues/170)) ([26af902](https://github.com/jayree/changelog/commit/26af902cf268a0c134794d7c92417d478b2adb3e))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.7.18 to 9.7.22 ([#970](https://github.com/jayree/sfdx-plugin-manifest/issues/970)) ([f08f8eb](https://github.com/jayree/sfdx-plugin-manifest/commit/f08f8ebca325c74024e6f76f17979269e25c7148))
  * metadata type support for ExtlClntAppConfigurablePolicies ([9aeb1cc](https://github.com/forcedotcom/source-deploy-retrieve/commit/9aeb1ccf5ac520a37b074cd3911d996fe048f8e7))
  * one-off handling of 1 html entity ([#1128](https://github.com/forcedotcom/source-deploy-retrieve/issues/1128)) ([544bccb](https://github.com/forcedotcom/source-deploy-retrieve/commit/544bccbeba8af94233ee102906ac5959403869de))
  * support metadata type EventRelayConfig ([#1129](https://github.com/forcedotcom/source-deploy-retrieve/issues/1129)) ([d41afe8](https://github.com/forcedotcom/source-deploy-retrieve/commit/d41afe875bdcbaa4d8a67b1ec7d5fec2e1acd398))
  * **deps:** bump @salesforce/core from 5.2.10 to 5.3.1 ([#1123](https://github.com/forcedotcom/source-deploy-retrieve/issues/1123)) ([85c247b](https://github.com/forcedotcom/source-deploy-retrieve/commit/85c247b5d772a50e1470d2b2001c23f4c6e8178a))
* **deps:** bump fast-xml-parser from 4.3.1 to 4.3.2 ([#973](https://github.com/jayree/sfdx-plugin-manifest/issues/973)) ([c8e13c9](https://github.com/jayree/sfdx-plugin-manifest/commit/c8e13c9e593e3d770b82a8f107c6298083e8c576))
  *   fix `jObj.hasOwnProperty` when give input is null (By [Arda TANRIKULU](https://github.com/ardatan))



## [3.1.29](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.28...v3.1.29) (2023-09-29)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 3.1.23 to 3.1.25 ([#960](https://github.com/jayree/sfdx-plugin-manifest/issues/960)) ([3041162](https://github.com/jayree/sfdx-plugin-manifest/commit/304116273398b337e9d66f64507621535829f8d9))
  * **deps:** bump @salesforce/core from 5.2.9 to 5.2.10 ([dcabda3](https://github.com/salesforcecli/sf-plugins-core/commit/dcabda3e3573883ae6396e961528602020931442))
  * **deps:** bump get-func-name from 2.0.0 to 2.0.2 ([7437cf0](https://github.com/salesforcecli/sf-plugins-core/commit/7437cf0ead86fc40cf1eed1b95859f22c683cf38))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.7.15 to 9.7.18 ([#959](https://github.com/jayree/sfdx-plugin-manifest/issues/959)) ([06c4158](https://github.com/jayree/sfdx-plugin-manifest/commit/06c4158ec8ca6aded8dc005d694acb4ab56dff35))
  * **deps:** bump @salesforce/core from 5.2.9 to 5.2.10 ([#1116](https://github.com/forcedotcom/source-deploy-retrieve/issues/1116)) ([5cf4338](https://github.com/forcedotcom/source-deploy-retrieve/commit/5cf4338a4d59f56f855017176aa8ffc6ab575361))
  * new coverage locations ([#1119](https://github.com/forcedotcom/source-deploy-retrieve/issues/1119)) ([9e6e076](https://github.com/forcedotcom/source-deploy-retrieve/commit/9e6e076520332812c922388b836be28af26ec6b5))
  * **mdTypes:** add ConversationChannelDefinition support ([f82fa77](https://github.com/forcedotcom/source-deploy-retrieve/commit/f82fa77269b645ed1c25cdccc845f7699b93ad14))



## [3.1.28](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.27...v3.1.28) (2023-09-28)


### Bug Fixes

* **deps:** bump fast-xml-parser from 4.2.7 to 4.3.1 ([#951](https://github.com/jayree/sfdx-plugin-manifest/issues/951)) ([476827d](https://github.com/jayree/sfdx-plugin-manifest/commit/476827d0199cf991b17a53f070c1f1318bbc4aef))
  *   revert back "Fix typings for builder and parser to make return type generic" to avoid failure of existing projects. Need to decide a common approach.
  *   Fix stopNodes to work with removeNSPrefix ([#607](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/607)) ([#608](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/608)) (By \[Craig Andrews\][https://github.com/candrews](https://github.com/candrews)))
  *   Fix [#610](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/610) ignore properties set to Object.prototype
  *   Fix typings for builder and parser to make return type generic (By [Sarah Dayan](https://github.com/sarahdayan))
* **deps:** bump get-func-name from 2.0.0 to 2.0.2 ([#950](https://github.com/jayree/sfdx-plugin-manifest/issues/950)) ([d4776da](https://github.com/jayree/sfdx-plugin-manifest/commit/d4776da819f52bba8336d87dd4ec6db269ce8408))



## [3.1.27](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.26...v3.1.27) (2023-09-22)


### Bug Fixes

* add oclif.lock ([e962837](https://github.com/jayree/sfdx-plugin-manifest/commit/e962837230a40b18ed174d08b8fb37e684412818))
* **deps:** bump @salesforce/sf-plugins-core from 3.1.22 to 3.1.23 ([#949](https://github.com/jayree/sfdx-plugin-manifest/issues/949)) ([86cbdf5](https://github.com/jayree/sfdx-plugin-manifest/commit/86cbdf5dcdcb806fa46f39394a48abb767eb228a))
  * **deps:** bump @salesforce/core from 5.2.7 to 5.2.9 ([143aa88](https://github.com/salesforcecli/sf-plugins-core/commit/143aa88f2821b6f6bc40e437347fdd653368e3f3))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.7.13 to 9.7.15 ([#948](https://github.com/jayree/sfdx-plugin-manifest/issues/948)) ([e65079c](https://github.com/jayree/sfdx-plugin-manifest/commit/e65079cf70d02b6343021e6127515c564293c7f4))
  * **deps:** bump @salesforce/core from 5.2.7 to 5.2.9 ([#1111](https://github.com/forcedotcom/source-deploy-retrieve/issues/1111)) ([da20fb4](https://github.com/forcedotcom/source-deploy-retrieve/commit/da20fb463b27514e4b05e563530282f17b835335))
  * handle opt-in force-ignore (directories fix) ([8c619a8](https://github.com/forcedotcom/source-deploy-retrieve/commit/8c619a82d9b517c58611333d1461d2803481d028))



## [3.1.26](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.25...v3.1.26) (2023-09-15)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 9.7.9 to 9.7.13 ([#929](https://github.com/jayree/sfdx-plugin-manifest/issues/929)) ([5e305ea](https://github.com/jayree/sfdx-plugin-manifest/commit/5e305ea64b31ffaf1bc6898879f47f3c29606e45))
  * retry server enomem ([#1103](https://github.com/forcedotcom/source-deploy-retrieve/issues/1103)) ([987c77d](https://github.com/forcedotcom/source-deploy-retrieve/commit/987c77dd63da7122120ce2febd9d9c9b15e869e0))
  * **deps:** bump @salesforce/core from 5.2.6 to 5.2.7 ([#1107](https://github.com/forcedotcom/source-deploy-retrieve/issues/1107)) ([35b8850](https://github.com/forcedotcom/source-deploy-retrieve/commit/35b8850e25ad1197ed16e0b3d0d673f0af46b5ca))
  * **deps:** bump proxy-agent from 6.3.0 to 6.3.1 ([#1105](https://github.com/forcedotcom/source-deploy-retrieve/issues/1105)) ([268fa40](https://github.com/forcedotcom/source-deploy-retrieve/commit/268fa40ec5b8d159a397a72d6ad8bc975e46d797))



## [3.1.25](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.24...v3.1.25) (2023-09-06)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 3.1.20 to 3.1.22 ([#919](https://github.com/jayree/sfdx-plugin-manifest/issues/919)) ([e12eacf](https://github.com/jayree/sfdx-plugin-manifest/commit/e12eacf367825989380c460adb36b793d5148498))
  * use oclif/core v3 ([d9284e1](https://github.com/salesforcecli/sf-plugins-core/commit/d9284e16f06ba8f0717bfc20992b1c9b36d63d81))
  * **deps:** bump @oclif/core from 2.12.0 to 2.15.0 ([45a069c](https://github.com/salesforcecli/sf-plugins-core/commit/45a069c2e5f4e41c18069de99eec8656917a6ef3))
  * **deps:** bump @salesforce/core from 5.2.1 to 5.2.6 ([3de9cb1](https://github.com/salesforcecli/sf-plugins-core/commit/3de9cb1401a23e139d505e566555df1393b29272))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.7.6 to 9.7.9 ([#923](https://github.com/jayree/sfdx-plugin-manifest/issues/923)) ([c4c2ff4](https://github.com/jayree/sfdx-plugin-manifest/commit/c4c2ff4ddad6255710756bb34e4693dfbbe0b24f))
  * @W-12612279 Adding FundraisingConfig to metadata registry ([#1085](https://github.com/forcedotcom/source-deploy-retrieve/issues/1085)) ([e5c23d8](https://github.com/forcedotcom/source-deploy-retrieve/commit/e5c23d8f33a3cf7d864a49bcdb7d6f820ee83a04))
  * **deps:** bump @salesforce/kit from 3.0.9 to 3.0.11 ([#1090](https://github.com/forcedotcom/source-deploy-retrieve/issues/1090)) ([17c4ef0](https://github.com/forcedotcom/source-deploy-retrieve/commit/17c4ef059d9f9585613c2ee6707ffe8449358600))
  * Revert "feat!: component set components are now DecodableMaps (#1080)" (#1101) ([615c477](https://github.com/forcedotcom/source-deploy-retrieve/commit/615c477f777d71742c5a741e3852b3f780bf44c0)), closes [#1080](https://github.com/forcedotcom/source-deploy-retrieve/issues/1080) [#1101](https://github.com/forcedotcom/source-deploy-retrieve/issues/1101)



## [3.1.24](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.23...v3.1.24) (2023-09-04)


### Bug Fixes

* pin SDR to 9.7.6 as workaround for DecodeableMap issue ([b6493b9](https://github.com/jayree/sfdx-plugin-manifest/commit/b6493b9ea37315a3fe2f42ed067b25da7a19b08f))



## [3.1.23](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.22...v3.1.23) (2023-09-01)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 3.1.18 to 3.1.20 ([#908](https://github.com/jayree/sfdx-plugin-manifest/issues/908)) ([2ff6416](https://github.com/jayree/sfdx-plugin-manifest/commit/2ff6416d473430d2215856b781a02137df6e7cd8))
  * bump oclif/core ([d1e15a8](https://github.com/salesforcecli/sf-plugins-core/commit/d1e15a8eb1cf68abdbe7abb72b3bbd3b97dde5e8))
  * **deps:** bump @salesforce/kit from 3.0.9 to 3.0.11 ([903d3f9](https://github.com/salesforcecli/sf-plugins-core/commit/903d3f99206bfd987d6f36b4d67f534fab15a48c))



## [3.1.22](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.21...v3.1.22) (2023-08-27)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 9.7.7 to 9.7.8 ([#899](https://github.com/jayree/sfdx-plugin-manifest/issues/899)) ([3e90b1f](https://github.com/jayree/sfdx-plugin-manifest/commit/3e90b1f97ef2da14c0106cbe30e266192ddcb428))
  * **deps:** bump @salesforce/kit from 3.0.9 to 3.0.11 ([#1090](https://github.com/forcedotcom/source-deploy-retrieve/issues/1090)) ([17c4ef0](https://github.com/forcedotcom/source-deploy-retrieve/commit/17c4ef059d9f9585613c2ee6707ffe8449358600))



## [3.1.21](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.20...v3.1.21) (2023-08-25)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 3.1.15 to 3.1.18 ([#895](https://github.com/jayree/sfdx-plugin-manifest/issues/895)) ([5b34ac9](https://github.com/jayree/sfdx-plugin-manifest/commit/5b34ac95f40b20a915599e64b106e66612759273))
  * **deps:** bump @salesforce/ts-types from 2.0.6 to 2.0.7 ([1f572f2](https://github.com/salesforcecli/sf-plugins-core/commit/1f572f240a4220f723dfff4efb09612069a13079))
  * use getPluginsList to prep for oclif/core v3 ([#377](https://github.com/salesforcecli/sf-plugins-core/issues/377)) ([716f4f8](https://github.com/salesforcecli/sf-plugins-core/commit/716f4f8f615cad1d5ede54b4ba458c2517bf8297))
  * **deps:** bump @salesforce/core from 5.2.0 to 5.2.1 ([bf2ba9d](https://github.com/salesforcecli/sf-plugins-core/commit/bf2ba9d930c6bc64bcb8b40cf037efae4d462e21))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.7.4 to 9.7.7 ([#894](https://github.com/jayree/sfdx-plugin-manifest/issues/894)) ([d80690c](https://github.com/jayree/sfdx-plugin-manifest/commit/d80690c95047baa761f8305e1c13b7b13822c948))
  * **deps:** bump @salesforce/core from 5.2.0 to 5.2.1 ([#1084](https://github.com/forcedotcom/source-deploy-retrieve/issues/1084)) ([d5dfb49](https://github.com/forcedotcom/source-deploy-retrieve/commit/d5dfb491d7c4e0922bdce9e9101ac7da52d88c38))
  * @W-12612279 Adding FundraisingConfig to metadata registry ([#1085](https://github.com/forcedotcom/source-deploy-retrieve/issues/1085)) ([e5c23d8](https://github.com/forcedotcom/source-deploy-retrieve/commit/e5c23d8f33a3cf7d864a49bcdb7d6f820ee83a04))
  * **deps:** bump @salesforce/ts-types from 2.0.6 to 2.0.7 ([#1083](https://github.com/forcedotcom/source-deploy-retrieve/issues/1083)) ([a239052](https://github.com/forcedotcom/source-deploy-retrieve/commit/a239052fb3cb0546c1b7956231837bdfa63a911b))
* **deps:** bump tslib from 2.6.1 to 2.6.2 ([#888](https://github.com/jayree/sfdx-plugin-manifest/issues/888)) ([edf243a](https://github.com/jayree/sfdx-plugin-manifest/commit/edf243a4a25d5acf4d03cd63fa396bfee8a96c78))
  * Fix path to `exports["module"]["types"]` by @andrewbranch in https://github.com/microsoft/tslib/pull/217



## [3.1.20](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.19...v3.1.20) (2023-08-18)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.1.4 to 1.1.5 ([#876](https://github.com/jayree/sfdx-plugin-manifest/issues/876)) ([a9f6263](https://github.com/jayree/sfdx-plugin-manifest/commit/a9f6263b66125cb5d2aab9e7a4f3120d3517f839))
  * **deps:** bump marked from 5.1.1 to 5.1.2 ([#122](https://github.com/jayree/changelog/issues/122)) ([4bf010b](https://github.com/jayree/changelog/commit/4bf010b0927bd6a73d5e543a645314bdaafa0f22))
* **deps:** bump @salesforce/sf-plugins-core from 3.1.14 to 3.1.15 ([#877](https://github.com/jayree/sfdx-plugin-manifest/issues/877)) ([e2a494f](https://github.com/jayree/sfdx-plugin-manifest/commit/e2a494f8a3e8d2581647e558d0cb723cd591f1e8))
  * **deps:** bump @salesforce/kit from 3.0.8 to 3.0.9 ([f620678](https://github.com/salesforcecli/sf-plugins-core/commit/f620678e90a099f3f2febe2501ab8ac58035ab01))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.7.3 to 9.7.4 ([#879](https://github.com/jayree/sfdx-plugin-manifest/issues/879)) ([09724b2](https://github.com/jayree/sfdx-plugin-manifest/commit/09724b26beaf2a45db50138a3343a27bb242eb5d))
  * match using decoded component keys in ComponentSet.has() ([#1070](https://github.com/forcedotcom/source-deploy-retrieve/issues/1070)) ([a113e91](https://github.com/forcedotcom/source-deploy-retrieve/commit/a113e91867d39db5c9525336864d825d3a3e05b1))



## [3.1.19](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.18...v3.1.19) (2023-08-12)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 3.1.13 to 3.1.14 ([#866](https://github.com/jayree/sfdx-plugin-manifest/issues/866)) ([6464fd6](https://github.com/jayree/sfdx-plugin-manifest/commit/6464fd698530b6831067678bb709bc33345ddbbe))
  * bump sfdx-core to v5 ([74a7a85](https://github.com/salesforcecli/sf-plugins-core/commit/74a7a855910af0d27b2f2f745d59b76f493cbb77))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.7.1 to 9.7.3 ([#862](https://github.com/jayree/sfdx-plugin-manifest/issues/862)) ([0f281dd](https://github.com/jayree/sfdx-plugin-manifest/commit/0f281ddd79325890c31553162ee31e9967ae48e1))
  * **deps:** core5 ([e0c926a](https://github.com/forcedotcom/source-deploy-retrieve/commit/e0c926a958c85c77441515b4392dfdada66f4652))
  * **deps:** bump fast-xml-parser from 4.2.6 to 4.2.7 ([#1068](https://github.com/forcedotcom/source-deploy-retrieve/issues/1068)) ([a67e1ed](https://github.com/forcedotcom/source-deploy-retrieve/commit/a67e1ed342caaeba8bc93e8d0f16ee4553a2f5fb))



## [3.1.18](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.17...v3.1.18) (2023-08-04)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 3.1.12 to 3.1.13 ([#853](https://github.com/jayree/sfdx-plugin-manifest/issues/853)) ([14a59f5](https://github.com/jayree/sfdx-plugin-manifest/commit/14a59f5b9ece487b12fc850f5a7af6ace235ae59))
  * **deps:** bump @oclif/core from 2.9.4 to 2.11.1 ([8189e89](https://github.com/salesforcecli/sf-plugins-core/commit/8189e8910844c58825a0926589348794d6af52b3))
  * bump sfdx-core to v5 ([74a7a85](https://github.com/salesforcecli/sf-plugins-core/commit/74a7a855910af0d27b2f2f745d59b76f493cbb77))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.5.0 to 9.7.1 ([#852](https://github.com/jayree/sfdx-plugin-manifest/issues/852)) ([caae165](https://github.com/jayree/sfdx-plugin-manifest/commit/caae165df31063978b0e6d48919d7e1e6ce2841c))
  * ASM_StdValueSet Registry Update ([#1055](https://github.com/forcedotcom/source-deploy-retrieve/issues/1055)) ([ddae78f](https://github.com/forcedotcom/source-deploy-retrieve/commit/ddae78f4f506ac81e8f3a5eddc57ce4ea2dafa56))
  * add a wildcard expansion to metadata full names when building the CS ([#1063](https://github.com/forcedotcom/source-deploy-retrieve/issues/1063)) ([6a6770b](https://github.com/forcedotcom/source-deploy-retrieve/commit/6a6770b1fc9a263637107b6bdefff863f1eb1264))
  * **deps:** bump fast-xml-parser from 4.2.5 to 4.2.6 ([#1060](https://github.com/forcedotcom/source-deploy-retrieve/issues/1060)) ([12468f0](https://github.com/forcedotcom/source-deploy-retrieve/commit/12468f0c1d3bc111ecac3f4a47660a211b6e20ae))
  * throw when expected file is ENOENT ([#1062](https://github.com/forcedotcom/source-deploy-retrieve/issues/1062)) ([ad3f441](https://github.com/forcedotcom/source-deploy-retrieve/commit/ad3f441fe8b165cd67ceec08713da4ce26c66997))
* **deps:** bump fast-xml-parser from 4.2.6 to 4.2.7 ([#851](https://github.com/jayree/sfdx-plugin-manifest/issues/851)) ([e5f5364](https://github.com/jayree/sfdx-plugin-manifest/commit/e5f53641b8a71bfb968cf018f71cc67683b71a38))
  *   Fix: builder should set text node correctly when only textnode is present ([#589](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/589)) (By [qianqing](https://github.com/joneqian))
  *   Fix: Fix for null and undefined attributes when building xml ([#585](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/585)) ([#598](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/598)). A null or undefined value should be ignored. (By [Eugenio Ceschia](https://github.com/cecia234))



## [3.1.17](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.16...v3.1.17) (2023-08-01)


### Bug Fixes

* **manifestgenerate:** fix exclude-managed and exclude-all flag ([3410080](https://github.com/jayree/sfdx-plugin-manifest/commit/3410080ca63fd7c4d9c1d58ba08a086edc5a94a4))



## [3.1.16](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.15...v3.1.16) (2023-07-28)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 3.1.10 to 3.1.12 ([#832](https://github.com/jayree/sfdx-plugin-manifest/issues/832)) ([e4f52f6](https://github.com/jayree/sfdx-plugin-manifest/commit/e4f52f65e0ce905bfdbeded5ffc71dcb4e90b11a))
  * **deps:** bump @oclif/core from 2.9.3 to 2.9.4 ([4b88222](https://github.com/salesforcecli/sf-plugins-core/commit/4b882229e193c105bb7874e1d36f6b1e141fe06b))
  * **deps:** bump @salesforce/kit from 3.0.5 to 3.0.6 ([03713bc](https://github.com/salesforcecli/sf-plugins-core/commit/03713bc171d5f2212b389e4c41ac0b572dc940d7))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.4.2 to 9.5.0 ([#841](https://github.com/jayree/sfdx-plugin-manifest/issues/841)) ([19c0ae9](https://github.com/jayree/sfdx-plugin-manifest/commit/19c0ae9223740722b20972f28fc360bf1f02ec9e))
  * **md-types:** messagingChannel ([#1054](https://github.com/forcedotcom/source-deploy-retrieve/issues/1054)) ([afcff87](https://github.com/forcedotcom/source-deploy-retrieve/commit/afcff87c773a118e12229ce98076688047af0734))
  * spread/push argument limits ([#1046](https://github.com/forcedotcom/source-deploy-retrieve/issues/1046)) ([f878d65](https://github.com/forcedotcom/source-deploy-retrieve/commit/f878d65977cbed6d8a4d3dc1924f14084efcf141))
  * missing stdValue ([#1052](https://github.com/forcedotcom/source-deploy-retrieve/issues/1052)) ([0c29b11](https://github.com/forcedotcom/source-deploy-retrieve/commit/0c29b11b943e4d6f3b97acd9ee39a3480982c20a))
  * **deps:** bump @salesforce/kit from 3.0.4 to 3.0.6 ([#1051](https://github.com/forcedotcom/source-deploy-retrieve/issues/1051)) ([2d2c94d](https://github.com/forcedotcom/source-deploy-retrieve/commit/2d2c94d19ce38e9400f048bbaf88cea13ffa250e))
  * **deps:** bump proxy-agent from 6.2.2 to 6.3.0 ([#1050](https://github.com/forcedotcom/source-deploy-retrieve/issues/1050)) ([8928932](https://github.com/forcedotcom/source-deploy-retrieve/commit/8928932b4f70723fc29e6b06e5eda1e5061a4ad5))
* **deps:** bump tslib from 2.6.0 to 2.6.1 ([#833](https://github.com/jayree/sfdx-plugin-manifest/issues/833)) ([44f34e2](https://github.com/jayree/sfdx-plugin-manifest/commit/44f34e2158eee12c309079aca64d2c9e9442fce7))
  * Allow functions as values in __addDisposableResource by @rbuckton in https://github.com/microsoft/tslib/pull/215
  * Stop using es6 syntax in the es6 file by @andrewbranch in https://github.com/microsoft/tslib/pull/216



## [3.1.15](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.14...v3.1.15) (2023-07-21)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.1.3 to 1.1.4 ([#823](https://github.com/jayree/sfdx-plugin-manifest/issues/823)) ([77beb54](https://github.com/jayree/sfdx-plugin-manifest/commit/77beb54395438d3ecfeb91bfc368767cbcc8954b))
  * **deps:** bump marked from 5.0.5 to 5.1.0 ([#84](https://github.com/jayree/changelog/issues/84)) ([5234b8a](https://github.com/jayree/changelog/commit/5234b8a971b6d8068902d2c238046ec56ca2ff70))
  * **deps:** bump marked from 5.1.0 to 5.1.1 ([#107](https://github.com/jayree/changelog/issues/107)) ([ff5f857](https://github.com/jayree/changelog/commit/ff5f85791ee54ffb9d347b4fd82ae584d4db7f04))
  * **deps:** bump semver from 7.5.1 to 7.5.2 ([#85](https://github.com/jayree/changelog/issues/85)) ([b9f7aba](https://github.com/jayree/changelog/commit/b9f7aba71b1800e5164880c7cf01db30d377495e))
  * **deps:** bump semver from 7.5.2 to 7.5.3 ([#91](https://github.com/jayree/changelog/issues/91)) ([1c733ee](https://github.com/jayree/changelog/commit/1c733eec6d26f1eb3c80b7b0557aa8f9345de5b2))
  * **deps:** bump semver from 7.5.3 to 7.5.4 ([#106](https://github.com/jayree/changelog/issues/106)) ([d992f2c](https://github.com/jayree/changelog/commit/d992f2ced73e51571a0dc1c87a67b4e96d8d1494))
* **deps:** bump @salesforce/sf-plugins-core from 3.1.7 to 3.1.10 ([#825](https://github.com/jayree/sfdx-plugin-manifest/issues/825)) ([2d6c381](https://github.com/jayree/sfdx-plugin-manifest/commit/2d6c381b511f5e06a61c5998084067099d289431))
  * **deps:** bump @oclif/core from 2.8.11 to 2.9.3 ([8c4d954](https://github.com/salesforcecli/sf-plugins-core/commit/8c4d954a005e19ef0f1fa6244c61c57f57c6431d))
  * **deps:** bump @salesforce/core from 4.3.10 to 4.3.11 ([4661225](https://github.com/salesforcecli/sf-plugins-core/commit/4661225549588806131cab76c701ef01fa63b0f0))
  * **deps:** remove hooks docs, add docs for stubUx functions, bump deps ([#347](https://github.com/salesforcecli/sf-plugins-core/issues/347)) ([765fc17](https://github.com/salesforcecli/sf-plugins-core/commit/765fc1759c8ca20c92d8b1e88686e4d0fdc5296f))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.3.4 to 9.4.2 ([#828](https://github.com/jayree/sfdx-plugin-manifest/issues/828)) ([100f04c](https://github.com/jayree/sfdx-plugin-manifest/commit/100f04c02e4a4625fd70be525c9a147fe9fde089))
  * **md-types:** ServiceProcess and ProcessFlowMigration ([#1039](https://github.com/forcedotcom/source-deploy-retrieve/issues/1039)) ([2e3f49d](https://github.com/forcedotcom/source-deploy-retrieve/commit/2e3f49d204be064f153b4b317da8bfab6d1809c6))
  * **deps:** bump @salesforce/ts-types from 2.0.3 to 2.0.5 ([#1044](https://github.com/forcedotcom/source-deploy-retrieve/issues/1044)) ([2f5a70b](https://github.com/forcedotcom/source-deploy-retrieve/commit/2f5a70bdce4c955d9244c3990be20e82f537eee1))
  * **deps:** bump proxy-agent from 6.2.1 to 6.2.2 ([#1041](https://github.com/forcedotcom/source-deploy-retrieve/issues/1041)) ([57bf5ab](https://github.com/forcedotcom/source-deploy-retrieve/commit/57bf5abf555e5d17fd6934ac9057aa5339694580))
* **deps:** bump fast-xml-parser from 4.2.5 to 4.2.6 ([#831](https://github.com/jayree/sfdx-plugin-manifest/issues/831)) ([42ade74](https://github.com/jayree/sfdx-plugin-manifest/commit/42ade74739cda52395b7a4c2cff0f574e611d21d))
  *   Remove trailing slash from jPath for self-closing tags ([#595](https://redirect.github.com/NaturalIntelligence/fast-xml-parser/issues/595)) (By [Maciej Radzikowski](https://github.com/m-radzikowski))
* **deps:** bump isomorphic-git from 1.24.3 to 1.24.5 ([#822](https://github.com/jayree/sfdx-plugin-manifest/issues/822)) ([b191a78](https://github.com/jayree/sfdx-plugin-manifest/commit/b191a78b36b57be8561c4520e516aca2e52966e4))
  * checking Promise object in filesystem [#1782](https://github.com/isomorphic-git/isomorphic-git/issues/1782) ([#1795](https://github.com/isomorphic-git/isomorphic-git/issues/1795)) ([3a39a83](https://github.com/isomorphic-git/isomorphic-git/commit/3a39a83d6a486b9a70c563f24c1751343eb2117c))
  * don't consider identical oids as ambiguous in expandOid ([#1789](https://github.com/isomorphic-git/isomorphic-git/issues/1789)) ([#1790](https://github.com/isomorphic-git/isomorphic-git/issues/1790)) ([d72cf91](https://github.com/isomorphic-git/isomorphic-git/commit/d72cf9160cfeb17ae0a566263d184da06562db0d))



## [3.1.14](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.13...v3.1.14) (2023-07-19)


### Bug Fixes

* **deps:** bump word-wrap from 1.2.3 to 1.2.4 ([#816](https://github.com/jayree/sfdx-plugin-manifest/issues/816)) ([833f6db](https://github.com/jayree/sfdx-plugin-manifest/commit/833f6dbae1374bf9feec7530f6c54f0b02268834))
  * Remove default indent by @mohd-akram in https://github.com/jonschlinkert/word-wrap/pull/24
  * 🔒fix: CVE 2023 26115 (2) by @OlafConijn in https://github.com/jonschlinkert/word-wrap/pull/41
  * :lock: fix: CVE-2023-26115 by @aashutoshrathi in https://github.com/jonschlinkert/word-wrap/pull/33
  * chore: publish workflow by @OlafConijn in https://github.com/jonschlinkert/word-wrap/pull/42
  * @mohd-akram made their first contribution in https://github.com/jonschlinkert/word-wrap/pull/24
  * @OlafConijn made their first contribution in https://github.com/jonschlinkert/word-wrap/pull/41
  * @aashutoshrathi made their first contribution in https://github.com/jonschlinkert/word-wrap/pull/33



## [3.1.13](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.12...v3.1.13) (2023-07-14)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 3.1.4 to 3.1.7 ([#805](https://github.com/jayree/sfdx-plugin-manifest/issues/805)) ([65b69d7](https://github.com/jayree/sfdx-plugin-manifest/commit/65b69d7db139d0dbd722c4af81acb49f0fa8b291))
  * **deps:** bump @salesforce/kit from 3.0.3 to 3.0.4 ([8793632](https://github.com/salesforcecli/sf-plugins-core/commit/879363260f5b1cb80ea56a1a1fd455201fe96c66))
  * **deps:** bump semver from 5.7.1 to 5.7.2 ([103c4b9](https://github.com/salesforcecli/sf-plugins-core/commit/103c4b94d5c217bb26cad4b9e6279aa9d2a91b68))
  * **deps:** bump @salesforce/core from 4.3.2 to 4.3.8 ([f600baf](https://github.com/salesforcecli/sf-plugins-core/commit/f600baf48925ce91c6e27969e48c3907ac7e7b43))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.3.2 to 9.3.4 ([#808](https://github.com/jayree/sfdx-plugin-manifest/issues/808)) ([b8e73bd](https://github.com/jayree/sfdx-plugin-manifest/commit/b8e73bdcf32c38361b1d6b1cd41001ea60fa83be))
  * **deps:** bump @salesforce/kit from 3.0.3 to 3.0.4 ([#1036](https://github.com/forcedotcom/source-deploy-retrieve/issues/1036)) ([7ea893e](https://github.com/forcedotcom/source-deploy-retrieve/commit/7ea893edb268fd422cf55a82b7f567ce5b0236e9))
  * add mobile plugin types to registry ([#1033](https://github.com/forcedotcom/source-deploy-retrieve/issues/1033)) ([09a2648](https://github.com/forcedotcom/source-deploy-retrieve/commit/09a2648d50bd269e26424f79e08b245798f6baf5))
* **deps:** bump isomorphic-git from 1.24.2 to 1.24.3 ([#802](https://github.com/jayree/sfdx-plugin-manifest/issues/802)) ([a8db996](https://github.com/jayree/sfdx-plugin-manifest/commit/a8db9967f03c0f422d4d27797998b955542a1b35))
  * prevent invalid HEAD state, when renaming current branch ([#1784](https://github.com/isomorphic-git/isomorphic-git/issues/1784)) ([1b7a893](https://github.com/isomorphic-git/isomorphic-git/commit/1b7a8931da9d74edeba7fd7553fdf801583ac07f)), closes [#1783](https://github.com/isomorphic-git/isomorphic-git/issues/1783)



## [3.1.12](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.11...v3.1.12) (2023-07-11)


### Bug Fixes

* **deps:** bump semver from 5.7.1 to 5.7.2 ([#801](https://github.com/jayree/sfdx-plugin-manifest/issues/801)) ([20e25d3](https://github.com/jayree/sfdx-plugin-manifest/commit/20e25d3f424bbbd9d8ac040204230ae226e35378))
  * [`2f8fd41`](https://github.com/npm/node-semver/commit/2f8fd41487acf380194579ecb6f8b1bbfe116be0) [#585](https://github.com/npm/node-semver/pull/585) better handling of whitespace (#585) (@joaomoreno, @lukekarrys)



## [3.1.11](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.10...v3.1.11) (2023-07-10)


### Bug Fixes

* **deps:** bump tough-cookie from 4.1.2 to 4.1.3 ([#800](https://github.com/jayree/sfdx-plugin-manifest/issues/800)) ([f2423bc](https://github.com/jayree/sfdx-plugin-manifest/commit/f2423bc9c6d197118103af923d25500cdf19f523))



## [3.1.10](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.9...v3.1.10) (2023-07-07)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 3.1.3 to 3.1.4 ([#795](https://github.com/jayree/sfdx-plugin-manifest/issues/795)) ([633fa3f](https://github.com/jayree/sfdx-plugin-manifest/commit/633fa3fc64deefaa59e29d3209100ca4a424df3b))
  * **deps:** bump @oclif/core from 2.8.7 to 2.8.11 ([78059e7](https://github.com/salesforcecli/sf-plugins-core/commit/78059e7c08afbf0d0173c65914d9ccabc50914e9))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.3.0 to 9.3.2 ([#789](https://github.com/jayree/sfdx-plugin-manifest/issues/789)) ([a821f8c](https://github.com/jayree/sfdx-plugin-manifest/commit/a821f8c37f0b400b995240e146ad2471c8162944))
  * add AQLMUFInterval StandardValueSet ([#1030](https://github.com/forcedotcom/source-deploy-retrieve/issues/1030)) ([3ab3931](https://github.com/forcedotcom/source-deploy-retrieve/commit/3ab39312be8e75b412a87984e0fdad3ec00ec2ce))



## [3.1.9](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.8...v3.1.9) (2023-06-30)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 3.1.2 to 3.1.3 ([#787](https://github.com/jayree/sfdx-plugin-manifest/issues/787)) ([1bed846](https://github.com/jayree/sfdx-plugin-manifest/commit/1bed84639a3c8e78224d6cbc5500769afddca65a))
  * **deps:** bump @salesforce/core from 4.3.1 to 4.3.2 ([e6f08a3](https://github.com/salesforcecli/sf-plugins-core/commit/e6f08a3676837f28098a7dcb4c53fbf6fb03f5f8))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.2.5 to 9.3.0 ([#784](https://github.com/jayree/sfdx-plugin-manifest/issues/784)) ([8afd9de](https://github.com/jayree/sfdx-plugin-manifest/commit/8afd9de8e82eb6f5c3ba4ce9bbcc25bf18d9bceb))
  * allowUnsetEnvVariable ([#1019](https://github.com/forcedotcom/source-deploy-retrieve/issues/1019)) ([0eeaccf](https://github.com/forcedotcom/source-deploy-retrieve/commit/0eeaccfb1ed05ad742a1472cc025fe2c4cabee5e))
  * **deps:** bump fast-xml-parser from 4.2.4 to 4.2.5 ([#1024](https://github.com/forcedotcom/source-deploy-retrieve/issues/1024)) ([93427a0](https://github.com/forcedotcom/source-deploy-retrieve/commit/93427a05489fbadb236415015cdf2b80c39603e8))
  * restore missing error actions ([#1020](https://github.com/forcedotcom/source-deploy-retrieve/issues/1020)) ([dbbeb21](https://github.com/forcedotcom/source-deploy-retrieve/commit/dbbeb21dcb4a5f04234fe276c436359523a4c904))
  * Sm/connection-resolve-skip-missing-components ([#1021](https://github.com/forcedotcom/source-deploy-retrieve/issues/1021)) ([ad4068d](https://github.com/forcedotcom/source-deploy-retrieve/commit/ad4068de9890291b9c3c72691dfd362e116758c0))
* **deps:** bump tslib from 2.5.3 to 2.6.0 ([#785](https://github.com/jayree/sfdx-plugin-manifest/issues/785)) ([58f53f3](https://github.com/jayree/sfdx-plugin-manifest/commit/58f53f37b9c5c3272bcaebbb9940f9ac58b52ee5))
  * Add helpers for `using` and `await using` by @rbuckton in https://github.com/microsoft/tslib/pull/213



## [3.1.8](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.7...v3.1.8) (2023-06-23)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 3.1.0 to 3.1.2 ([#770](https://github.com/jayree/sfdx-plugin-manifest/issues/770)) ([31e680d](https://github.com/jayree/sfdx-plugin-manifest/commit/31e680d6c629dd6689754336e670c5840512983b))
  * **deps:** bump @salesforce/core from 4.3.0 to 4.3.1 ([636d890](https://github.com/salesforcecli/sf-plugins-core/commit/636d890c79ef2addee4cb4fa1c7d4b3ca381595d))
  * **deps:** bump @oclif/core from 2.8.6 to 2.8.7 ([d30f819](https://github.com/salesforcecli/sf-plugins-core/commit/d30f819f1478c9fcaeb5ea25804f2694c04c817a))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.2.2 to 9.2.5 ([#776](https://github.com/jayree/sfdx-plugin-manifest/issues/776)) ([666221d](https://github.com/jayree/sfdx-plugin-manifest/commit/666221defaacad84a89c860bff5983e5d2ddf000))
  * update metadata names for mobile settings and policies ([#1013](https://github.com/forcedotcom/source-deploy-retrieve/issues/1013)) ([4b6a8ff](https://github.com/forcedotcom/source-deploy-retrieve/commit/4b6a8ffbed3927b94e1e67af3b46837f94620a01))
  * better output for mystery component ([#1018](https://github.com/forcedotcom/source-deploy-retrieve/issues/1018)) ([bcc2c4d](https://github.com/forcedotcom/source-deploy-retrieve/commit/bcc2c4dbbd87ffcb5daddbe8a1036d1dc6efceab))
  * **deps:** bump @salesforce/core from 4.3.0 to 4.3.1 ([#1016](https://github.com/forcedotcom/source-deploy-retrieve/issues/1016)) ([24b99e4](https://github.com/forcedotcom/source-deploy-retrieve/commit/24b99e45fdd4998f319804c446b62ce0f9d83eff))
* **deps:** bump fast-xml-parser from 4.2.4 to 4.2.5 ([#778](https://github.com/jayree/sfdx-plugin-manifest/issues/778)) ([bc1cbda](https://github.com/jayree/sfdx-plugin-manifest/commit/bc1cbdad3219280f9fc766406177829d71fd90f6))
  *   change code implementation
* **deps:** bump isomorphic-git from 1.23.0 to 1.24.2 ([#772](https://github.com/jayree/sfdx-plugin-manifest/issues/772)) ([6145083](https://github.com/jayree/sfdx-plugin-manifest/commit/6145083ec631bfc5729c18ca49b17be29050aaed))
  * Added 'parallel' parameter ([#1767](https://github.com/isomorphic-git/isomorphic-git/issues/1767)) ([2942c85](https://github.com/isomorphic-git/isomorphic-git/commit/2942c85b0a5763d841babeb359c0d36ad97dfab5))
  * force CI/CD to Release new version ([#1775](https://github.com/isomorphic-git/isomorphic-git/issues/1775)) ([fb62b34](https://github.com/isomorphic-git/isomorphic-git/commit/fb62b345960a00efc387666c85d9aa47258d5fe1))
  * Never delete tags in deleteBranch ([#1777](https://github.com/isomorphic-git/isomorphic-git/issues/1777)) ([936812a](https://github.com/isomorphic-git/isomorphic-git/commit/936812a4abf53ee68fa569f987eb03c8f12eaa3b))



## [3.1.7](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.6...v3.1.7) (2023-06-16)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 3.0.4 to 3.1.0 ([#764](https://github.com/jayree/sfdx-plugin-manifest/issues/764)) ([7c63437](https://github.com/jayree/sfdx-plugin-manifest/commit/7c634378b596bea653fb07cc6e95675b778d509d))
  * smarter progress defaults, including noTTY ([2ce7882](https://github.com/salesforcecli/sf-plugins-core/commit/2ce7882d0eb0d300321866227793f5cbffc33016))
  * bump versions of kit and core ([0dfdabd](https://github.com/salesforcecli/sf-plugins-core/commit/0dfdabdd00905a6d9022a20be6007882a07e90f2))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.2.1 to 9.2.2 ([#767](https://github.com/jayree/sfdx-plugin-manifest/issues/767)) ([cdd09af](https://github.com/jayree/sfdx-plugin-manifest/commit/cdd09af1a698ee5e56026b31dba2524cca192b81))
  * bump versions of fast-xml-parser and proxy-agent ([#1006](https://github.com/forcedotcom/source-deploy-retrieve/issues/1006)) ([cf67f0d](https://github.com/forcedotcom/source-deploy-retrieve/commit/cf67f0d4fa2aad99eb02b02a6ebd2d4e126dce86))



## [3.1.6](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.5...v3.1.6) (2023-06-10)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.1.2 to 1.1.3 ([#760](https://github.com/jayree/sfdx-plugin-manifest/issues/760)) ([d819f70](https://github.com/jayree/sfdx-plugin-manifest/commit/d819f70ab1403c934665773c89f308f1ad73a94b))
  * add tests ([634bd53](https://github.com/jayree/changelog/commit/634bd530d7bee8d94717a3e8a1e4d19a463caada))
  * **deps:** bump marked and @types/marked ([#77](https://github.com/jayree/changelog/issues/77)) ([8e1fce9](https://github.com/jayree/changelog/commit/8e1fce9d31d92de0f42ddffe0b63cace2cb0beef))



## [3.1.5](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.4...v3.1.5) (2023-06-09)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 3.0.2 to 3.0.4 ([#751](https://github.com/jayree/sfdx-plugin-manifest/issues/751)) ([c3269eb](https://github.com/jayree/sfdx-plugin-manifest/commit/c3269ebb2955f4ebd8b9938a7bd9beb09843c686))
  * don't truncate tables by default ([2115fe7](https://github.com/salesforcecli/sf-plugins-core/commit/2115fe78b0d9180bf442082b2853fb72c0aa74b7))
  * **deps:** bump @salesforce/core from 4.1.0 to 4.1.2 ([415a06a](https://github.com/salesforcecli/sf-plugins-core/commit/415a06a29fbe31ccbbafeefc654bfb381000eb5a))
* **deps:** bump @salesforce/source-deploy-retrieve from 9.1.0 to 9.2.1 ([#756](https://github.com/jayree/sfdx-plugin-manifest/issues/756)) ([ff4ec94](https://github.com/jayree/sfdx-plugin-manifest/commit/ff4ec94b7ec36e24a862ddee5d8424f256a30b36))
  * validate manifests ([#996](https://github.com/forcedotcom/source-deploy-retrieve/issues/996)) ([173aba7](https://github.com/forcedotcom/source-deploy-retrieve/commit/173aba737afc4ed19a31b8af97802b54b07cb572))
  * **deps:** bump @salesforce/core from 4.1.0 to 4.1.2 ([#1004](https://github.com/forcedotcom/source-deploy-retrieve/issues/1004)) ([4ec56e7](https://github.com/forcedotcom/source-deploy-retrieve/commit/4ec56e7b527ec2736aa7478e9448e9fc964a6a7a))



## [3.1.4](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.3...v3.1.4) (2023-06-07)


### Bug Fixes

* **deps:** bump fast-xml-parser from 4.2.2 to 4.2.4 ([#739](https://github.com/jayree/sfdx-plugin-manifest/issues/739)) ([c44e951](https://github.com/jayree/sfdx-plugin-manifest/commit/c44e951d16e64d20ffac6c8f2b141d752325ab08))



## [3.1.3](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.2...v3.1.3) (2023-06-02)


### Bug Fixes

* pin isomorphic-git to v1.23.0 ([d7126e3](https://github.com/jayree/sfdx-plugin-manifest/commit/d7126e34ea093ed45f3f294ebeb1b75baf05421a))



## [3.1.2](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.1...v3.1.2) (2023-05-31)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 3.0.1 to 3.0.2 ([#732](https://github.com/jayree/sfdx-plugin-manifest/issues/732)) ([3ca854b](https://github.com/jayree/sfdx-plugin-manifest/commit/3ca854b84b86aafde01de8d01ac3680049727c68))
* **deps:** bump @salesforce/source-deploy-retrieve from 8.6.0 to 9.1.0 ([#731](https://github.com/jayree/sfdx-plugin-manifest/issues/731)) ([99db075](https://github.com/jayree/sfdx-plugin-manifest/commit/99db0755b154b31a31ca5ba95f294df41dd70ae5))
  * swap archiver for jszip ([03ff2df](https://github.com/forcedotcom/source-deploy-retrieve/commit/03ff2df81cdec6b6c1188857ca92f4cc472b2255)), closes [#986](https://github.com/forcedotcom/source-deploy-retrieve/issues/986)
* **deps:** bump isomorphic-git from 1.23.0 to 1.24.0 ([#730](https://github.com/jayree/sfdx-plugin-manifest/issues/730)) ([a97ed3c](https://github.com/jayree/sfdx-plugin-manifest/commit/a97ed3c4863e0a71402f2e9691cf7b37cb863db4))
  * Added 'parallel' parameter ([#1767](https://github.com/isomorphic-git/isomorphic-git/issues/1767)) ([2942c85](https://github.com/isomorphic-git/isomorphic-git/commit/2942c85b0a5763d841babeb359c0d36ad97dfab5))



## [3.1.1](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.1.0...v3.1.1) (2023-05-26)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.1.1 to 1.1.2 ([#722](https://github.com/jayree/sfdx-plugin-manifest/issues/722)) ([458dcae](https://github.com/jayree/sfdx-plugin-manifest/commit/458dcaef6d13267f57fdd8dbb6a9e683f02a8b51))
  * **deps:** bump marked-terminal from 5.1.1 to 5.2.0 ([#57](https://github.com/jayree/changelog/issues/57)) ([0a69e97](https://github.com/jayree/changelog/commit/0a69e9728549951f13a7e63d40b23132aa39e443))
* **deps:** bump @salesforce/source-deploy-retrieve from 8.5.3 to 8.6.0 ([#723](https://github.com/jayree/sfdx-plugin-manifest/issues/723)) ([0e551a5](https://github.com/jayree/sfdx-plugin-manifest/commit/0e551a53e0a56de100a6ee2cc00a922431a2faa7))
  * missing type language ([#989](https://github.com/forcedotcom/source-deploy-retrieve/issues/989)) ([3e26daf](https://github.com/forcedotcom/source-deploy-retrieve/commit/3e26daf752925a2e8eb0c15d6af1c7a51837d049))



# [3.1.0](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.19...v3.1.0) (2023-05-23)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 2.4.3 to 3.0.1 ([#721](https://github.com/jayree/sfdx-plugin-manifest/issues/721)) ([8398c1a](https://github.com/jayree/sfdx-plugin-manifest/commit/8398c1a211fe33d22eeaf8c1657ef849717758e3))
* **deps:** bump @salesforce/source-deploy-retrieve from 8.5.1 to 8.5.3 ([#720](https://github.com/jayree/sfdx-plugin-manifest/issues/720)) ([8c660d8](https://github.com/jayree/sfdx-plugin-manifest/commit/8c660d8240c4d99c928a775a539626b81814ec91))
  * **deps:** bump unzipper from 0.10.11 to 0.10.14 ([#978](https://github.com/forcedotcom/source-deploy-retrieve/issues/978)) ([777f799](https://github.com/forcedotcom/source-deploy-retrieve/commit/777f799e2ebc63602f8695e8b59d9c5cbb795f51))
  * bump core to latest ([#982](https://github.com/forcedotcom/source-deploy-retrieve/issues/982)) ([7a34fc0](https://github.com/forcedotcom/source-deploy-retrieve/commit/7a34fc0214cf6172383f3b5e54f4dbeda36066a3)), closes [#983](https://github.com/forcedotcom/source-deploy-retrieve/issues/983)


### Features

* remove legacy:git:diff ([a1453b6](https://github.com/jayree/sfdx-plugin-manifest/commit/a1453b68369dcb8cb940d0092e60e9f890781a1c))



## [3.0.19](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.18...v3.0.19) (2023-05-19)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 2.4.2 to 2.4.3 ([#710](https://github.com/jayree/sfdx-plugin-manifest/issues/710)) ([3ffac16](https://github.com/jayree/sfdx-plugin-manifest/commit/3ffac169289a2e4c4b6526615bf662e7a2fd18e3))
  * **deps:** bump @salesforce/core from 3.36.0 to 3.36.1 ([aac76cd](https://github.com/salesforcecli/sf-plugins-core/commit/aac76cda0cd0c4cfa3ddea3675bc41928f09e132))
* **deps:** bump @salesforce/source-deploy-retrieve from 8.4.0 to 8.5.1 ([#705](https://github.com/jayree/sfdx-plugin-manifest/issues/705)) ([32b8980](https://github.com/jayree/sfdx-plugin-manifest/commit/32b8980ad7188dfed455e41c43da022a1d11cf4b))
  * support for UserAccessPolicy ([#971](https://github.com/forcedotcom/source-deploy-retrieve/issues/971)) ([7a102b0](https://github.com/forcedotcom/source-deploy-retrieve/commit/7a102b0eb64c5ac5ecca9f55f2ce43a78f6763f6))
  * prevent [object Object] and provide component details ([#972](https://github.com/forcedotcom/source-deploy-retrieve/issues/972)) ([a16b9a2](https://github.com/forcedotcom/source-deploy-retrieve/commit/a16b9a256b7ff2eac99f466b11ba30312b09ab92))
* **deps:** bump listr2 from 6.4.2 to 6.6.0 ([#704](https://github.com/jayree/sfdx-plugin-manifest/issues/704)) ([9032c8c](https://github.com/jayree/sfdx-plugin-manifest/commit/9032c8c373262e90b3a16adfc697d529ec659f22))
  * **process:** expose writablestream ([dde145d](https://github.com/listr2/listr2/commit/dde145d191f3663c8e27ffa78110f1b026c567fe)), closes [#677](https://github.com/listr2/listr2/issues/677) [#LISTR2-260](https://github.com/listr2/listr2/issues/LISTR2-260)
  * expose manager tasks for brownie ([f8fdbf0](https://github.com/listr2/listr2/commit/f8fdbf0df433d7a230f141b8806384710563a3d3))
* **deps:** bump tslib from 2.5.0 to 2.5.2 ([#708](https://github.com/jayree/sfdx-plugin-manifest/issues/708)) ([0c8b8c1](https://github.com/jayree/sfdx-plugin-manifest/commit/0c8b8c1b322e6578e35662d2442092bcfdaf6ba2))



## [3.0.18](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.17...v3.0.18) (2023-05-17)


### Bug Fixes

* **manifest:cleanup:** add missing types if specified in cleanup file ([98c9787](https://github.com/jayree/sfdx-plugin-manifest/commit/98c9787c80b11a5221d7f10b0d9a5071c1b98991))
* **manifest:generate:** keep translations with manageableState=beta ([c3db3e0](https://github.com/jayree/sfdx-plugin-manifest/commit/c3db3e0f4160f7aa4e0bba592be0f417ff9f35b3))



## [3.0.17](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.16...v3.0.17) (2023-05-16)


### Bug Fixes

* **deps:** bump vm2 from 3.9.17 to 3.9.18 ([#702](https://github.com/jayree/sfdx-plugin-manifest/issues/702)) ([2b679f7](https://github.com/jayree/sfdx-plugin-manifest/commit/2b679f7a6fbc57deb3209788eac2fe85e4902912))



## [3.0.16](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.15...v3.0.16) (2023-05-12)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 8.0.6 to 8.4.0 ([#700](https://github.com/jayree/sfdx-plugin-manifest/issues/700)) ([b6ed75c](https://github.com/jayree/sfdx-plugin-manifest/commit/b6ed75ce2ac7ff09a8507cdc99a9591d5efe0411))
  * added FSC standard value sets ([#965](https://github.com/forcedotcom/source-deploy-retrieve/issues/965)) ([82e637f](https://github.com/forcedotcom/source-deploy-retrieve/commit/82e637fdb0a349dd6e7b62b4882e438d38b6a975))
  * add skilltype to metadata registry ([761492e](https://github.com/forcedotcom/source-deploy-retrieve/commit/761492ee750db05c715e0da26437040caf32602d))
  * add scoringframwork types to metadata registry ([#964](https://github.com/forcedotcom/source-deploy-retrieve/issues/964)) ([0003f44](https://github.com/forcedotcom/source-deploy-retrieve/commit/0003f44e818b5aac46f2ac1d090d9e9fbfd25893))
  * offer suggestions for unresolved metadata types ([#948](https://github.com/forcedotcom/source-deploy-retrieve/issues/948)) ([c4633b2](https://github.com/forcedotcom/source-deploy-retrieve/commit/c4633b27e718f0f6790f817bc438860df90aa0ad)), closes [#953](https://github.com/forcedotcom/source-deploy-retrieve/issues/953)
  * windows path replacements ([#958](https://github.com/forcedotcom/source-deploy-retrieve/issues/958)) ([b71932b](https://github.com/forcedotcom/source-deploy-retrieve/commit/b71932b60d9f0dbe0c4efbce705ab16fa7d7d7a9))
  * **deps:** bump vm2 from 3.9.15 to 3.9.17 ([#963](https://github.com/forcedotcom/source-deploy-retrieve/issues/963)) ([42a9d5d](https://github.com/forcedotcom/source-deploy-retrieve/commit/42a9d5d3ffd550759c96a1bd1e6de0c4dcafb472))
  * **deps:** bump fast-xml-parser from 4.2.0 to 4.2.2 ([#945](https://github.com/forcedotcom/source-deploy-retrieve/issues/945)) ([f458c52](https://github.com/forcedotcom/source-deploy-retrieve/commit/f458c5262ec479ba8f64116f0baa50bd107a2b45))



## [3.0.15](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.14...v3.0.15) (2023-05-06)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 2.2.11 to 2.4.2 ([#695](https://github.com/jayree/sfdx-plugin-manifest/issues/695)) ([577f2bf](https://github.com/jayree/sfdx-plugin-manifest/commit/577f2bf29466d05986224ea7afa932338209c5f2))
  * one config aggregator ([#274](https://github.com/salesforcecli/sf-plugins-core/issues/274)) ([169805a](https://github.com/salesforcecli/sf-plugins-core/commit/169805ab6491a807477bfb8688dbd5845c8508c4))
  * support json env in any case ([a6d02bf](https://github.com/salesforcecli/sf-plugins-core/commit/a6d02bf57820b0b70da8de5281017d370c7907a3))
  * support setting json = true via env ([a02f269](https://github.com/salesforcecli/sf-plugins-core/commit/a02f2698d9d8fd650ecf33bfb311403fb9c71a11))
  * sf flag default values don't always appear in help text ([#288](https://github.com/salesforcecli/sf-plugins-core/issues/288)) ([cf4f915](https://github.com/salesforcecli/sf-plugins-core/commit/cf4f915ee835f4b959a9107d1c61ab44cb0096b3))
  * bump prerel core for qa ([9231d74](https://github.com/salesforcecli/sf-plugins-core/commit/9231d7448bcfed92cb5ac53a55168019f2b339dc))
  * bump for qa ([a0fd895](https://github.com/salesforcecli/sf-plugins-core/commit/a0fd8952905f940b5666dc89049a626e778c7690))
  * version update ([e329127](https://github.com/salesforcecli/sf-plugins-core/commit/e329127904be55f93b14210284d217c16a5a8e3c))
  * nicer error messages for duration min/max violations ([9ec87e6](https://github.com/salesforcecli/sf-plugins-core/commit/9ec87e633c7b00fab6e1f1b946ecde15035ccb41))
* **deps:** bump @salesforce/source-deploy-retrieve from 8.0.4 to 8.0.6 ([#689](https://github.com/jayree/sfdx-plugin-manifest/issues/689)) ([5a84277](https://github.com/jayree/sfdx-plugin-manifest/commit/5a842771d2bffb9cee5627e74a1a3529f3eb330e))
  * update the update2 script for TS strict compile ([#954](https://github.com/forcedotcom/source-deploy-retrieve/issues/954)) ([e85a395](https://github.com/forcedotcom/source-deploy-retrieve/commit/e85a39596f985ecb9b81cc794aa86a549337e8e4))
  * another connection error ([#957](https://github.com/forcedotcom/source-deploy-retrieve/issues/957)) ([657c5f8](https://github.com/forcedotcom/source-deploy-retrieve/commit/657c5f8e0ac93e4dabb34ac2d5ed802d25354c72))



## [3.0.14](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.13...v3.0.14) (2023-05-05)


### Bug Fixes

* **deps:** bump listr2 from 6.3.1 to 6.4.2 ([#691](https://github.com/jayree/sfdx-plugin-manifest/issues/691)) ([3f9654c](https://github.com/jayree/sfdx-plugin-manifest/commit/3f9654c3e721543503244bf3cb3caff8e266f007))
  * update dependencies ([3be0d7a](https://github.com/listr2/listr2/commit/3be0d7a021ce0f18bdf6cef497373d607d973648))



## [3.0.13](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.12...v3.0.13) (2023-04-28)


### Bug Fixes

* **deps:** bump @jayree/changelog from 1.1.0 to 1.1.1 ([#685](https://github.com/jayree/sfdx-plugin-manifest/issues/685)) ([c8103b5](https://github.com/jayree/sfdx-plugin-manifest/commit/c8103b5696726a3a2d59de67ab05a761f76ed3e1))
  * **deps:** bump fs-extra from 11.1.0 to 11.1.1 ([#17](https://github.com/jayree/changelog/issues/17)) ([62f6ff8](https://github.com/jayree/changelog/commit/62f6ff8954b68584bdb2b8580701ac041945c2a6))
  * **deps:** bump marked from 4.2.12 to 4.3.0 ([#13](https://github.com/jayree/changelog/issues/13)) ([1699c35](https://github.com/jayree/changelog/commit/1699c35448c3e6811ec093f31daf1c42ee4bceec))
  * **deps:** bump semver from 7.3.8 to 7.4.0 ([#30](https://github.com/jayree/changelog/issues/30)) ([fba56b4](https://github.com/jayree/changelog/commit/fba56b44400e1dfe9f8376153383e34a3b3ddab0))
  * **deps:** bump semver from 7.4.0 to 7.5.0 ([#40](https://github.com/jayree/changelog/issues/40)) ([7940f52](https://github.com/jayree/changelog/commit/7940f52477b87b2d2830d0667ba7a0dd0466d418))
* **deps:** bump @salesforce/sf-plugins-core from 2.2.9 to 2.2.11 ([#686](https://github.com/jayree/sfdx-plugin-manifest/issues/686)) ([0c6aa06](https://github.com/jayree/sfdx-plugin-manifest/commit/0c6aa069801a4eb70c53eef4ff163034828f7e9a))
  * emit sfCommandError event ([#240](https://github.com/salesforcecli/sf-plugins-core/issues/240)) ([ac385c0](https://github.com/salesforcecli/sf-plugins-core/commit/ac385c0bc16da5c50e53a8d39f582e592f5a1ed3))
  * add more error properties to support push errors ([b39ada3](https://github.com/salesforcecli/sf-plugins-core/commit/b39ada36d2df142f18363951f38c84758ed9bb6e))
  * bump oclif/core to beta - add test ([3a15928](https://github.com/salesforcecli/sf-plugins-core/commit/3a15928e09313bffbb9650660952545b513662d2))
  * publish beta ([1258c6a](https://github.com/salesforcecli/sf-plugins-core/commit/1258c6a1c5ec84e5b8952685b443375402a8a7d8))
* **deps:** bump @salesforce/source-deploy-retrieve from 8.0.2 to 8.0.4 ([#680](https://github.com/jayree/sfdx-plugin-manifest/issues/680)) ([3252f86](https://github.com/jayree/sfdx-plugin-manifest/commit/3252f86a854a0d4cfe4d8889bfa14d51e9b7e3c8))
  * **deps:** bump @salesforce/core from 3.34.6 to 3.34.8 ([#942](https://github.com/forcedotcom/source-deploy-retrieve/issues/942)) ([b79301a](https://github.com/forcedotcom/source-deploy-retrieve/commit/b79301a05aa4a9f466776b47ca89ad957836ec8f))
  * update directory name for oauth policies and mobile policies ([#947](https://github.com/forcedotcom/source-deploy-retrieve/issues/947)) ([dbcf936](https://github.com/forcedotcom/source-deploy-retrieve/commit/dbcf9366719f177084c49a28e4a81b2b731fc69d))



## [3.0.12](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.11...v3.0.12) (2023-04-21)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 2.2.8 to 2.2.9 ([#678](https://github.com/jayree/sfdx-plugin-manifest/issues/678)) ([79ef6e7](https://github.com/jayree/sfdx-plugin-manifest/commit/79ef6e7215f26412e658c20a400fcd383f72a9c8))
  * onRelease flow needs dist tag ([59e02a6](https://github.com/salesforcecli/sf-plugins-core/commit/59e02a606ba68bf00697d10340dac40c8557f0b0))
  * use context.options ([9d55ab6](https://github.com/salesforcecli/sf-plugins-core/commit/9d55ab65cec49c493b11fc6c595527dab3023ec1))
  * bump core ([256ddc9](https://github.com/salesforcecli/sf-plugins-core/commit/256ddc92c861c2220e94d10573911c7a72efc8b8))
  * use ability to omit default and defaultHelp from manifest ([ad6be7c](https://github.com/salesforcecli/sf-plugins-core/commit/ad6be7cff5d5d8b3317ee7e104502ac44c106f18))
* **deps:** bump @salesforce/source-deploy-retrieve from 8.0.1 to 8.0.2 ([#677](https://github.com/jayree/sfdx-plugin-manifest/issues/677)) ([0e36f16](https://github.com/jayree/sfdx-plugin-manifest/commit/0e36f164489277ed924fcd9391cc3cbda17279f4))
  * retry on net errors when retrieving MD info ([#941](https://github.com/forcedotcom/source-deploy-retrieve/issues/941)) ([2094e59](https://github.com/forcedotcom/source-deploy-retrieve/commit/2094e5911587f8f7754a988467cd334ec5df5357))
* **deps:** bump fast-xml-parser from 4.2.0 to 4.2.2 ([#676](https://github.com/jayree/sfdx-plugin-manifest/issues/676)) ([1b6d295](https://github.com/jayree/sfdx-plugin-manifest/commit/1b6d295da26b8a8e7fd00fe90e698142d837cc6d))
* **deps:** bump listr2 from 6.2.0 to 6.3.1 ([#674](https://github.com/jayree/sfdx-plugin-manifest/issues/674)) ([5b7923e](https://github.com/jayree/sfdx-plugin-manifest/commit/5b7923e286ea51177831a6f465576e016c745630))
  * **renderer:** add a caching mechanism for renderers ([4112564](https://github.com/listr2/listr2/commit/4112564b40b88f68a66dd0607f317d423a0c1417)), closes [#672](https://github.com/listr2/listr2/issues/672) [#LISTR2-259](https://github.com/listr2/listr2/issues/LISTR2-259)
  * **renderer:** make paused timer configurable for every renderer ([58f37d4](https://github.com/listr2/listr2/commit/58f37d4da2f54ff0c78aa271bba112200435b8f6))
  * **renderer/default:** update how bottom bar is checked ([0b5dab9](https://github.com/listr2/listr2/commit/0b5dab9a8d5da1d6ee2b3ec51eef5cb6bb75d26b))
  * **task:** splat on titles for brownie and nx repositories ([a756a47](https://github.com/listr2/listr2/commit/a756a47f7524994d191c32b2dfc1b2531bdb5d10))
* **deps:** bump vm2 from 3.9.16 to 3.9.17 ([#670](https://github.com/jayree/sfdx-plugin-manifest/issues/670)) ([a72e1ae](https://github.com/jayree/sfdx-plugin-manifest/commit/a72e1ae463245698181ca58b45277af75eb4cdda))



## [3.0.11](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.10...v3.0.11) (2023-04-16)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 7.15.1 to 8.0.1 ([59f2070](https://github.com/jayree/sfdx-plugin-manifest/commit/59f2070e2a5d23337f2854d08bf536d79bbffc61))
* **deps:** bump listr2 from 5.0.8 to 6.2.0 ([643b814](https://github.com/jayree/sfdx-plugin-manifest/commit/643b814f2d0325b75721b10b2d4d872e6bcc541c))
  * ditch rxjs completely and use event emitter based approach ([213bc76](https://github.com/cenk1cenk2/listr2/commit/213bc76fec973719926927178b9a167aa89c563f))
  * expose path from task directly ([5c393d0](https://github.com/listr2/listr2/commit/5c393d0d3137c3aa0980251297ce542f3ad47097))
  * change naming scheme for renderer tasks to make it singular ([cbcdfe2](https://github.com/listr2/listr2/commit/cbcdfe23870d08e660ccf9bd4e067e36e5664f3a))
  * update how test renderer logs and use a serializer instead of constantly creating objects ([5859ac4](https://github.com/listr2/listr2/commit/5859ac40e43f6cb2eeca8c2d6bf48da1fe03fa18))
  * add possiblity to force unicode on all systems ([08ba157](https://github.com/cenk1cenk2/listr2/commit/08ba157dc5184dabbdf4187d8571866e3b1bd360))
  * add splat util.format to output, title and skip ([02e5432](https://github.com/cenk1cenk2/listr2/commit/02e5432cd751be0e0f5cecc29a7d02b7e9668dbe))
  * expose more api for pending tasks ([a7b1981](https://github.com/cenk1cenk2/listr2/commit/a7b1981f5db3f72bc4d489417ad4d87cb50941cc))
  * **process-output:** ability to overwrite streams on process output ([474e096](https://github.com/cenk1cenk2/listr2/commit/474e096346eab10f2deca2347b2e34e89fc284c8))
  * **renderer:** simplify and add eager option ([5248c78](https://github.com/cenk1cenk2/listr2/commit/5248c78b01583da5d65a83ea75f4f6f52a6956f6))
  * refactor and simplify default renderer ([a9ec3c4](https://github.com/cenk1cenk2/listr2/commit/a9ec3c40f6cd922bb03f820f61a18109960e59ea))
  * rename error field of listr and share through parent tasks ([88eb34e](https://github.com/cenk1cenk2/listr2/commit/88eb34e5052109501856af08d03284899c43519d))
  * Renames the err field to errors in Listr class. So error collection is shared
  * add new options for base listr ([1a41939](https://github.com/listr2/listr2/commit/1a419391a8a5c5352345b66c4269ebf03b958c1f))
  * add possiblity to force unicode on all systems ([08ba157](https://github.com/listr2/listr2/commit/08ba157dc5184dabbdf4187d8571866e3b1bd360))
  * add process hooks to hook terminal to obstruct anything while rendering ([db7398d](https://github.com/listr2/listr2/commit/db7398d438f56a829e81a73981420e7b0f7230c8)), closes [#662](https://github.com/listr2/listr2/issues/662)
  * add splat util.format to output, title and skip ([02e5432](https://github.com/listr2/listr2/commit/02e5432cd751be0e0f5cecc29a7d02b7e9668dbe))
  * add task retry delay ([b72eaf3](https://github.com/listr2/listr2/commit/b72eaf3242e4837680d55c6a9204d5b9da5dd017)), closes [#668](https://github.com/listr2/listr2/issues/668)
  * adds new test renderer ([6098586](https://github.com/listr2/listr2/commit/6098586adff1369565b79c43a546338731b4a13c))
  * ditch rxjs completely and use event emitter based approach ([213bc76](https://github.com/listr2/listr2/commit/213bc76fec973719926927178b9a167aa89c563f))
  * expose and alias more of the interfaces since they can be used outside ([38479b0](https://github.com/listr2/listr2/commit/38479b0bb9ae0942aa5d0cf0cca628c49cf0f5df))
  * expose more api for pending tasks ([a7b1981](https://github.com/listr2/listr2/commit/a7b1981f5db3f72bc4d489417ad4d87cb50941cc))
  * expose path from task directly ([5c393d0](https://github.com/listr2/listr2/commit/5c393d0d3137c3aa0980251297ce542f3ad47097))
  * expose spinner through its own stateful class ([99bd97d](https://github.com/listr2/listr2/commit/99bd97db217aeee4fda702d42f7632bf0b5673aa))
  * **process-output:** ability to overwrite streams on process output ([474e096](https://github.com/listr2/listr2/commit/474e096346eab10f2deca2347b2e34e89fc284c8))
  * **process-output:** hide cursor as before when hijacking output ([a0e150c](https://github.com/listr2/listr2/commit/a0e150c7e0d62e2c8f0cb95babca933e773ed2c0))
  * **renderer:** simplify and add eager option ([5248c78](https://github.com/listr2/listr2/commit/5248c78b01583da5d65a83ea75f4f6f52a6956f6))
  * bump node version to 16 since 14 dies in less than 1 month ([36dde30](https://github.com/listr2/listr2/commit/36dde30661103126949480639edf9fe77864efc3))
  * change field name ([91f6fda](https://github.com/listr2/listr2/commit/91f6fdabfaf6fd10674b3c4388cc9c91760c297a))
  * change naming scheme for renderer tasks to make it singular ([cbcdfe2](https://github.com/listr2/listr2/commit/cbcdfe23870d08e660ccf9bd4e067e36e5664f3a))
  * change the default behavior for error collection ([4785730](https://github.com/listr2/listr2/commit/478573001ebd519582891b82230f49219f5f9101))
  * change the exposed API of the application ([513ed76](https://github.com/listr2/listr2/commit/513ed767a069ba91e0fa27481308c420df40f6fa))
  * changes and reuses logger component and pluggable plugins for renderers ([cbf668c](https://github.com/listr2/listr2/commit/cbf668c1ddfbaf2d8ee4d980071305b8586f8d3d)), closes [#651](https://github.com/listr2/listr2/issues/651) [#646](https://github.com/listr2/listr2/issues/646) [#613](https://github.com/listr2/listr2/issues/613)
  * **constants:** changes names of listr states ([cf9c19d](https://github.com/listr2/listr2/commit/cf9c19df04099e354a2ac6d51cd853c6def0c4bf))
  * default fallback renderer changed to simple renderer ([67b5b62](https://github.com/listr2/listr2/commit/67b5b62d1a3a06fc97a29f0d4b27b7e0c99211d0))
  * **deps:** ditch-pmap instead of a basic implementation ([eb7cfdc](https://github.com/listr2/listr2/commit/eb7cfdceaf357f415f3f8d2237a6631b2ec2db0e))
  * go full esm on jest/ts-node, use dynamic imports for esm modules on default renderer ([9cc01c0](https://github.com/listr2/listr2/commit/9cc01c0bd972f7adfd12c00669bbed21d65052e6))
  * handle prompts properly, rename loglevels to listrloglevels ([73cad76](https://github.com/listr2/listr2/commit/73cad7614d571fad175d4da0d0e8c4031ea541cb))
  * **logger:** move splat to logger as well and refactor multiline message handling ([fea0227](https://github.com/listr2/listr2/commit/fea0227e6874b2dd35f789db5a13722705c052a2))
  * **logger:** unify the logger field input ([30a2658](https://github.com/listr2/listr2/commit/30a26588d1728163364aff493d7a4c4a45d204cf))
  * **logger:** use logger prototype instead of instance for initiating, always pass default ([1fc7ef9](https://github.com/listr2/listr2/commit/1fc7ef992a81d687ccc68010f68106969f36211a))
  * move prompt to own instance ([7cacdbd](https://github.com/listr2/listr2/commit/7cacdbdd9e0b28a4273bb34c3d465c70b8f30907))
  * refactor and simplify default renderer ([a9ec3c4](https://github.com/listr2/listr2/commit/a9ec3c40f6cd922bb03f820f61a18109960e59ea))
  * refactor the name to shorten it, since it is still understandable ([acfe5bd](https://github.com/listr2/listr2/commit/acfe5bd5e96cccc60d2639832739c0c0b775c74d))
  * rename error field of listr and share through parent tasks ([88eb34e](https://github.com/listr2/listr2/commit/88eb34e5052109501856af08d03284899c43519d))
  * rename field ([aa831bd](https://github.com/listr2/listr2/commit/aa831bd59eda51573ae578bd0d24264a86999c15))
  * rename for consistency ([0530c22](https://github.com/listr2/listr2/commit/0530c22ed37f93e61baf127734c1e1892b632abf))
  * rename nonttyrenderer and its related settings ([f29bb12](https://github.com/listr2/listr2/commit/f29bb12eece8cc9b5c8c6a1e9157c5768d641824))
  * rename property ([5e8a7be](https://github.com/listr2/listr2/commit/5e8a7be8f3eef71a78927cd0f4408c61309394fb))
  * **renderer:** change the default ([796826a](https://github.com/listr2/listr2/commit/796826a2b431f74561807cd24e46b9e213dd844f))
  * update api and rename for consistency ([ffbe9f2](https://github.com/listr2/listr2/commit/ffbe9f25e5254fca6291997a1b6b3230c89159ac))
  * update documentation, rename presets ([4041410](https://github.com/listr2/listr2/commit/4041410d8ee540fe564bc65a940ec1c5a89414f1))
  * update how bottom bar is handled through process output buffer ([1729962](https://github.com/listr2/listr2/commit/1729962a503eceb5e4925cc24eb80a2d84807a0a))
  * update how logger is implemented and injected ([3146082](https://github.com/listr2/listr2/commit/31460828258e949fdab6e387a6e2bea5c2710a52))
  * update how test renderer logs and use a serializer instead of constantly creating objects ([5859ac4](https://github.com/listr2/listr2/commit/5859ac40e43f6cb2eeca8c2d6bf48da1fe03fa18))
  * update naming scheme ([acc1f9d](https://github.com/listr2/listr2/commit/acc1f9d082f429d7240b91987ed2d53bc315558e))
  * renames default renderer options `collapse` to
  * On the main `Listr` task list, conditions for fallback and silent renderer have been
  * Default fallback renderer has been changed from `verbose` to `simple`, since
  * Changes default error collection behavior to `false` from `minimal`, since this is
  * err field in manager has been renamed to errors as well
  * renames retry property withError to basically error
  * **renderer:** The default behavior of handling longer output has been changed to `wrap`.
  * `nonTTYRenderer`, `nonTTYRendererOptions` in Listr tasks has been renamed to
  * Minimum node version usable is increased to node16 since node14 has been put out of
  * Moves prompt to another channel and avoids using the output channel for prompts.
  * Renames the err field to errors in Listr class. So error collection is shared
  * This completely breaks old behavior with the renderers, even the basic
  * **constants:** State names has been changed, which might break backwards compatability.
  * add task retry delay ([b72eaf3](https://github.com/cenk1cenk2/listr2/commit/b72eaf3242e4837680d55c6a9204d5b9da5dd017)), closes [#668](https://github.com/cenk1cenk2/listr2/issues/668)
  * expose and alias more of the interfaces since they can be used outside ([38479b0](https://github.com/cenk1cenk2/listr2/commit/38479b0bb9ae0942aa5d0cf0cca628c49cf0f5df))
  * rename property ([5e8a7be](https://github.com/cenk1cenk2/listr2/commit/5e8a7be8f3eef71a78927cd0f4408c61309394fb))
  * **renderer:** change the default ([796826a](https://github.com/cenk1cenk2/listr2/commit/796826a2b431f74561807cd24e46b9e213dd844f))
  * update api and rename for consistency ([ffbe9f2](https://github.com/cenk1cenk2/listr2/commit/ffbe9f25e5254fca6291997a1b6b3230c89159ac))
  * err field in manager has been renamed to errors as well
  * renames retry property withError to basically error
  * **renderer:** The default behavior of handling longer output has been changed to `wrap`.
  * add process hooks to hook terminal to obstruct anything while rendering ([db7398d](https://github.com/cenk1cenk2/listr2/commit/db7398d438f56a829e81a73981420e7b0f7230c8)), closes [#662](https://github.com/cenk1cenk2/listr2/issues/662)
  * force publish since semantic-release is stuck ([fa0fae1](https://github.com/listr2/listr2/commit/fa0fae1bb0e34dedc2b4d784f90d9237b5ff1fab))
  * adds new test renderer ([6098586](https://github.com/cenk1cenk2/listr2/commit/6098586adff1369565b79c43a546338731b4a13c))
  * change the exposed API of the application ([513ed76](https://github.com/cenk1cenk2/listr2/commit/513ed767a069ba91e0fa27481308c420df40f6fa))
  * changes and reuses logger component and pluggable plugins for renderers ([cbf668c](https://github.com/cenk1cenk2/listr2/commit/cbf668c1ddfbaf2d8ee4d980071305b8586f8d3d)), closes [#651](https://github.com/cenk1cenk2/listr2/issues/651) [#646](https://github.com/cenk1cenk2/listr2/issues/646) [#613](https://github.com/cenk1cenk2/listr2/issues/613)
  * **constants:** changes names of listr states ([cf9c19d](https://github.com/cenk1cenk2/listr2/commit/cf9c19df04099e354a2ac6d51cd853c6def0c4bf))
  * This completely breaks old behavior with the renderers, even the basic
  * **constants:** State names has been changed, which might break backwards compatability.
  * **process-output:** hide cursor as before when hijacking output ([a0e150c](https://github.com/cenk1cenk2/listr2/commit/a0e150c7e0d62e2c8f0cb95babca933e773ed2c0))
  * bump node version to 16 since 14 dies in less than 1 month ([36dde30](https://github.com/cenk1cenk2/listr2/commit/36dde30661103126949480639edf9fe77864efc3))
  * **deps:** ditch-pmap instead of a basic implementation ([eb7cfdc](https://github.com/cenk1cenk2/listr2/commit/eb7cfdceaf357f415f3f8d2237a6631b2ec2db0e))
  * **logger:** move splat to logger as well and refactor multiline message handling ([fea0227](https://github.com/cenk1cenk2/listr2/commit/fea0227e6874b2dd35f789db5a13722705c052a2))
  * move prompt to own instance ([7cacdbd](https://github.com/cenk1cenk2/listr2/commit/7cacdbdd9e0b28a4273bb34c3d465c70b8f30907))
  * refactor the name to shorten it, since it is still understandable ([acfe5bd](https://github.com/cenk1cenk2/listr2/commit/acfe5bd5e96cccc60d2639832739c0c0b775c74d))
  * rename nonttyrenderer and its related settings ([f29bb12](https://github.com/cenk1cenk2/listr2/commit/f29bb12eece8cc9b5c8c6a1e9157c5768d641824))
  * `nonTTYRenderer`, `nonTTYRendererOptions` in Listr tasks has been renamed to
  * Minimum node version usable is increased to node16 since node14 has been put out of
  * Moves prompt to another channel and avoids using the output channel for prompts.
  * add new options for base listr ([1a41939](https://github.com/cenk1cenk2/listr2/commit/1a419391a8a5c5352345b66c4269ebf03b958c1f))
  * expose spinner through its own stateful class ([99bd97d](https://github.com/cenk1cenk2/listr2/commit/99bd97db217aeee4fda702d42f7632bf0b5673aa))
  * change field name ([91f6fda](https://github.com/cenk1cenk2/listr2/commit/91f6fdabfaf6fd10674b3c4388cc9c91760c297a))
  * update naming scheme ([acc1f9d](https://github.com/cenk1cenk2/listr2/commit/acc1f9d082f429d7240b91987ed2d53bc315558e))
  * expose colorrette and some more utils ([d9e0812](https://github.com/cenk1cenk2/listr2/commit/d9e08126d4d2f0773fe0f26702ca4403f5521fb6))
  * refactor some of the api for work ([4bce0c0](https://github.com/listr2/listr2/commit/4bce0c0832462ab69f37cefa250325230aaa43bb))
  * update jsdocs, change default renderer option ([2d99b67](https://github.com/listr2/listr2/commit/2d99b672ac85b04653672913c72c80449f9716df))
  * handle prompts properly, rename loglevels to listrloglevels ([73cad76](https://github.com/listr2/listr2/commit/73cad7614d571fad175d4da0d0e8c4031ea541cb))
  * update logger to be more flexible ([3b76139](https://github.com/listr2/listr2/commit/3b76139bfc59e571c679b1f13160c5a9747ac419))
  * update option name ([9ddfea3](https://github.com/listr2/listr2/commit/9ddfea3ebb483b729c3a96de9efb2d9df61aae84))
  * rename field ([aa831bd](https://github.com/listr2/listr2/commit/aa831bd59eda51573ae578bd0d24264a86999c15))
  * renames default renderer options `collapse` to
  * issue with test coverage ([1bd74d9](https://github.com/listr2/listr2/commit/1bd74d90785b56a24f4713ae556c8866e7832f00))
  * handle non string values ([04c583c](https://github.com/cenk1cenk2/listr2/commit/04c583c790af74f835321d2b922a6a02ca3a34c1))
  * issue with empty skips from before ([5c04f19](https://github.com/cenk1cenk2/listr2/commit/5c04f1962db5232c1ba7f6d2a51f1689faa44147))
  * **task:** update naming scheme and hide taskfn ([1b19a89](https://github.com/cenk1cenk2/listr2/commit/1b19a89f4a908ab038866e29ee3644537299b863))
  * update deps ([8140f28](https://github.com/cenk1cenk2/listr2/commit/8140f280c701702e7b5fe0fe3c67ac79820396ee))
  * comply with breaking changes on types ([23d1855](https://github.com/listr2/listr2/commit/23d1855b35cb5a9be6f7af9604771a68be6307c3))
  * expose colorrette and some more utils ([d9e0812](https://github.com/listr2/listr2/commit/d9e08126d4d2f0773fe0f26702ca4403f5521fb6))
  * handle non string values ([04c583c](https://github.com/listr2/listr2/commit/04c583c790af74f835321d2b922a6a02ca3a34c1))
  * issue with empty skips from before ([5c04f19](https://github.com/listr2/listr2/commit/5c04f1962db5232c1ba7f6d2a51f1689faa44147))
  * issue with test coverage ([1bd74d9](https://github.com/listr2/listr2/commit/1bd74d90785b56a24f4713ae556c8866e7832f00))
  * missing stuff ([9d442f8](https://github.com/listr2/listr2/commit/9d442f8ae709d1096ce43dac569f596cca1a7ff1))
  * move wrong dependency type to dev ([d93f135](https://github.com/listr2/listr2/commit/d93f1353386b165bf085c09990f4002e7c4c9ca1))
  * refactor some of the api for work ([4bce0c0](https://github.com/listr2/listr2/commit/4bce0c0832462ab69f37cefa250325230aaa43bb))
  * **task:** update naming scheme and hide taskfn ([1b19a89](https://github.com/listr2/listr2/commit/1b19a89f4a908ab038866e29ee3644537299b863))
  * the issue with rendering, make default renderer method naming scheme similar to logger ([6c5c172](https://github.com/listr2/listr2/commit/6c5c172684e388cc5367cfa40ca0459fc8b46cc5))
  * update ci configuration for codecov and semantic-release pushback ([4f94de6](https://github.com/listr2/listr2/commit/4f94de62a8a3fd80ff7c8017aea862a525750ac5))
  * update dependencies and configuration ([ee07b2a](https://github.com/listr2/listr2/commit/ee07b2a9c841c8d00adb6efe809a5decd46386f2))
  * update deps ([8140f28](https://github.com/listr2/listr2/commit/8140f280c701702e7b5fe0fe3c67ac79820396ee))
  * update jsdocs, change default renderer option ([2d99b67](https://github.com/listr2/listr2/commit/2d99b672ac85b04653672913c72c80449f9716df))
  * update logger to be more flexible ([3b76139](https://github.com/listr2/listr2/commit/3b76139bfc59e571c679b1f13160c5a9747ac419))
  * update option name ([9ddfea3](https://github.com/listr2/listr2/commit/9ddfea3ebb483b729c3a96de9efb2d9df61aae84))
  * update splat from logger ([142be8c](https://github.com/listr2/listr2/commit/142be8c5cd61a51d7344187180deadc05432d080))
  * update typescript path and the import paths accordingly ([0d3afcb](https://github.com/listr2/listr2/commit/0d3afcb7bfea4d4e3afec4ce2171ada894ee7b9b))
  * missing stuff ([9d442f8](https://github.com/cenk1cenk2/listr2/commit/9d442f8ae709d1096ce43dac569f596cca1a7ff1))
  * **renderer:** update typings ([a080d11](https://github.com/listr2/listr2/commit/a080d1122b53a29e4f28705bbb411bd6a0742bae))
  * update filtering reordering mechanism ([a72cc7b](https://github.com/listr2/listr2/commit/a72cc7b2b881e3297f69fb7b2ff259c63b64037f)), closes [#670](https://github.com/listr2/listr2/issues/670)
  * move wrong dependency type to dev ([d93f135](https://github.com/listr2/listr2/commit/d93f1353386b165bf085c09990f4002e7c4c9ca1))
  * comply with breaking changes on types ([23d1855](https://github.com/cenk1cenk2/listr2/commit/23d1855b35cb5a9be6f7af9604771a68be6307c3))
  * update dependencies and configuration ([ee07b2a](https://github.com/cenk1cenk2/listr2/commit/ee07b2a9c841c8d00adb6efe809a5decd46386f2))
  * force publish ([5a770da](https://github.com/listr2/listr2/commit/5a770da2785f3c821e4799f6a91c25b5f4850e1a))
  * update splat from logger ([142be8c](https://github.com/cenk1cenk2/listr2/commit/142be8c5cd61a51d7344187180deadc05432d080))
  * update npm demo ([fc24708](https://github.com/listr2/listr2/commit/fc24708941e290210b42bd40838a2436fdd62826))
  * the issue with rendering, make default renderer method naming scheme similar to logger ([6c5c172](https://github.com/cenk1cenk2/listr2/commit/6c5c172684e388cc5367cfa40ca0459fc8b46cc5))
  * update typescript path and the import paths accordingly ([0d3afcb](https://github.com/cenk1cenk2/listr2/commit/0d3afcb7bfea4d4e3afec4ce2171ada894ee7b9b))
  * typing issues with secondary renderer not being changed ([f5c9871](https://github.com/listr2/listr2/commit/f5c987194348e4b2062cf1d346414e3d8040affe))
  * update how bottom bar is handled through process output buffer ([1729962](https://github.com/cenk1cenk2/listr2/commit/1729962a503eceb5e4925cc24eb80a2d84807a0a))
  * go full esm on jest/ts-node, use dynamic imports for esm modules on default renderer ([9cc01c0](https://github.com/cenk1cenk2/listr2/commit/9cc01c0bd972f7adfd12c00669bbed21d65052e6))
  * change the default behavior for error collection ([4785730](https://github.com/listr2/listr2/commit/478573001ebd519582891b82230f49219f5f9101))
  * default fallback renderer changed to simple renderer ([67b5b62](https://github.com/listr2/listr2/commit/67b5b62d1a3a06fc97a29f0d4b27b7e0c99211d0))
  * rename for consistency ([0530c22](https://github.com/listr2/listr2/commit/0530c22ed37f93e61baf127734c1e1892b632abf))
  * update documentation, rename presets ([4041410](https://github.com/listr2/listr2/commit/4041410d8ee540fe564bc65a940ec1c5a89414f1))
  * On the main `Listr` task list, conditions for fallback and silent renderer have been
  * Default fallback renderer has been changed from `verbose` to `simple`, since
  * Changes default error collection behavior to `false` from `minimal`, since this is
  * **logger:** use logger prototype instead of instance for initiating, always pass default ([1fc7ef9](https://github.com/cenk1cenk2/listr2/commit/1fc7ef992a81d687ccc68010f68106969f36211a))
  * update how logger is implemented and injected ([3146082](https://github.com/listr2/listr2/commit/31460828258e949fdab6e387a6e2bea5c2710a52))
  * **logger:** unify the logger field input ([30a2658](https://github.com/cenk1cenk2/listr2/commit/30a26588d1728163364aff493d7a4c4a45d204cf))



## [3.0.10](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.9...v3.0.10) (2023-04-14)


### Bug Fixes

* **deps:** bump @oclif/core from 2.8.0 to 2.8.2 ([#664](https://github.com/jayree/sfdx-plugin-manifest/issues/664)) ([d353da6](https://github.com/jayree/sfdx-plugin-manifest/commit/d353da6d6603ed2068aaf5632d34726a538bdfb1))
  * force build ([7d0badc](https://github.com/oclif/core/commit/7d0badcd1ae31147707c40ee76e10b7f808d3a34))
  *  jsonEnabled not handling after pass-through ([#687](https://github.com/oclif/core/issues/687)) ([5c7e534](https://github.com/oclif/core/commit/5c7e534229197d32ffc605f19394300c6ebdf8ac))
  * defaultHelp not called with flag value at runtime ([46e89c4](https://github.com/oclif/core/commit/46e89c4b1ba0784f7547c784f5be3fb4453c5daa))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.15.0 to 7.15.1 ([#657](https://github.com/jayree/sfdx-plugin-manifest/issues/657)) ([44c2d3f](https://github.com/jayree/sfdx-plugin-manifest/commit/44c2d3f6c4d94c8ddd9b1b2b47adf446f3515bc1))
  * **deps:** bump fast-xml-parser from 4.1.3 to 4.1.4 ([#933](https://github.com/forcedotcom/source-deploy-retrieve/issues/933)) ([e7da9ba](https://github.com/forcedotcom/source-deploy-retrieve/commit/e7da9ba38cbf37d44be10ef396bc2645b77d1a9b))



## [3.0.9](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.8...v3.0.9) (2023-04-13)


### Bug Fixes

* **deps:** bump vm2 from 3.9.15 to 3.9.16 ([#656](https://github.com/jayree/sfdx-plugin-manifest/issues/656)) ([1fa7432](https://github.com/jayree/sfdx-plugin-manifest/commit/1fa74322316312c93677b79071276ef476f2bb4e))



## [3.0.8](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.7...v3.0.8) (2023-04-08)


### Bug Fixes

* **deps:** bump vm2 from 3.9.14 to 3.9.15 ([#655](https://github.com/jayree/sfdx-plugin-manifest/issues/655)) ([a5610e2](https://github.com/jayree/sfdx-plugin-manifest/commit/a5610e24fb95fdf97e0af45d0e881985b4e32266))



## [3.0.7](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.6...v3.0.7) (2023-04-07)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 2.2.5 to 2.2.7 ([#653](https://github.com/jayree/sfdx-plugin-manifest/issues/653)) ([be03533](https://github.com/jayree/sfdx-plugin-manifest/commit/be03533c4d9a587315bafcd8edbcd65c0cbe0468))
  * onRelease flow needs dist tag ([59e02a6](https://github.com/salesforcecli/sf-plugins-core/commit/59e02a606ba68bf00697d10340dac40c8557f0b0))
  * **deps:** bump @oclif/core from 2.7.1 to 2.8.0 ([580c9c7](https://github.com/salesforcecli/sf-plugins-core/commit/580c9c74f6cfd99004f2f6df0ed497cdaeadbb6c))
  * **deps:** bump @salesforce/core from 3.34.1 to 3.34.6 ([efbc49d](https://github.com/salesforcecli/sf-plugins-core/commit/efbc49d4c46be8f9486299342f8796bb902676c5))
  * use ability to omit default and defaultHelp from manifest ([ad6be7c](https://github.com/salesforcecli/sf-plugins-core/commit/ad6be7cff5d5d8b3317ee7e104502ac44c106f18))
  * use context.options ([9d55ab6](https://github.com/salesforcecli/sf-plugins-core/commit/9d55ab65cec49c493b11fc6c595527dab3023ec1))
  * bump core ([256ddc9](https://github.com/salesforcecli/sf-plugins-core/commit/256ddc92c861c2220e94d10573911c7a72efc8b8))
  * use ability to omit default and defaultHelp from manifest ([ad6be7c](https://github.com/salesforcecli/sf-plugins-core/commit/ad6be7cff5d5d8b3317ee7e104502ac44c106f18))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.14.2 to 7.15.0 ([#651](https://github.com/jayree/sfdx-plugin-manifest/issues/651)) ([902986f](https://github.com/jayree/sfdx-plugin-manifest/commit/902986f6aeecf3d35c4fc4635ed29d232cc4d1b8))
  * upgrade fast-xml-parser ([#926](https://github.com/forcedotcom/source-deploy-retrieve/issues/926)) ([92423e6](https://github.com/forcedotcom/source-deploy-retrieve/commit/92423e699d620d7dad1dfc817261c4d24ae5b936))
  * bump minor ([f6ad1bd](https://github.com/forcedotcom/source-deploy-retrieve/commit/f6ad1bdbf5ea2dfd6d911d0a0bd7cb469d1d5ba2))
  * ensure retrieval and deployment of views with screen aware variants ([#930](https://github.com/forcedotcom/source-deploy-retrieve/issues/930)) ([ae6bb43](https://github.com/forcedotcom/source-deploy-retrieve/commit/ae6bb4352246319d556fc1832afd053db6299791))
  * bump dev-scripts to avoid deleting perf data ([ddfa738](https://github.com/forcedotcom/source-deploy-retrieve/commit/ddfa73881a75d9cb61587ddb6950696dd805df06))
  * bump dev-scripts to avoid deleting perf data ([#927](https://github.com/forcedotcom/source-deploy-retrieve/issues/927)) ([90359a7](https://github.com/forcedotcom/source-deploy-retrieve/commit/90359a74203bda6cc264648dbbc2c43189c84a35))
  * get correct file paths for a DigitalExperience component ([#925](https://github.com/forcedotcom/source-deploy-retrieve/issues/925)) ([6ba8b87](https://github.com/forcedotcom/source-deploy-retrieve/commit/6ba8b878d7dff7ca316e719cc7cf28bc707b7653))



## [3.0.6](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.5...v3.0.6) (2023-03-31)


### Bug Fixes

* **deps:** bump @oclif/core from 2.7.1 to 2.8.0 ([#643](https://github.com/jayree/sfdx-plugin-manifest/issues/643)) ([6b9c3a0](https://github.com/jayree/sfdx-plugin-manifest/commit/6b9c3a0f68120dfc138347479cbc42afa99c5818))
  * feat: add new param isWritingManifest to Plugin.load ([#675](https://github.com/oclif/core/issues/675)) ([c452981](https://github.com/oclif/core/commit/c45298132860f83b4894d9db51e3e6f76d80d8f5))
  * feat: add new param isWritingManifest to Plugin.load ([15c9b7f](https://github.com/oclif/core/commit/15c9b7ff033ab5b5092f1924bf142dad3967efd1))
  * make release beta ([c61ed5c](https://github.com/oclif/core/commit/c61ed5c8562888089bc8eaad3b366313190b51ef))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.13.0 to 7.14.2 ([#644](https://github.com/jayree/sfdx-plugin-manifest/issues/644)) ([bfd3dd1](https://github.com/jayree/sfdx-plugin-manifest/commit/bfd3dd120f8c253676e487f32783d22be575f05f))
  * explicitly set projectDir on componentSet to prevent use of cwd ([76657c5](https://github.com/forcedotcom/source-deploy-retrieve/commit/76657c538566c00d77b4b9693d05ad2c7fc20129))
  * explicitly set projectDir on componentSet to prevent use of cwd ([76657c5](https://github.com/forcedotcom/source-deploy-retrieve/commit/76657c538566c00d77b4b9693d05ad2c7fc20129))
  * pass projectDir down from ComponentSet ([519bc34](https://github.com/forcedotcom/source-deploy-retrieve/commit/519bc34c60ca695537910759ec5cd1d8e57a2e0b))
  * **deps:** bump @salesforce/core from 3.34.1 to 3.34.4 ([#898](https://github.com/forcedotcom/source-deploy-retrieve/issues/898)) ([d5c1b83](https://github.com/forcedotcom/source-deploy-retrieve/commit/d5c1b837ff56a3ff0305141e3742f42b882d2e60))
  * restore the projectDir pass-around ([0d8da6d](https://github.com/forcedotcom/source-deploy-retrieve/commit/0d8da6dde658d03b9c31128534ba02e551120b71))
  * retry on net errors when retrieving MD info ([16b03c9](https://github.com/forcedotcom/source-deploy-retrieve/commit/16b03c92d6d5b1e947534bceb32476c57689e165))
  * more types support wildcard and names ([#894](https://github.com/forcedotcom/source-deploy-retrieve/issues/894)) ([c62939c](https://github.com/forcedotcom/source-deploy-retrieve/commit/c62939c21e5ce2d8183961f95e385538821b8068))
  * use always forward slash for DEB and DE fullName ([1511388](https://github.com/forcedotcom/source-deploy-retrieve/commit/1511388bd7953d849a269021f822acb4a69d07d7))
  * retry on net errors when retrieving MD info ([16b03c9](https://github.com/forcedotcom/source-deploy-retrieve/commit/16b03c92d6d5b1e947534bceb32476c57689e165))
  * Revert "chore: auto-update metadata coverage in METADATA_SUPPORT.md" ([a43597e](https://github.com/forcedotcom/source-deploy-retrieve/commit/a43597e048752faa13efe2d6aff516eed97fd53d))



## [3.0.5](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.4...v3.0.5) (2023-03-29)


### Bug Fixes

* **manifest:git:diff:** implement workaround for CustomObjectTranslation ([01e1d56](https://github.com/jayree/sfdx-plugin-manifest/commit/01e1d56e6cacf021b11476832425558abe25ec4f))



## [3.0.4](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.3...v3.0.4) (2023-03-24)


### Bug Fixes

* **deps:** bump @oclif/core from 2.6.4 to 2.7.1 ([#627](https://github.com/jayree/sfdx-plugin-manifest/issues/627)) ([967a72a](https://github.com/jayree/sfdx-plugin-manifest/commit/967a72a9a6a07f97f2ef5e36ddf0447ed8657501))
  * add param noSensitiveData to Plugin.load ([#665](https://github.com/oclif/core/issues/665)) ([b4a738e](https://github.com/oclif/core/commit/b4a738e40735c40dbf633546011c4a860ebff46c))
  * add flag name and short char to deprecation message ([#664](https://github.com/oclif/core/issues/664)) ([79c41ca](https://github.com/oclif/core/commit/79c41cafe58a27f22b6f7c88e1126c5fd06cb7bb))
  * Revert "feat: add param noSensitiveData to Plugin.load (#665)" (#670) ([bdcbc87](https://github.com/oclif/core/commit/bdcbc8735c1c585029217215679da34608780f08)), closes [#665](https://github.com/oclif/core/issues/665) [#670](https://github.com/oclif/core/issues/670)
* **deps:** bump @salesforce/sf-plugins-core from 2.2.4 to 2.2.5 ([#629](https://github.com/jayree/sfdx-plugin-manifest/issues/629)) ([62608fe](https://github.com/jayree/sfdx-plugin-manifest/commit/62608fec5441ab3621892aba1ab663f758124caf))
  * **deps:** bump @salesforce/core from 3.33.5 to 3.34.1 ([b17fbe2](https://github.com/salesforcecli/sf-plugins-core/commit/b17fbe2c6dbe4143a80c05dda7768f703882c628))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.12.0 to 7.13.0 ([#631](https://github.com/jayree/sfdx-plugin-manifest/issues/631)) ([5ec5ad2](https://github.com/jayree/sfdx-plugin-manifest/commit/5ec5ad201594fdd99f909eefa40ab2e081cda15a))
  * enable cLI support for ExtlClntAppGlobalOauthSettings ([#893](https://github.com/forcedotcom/source-deploy-retrieve/issues/893)) ([eee8773](https://github.com/forcedotcom/source-deploy-retrieve/commit/eee8773a1fd6bb654349a3ec7483e14b12546bfc))
  * **deps:** bump graceful-fs from 4.2.10 to 4.2.11 ([#888](https://github.com/forcedotcom/source-deploy-retrieve/issues/888)) ([ba1943d](https://github.com/forcedotcom/source-deploy-retrieve/commit/ba1943d74e60c6a6d0f440b92bbb0aa91cfb70b5))
  * **deps:** bump @salesforce/core from 3.33.6 to 3.34.1 ([#886](https://github.com/forcedotcom/source-deploy-retrieve/issues/886)) ([c9ed7c4](https://github.com/forcedotcom/source-deploy-retrieve/commit/c9ed7c4a6ea7074292396e2c9df269b911826db2))
* **deps:** bump fs-extra from 11.1.0 to 11.1.1 ([#628](https://github.com/jayree/sfdx-plugin-manifest/issues/628)) ([efe71c1](https://github.com/jayree/sfdx-plugin-manifest/commit/efe71c1f8ff076d9ea172c8a32ea31797218c275))
  *   Preserve timestamps when moving files across devices ([#992](https://redirect.github.com/jprichardson/node-fs-extra/issues/992), [#994](https://redirect.github.com/jprichardson/node-fs-extra/pull/994))
* **deps:** bump isomorphic-git from 1.22.0 to 1.23.0 ([#638](https://github.com/jayree/sfdx-plugin-manifest/issues/638)) ([4d61ed7](https://github.com/jayree/sfdx-plugin-manifest/commit/4d61ed78d88d47e83a92b5eb509a87dec4366fc1))
  * **abortMerge:** Introduce 'abortMerge' command  ([#1744](https://github.com/isomorphic-git/isomorphic-git/issues/1744)) ([31f3ffc](https://github.com/isomorphic-git/isomorphic-git/commit/31f3ffc720ad40d3c2ee653fc0c53468ceab2d6b))



## [3.0.3](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.2...v3.0.3) (2023-03-17)


### Bug Fixes

* **deps:** bump @oclif/core from 2.6.2 to 2.6.4 ([#618](https://github.com/jayree/sfdx-plugin-manifest/issues/618)) ([be7b542](https://github.com/jayree/sfdx-plugin-manifest/commit/be7b5421fe5d7e0d06f043481de17ecfaee9c70f))
  * handle undefined env.SHELL ([#657](https://github.com/oclif/core/issues/657)) ([71fc49f](https://github.com/oclif/core/commit/71fc49fb84c217ced89c12e5ad86671c49e4c1aa))
  * pass plugin type when resolving a module path ([#659](https://github.com/oclif/core/issues/659)) ([d5f58a3](https://github.com/oclif/core/commit/d5f58a342d27e381e45fbaa86fdd7983d531f197))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.11.3 to 7.12.0 ([#616](https://github.com/jayree/sfdx-plugin-manifest/issues/616)) ([04578d9](https://github.com/jayree/sfdx-plugin-manifest/commit/04578d96c57abac31ea91f277bf7873bc6214a11))
  * Pr/875 ([#885](https://github.com/forcedotcom/source-deploy-retrieve/issues/885)) ([411d011](https://github.com/forcedotcom/source-deploy-retrieve/commit/411d0111a0a5e7d932f885e3d772f8044f794ede))
* **deps:** bump graceful-fs from 4.2.10 to 4.2.11 ([#620](https://github.com/jayree/sfdx-plugin-manifest/issues/620)) ([0b33da8](https://github.com/jayree/sfdx-plugin-manifest/commit/0b33da83fa59b7041e228b5e25d59cec0980985e))
* **deps:** bump isomorphic-git from 1.21.0 to 1.22.0 ([#624](https://github.com/jayree/sfdx-plugin-manifest/issues/624)) ([c57739c](https://github.com/jayree/sfdx-plugin-manifest/commit/c57739c80a926a719c61ef9d65c7f477b2923282))
  * **GitIndex:** Support multiple index stages ([#1731](https://github.com/isomorphic-git/isomorphic-git/issues/1731)) ([a34579c](https://github.com/isomorphic-git/isomorphic-git/commit/a34579c4be9cc3063e52bbe6737f6934aa8a8d59))
* **deps:** bump listr2 from 5.0.7 to 5.0.8 ([#623](https://github.com/jayree/sfdx-plugin-manifest/issues/623)) ([4ae28a2](https://github.com/jayree/sfdx-plugin-manifest/commit/4ae28a29a214bd0add6fc2d55319ee380d8a8c44))
  * render subtasks of the subtasks if parent has no title ([7b443f9](https://github.com/cenk1cenk2/listr2/commit/7b443f9c24a48963c9a95b7545f6792b4474a143)), closes [#663](https://github.com/cenk1cenk2/listr2/issues/663)



## [3.0.2](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.1...v3.0.2) (2023-03-15)


### Bug Fixes

* use new changelog ([48c4f91](https://github.com/jayree/sfdx-plugin-manifest/commit/48c4f91e096fc11407ca08180c9241caedde4afb))



## [3.0.1](https://github.com/jayree/sfdx-plugin-manifest/compare/v3.0.0...v3.0.1) (2023-03-10)


### Bug Fixes

* **deps:** bump @oclif/core from 2.4.0 to 2.6.2 ([#606](https://github.com/jayree/sfdx-plugin-manifest/issues/606)) ([9d5cd36](https://github.com/jayree/sfdx-plugin-manifest/commit/9d5cd3605fa0cd702a1fa2ef46d2069813a370c0))
  * add Performance class ([#641](https://github.com/oclif/core/issues/641)) ([c808189](https://github.com/oclif/core/commit/c8081890bcd73b382ba2eb03ae13ad6cfd6b1f17))
  * add Config.versionDetails ([#651](https://github.com/oclif/core/issues/651)) ([ddddcd9](https://github.com/oclif/core/commit/ddddcd97913822dc3774b5b6250b7a0dbcfd4111))
  * improve Performance class ([b263fc3](https://github.com/oclif/core/commit/b263fc38fccbf100a5fdf876f84eeb01afb7501a))
  * add version details property to config interface ([#652](https://github.com/oclif/core/issues/652)) ([378095d](https://github.com/oclif/core/commit/378095d64413a673fc3d77598a46e4f14551dc16))
  * stop any unstopped markers when collecting perf results ([#649](https://github.com/oclif/core/issues/649)) ([f8ab63e](https://github.com/oclif/core/commit/f8ab63e7b0efbda7454bb34e7ab5471f50cec6cf))
* **deps:** bump @salesforce/kit from 1.9.0 to 1.9.2 ([#609](https://github.com/jayree/sfdx-plugin-manifest/issues/609)) ([2872e65](https://github.com/jayree/sfdx-plugin-manifest/commit/2872e65fb21053dc9b93c5466249fb28b9d33f4a))
  * ensuer support types are exported ([eb564ca](https://github.com/forcedotcom/kit/commit/eb564cabc895d0fd1af94df708c162c485381958))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.11.0 to 7.11.3 ([#607](https://github.com/jayree/sfdx-plugin-manifest/issues/607)) ([8dbf910](https://github.com/jayree/sfdx-plugin-manifest/commit/8dbf91005c6a45ad9562cf05e56b4505db765983))
  * **deps:** bump @salesforce/kit from 1.8.5 to 1.9.0 ([#873](https://github.com/forcedotcom/source-deploy-retrieve/issues/873)) ([8b3a0be](https://github.com/forcedotcom/source-deploy-retrieve/commit/8b3a0be5ff7274854a17615007a269fa91caa54a))
  * potential undefined in SDREvent orgId ([82a6d2d](https://github.com/forcedotcom/source-deploy-retrieve/commit/82a6d2d14a8e50c37646065bd0033238284dfaf1))



# [3.0.0](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.9.1...v3.0.0) (2023-03-03)


### Features

* **manifest:git:diff:** make :beta:git:diff the default command. The old command is available as :legacy:git:diff ([2f4b9dc](https://github.com/jayree/sfdx-plugin-manifest/commit/2f4b9dc80dd3a4e6241c44907a88c5f00bcade63))


### BREAKING CHANGES

* **manifest:git:diff:** This change makes :beta:git:diff the default command.



## [2.9.1](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.9.0...v2.9.1) (2023-03-03)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 2.2.2 to 2.2.4 ([#595](https://github.com/jayree/sfdx-plugin-manifest/issues/595)) ([f1b0c24](https://github.com/jayree/sfdx-plugin-manifest/commit/f1b0c2466d5652b60c1f066de9391a05815c219c))
  * add logJson stub ([5f84c48](https://github.com/salesforcecli/sf-plugins-core/commit/5f84c489f3365df71a6bc89fe7cdfa3129b38dc4))
  * add skipOclifErrorHandling to errors thrown from SfCommand.catch ([#234](https://github.com/salesforcecli/sf-plugins-core/issues/234)) ([82660ef](https://github.com/salesforcecli/sf-plugins-core/commit/82660efe0bbeea085ec4549c7a2407eee87154d5))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.10.1 to 7.11.0 ([#597](https://github.com/jayree/sfdx-plugin-manifest/issues/597)) ([1d5dafc](https://github.com/jayree/sfdx-plugin-manifest/commit/1d5dafc0f66f913a9ce1a4fd82cce15963357c40))
  * handle QueryLocator issues ([e4e7c5c](https://github.com/forcedotcom/source-deploy-retrieve/commit/e4e7c5ce21a69b360bd4a38fcd674a589619bf7e))
* **deps:** bump fast-xml-parser from 4.1.2 to 4.1.3 ([#604](https://github.com/jayree/sfdx-plugin-manifest/issues/604)) ([7076db4](https://github.com/jayree/sfdx-plugin-manifest/commit/7076db4082e7db9db04cec946e850c0f42b05136))
  *   fix [#546](https://github-redirect.dependabot.com/NaturalIntelligence/fast-xml-parser/issues/546): Support complex entity value



# [2.9.0](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.8.7...v2.9.0) (2023-02-27)


### Bug Fixes

* **manifest:cleanup:** align members, name order with SDR ([0ecf0e6](https://github.com/jayree/sfdx-plugin-manifest/commit/0ecf0e6e3301e14313ffd27a380ac9d2edbb0bf2))


### Features

* **manifest:cleanup:** add wildcards option to filter members ([42b288b](https://github.com/jayree/sfdx-plugin-manifest/commit/42b288bd1f110b5bd02b3bf4abee0b9ef676b4ff))



## [2.8.7](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.8.6...v2.8.7) (2023-02-24)


### Bug Fixes

* **deps:** bump @salesforce/kit from 1.8.5 to 1.9.0 ([#594](https://github.com/jayree/sfdx-plugin-manifest/issues/594)) ([771e6c0](https://github.com/jayree/sfdx-plugin-manifest/commit/771e6c08efbdfd6155083c6bd098248710dca99d))
  * add settleAll with types ([6401632](https://github.com/forcedotcom/kit/commit/6401632d179fdbb8e52d1af2682e197581986410))
* **deps:** bump @salesforce/sf-plugins-core from 2.1.2 to 2.2.2 ([#586](https://github.com/jayree/sfdx-plugin-manifest/issues/586)) ([15c5d80](https://github.com/jayree/sfdx-plugin-manifest/commit/15c5d8027cf62b73bb51fb0c816e44160c6180ed))
  * export Spinner and remove console.error ([#223](https://github.com/salesforcecli/sf-plugins-core/issues/223)) ([04475a0](https://github.com/salesforcecli/sf-plugins-core/commit/04475a0792bd8393be1885c22ccdefcf90740193))
  * _run type ([#227](https://github.com/salesforcecli/sf-plugins-core/issues/227)) ([5b01252](https://github.com/salesforcecli/sf-plugins-core/commit/5b012527c020829f891f029fe77779e75a6e665f))
  * throw SfError from catch ([#230](https://github.com/salesforcecli/sf-plugins-core/issues/230)) ([1eb1c17](https://github.com/salesforcecli/sf-plugins-core/commit/1eb1c1715ceef59ee424677a351607ae0568b513))
  * throw from catch ([#229](https://github.com/salesforcecli/sf-plugins-core/issues/229)) ([6dcb16f](https://github.com/salesforcecli/sf-plugins-core/commit/6dcb16f5cc662a07fb2217ffc5401c7ff7a14d61))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.9.3 to 7.10.1 ([#592](https://github.com/jayree/sfdx-plugin-manifest/issues/592)) ([d3c3d59](https://github.com/jayree/sfdx-plugin-manifest/commit/d3c3d5992b313ce3317c2873de2c64bfe5fd7e6c))
  * Add Option to Suppress Pre- and Post-Retrieve Events ([#854](https://github.com/forcedotcom/source-deploy-retrieve/issues/854)) ([2eef7d5](https://github.com/forcedotcom/source-deploy-retrieve/commit/2eef7d5ffc81c51e8f30748f475484ccf2876e5b))
  * **deps:** bump @salesforce/kit from 1.8.4 to 1.8.5 ([#857](https://github.com/forcedotcom/source-deploy-retrieve/issues/857)) ([0ee6ca2](https://github.com/forcedotcom/source-deploy-retrieve/commit/0ee6ca27cd22643da2811ac24d3717720a08cc5c))



## [2.8.6](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.8.5...v2.8.6) (2023-02-22)


### Bug Fixes

* **manifest:beta:git:diff:** fix final ComponentSet validation ([9295a35](https://github.com/jayree/sfdx-plugin-manifest/commit/9295a359ba8086fc37f3dd1c13f8d20e9f0fa55c))



## [2.8.5](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.8.4...v2.8.5) (2023-02-20)


### Bug Fixes

* use strict ([4517df0](https://github.com/jayree/sfdx-plugin-manifest/commit/4517df09eac5aac945aaf9e8741d440101b0e8aa))



## [2.8.4](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.8.3...v2.8.4) (2023-02-18)


### Bug Fixes

* **deps:** bump @salesforce/kit from 1.8.4 to 1.8.5 ([#569](https://github.com/jayree/sfdx-plugin-manifest/issues/569)) ([dd0d368](https://github.com/jayree/sfdx-plugin-manifest/commit/dd0d36800bff09ebea16ae8935ca80fdc7a152af))
  * **deps:** bump @salesforce/ts-types from 1.7.2 to 1.7.3 ([d13deff](https://github.com/forcedotcom/kit/commit/d13deffd0b5a8f106eca8c2e7b46c780c15b1b92))



## [2.8.3](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.8.2...v2.8.3) (2023-02-17)


### Bug Fixes

* **deps:** bump @oclif/core from 2.0.11 to 2.1.5 ([#572](https://github.com/jayree/sfdx-plugin-manifest/issues/572)) ([d3a1146](https://github.com/jayree/sfdx-plugin-manifest/commit/d3a11463f1fff17ff23e21c2ca1c1592e123a1c4))
  * add param to runHook to capture errors ([#617](https://github.com/oclif/core/issues/617)) ([7e7ca96](https://github.com/oclif/core/commit/7e7ca96259674b88cc7d5ff583182b5c1cad488a))
  * config runHook interface ([#620](https://github.com/oclif/core/issues/620)) ([7180b4c](https://github.com/oclif/core/commit/7180b4cac824c3a1acadabe48c2bd1faeadeb7dd))
  * remove brackets for required args ([#619](https://github.com/oclif/core/issues/619)) ([d461fbf](https://github.com/oclif/core/commit/d461fbf751ad9492d4fffe00c8d301040a32318f))
  * **deps:** bump cli-progress from 3.10.0 to 3.11.2 ([4d15304](https://github.com/oclif/core/commit/4d1530424ce650286cf61c3836aa587d27f2a932))
  * support legacy plugins ([#631](https://github.com/oclif/core/issues/631)) ([aff9e56](https://github.com/oclif/core/commit/aff9e562ca757e01ccc6589d200dcb1661b42486))
  * pass command instance to parse context ([#628](https://github.com/oclif/core/issues/628)) ([5641de5](https://github.com/oclif/core/commit/5641de51f9598e96cc1b3ca7794f9ca12eff3f04))
* **deps:** bump @salesforce/sf-plugins-core from 2.1.0 to 2.1.2 ([#573](https://github.com/jayree/sfdx-plugin-manifest/issues/573)) ([68ccf64](https://github.com/jayree/sfdx-plugin-manifest/commit/68ccf64e1e6a5c6b5b1707a3ecd21c821f9a0515))
  * dont allow hooks to exit process ([#217](https://github.com/salesforcecli/sf-plugins-core/issues/217)) ([928f89d](https://github.com/salesforcecli/sf-plugins-core/commit/928f89dce4ba85a2dd8b59d78a6823e7b22cf83d))
  * warnings to stderr ([fb0c56a](https://github.com/salesforcecli/sf-plugins-core/commit/fb0c56a51474a9cca7e923e34a0fd0e7ffc3d683))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.9.1 to 7.9.3 ([#582](https://github.com/jayree/sfdx-plugin-manifest/issues/582)) ([803d125](https://github.com/jayree/sfdx-plugin-manifest/commit/803d12565f28d7938e54f157b40826cacf1ac42f))
  * more retryable mdapi errors ([e84ffc1](https://github.com/forcedotcom/source-deploy-retrieve/commit/e84ffc1e377fb75040dde76b818bcba3831d92cd))
  * **deps:** bump minimatch from 5.1.2 to 5.1.6 ([#848](https://github.com/forcedotcom/source-deploy-retrieve/issues/848)) ([cb92e33](https://github.com/forcedotcom/source-deploy-retrieve/commit/cb92e334847d859c2bc2850136167ef9033b3f33))
* **deps:** bump fast-xml-parser from 4.1.1 to 4.1.2 ([#574](https://github.com/jayree/sfdx-plugin-manifest/issues/574)) ([206f49b](https://github.com/jayree/sfdx-plugin-manifest/commit/206f49b3e5358aff6507400646578b1a951d4fe4))



## [2.8.2](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.8.1...v2.8.2) (2023-02-10)


### Bug Fixes

* **deps:** bump @salesforce/sf-plugins-core from 2.0.1 to 2.1.0 ([#568](https://github.com/jayree/sfdx-plugin-manifest/issues/568)) ([298d77e](https://github.com/jayree/sfdx-plugin-manifest/commit/298d77ed3855a07632404c7449c65bbabe0dc2ff))
  * add default answer param to confirm ([#215](https://github.com/salesforcecli/sf-plugins-core/issues/215)) ([dc40d45](https://github.com/salesforcecli/sf-plugins-core/commit/dc40d45a51e0d153981123e2a435896a7855bc93))
  * **deps:** bump oclif core for multi-flag fix ([#213](https://github.com/salesforcecli/sf-plugins-core/issues/213)) ([6b3156a](https://github.com/salesforcecli/sf-plugins-core/commit/6b3156a9683e1a8c6eb05d87154c3850f993e483))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.8.0 to 7.9.1 ([#563](https://github.com/jayree/sfdx-plugin-manifest/issues/563)) ([594e05f](https://github.com/jayree/sfdx-plugin-manifest/commit/594e05f45683c7880ab4580ef3f5874139d719a4))
  * **mdTypes:** support for ExperiencePropertyType Bundle ([#846](https://github.com/forcedotcom/source-deploy-retrieve/issues/846)) ([63a9989](https://github.com/forcedotcom/source-deploy-retrieve/commit/63a9989345106e8fd970622974145ab207a45e75))
  * **deps:** bump @salesforce/kit from 1.8.3 to 1.8.4 ([#841](https://github.com/forcedotcom/source-deploy-retrieve/issues/841)) ([80325eb](https://github.com/forcedotcom/source-deploy-retrieve/commit/80325eb8ca98d20af72b1f1a75a4f245d63bccf7))
  * **deps:** bump @salesforce/core from 3.32.13 to 3.33.1 ([#843](https://github.com/forcedotcom/source-deploy-retrieve/issues/843)) ([19fde88](https://github.com/forcedotcom/source-deploy-retrieve/commit/19fde88795de4b9ef0c1cb14b32a155924b0fcbc))
  * only delete non-forceignored sub-directories ([#847](https://github.com/forcedotcom/source-deploy-retrieve/issues/847)) ([90e9415](https://github.com/forcedotcom/source-deploy-retrieve/commit/90e941522898ec68c55e3dcce95fb5468fa5f2c0))



## [2.8.1](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.8.0...v2.8.1) (2023-02-03)


### Bug Fixes

* **deps:** bump @oclif/core from 2.0.7 to 2.0.8 ([#554](https://github.com/jayree/sfdx-plugin-manifest/issues/554)) ([f74ea1c](https://github.com/jayree/sfdx-plugin-manifest/commit/f74ea1c5853baef38287580e5b5687f77c87c20e))
  * ignore hasDynamicHelp if JIT plugin ([#607](https://github.com/oclif/core/issues/607)) ([d280fa5](https://github.com/oclif/core/commit/d280fa5f1b392aba938db79de70523774e0c6440))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.7.6 to 7.8.0 ([#556](https://github.com/jayree/sfdx-plugin-manifest/issues/556)) ([69b7336](https://github.com/jayree/sfdx-plugin-manifest/commit/69b7336fd0ae4516d07d57d0205d9676cef1d345))
  * metadata script updates and dev-scripts ([1b777de](https://github.com/forcedotcom/source-deploy-retrieve/commit/1b777defcbed9e8d133817008bc2756af3b32f67))
  * **mdTypes:** AccountingFieldMapping, AccountingModelConfig, ActionLauncherItemDef, PipelineInspMetricConfig , ActionableListDefinition, LocationUse, ExplainabilityMsgTemplate, IntegrationProviderDef, PersonAccountOwnerPowerUser, ProductSpecificationTypeDefinition ([98ce025](https://github.com/forcedotcom/source-deploy-retrieve/commit/98ce025adaf22bba6429f50ffa78c0d3ee442973))
  * handle forceignored files for partial bundle deletes ([#840](https://github.com/forcedotcom/source-deploy-retrieve/issues/840)) ([fcaaec0](https://github.com/forcedotcom/source-deploy-retrieve/commit/fcaaec06966c1bdd4d1eb16ca0b47affa035ef2a))
* **deps:** bump fast-xml-parser from 4.0.15 to 4.1.1 ([#549](https://github.com/jayree/sfdx-plugin-manifest/issues/549)) ([c8262dc](https://github.com/jayree/sfdx-plugin-manifest/commit/c8262dc72c813c798df3b0839e97df7f3f85913d))
  *   Fix [#540](https://github-redirect.dependabot.com/NaturalIntelligence/fast-xml-parser/issues/540): ignoreAttributes breaks unpairedTags
  *   Refactor XML builder code
  *   Fix '' in DTD comment throwing an error. ([#533](https://github-redirect.dependabot.com/NaturalIntelligence/fast-xml-parser/issues/533)) (By [Adam Baker](https://github.com/Cwazywierdo))
  *   Set "eNotation" to 'true' as default



# [2.8.0](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.7.4...v2.8.0) (2023-01-30)


### Bug Fixes

* **deps:** bump @oclif/core from 1.25.0 to 2.0.7 ([6c3fae2](https://github.com/jayree/sfdx-plugin-manifest/commit/6c3fae296a8f4249f6f928e628f1883d27ea9303))
  * specify flag name in parse error message ([#589](https://github.com/oclif/core/issues/589)) ([#598](https://github.com/oclif/core/issues/598)) ([70dd894](https://github.com/oclif/core/commit/70dd89492c38c73771ef9c8498faf6e6da850cf1))
  * version 2.0.0 ([#539](https://github.com/oclif/core/issues/539)) ([d5f45af](https://github.com/oclif/core/commit/d5f45af91b85d7ed48af998301367995f6486eb7))
  * version 2.0.0 ([#539](https://github.com/oclif/core/issues/539)) ([d5f45af](https://github.com/oclif/core/commit/d5f45af91b85d7ed48af998301367995f6486eb7))
  * version 2.0.0 ([#539](https://github.com/oclif/core/issues/539)) ([d5f45af](https://github.com/oclif/core/commit/d5f45af91b85d7ed48af998301367995f6486eb7))
  * version 2.0.0 ([#539](https://github.com/oclif/core/issues/539)) ([d5f45af](https://github.com/oclif/core/commit/d5f45af91b85d7ed48af998301367995f6486eb7))
  * correct version ([7feb109](https://github.com/oclif/core/commit/7feb10914b8218ee0aed04b6d3e5b8ad45ead4c7))
  * onRelease github action ([4af6474](https://github.com/oclif/core/commit/4af6474a249321a741b2943992e6ea8d2d778959))
  * code review ([c47ab29](https://github.com/oclif/core/commit/c47ab29c7ddcdc7800eb7c32d53d4c563d5c6133))
  * more backwards compatiblity ([d501405](https://github.com/oclif/core/commit/d5014051db96f45a7c38e31e19575ac02b6f0f8e))
  * types ([d646005](https://github.com/oclif/core/commit/d6460055decbbe7306e790b1d430033c081ec450))
  * type issues ([5156d44](https://github.com/oclif/core/commit/5156d4444724d4cbcac74b1c21acfe5d6abed952))
  * force publish ([93de62f](https://github.com/oclif/core/commit/93de62f0a37c2d2e25b22a491fad11b98cd925b5))
  * add missing dev dependency ([534df74](https://github.com/oclif/core/commit/534df7497924e80461fe2b25de4a39c34f01991a))
  * bump package version ([7e7218d](https://github.com/oclif/core/commit/7e7218d7fdaa2281f56d068a1e61d5af5e07e9d1))
  * remove PromiseLike ([d79aea3](https://github.com/oclif/core/commit/d79aea3966e99563453871f3f239be60fe2cc6d0))
  * default id on statically instantiated commands ([59e1ce3](https://github.com/oclif/core/commit/59e1ce3286b2e76b95eda68dc1a513e2455c08d6))
  * make ux stubbable again ([f60c3a0](https://github.com/oclif/core/commit/f60c3a092d452483cb86ec09ab237ee0fe3d1bff))
  * correct version ([7feb109](https://github.com/oclif/core/commit/7feb10914b8218ee0aed04b6d3e5b8ad45ead4c7))
  * onRelease github action ([4af6474](https://github.com/oclif/core/commit/4af6474a249321a741b2943992e6ea8d2d778959))
  * tests ([5989c19](https://github.com/oclif/core/commit/5989c192154d415fd9f942822f9e760ff59500b4))
  * tests ([5989c19](https://github.com/oclif/core/commit/5989c192154d415fd9f942822f9e760ff59500b4))
  * code review ([c47ab29](https://github.com/oclif/core/commit/c47ab29c7ddcdc7800eb7c32d53d4c563d5c6133))
  * more backwards compatiblity ([d501405](https://github.com/oclif/core/commit/d5014051db96f45a7c38e31e19575ac02b6f0f8e))
  * types ([d646005](https://github.com/oclif/core/commit/d6460055decbbe7306e790b1d430033c081ec450))
  * type issues ([5156d44](https://github.com/oclif/core/commit/5156d4444724d4cbcac74b1c21acfe5d6abed952))
  * force publish ([93de62f](https://github.com/oclif/core/commit/93de62f0a37c2d2e25b22a491fad11b98cd925b5))
  * add missing dev dependency ([534df74](https://github.com/oclif/core/commit/534df7497924e80461fe2b25de4a39c34f01991a))
  * bump package version ([7e7218d](https://github.com/oclif/core/commit/7e7218d7fdaa2281f56d068a1e61d5af5e07e9d1))
  * remove PromiseLike ([d79aea3](https://github.com/oclif/core/commit/d79aea3966e99563453871f3f239be60fe2cc6d0))
  * default id on statically instantiated commands ([59e1ce3](https://github.com/oclif/core/commit/59e1ce3286b2e76b95eda68dc1a513e2455c08d6))
  * make ux stubbable again ([f60c3a0](https://github.com/oclif/core/commit/f60c3a092d452483cb86ec09ab237ee0fe3d1bff))
  * correct version ([7feb109](https://github.com/oclif/core/commit/7feb10914b8218ee0aed04b6d3e5b8ad45ead4c7))
  * onRelease github action ([4af6474](https://github.com/oclif/core/commit/4af6474a249321a741b2943992e6ea8d2d778959))
  * tests ([5989c19](https://github.com/oclif/core/commit/5989c192154d415fd9f942822f9e760ff59500b4))
  * remove PromiseLike ([d79aea3](https://github.com/oclif/core/commit/d79aea3966e99563453871f3f239be60fe2cc6d0))
  * more backwards compatiblity ([d501405](https://github.com/oclif/core/commit/d5014051db96f45a7c38e31e19575ac02b6f0f8e))
  * make ux stubbable again ([f60c3a0](https://github.com/oclif/core/commit/f60c3a092d452483cb86ec09ab237ee0fe3d1bff))
  * add missing dev dependency ([534df74](https://github.com/oclif/core/commit/534df7497924e80461fe2b25de4a39c34f01991a))
  * allow negative num args ([#601](https://github.com/oclif/core/issues/601)) ([0540835](https://github.com/oclif/core/commit/05408357b149454ec127bc83d1b1502048c04500))
  * more backwards compatiblity ([d501405](https://github.com/oclif/core/commit/d5014051db96f45a7c38e31e19575ac02b6f0f8e))
  * types ([d646005](https://github.com/oclif/core/commit/d6460055decbbe7306e790b1d430033c081ec450))
  * type issues ([5156d44](https://github.com/oclif/core/commit/5156d4444724d4cbcac74b1c21acfe5d6abed952))
  * force publish ([93de62f](https://github.com/oclif/core/commit/93de62f0a37c2d2e25b22a491fad11b98cd925b5))
  * add missing dev dependency ([534df74](https://github.com/oclif/core/commit/534df7497924e80461fe2b25de4a39c34f01991a))
  * bump package version ([7e7218d](https://github.com/oclif/core/commit/7e7218d7fdaa2281f56d068a1e61d5af5e07e9d1))
  * remove PromiseLike ([d79aea3](https://github.com/oclif/core/commit/d79aea3966e99563453871f3f239be60fe2cc6d0))
  * default id on statically instantiated commands ([59e1ce3](https://github.com/oclif/core/commit/59e1ce3286b2e76b95eda68dc1a513e2455c08d6))
  * make ux stubbable again ([f60c3a0](https://github.com/oclif/core/commit/f60c3a092d452483cb86ec09ab237ee0fe3d1bff))
  * correct version ([7feb109](https://github.com/oclif/core/commit/7feb10914b8218ee0aed04b6d3e5b8ad45ead4c7))
  * onRelease github action ([4af6474](https://github.com/oclif/core/commit/4af6474a249321a741b2943992e6ea8d2d778959))
  * tests ([5989c19](https://github.com/oclif/core/commit/5989c192154d415fd9f942822f9e760ff59500b4))
  * code review ([c47ab29](https://github.com/oclif/core/commit/c47ab29c7ddcdc7800eb7c32d53d4c563d5c6133))
  * default id on statically instantiated commands ([59e1ce3](https://github.com/oclif/core/commit/59e1ce3286b2e76b95eda68dc1a513e2455c08d6))
  * failed flag parsing error ([d3e975f](https://github.com/oclif/core/commit/d3e975f500f152f055f1e04855bb4485df687916))
  * type issues ([5156d44](https://github.com/oclif/core/commit/5156d4444724d4cbcac74b1c21acfe5d6abed952))
  * force publish ([93de62f](https://github.com/oclif/core/commit/93de62f0a37c2d2e25b22a491fad11b98cd925b5))
  * types ([d646005](https://github.com/oclif/core/commit/d6460055decbbe7306e790b1d430033c081ec450))
  * release v2 as latest ([5a9cb16](https://github.com/oclif/core/commit/5a9cb166c4a53961a66eb1e173a73cbad5f4b3e0))
  * provide more context to flag and arg parsers ([cb29ca7](https://github.com/oclif/core/commit/cb29ca732928df8e4897e240380c9fa1d632758d))
  * flag type regressions ([57c755b](https://github.com/oclif/core/commit/57c755bb395d50aae8b513c277e181865a32df5c))
  * bump package version ([7e7218d](https://github.com/oclif/core/commit/7e7218d7fdaa2281f56d068a1e61d5af5e07e9d1))
* **deps:** bump @salesforce/kit from 1.8.3 to 1.8.4 ([#543](https://github.com/jayree/sfdx-plugin-manifest/issues/543)) ([a42453b](https://github.com/jayree/sfdx-plugin-manifest/commit/a42453b0227c4dc1e4af87acd26df2ba734fa8d3))
  * **deps:** bump tslib from 2.4.1 to 2.5.0 ([adbf371](https://github.com/forcedotcom/kit/commit/adbf371d866c1a854c0823a0200315019bc5fccf))
* **deps:** bump @salesforce/sf-plugins-core from 1.22.2 to 1.22.3 ([#540](https://github.com/jayree/sfdx-plugin-manifest/issues/540)) ([da26f45](https://github.com/jayree/sfdx-plugin-manifest/commit/da26f4573c2794ba38145245e72c4519db925937))
  * **deps:** bump @salesforce/core from 3.32.12 to 3.33.1 ([b3a0792](https://github.com/salesforcecli/sf-plugins-core/commit/b3a0792c6cddb5dd7eca2f0435861be3107d2aed))
* **deps:** bump @salesforce/sf-plugins-core from 1.22.3 to 2.0.1 ([980797c](https://github.com/jayree/sfdx-plugin-manifest/commit/980797cdea9406f57ff218b0959f5e79e324e703))
  * use @oclif/core v2 ([a15823e](https://github.com/salesforcecli/sf-plugins-core/commit/a15823eb78411f48444035aefd88b9c0101a8d0a))
  * use @oclif/core v2 ([a15823e](https://github.com/salesforcecli/sf-plugins-core/commit/a15823eb78411f48444035aefd88b9c0101a8d0a))
  * arrayWithDeprecation ([ee217c3](https://github.com/salesforcecli/sf-plugins-core/commit/ee217c391b520c481e9cb7a9e8573cc9415d5685))
  * arrayWithDeprecation ([21d44a7](https://github.com/salesforcecli/sf-plugins-core/commit/21d44a7a733b443a3d4cd23f0cea98ece89f08ba))
  * arrayWithDeprecations ([f2f7cc4](https://github.com/salesforcecli/sf-plugins-core/commit/f2f7cc4e7b852c7bbbafcbfcc4e7ade7faa090a3))
  * bump core ([f2a5ab2](https://github.com/salesforcecli/sf-plugins-core/commit/f2a5ab255c9cbad8823fd03cca77ba0df5eb38f8))
  * export custom flag ([63db81a](https://github.com/salesforcecli/sf-plugins-core/commit/63db81a3922714408fd2682a5733b9e23001fc9c))
  * bump core ([dc07444](https://github.com/salesforcecli/sf-plugins-core/commit/dc0744498c7e938bf0da71f97971061dd8107460))
  * prerelease v2 ([d119b00](https://github.com/salesforcecli/sf-plugins-core/commit/d119b008e15520278e022911fa998b574372b2f9))
  * arrayWithDeprecation ([21d44a7](https://github.com/salesforcecli/sf-plugins-core/commit/21d44a7a733b443a3d4cd23f0cea98ece89f08ba))
  * export custom flag ([63db81a](https://github.com/salesforcecli/sf-plugins-core/commit/63db81a3922714408fd2682a5733b9e23001fc9c))
  * bump core ([f2a5ab2](https://github.com/salesforcecli/sf-plugins-core/commit/f2a5ab255c9cbad8823fd03cca77ba0df5eb38f8))
  * bump core ([dc07444](https://github.com/salesforcecli/sf-plugins-core/commit/dc0744498c7e938bf0da71f97971061dd8107460))
  * prerelease v2 ([d119b00](https://github.com/salesforcecli/sf-plugins-core/commit/d119b008e15520278e022911fa998b574372b2f9))
  * arrayWithDeprecation ([ee217c3](https://github.com/salesforcecli/sf-plugins-core/commit/ee217c391b520c481e9cb7a9e8573cc9415d5685))
  * arrayWithDeprecations ([f2f7cc4](https://github.com/salesforcecli/sf-plugins-core/commit/f2f7cc4e7b852c7bbbafcbfcc4e7ade7faa090a3))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.7.5 to 7.7.6 ([#544](https://github.com/jayree/sfdx-plugin-manifest/issues/544)) ([eb9db65](https://github.com/jayree/sfdx-plugin-manifest/commit/eb9db651efece7cf6db317ec280c9468fe539933))
  * pass output dir to SfProject instance ([e5a30dc](https://github.com/forcedotcom/source-deploy-retrieve/commit/e5a30dc9916e65d7bd7cc3478450b932ea7cbb59))
  * **deps:** bump @salesforce/kit from 1.8.0 to 1.8.3 ([#835](https://github.com/forcedotcom/source-deploy-retrieve/issues/835)) ([61f4856](https://github.com/forcedotcom/source-deploy-retrieve/commit/61f48562a898c9f94d4062eab1fc699878f3c9de))
  * respect SF_APPLY_REPLACEMENTS_ON_CONVERT env var ([b9e8cd9](https://github.com/forcedotcom/source-deploy-retrieve/commit/b9e8cd9d8305cdec2d57ecc93a2a9696a9363f68))
* **deps:** bump @salesforce/ts-types from 1.7.2 to 1.7.3 ([#547](https://github.com/jayree/sfdx-plugin-manifest/issues/547)) ([cf5e568](https://github.com/jayree/sfdx-plugin-manifest/commit/cf5e56832450117553f5e75fcc8c7e950f0c34e1))
  * **deps:** bump tslib from 2.4.1 to 2.5.0 ([214f0df](https://github.com/forcedotcom/ts-types/commit/214f0df4d37246525deb2de14f8a23e32377a1c0))


### Features

* **manifest:cleanup:** convert to new SfCommand ([9ecabda](https://github.com/jayree/sfdx-plugin-manifest/commit/9ecabda4ebcf30b3a5279e404f1190b2c20d3e38))
* **manifest:generate:** convert to new SfCommand ([8bfcc2a](https://github.com/jayree/sfdx-plugin-manifest/commit/8bfcc2ac7a5e3dcbe8258b7b73023ffb73ce14eb))
* **manifest:git:diff:** convert to new SfCommand ([fe7f913](https://github.com/jayree/sfdx-plugin-manifest/commit/fe7f9137c2fa01cd3308da179bcf3d2d6e5ab7a2))



## [2.7.4](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.7.3...v2.7.4) (2023-01-27)


### Bug Fixes

* **deps:** bump @salesforce/command from 5.2.41 to 5.2.42 ([#531](https://github.com/jayree/sfdx-plugin-manifest/issues/531)) ([1c62902](https://github.com/jayree/sfdx-plugin-manifest/commit/1c629022415a8552aa68dbafc2f56e13215ee9a8))
  * **deps:** bump @oclif/core from 1.24.1 to 1.25.0 ([9142530](https://github.com/salesforcecli/command/commit/91425304f9004008db5e51c851fe3b4b7423b642))
* **deps:** bump @salesforce/sf-plugins-core from 1.22.0 to 1.22.2 ([#528](https://github.com/jayree/sfdx-plugin-manifest/issues/528)) ([5db4d64](https://github.com/jayree/sfdx-plugin-manifest/commit/5db4d64a973acc2037127b2dbfcd87e9dbb59dc6))
  * **deps:** bump @salesforce/kit from 1.8.0 to 1.8.3 ([0d671c5](https://github.com/salesforcecli/sf-plugins-core/commit/0d671c5582934984b8fd05d1a715d283f6859652))
  * no default hub with default org ([c59d264](https://github.com/salesforcecli/sf-plugins-core/commit/c59d26414f5fdd16433431935f69688e8b42479a))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.7.3 to 7.7.5 ([#527](https://github.com/jayree/sfdx-plugin-manifest/issues/527)) ([3494c27](https://github.com/jayree/sfdx-plugin-manifest/commit/3494c27cc0d53617ea3fd72538cd2f6b24404810))
  * only emit events once per lifecycle ([#825](https://github.com/forcedotcom/source-deploy-retrieve/issues/825)) ([22324bd](https://github.com/forcedotcom/source-deploy-retrieve/commit/22324bda69bc61730e7db75aed1a4689de8df229))
  * await SVS promises to write to manifest ([#824](https://github.com/forcedotcom/source-deploy-retrieve/issues/824)) ([02895e2](https://github.com/forcedotcom/source-deploy-retrieve/commit/02895e287e4af2672316a07103307b1bd1b7354c))
* **deps:** bump fast-xml-parser from 4.0.13 to 4.0.15 ([#530](https://github.com/jayree/sfdx-plugin-manifest/issues/530)) ([86a67ec](https://github.com/jayree/sfdx-plugin-manifest/commit/86a67eccd9ff49a381b55ec7b5b6a7bd9461436f))
* **deps:** bump tslib from 2.4.1 to 2.5.0 ([#526](https://github.com/jayree/sfdx-plugin-manifest/issues/526)) ([ca4a8bf](https://github.com/jayree/sfdx-plugin-manifest/commit/ca4a8bf4f3f703aeca4ac0e61036c74a15f73cbc))
  * Fix asyncDelegator reporting done too early by @apendua in https://github.com/microsoft/tslib/pull/187
  * Add support for TypeScript 5.0's `__esDecorate` and related helpers by @rbuckton in https://github.com/microsoft/tslib/pull/193



## [2.7.3](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.7.2...v2.7.3) (2023-01-20)


### Bug Fixes

* **deps:** bump @salesforce/command from 5.2.40 to 5.2.41 ([#523](https://github.com/jayree/sfdx-plugin-manifest/issues/523)) ([abb8191](https://github.com/jayree/sfdx-plugin-manifest/commit/abb8191ab7ee916cdc0b066c17647a1391f508b3))
  * deprecation type ([7b66aa9](https://github.com/salesforcecli/command/commit/7b66aa97f889dcc3e7a71c2793ccd32adeaf3ab4))
* **deps:** bump @salesforce/kit from 1.8.2 to 1.8.3 ([#524](https://github.com/jayree/sfdx-plugin-manifest/issues/524)) ([603703f](https://github.com/jayree/sfdx-plugin-manifest/commit/603703f30ecac5228bb0158a89f1954fa5ad510f))
  * **deps:** bump @salesforce/ts-types from 1.7.1 to 1.7.2 ([679e76f](https://github.com/forcedotcom/kit/commit/679e76f585a9d4f376f5ab107bba0a15277d53a8))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.7.0 to 7.7.3 ([#511](https://github.com/jayree/sfdx-plugin-manifest/issues/511)) ([b905e24](https://github.com/jayree/sfdx-plugin-manifest/commit/b905e24ff8d01cef8c7eb41971bfb6bac3428c0e))
  * pass output dir to SfProject ([#817](https://github.com/forcedotcom/source-deploy-retrieve/issues/817)) ([2aa0a4a](https://github.com/forcedotcom/source-deploy-retrieve/commit/2aa0a4aaf2dbc77839795a2b8cb1aa67743ac15e))
  * **deps:** bump @salesforce/core from 3.32.12 to 3.32.13 ([#820](https://github.com/forcedotcom/source-deploy-retrieve/issues/820)) ([eccee64](https://github.com/forcedotcom/source-deploy-retrieve/commit/eccee64d8e4f11f503aba49bb3e1b114d1705c4d))
  * deletes the local component and replaces with remote for partial delete retrieve ([#806](https://github.com/forcedotcom/source-deploy-retrieve/issues/806)) ([2df0529](https://github.com/forcedotcom/source-deploy-retrieve/commit/2df05295137acd3fe9daee1b9988dfa210f8032a))
* **deps:** bump listr2 from 5.0.6 to 5.0.7 ([#518](https://github.com/jayree/sfdx-plugin-manifest/issues/518)) ([13058d3](https://github.com/jayree/sfdx-plugin-manifest/commit/13058d3f7e0846ece99ec7b9d116de24e7f7d718))
  * **deps:** update dependency rxjs to ^7.8.0 ([0e83e8d](https://github.com/cenk1cenk2/listr2/commit/0e83e8dd768cf1ec6dffb975bd1f227563594060))
* **deps:** bump marked from 4.2.5 to 4.2.12 ([#520](https://github.com/jayree/sfdx-plugin-manifest/issues/520)) ([8bd119f](https://github.com/jayree/sfdx-plugin-manifest/commit/8bd119fd24df68b16df3d03bc90fc4bd291155a0))
  * add version to build files ([79b8c0b](https://github.com/markedjs/marked/commit/79b8c0b838ef3ec609091745d5dddb239f89f237))
  * fix build file version ([94fa76f](https://github.com/markedjs/marked/commit/94fa76f28566ef2ce4a42b046f6ef75707f951b7))
  * use version ([fd759b3](https://github.com/markedjs/marked/commit/fd759b3d7765027841f234fcb55f6c9c16b29258))
  * just build in version ([22ac2cf](https://github.com/markedjs/marked/commit/22ac2cf2d2cf352b90a1f76b3523bc3d6894d5f6))
  * fix version ([96380c3](https://github.com/markedjs/marked/commit/96380c32298f48c612f7f394974158463c393864))
  * revert to build script in ci ([d2ab474](https://github.com/markedjs/marked/commit/d2ab4745c20726407520adf1ede415a827310497))



## [2.7.2](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.7.1...v2.7.2) (2023-01-13)


### Bug Fixes

* **deps:** bump @oclif/core from 1.23.1 to 1.24.0 ([#494](https://github.com/jayree/sfdx-plugin-manifest/issues/494)) ([f03f498](https://github.com/jayree/sfdx-plugin-manifest/commit/f03f4986385d38d5cf2073acfaae8ee88e742a65))
  * add forwards compatibility for v2 args ([#587](https://github.com/oclif/core/issues/587)) ([9bc4a92](https://github.com/oclif/core/commit/9bc4a92bf4be90499ee0aa9cba74c8de54dd1b4b))
  * **deps:** bump @oclif/screen from 3.0.3 to 3.0.4 ([17abee3](https://github.com/oclif/core/commit/17abee3b9f2467b2e36244cfb05716b91434ce88))
* **deps:** bump @salesforce/command from 5.2.37 to 5.2.40 ([#498](https://github.com/jayree/sfdx-plugin-manifest/issues/498)) ([cc93488](https://github.com/jayree/sfdx-plugin-manifest/commit/cc93488780020c28ee23c9dc0565c9ace20e1429))
  * **deps:** bump @oclif/test from 2.2.17 to 2.2.19 ([63a618c](https://github.com/salesforcecli/command/commit/63a618c0b563ae184e46e65d8423e4e37d01d8b2))
  * **deps:** bump @salesforce/kit from 1.8.0 to 1.8.2 ([3215aca](https://github.com/salesforcecli/command/commit/3215aca492e5beaaa727c5f072041d21b2312a83))
  * **deps:** bump json5 from 1.0.1 to 1.0.2 ([8bd3002](https://github.com/salesforcecli/command/commit/8bd30029bbcb21a6a944ea5e458502b047000b9d))
* **deps:** bump @salesforce/sf-plugins-core from 1.21.5 to 1.22.0 ([#500](https://github.com/jayree/sfdx-plugin-manifest/issues/500)) ([9e040a3](https://github.com/jayree/sfdx-plugin-manifest/commit/9e040a319c7be77648985455b6844ad3bf0fe795))
  * optional devhub flag (and deprecated equivalent) ([8458fc3](https://github.com/salesforcecli/sf-plugins-core/commit/8458fc3ea1a2ed055d6e9c59e4d9e43da0efbf91))
  * **deps:** bump json5 from 1.0.1 to 1.0.2 ([3e72202](https://github.com/salesforcecli/sf-plugins-core/commit/3e72202da74572423b3bae2200009fc7ede163e5))
  * allowed optional properties on Deployers ([941abda](https://github.com/salesforcecli/sf-plugins-core/commit/941abdaa7b8391ad78ce537d6ae5c561adff2938))
  * revert pr [#33](https://github.com/salesforcecli/sf-plugins-core/issues/33) (caused downstream type problems) ([1cc7e07](https://github.com/salesforcecli/sf-plugins-core/commit/1cc7e0738de190805cccd5404674df2b6ab5a7de))
  * add ‘both’ type to id flag ([e58a70f](https://github.com/salesforcecli/sf-plugins-core/commit/e58a70fb7e692f9b91ce39915f6483afda613748))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.5.22 to 7.7.0 ([#503](https://github.com/jayree/sfdx-plugin-manifest/issues/503)) ([c36f723](https://github.com/jayree/sfdx-plugin-manifest/commit/c36f72348decba3bf210dcda8ddded0b8e670db4))
  * type improvements for deployResult ([b961860](https://github.com/forcedotcom/source-deploy-retrieve/commit/b961860df0dc7d1abb5b08da1e107e684b40a8b7))
  * replacement telemetry ([4c442ea](https://github.com/forcedotcom/source-deploy-retrieve/commit/4c442ea9e931d78bcad3cfe4278190a797abfe45))
  * **deps:** bump @salesforce/ts-types from 1.7.1 to 1.7.2 ([#815](https://github.com/forcedotcom/source-deploy-retrieve/issues/815)) ([820becb](https://github.com/forcedotcom/source-deploy-retrieve/commit/820becbe2e6e2105963873d12fb2f6aa4d858d7a))
  * pass output dir to `SfProject` ([67293c5](https://github.com/forcedotcom/source-deploy-retrieve/commit/67293c5cd85c50f3e7dc66d7d70d810c84088c55))
  * update onRelease workflow ([acc3aa9](https://github.com/forcedotcom/source-deploy-retrieve/commit/acc3aa9aae9b6845791c749b55cbedc611fe12b8))
  * pass output dir to `SfProject` ([67293c5](https://github.com/forcedotcom/source-deploy-retrieve/commit/67293c5cd85c50f3e7dc66d7d70d810c84088c55))
  * trigger gha ([058db5a](https://github.com/forcedotcom/source-deploy-retrieve/commit/058db5aff5e602b38907f0ae268bf2327be91502))
* **deps:** bump @salesforce/ts-types from 1.7.1 to 1.7.2 ([#504](https://github.com/jayree/sfdx-plugin-manifest/issues/504)) ([b624d1a](https://github.com/jayree/sfdx-plugin-manifest/commit/b624d1a8b762712bcb39f137fc8afe4b94b942b8))
  * **deps:** bump json5 from 1.0.1 to 1.0.2 ([759e7dd](https://github.com/forcedotcom/ts-types/commit/759e7dd653db241a349b8c94b7576448b6195530))
* **deps:** bump fast-xml-parser from 4.0.12 to 4.0.13 ([#496](https://github.com/jayree/sfdx-plugin-manifest/issues/496)) ([dff4fb9](https://github.com/jayree/sfdx-plugin-manifest/commit/dff4fb9ead81e632775a2dcf5ce99aa0dbd210f6))
  *   preserveorder formatting (By [mdeknowis](https://github.com/mdeknowis))
  *   support `transformAttributeName` (By [Erik Rothoff Andersson](https://github.com/erkie))



## [2.7.1](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.7.0...v2.7.1) (2023-01-12)


### Bug Fixes

* restore windows compatibility ([8846d18](https://github.com/jayree/sfdx-plugin-manifest/commit/8846d1889418ecf4284c89aba15ff10104f44922))



# [2.7.0](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.6.4...v2.7.0) (2023-01-09)


### Bug Fixes

* **manifest:beta:git:diff:** fix output if ref2 is set ([9886831](https://github.com/jayree/sfdx-plugin-manifest/commit/9886831f7533d2b9d2bfdba2f1da5f94f2eb3caa))


### Features

* **manifest:beta:git:diff:** more enhancements and new sf flags. -d is now used for --source-dir ([1c6be65](https://github.com/jayree/sfdx-plugin-manifest/commit/1c6be65967f6c1fd0afa6ae590466563347d80aa))



## [2.6.4](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.6.3...v2.6.4) (2023-01-09)


### Bug Fixes

* **manifest:beta:git:diff:** fix sourcepath parameter ([0cc68bf](https://github.com/jayree/sfdx-plugin-manifest/commit/0cc68bf9547cc3ea67c0b6b591c2166f2debc852))
* **manifest:git:diff:** ignore modified forceignored metadata ([a264829](https://github.com/jayree/sfdx-plugin-manifest/commit/a26482954f18cb316b71e79d53191f2e6307b4c6))



## [2.6.3](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.6.2...v2.6.3) (2023-01-06)


### Bug Fixes

* **deps:** bump @salesforce/command from 5.2.35 to 5.2.37 ([#477](https://github.com/jayree/sfdx-plugin-manifest/issues/477)) ([ced3e56](https://github.com/jayree/sfdx-plugin-manifest/commit/ced3e5618909acd588d9ba621f248dd85162f2d8))
  * **deps:** bump @oclif/test from 2.2.16 to 2.2.17 ([513e935](https://github.com/salesforcecli/command/commit/513e9355c0fe22593050ef9e3bfc95dd9fc098ec))
  * **deps:** bump @oclif/core from 1.22.0 to 1.23.0 ([8494194](https://github.com/salesforcecli/command/commit/8494194b1bb2ba6f542d814f7f55a9472618aaad))
* **deps:** bump @salesforce/kit from 1.8.0 to 1.8.2 ([#480](https://github.com/jayree/sfdx-plugin-manifest/issues/480)) ([0fea125](https://github.com/jayree/sfdx-plugin-manifest/commit/0fea1257ea0742188dc38e788e28b7f0e12cadc0))
  * getNumber, if given a default, guarantees the return type is of type number ([#130](https://github.com/forcedotcom/kit/issues/130)) ([14a9cf7](https://github.com/forcedotcom/kit/commit/14a9cf74254aa33ab18473088ecd0ddc914a696e))
  * **deps:** bump json5 from 1.0.1 to 1.0.2 ([f2ffba8](https://github.com/forcedotcom/kit/commit/f2ffba8ef81bbc804e61416347e424dfb47eee5d))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.5.19 to 7.5.22 ([#479](https://github.com/jayree/sfdx-plugin-manifest/issues/479)) ([47b6e55](https://github.com/jayree/sfdx-plugin-manifest/commit/47b6e55a042dfe1279be1a8f7f12166ed16873b0))
  * **deps:** bump minimatch from 5.1.0 to 5.1.2 ([#811](https://github.com/forcedotcom/source-deploy-retrieve/issues/811)) ([13b2578](https://github.com/forcedotcom/source-deploy-retrieve/commit/13b25787c6957ad4e52bcce9a9fe569c9539587a))
  * **deps:** bump @salesforce/core from 3.32.8 to 3.32.12 ([#810](https://github.com/forcedotcom/source-deploy-retrieve/issues/810)) ([bcf8412](https://github.com/forcedotcom/source-deploy-retrieve/commit/bcf8412faa1ee0d65f53fcb69ee0896887350325))
  * **deps:** bump ignore from 5.2.1 to 5.2.4 ([#812](https://github.com/forcedotcom/source-deploy-retrieve/issues/812)) ([ff96534](https://github.com/forcedotcom/source-deploy-retrieve/commit/ff96534c542a02df3628dfd23e2248c99209a844))
* **deps:** bump json5 from 1.0.1 to 1.0.2 ([#484](https://github.com/jayree/sfdx-plugin-manifest/issues/484)) ([469375b](https://github.com/jayree/sfdx-plugin-manifest/commit/469375b2b93687439e1474f2b3436ef539aa0061))
  *   Fix: Properties with the name `__proto__` are added to objects and arrays. ([#199](https://github-redirect.dependabot.com/json5/json5/issues/199)) This also fixes a prototype pollution vulnerability reported by Jonathan Gregson! ([#295](https://github-redirect.dependabot.com/json5/json5/issues/295)). This has been backported to v1. ([#298](https://github-redirect.dependabot.com/json5/json5/issues/298))
  *   Fix: json5@2.2.3 is now the 'latest' release according to npm instead of v1.0.2. ([#299](https://github-redirect.dependabot.com/json5/json5/issues/299))
  *   Fix: Properties with the name `__proto__` are added to objects and arrays. ([#199](https://github-redirect.dependabot.com/json5/json5/issues/199)) This also fixes a prototype pollution vulnerability reported by Jonathan Gregson! ([#295](https://github-redirect.dependabot.com/json5/json5/issues/295)).
  *   Fix: Removed dependence on minimist to patch CVE-2021-44906. ([#266](https://github-redirect.dependabot.com/json5/json5/issues/266))
  *   New: Accurate and documented TypeScript declarations are now included. There is no need to install `@types/json5`. ([#236](https://github-redirect.dependabot.com/json5/json5/issues/236), [#244](https://github-redirect.dependabot.com/json5/json5/issues/244))
  *   Fix: An out of memory bug when parsing numbers has been fixed. ([#228](https://github-redirect.dependabot.com/json5/json5/issues/228), [#229](https://github-redirect.dependabot.com/json5/json5/issues/229))



## [2.6.2](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.6.1...v2.6.2) (2023-01-01)


### Bug Fixes

* update changelog hook ([535c4ac](https://github.com/jayree/sfdx-plugin-manifest/commit/535c4ac86b0afca880b40ccf6687452a516a5033))



## [2.6.1](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.6.0...v2.6.1) (2023-01-01)


### Bug Fixes

* update changelog ([0829ae1](https://github.com/jayree/sfdx-plugin-manifest/commit/0829ae1362fec75ede6c8d63f669fabb6d6c1243))



# [2.6.0](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.5.3...v2.6.0) (2023-01-01)


### Bug Fixes

* **gitdiff:** fix diff status of childComponents ([ef13e60](https://github.com/jayree/sfdx-plugin-manifest/commit/ef13e600df02bf23aa764084686c0eb789055c20))


### Features

* **manifest:beta:git:diff:** added new beta command manifest:beta:git:diff ([f4b6242](https://github.com/jayree/sfdx-plugin-manifest/commit/f4b6242e52a4a04d1279e2090dcf1fe37aca2ff2))



## [2.5.3](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.5.2...v2.5.3) (2022-12-31)


### Bug Fixes

* **gitdiff:** fix warnings ([b28f12e](https://github.com/jayree/sfdx-plugin-manifest/commit/b28f12eff17c206204c4f5d00b2b5de7f7f6b2f3))



## [2.5.2](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.5.1...v2.5.2) (2022-12-30)


### Bug Fixes

* **deps:** bump @oclif/core from 1.22.0 to 1.23.0 ([#474](https://github.com/jayree/sfdx-plugin-manifest/issues/474)) ([e1dc961](https://github.com/jayree/sfdx-plugin-manifest/commit/e1dc9614d17d2480cc9118b0262dcdc8ff0d2f23))
  * allow flags to have false value in when ([#557](https://github.com/oclif/core/issues/557)) ([c40ce71](https://github.com/oclif/core/commit/c40ce711471ec596d417bd1c146682cde1dfbf6f))
* **deps:** bump @salesforce/command from 5.2.33 to 5.2.35 ([#469](https://github.com/jayree/sfdx-plugin-manifest/issues/469)) ([6b18f65](https://github.com/jayree/sfdx-plugin-manifest/commit/6b18f65de1fdeff020102dc23875d541fce91868))
  * **deps:** bump @oclif/test from 2.2.15 to 2.2.16 ([3ddccd6](https://github.com/salesforcecli/command/commit/3ddccd6f235015812c49c6b928c878f16d41dbe2))
  * **deps:** bump @salesforce/core from 3.32.11 to 3.32.12 ([8e3438d](https://github.com/salesforcecli/command/commit/8e3438d9375236ff7c0657c90f3725fa5c47c6ec))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.5.18 to 7.5.19 ([#475](https://github.com/jayree/sfdx-plugin-manifest/issues/475)) ([de3e65a](https://github.com/jayree/sfdx-plugin-manifest/commit/de3e65a173e3299bf38f197c1b65125dd67e9751))
  * **deps:** bump got from 11.8.5 to 11.8.6 ([#805](https://github.com/forcedotcom/source-deploy-retrieve/issues/805)) ([856e99a](https://github.com/forcedotcom/source-deploy-retrieve/commit/856e99a1ad6921637e6a63b88d4b12d860818b18))
* **deps:** bump marked from 4.2.4 to 4.2.5 ([#470](https://github.com/jayree/sfdx-plugin-manifest/issues/470)) ([fc5558b](https://github.com/jayree/sfdx-plugin-manifest/commit/fc5558bfee8fd7e18422676a4a27dd2d9092fcdf))
  * fix paragraph continuation after block element ([#2686](https://github.com/markedjs/marked/issues/2686)) ([1bbda68](https://github.com/markedjs/marked/commit/1bbda688f51ab8cadbffec6c0a6af1ea1afa5939))
  * fix tabs at beginning of list items ([#2679](https://github.com/markedjs/marked/issues/2679)) ([e692634](https://github.com/markedjs/marked/commit/e692634f709245b6bbe0c8eeb0d41c168577316d))



## [2.5.1](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.5.0...v2.5.1) (2022-12-27)


### Bug Fixes

* fix parameter order ([2b5b244](https://github.com/jayree/sfdx-plugin-manifest/commit/2b5b24435725e3095895b2efa8a23ee1b05a6e78))
* use fullPath to align with SDR ([f5c1de1](https://github.com/jayree/sfdx-plugin-manifest/commit/f5c1de1285ba68515de92c9e4ff8cf7603825810))



# [2.5.0](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.4.8...v2.5.0) (2022-12-23)


### Features

* uses isomorphic-git statusMatrix to match the behavior for unstaged files with the git diff output ([9dd515f](https://github.com/jayree/sfdx-plugin-manifest/commit/9dd515fdc9e90602da8d7a78dd2d30cc41155b37))



## [2.4.8](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.4.7...v2.4.8) (2022-12-23)


### Bug Fixes

* **deps:** bump @oclif/core from 1.21.0 to 1.22.0 ([#464](https://github.com/jayree/sfdx-plugin-manifest/issues/464)) ([3346c2f](https://github.com/jayree/sfdx-plugin-manifest/commit/3346c2fc5b8c8b191f9a5df4b6c1964712e6cba4))
  * pjson interface has devDependencies ([#574](https://github.com/oclif/core/issues/574)) ([4378886](https://github.com/oclif/core/commit/437888610b7bf2e4469d0a09d9bc0713dcec3fc5))
* **deps:** bump @salesforce/command from 5.2.30 to 5.2.33 ([#462](https://github.com/jayree/sfdx-plugin-manifest/issues/462)) ([6cc78ed](https://github.com/jayree/sfdx-plugin-manifest/commit/6cc78ed5ae348aefab535d72c33bfc8c851a9308))
  * **deps:** bump @oclif/core from 1.20.4 to 1.22.0 ([2cb87c9](https://github.com/salesforcecli/command/commit/2cb87c9872d8b63b52ac5ea81ff3d7f4c43b584f))
  * **deps:** bump @salesforce/core from 3.32.9 to 3.32.11 ([d9a8b17](https://github.com/salesforcecli/command/commit/d9a8b174fdf7a058e3d10ba4e1c34bf14994bf2f))
  * **deps:** bump @oclif/test from 2.2.13 to 2.2.15 ([684fc85](https://github.com/salesforcecli/command/commit/684fc856a5496de1fbb17c6a39213f2080a9e52d))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.5.17 to 7.5.18 ([#457](https://github.com/jayree/sfdx-plugin-manifest/issues/457)) ([5ea35fa](https://github.com/jayree/sfdx-plugin-manifest/commit/5ea35fa4c3fc25d2bf2ed0b388960f1dc0db1762))
  * **deps:** bump ignore from 5.2.0 to 5.2.1 ([#794](https://github.com/forcedotcom/source-deploy-retrieve/issues/794)) ([de8306c](https://github.com/forcedotcom/source-deploy-retrieve/commit/de8306c570da2e2e3fb98d54bb7647755d0e9a75))



## [2.4.7](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.4.6...v2.4.7) (2022-12-16)


### Bug Fixes

* **deps:** bump @salesforce/command from 5.2.28 to 5.2.30 ([#451](https://github.com/jayree/sfdx-plugin-manifest/issues/451)) ([0e14981](https://github.com/jayree/sfdx-plugin-manifest/commit/0e149811d706bd5d3adb2c4674bedcd5d2c8c1d9))
  * **deps:** bump @oclif/test from 2.2.12 to 2.2.13 ([6c7cc6d](https://github.com/salesforcecli/command/commit/6c7cc6d696cef66508970023f18b9618df49e95c))
  * **deps:** bump @salesforce/core from 3.32.6 to 3.32.9 ([b4cb21a](https://github.com/salesforcecli/command/commit/b4cb21a28d986bc5f41ef6a1e0ea9b41a7e33db9))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.5.14 to 7.5.17 ([#453](https://github.com/jayree/sfdx-plugin-manifest/issues/453)) ([f145807](https://github.com/jayree/sfdx-plugin-manifest/commit/f145807c06cd7ec43a49040399636225a9cc637e))
  * correct apiVersion and sourceApiVersion values before transfer and send events ([#791](https://github.com/forcedotcom/source-deploy-retrieve/issues/791)) ([2e865e9](https://github.com/forcedotcom/source-deploy-retrieve/commit/2e865e97a200cd4e493bde577970fb4f49862e7f))
  * always send deploy event and fix telemetry for mdapi deploy ([#797](https://github.com/forcedotcom/source-deploy-retrieve/issues/797)) ([42ab03e](https://github.com/forcedotcom/source-deploy-retrieve/commit/42ab03edd938156450547f423c2f1990b3f2d9df))
  * **types:** FuelType, FuelTypeSustnUom, SustainabilityUom, SustnUomConversion ([d4f7b53](https://github.com/forcedotcom/source-deploy-retrieve/commit/d4f7b534a349dbedcc9109533d8d53e491bac2d2))



## [2.4.6](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.4.5...v2.4.6) (2022-12-09)


### Bug Fixes

* **deps:** bump @oclif/core from 1.20.4 to 1.21.0 ([#437](https://github.com/jayree/sfdx-plugin-manifest/issues/437)) ([c308628](https://github.com/jayree/sfdx-plugin-manifest/commit/c308628e7f43b90c308cf627101c2f393ba6e924))
  * handle custom parser nested array for multiple flag ([#568](https://github.com/oclif/core/issues/568)) ([046445c](https://github.com/oclif/core/commit/046445c463c28aaae84f2b0c2f0381b718ebaba7))
* **deps:** bump @salesforce/command from 5.2.27 to 5.2.28 ([#434](https://github.com/jayree/sfdx-plugin-manifest/issues/434)) ([349117e](https://github.com/jayree/sfdx-plugin-manifest/commit/349117e1a0d47787a4d3e05902278a414fe401f8))
  * **deps:** bump @salesforce/core from 3.32.1 to 3.32.6 ([9fc2f5c](https://github.com/salesforcecli/command/commit/9fc2f5cb65f1619a1f52c99708edf2fc124b67a1))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.5.13 to 7.5.14 ([#442](https://github.com/jayree/sfdx-plugin-manifest/issues/442)) ([b3fb387](https://github.com/jayree/sfdx-plugin-manifest/commit/b3fb38716c6386aad678baf4f4c5ccde84d65087))
  * **deps:** bump @salesforce/core from 3.32.1 to 3.32.6 ([#789](https://github.com/forcedotcom/source-deploy-retrieve/issues/789)) ([9e5f33d](https://github.com/forcedotcom/source-deploy-retrieve/commit/9e5f33da04daa4179fab495463f02385863fba80))
* **deps:** bump marked from 4.2.3 to 4.2.4 ([#443](https://github.com/jayree/sfdx-plugin-manifest/issues/443)) ([09d264a](https://github.com/jayree/sfdx-plugin-manifest/commit/09d264a682ffd93273a66ecd850846d78806bdc4))
  * loose list items are loose ([#2672](https://github.com/markedjs/marked/issues/2672)) ([df4eb0e](https://github.com/markedjs/marked/commit/df4eb0e090e76745d8236d440866447dadeba2cc))
  * remove quotes at the end of gfm autolink ([#2673](https://github.com/markedjs/marked/issues/2673)) ([697ac2a](https://github.com/markedjs/marked/commit/697ac2a42e5b90e2cecc82067638f2e3c82c0010))
  * use paragraph token in blockquote in list ([#2671](https://github.com/markedjs/marked/issues/2671)) ([edc857c](https://github.com/markedjs/marked/commit/edc857c628370a9eee5c5c161410f588d5dbe97f))



## [2.4.5](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.4.4...v2.4.5) (2022-12-08)


### Bug Fixes

* fix manifest output ([a7527da](https://github.com/jayree/sfdx-plugin-manifest/commit/a7527da33e19f83ad344afbe6d7c8d5f186c933b))



## [2.4.4](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.4.3...v2.4.4) (2022-12-06)


### Bug Fixes

* fix --json output ([80ed6a6](https://github.com/jayree/sfdx-plugin-manifest/commit/80ed6a66e4003ab05c1447c019ca85d7482c9eaa))



## [2.4.3](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.4.2...v2.4.3) (2022-12-02)


### Bug Fixes

* **deps:** bump @salesforce/command from 5.2.26 to 5.2.27 ([#431](https://github.com/jayree/sfdx-plugin-manifest/issues/431)) ([d1d6836](https://github.com/jayree/sfdx-plugin-manifest/commit/d1d6836aa25a1afcb8ed00526e13af7d8de94386))
  * **deps:** bump @oclif/test from 2.2.10 to 2.2.12 ([7f9314a](https://github.com/salesforcecli/command/commit/7f9314acb275ffae6cc558e868a024b43a79f982))
* **deps:** bump listr2 from 5.0.5 to 5.0.6 ([#429](https://github.com/jayree/sfdx-plugin-manifest/issues/429)) ([2e5db7e](https://github.com/jayree/sfdx-plugin-manifest/commit/2e5db7e1ceb27a55ecf49e343b68e37ca1e889ef))
  * **deps:** update dependency rxjs to ^7.5.7 ([324f012](https://github.com/cenk1cenk2/listr2/commit/324f0129cc1c4174241211c7d7cf5701abf1fa5d))
  * handling the error from enquirer ([28cc42f](https://github.com/cenk1cenk2/listr2/commit/28cc42f85c1a26c43b637702ca0172189e774c75))



## [2.4.2](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.4.1...v2.4.2) (2022-11-25)


### Bug Fixes

* **deps:** bump @salesforce/command from 5.2.24 to 5.2.26 ([#414](https://github.com/jayree/sfdx-plugin-manifest/issues/414)) ([15f7602](https://github.com/jayree/sfdx-plugin-manifest/commit/15f7602e9f2c71a949041af2ba49bbb8eefc38bf))
  * **deps:** bump @salesforce/core from 3.31.17 to 3.32.1 ([ba2e780](https://github.com/salesforcecli/command/commit/ba2e780953b6b5483ee61162df354b91615e57bb))
  * sfdx string flags parse ([e598599](https://github.com/salesforcecli/command/commit/e598599a67f308295a6575a865b398afddc914f1))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.5.9 to 7.5.13 ([#423](https://github.com/jayree/sfdx-plugin-manifest/issues/423)) ([7d4e696](https://github.com/jayree/sfdx-plugin-manifest/commit/7d4e69621270b62d4f7b76eb139235e8c0c852ca))
  * **deps:** bump @salesforce/core from 3.31.17 to 3.32.1 ([#779](https://github.com/forcedotcom/source-deploy-retrieve/issues/779)) ([05ed7ba](https://github.com/forcedotcom/source-deploy-retrieve/commit/05ed7bae5828d4390acdc768661add6406b1c663))
  * include string errors during convert ([#781](https://github.com/forcedotcom/source-deploy-retrieve/issues/781)) ([2f10c45](https://github.com/forcedotcom/source-deploy-retrieve/commit/2f10c458d6f393926f1dcded3bd1692899434dc6))
* **deps:** bump fast-xml-parser from 4.0.11 to 4.0.12 ([#416](https://github.com/jayree/sfdx-plugin-manifest/issues/416)) ([22e1e92](https://github.com/jayree/sfdx-plugin-manifest/commit/22e1e92915f554eec43f9a0cfaa7242ae4f4a102))
  *   fix typescript
* **deps:** bump marked from 4.2.2 to 4.2.3 ([#415](https://github.com/jayree/sfdx-plugin-manifest/issues/415)) ([e96fca2](https://github.com/jayree/sfdx-plugin-manifest/commit/e96fca2fa30f8688035149fdb26fd67423f3c80e))
  * fix entity specs ([#2652](https://github.com/markedjs/marked/issues/2652)) ([36a2b63](https://github.com/markedjs/marked/commit/36a2b639dc66e756de11a8f2ea3f826d56ba4f7e))
  * fix link reference definitions specs ([#2654](https://github.com/markedjs/marked/issues/2654)) ([b7eea95](https://github.com/markedjs/marked/commit/b7eea9504bd73872274dbb938ae2baa7c57b6e0e))
  * fix marked.use with multiple args ([#2651](https://github.com/markedjs/marked/issues/2651)) ([73a7bf5](https://github.com/markedjs/marked/commit/73a7bf5cd964317ec939c7255cbd8e2ea6cc169e))
  * fix multiline setext headings ([#2655](https://github.com/markedjs/marked/issues/2655)) ([4aee878](https://github.com/markedjs/marked/commit/4aee878ac913e55941407897a8221040f8817b48))



## [2.4.1](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.4.0...v2.4.1) (2022-11-24)


### Bug Fixes

* **manifest:git:diff:** run the command from anywhere in your sfdx project ([1835b4c](https://github.com/jayree/sfdx-plugin-manifest/commit/1835b4cba7bc062686eb5e67d0508be734179c36))



# [2.4.0](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.3.12...v2.4.0) (2022-11-20)


### Features

* **manifest:git:diff:** add sourcepath to limit the diff ([f50feee](https://github.com/jayree/sfdx-plugin-manifest/commit/f50feee58df4842419a84bd810cca0b2c88e481c))



## [2.3.12](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.3.11...v2.3.12) (2022-11-18)


### Bug Fixes

* **deps:** bump @salesforce/command from 5.2.20 to 5.2.24 ([#412](https://github.com/jayree/sfdx-plugin-manifest/issues/412)) ([00c4eb9](https://github.com/jayree/sfdx-plugin-manifest/commit/00c4eb9b68928accff5c9650b147283af889bfb8))
  * **deps:** bump @oclif/core from 1.20.2 to 1.20.4 ([be7f291](https://github.com/salesforcecli/command/commit/be7f291fadd945a8a95a19ada8a5c479a84d249c))
  * **deps:** bump @salesforce/ts-types from 1.7.0 to 1.7.1 ([a436272](https://github.com/salesforcecli/command/commit/a4362727028124355b21ad6bb9a131fc1d4237ea))
  * **deps:** bump @salesforce/kit from 1.7.1 to 1.8.0 ([4064079](https://github.com/salesforcecli/command/commit/406407903223494b6ef7eea4636f23392f7b2279))
  * **deps:** bump @oclif/test from 2.2.4 to 2.2.10 ([a8e4fd2](https://github.com/salesforcecli/command/commit/a8e4fd23e22475c5be2d9c1d15536cf318fc7007))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.5.6 to 7.5.9 ([#411](https://github.com/jayree/sfdx-plugin-manifest/issues/411)) ([aecfe7f](https://github.com/jayree/sfdx-plugin-manifest/commit/aecfe7f727efa3597b31f58872f6ce81c497fd85))
  * **metadataTypes:** ExtlClntAppMobileConfigurablePolicies ([90b1a3e](https://github.com/forcedotcom/source-deploy-retrieve/commit/90b1a3eaa0c0117b0be3c112622f27cf93af68fe))
  * **deps:** bump @salesforce/kit from 1.7.2 to 1.8.0 ([#773](https://github.com/forcedotcom/source-deploy-retrieve/issues/773)) ([e4e4711](https://github.com/forcedotcom/source-deploy-retrieve/commit/e4e4711262b9d100b4ddfc2acb980cfd238e3afe))



## [2.3.11](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.3.10...v2.3.11) (2022-11-11)


### Bug Fixes

* **deps:** bump @salesforce/command from 5.2.18 to 5.2.20 ([#398](https://github.com/jayree/sfdx-plugin-manifest/issues/398)) ([b0be734](https://github.com/jayree/sfdx-plugin-manifest/commit/b0be734e80cc03eed230332adf999e80b9a13535))
  * **deps:** bump @oclif/core from 1.20.0 to 1.20.2 ([2725a5a](https://github.com/salesforcecli/command/commit/2725a5a47d82ff3d071ebdb22a41928ae6f7de82))
  * **deps:** bump @salesforce/kit from 1.7.0 to 1.7.1 ([be68d1a](https://github.com/salesforcecli/command/commit/be68d1a30b52dda22c4f5519871f607de1cc797f))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.5.1 to 7.5.6 ([#401](https://github.com/jayree/sfdx-plugin-manifest/issues/401)) ([add5226](https://github.com/jayree/sfdx-plugin-manifest/commit/add5226ac8cbdc512b420a6b5d40b023ac611c67))
  * **deps:** bump @salesforce/kit from 1.7.0 to 1.7.2 ([#766](https://github.com/forcedotcom/source-deploy-retrieve/issues/766)) ([bfff8d1](https://github.com/forcedotcom/source-deploy-retrieve/commit/bfff8d110ff4797f22c4574c212aac34b545b7ad))
  * **deps:** bump @salesforce/ts-types from 1.7.0 to 1.7.1 ([#764](https://github.com/forcedotcom/source-deploy-retrieve/issues/764)) ([62be695](https://github.com/forcedotcom/source-deploy-retrieve/commit/62be6959b724b3f9d12a7655ff36968766aade2b))
  * **metadataTypes:** timelineobjectdefinition ([de6fac3](https://github.com/forcedotcom/source-deploy-retrieve/commit/de6fac359e4310f22a1a271d05053f706bddb249))
  * don't wait for archiver finalize ([81e32c2](https://github.com/forcedotcom/source-deploy-retrieve/commit/81e32c2d89947cf5f4c4aa4375c5c778a0ffebea))
  * **metadataTypes:** ESDef/DMDef in metadata-registry ([7ee3943](https://github.com/forcedotcom/source-deploy-retrieve/commit/7ee39432c3bdf30e8f153f21a8af5c22e4638af7))
* **deps:** bump marked from 4.2.1 to 4.2.2 ([#394](https://github.com/jayree/sfdx-plugin-manifest/issues/394)) ([5a69c7a](https://github.com/jayree/sfdx-plugin-manifest/commit/5a69c7a74b3bf5991cc5d07777b9b39b621aec7c))
  * fix escape characters in links ([#2628](https://github.com/markedjs/marked/issues/2628)) ([44a2a23](https://github.com/markedjs/marked/commit/44a2a2393c20d38da4113daffbda6a9d86092548))



## [2.3.10](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.3.9...v2.3.10) (2022-11-04)


### Bug Fixes

* **deps:** bump @salesforce/command from 5.2.16 to 5.2.18 ([#379](https://github.com/jayree/sfdx-plugin-manifest/issues/379)) ([07f40cb](https://github.com/jayree/sfdx-plugin-manifest/commit/07f40cb7f2bdff16b9648970c26a7e837c2165f2))
  * **deps:** bump @salesforce/core from 3.31.16 to 3.31.17 ([f02fddb](https://github.com/salesforcecli/command/commit/f02fddbd32b9e7fef1e3535154b13e7ab24cff98))
  * **deps:** bump @oclif/core from 1.19.1 to 1.20.0 ([53e5e60](https://github.com/salesforcecli/command/commit/53e5e60d466cf8b1f9e2d2fa1a161c4c01854c90))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.4.0 to 7.5.1 ([#378](https://github.com/jayree/sfdx-plugin-manifest/issues/378)) ([edeb210](https://github.com/jayree/sfdx-plugin-manifest/commit/edeb2101d960c91b85633a0f2ba0f278c4ffda71))
  * string replacements in deploy ([#748](https://github.com/forcedotcom/source-deploy-retrieve/issues/748)) ([a23c6b3](https://github.com/forcedotcom/source-deploy-retrieve/commit/a23c6b359f5c9944aea555006d707a700caaf462))
  * **deps:** bump @salesforce/core from 3.31.10 to 3.31.17 ([#754](https://github.com/forcedotcom/source-deploy-retrieve/issues/754)) ([cd89eaa](https://github.com/forcedotcom/source-deploy-retrieve/commit/cd89eaab1f33ac973b77599f52476e79b8787493))
  * **deps:** bump @salesforce/ts-types from 1.5.21 to 1.7.0 ([#753](https://github.com/forcedotcom/source-deploy-retrieve/issues/753)) ([a11923c](https://github.com/forcedotcom/source-deploy-retrieve/commit/a11923ce266ed75bcafb63d9c3684cef4d90ee83))
  * **metadataTypes:**  ExtlClntAppOauthConfigurablePolicies, ExtlClntAppMobileSettings ([#757](https://github.com/forcedotcom/source-deploy-retrieve/issues/757)) ([a6af2bf](https://github.com/forcedotcom/source-deploy-retrieve/commit/a6af2bf3381036f8ba6cd5957e2c8d05b018598f))
* **deps:** bump marked from 4.1.1 to 4.2.1 ([#382](https://github.com/jayree/sfdx-plugin-manifest/issues/382)) ([651f4f7](https://github.com/jayree/sfdx-plugin-manifest/commit/651f4f7269ab017f3ec315bcd5c62f415bb38561))
  * export bin/marked ([#2629](https://github.com/markedjs/marked/issues/2629)) ([bd8aad9](https://github.com/markedjs/marked/commit/bd8aad973a1c8d0ffcc38df76b910f41365e993e))
  * Support escapes within emphasis ([#2627](https://github.com/markedjs/marked/issues/2627)) ([377823a](https://github.com/markedjs/marked/commit/377823a6f5ca00c64726bd5630cf2962cb3ff1fc)), closes [#2280](https://github.com/markedjs/marked/issues/2280)
* **deps:** bump tslib from 2.4.0 to 2.4.1 ([#374](https://github.com/jayree/sfdx-plugin-manifest/issues/374)) ([a79bf72](https://github.com/jayree/sfdx-plugin-manifest/commit/a79bf72244396a8b5386e4e0f76e584d301647ea))



## [2.3.9](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.3.8...v2.3.9) (2022-10-28)


### Bug Fixes

* **deps:** bump @oclif/core from 1.19.1 to 1.19.2 ([#364](https://github.com/jayree/sfdx-plugin-manifest/issues/364)) ([7e4a9cc](https://github.com/jayree/sfdx-plugin-manifest/commit/7e4a9cc904e741f9de3d6850e5c0d6b908a13df1))
  * add missing prop to cached command ([#537](https://github.com/oclif/core/issues/537)) ([00b086c](https://github.com/oclif/core/commit/00b086ced707cf55ed40c387dc0a45f06fc68e46))
* **deps:** bump @salesforce/command from 5.2.13 to 5.2.16 ([#373](https://github.com/jayree/sfdx-plugin-manifest/issues/373)) ([be10602](https://github.com/jayree/sfdx-plugin-manifest/commit/be1060262a6b8d60212ef4fd96536c1a75415931))
  * **deps:** bump @salesforce/core from 3.31.9 to 3.31.16 ([b23f298](https://github.com/salesforcecli/command/commit/b23f2981f5a225c764b7f40f5adacab673b3d3ec))
  * **deps:** bump @oclif/core from 1.18.0 to 1.19.1 ([5b39185](https://github.com/salesforcecli/command/commit/5b39185eaea5d86bdaefd7bbe7f81407a6ed4d1a))
  * **deps:** bump @oclif/test from 2.2.3 to 2.2.4 ([9704dac](https://github.com/salesforcecli/command/commit/9704dacf623e3f2405265f14838ae80a38027bb6))
* **deps:** bump @salesforce/kit from 1.7.0 to 1.7.1 ([#369](https://github.com/jayree/sfdx-plugin-manifest/issues/369)) ([321df01](https://github.com/jayree/sfdx-plugin-manifest/commit/321df01f1ff3028020c39b808cbd2bf5415dd315))
  * **deps:** bump @salesforce/ts-types from 1.5.21 to 1.7.0 ([c61a483](https://github.com/forcedotcom/kit/commit/c61a4835b02627356bc5288905fdfe58706dff95))
* **deps:** bump @salesforce/source-deploy-retrieve from 7.0.1 to 7.4.0 ([#368](https://github.com/jayree/sfdx-plugin-manifest/issues/368)) ([ffe2a95](https://github.com/jayree/sfdx-plugin-manifest/commit/ffe2a95d98855808246958363af41c0fc5e34903))
  * **metadata registry:**  adding BotBlock to metadata registry ([#741](https://github.com/forcedotcom/source-deploy-retrieve/issues/741)) ([8d7bdda](https://github.com/forcedotcom/source-deploy-retrieve/commit/8d7bdda1a2967465c7519743f2bed0bb5c7fd456))
  * **metadataTypes:** DisclosureType DisclosureDefinition DisclosureDefinitionVersion ClauseCatgConfiguration ([555017e](https://github.com/forcedotcom/source-deploy-retrieve/commit/555017e8db2a83e753d061c7a923fea3ca5dad48))
  * **metadataTypes:** adding omnisupervisorconfig support ([#747](https://github.com/forcedotcom/source-deploy-retrieve/issues/747)) ([bf45ac1](https://github.com/forcedotcom/source-deploy-retrieve/commit/bf45ac18935aa2facb942eade57168d6725f2566))
  * **metadataTypes:** ExtlClntAppOauthPlcyCnfg, ExtlClntAppOauthSettings, ExtlClntAppMobileSet  ([b4f61ae](https://github.com/forcedotcom/source-deploy-retrieve/commit/b4f61ae32902eb14ca25de517086663b8da26c47))
  * add a better error message with invalid manifests ([#740](https://github.com/forcedotcom/source-deploy-retrieve/issues/740)) ([8458c58](https://github.com/forcedotcom/source-deploy-retrieve/commit/8458c58fb2b8dfa2a7f1d170ce11dbd892329304))
  * fix MAE suffix ([#750](https://github.com/forcedotcom/source-deploy-retrieve/issues/750)) ([503a02c](https://github.com/forcedotcom/source-deploy-retrieve/commit/503a02c84e251d1a04705e9962f8b98ef19416fd))



## [2.3.8](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.3.7...v2.3.8) (2022-10-21)


### Bug Fixes

* update dependencies ([ac91f38](https://github.com/jayree/sfdx-plugin-manifest/commit/ac91f38e228ad8e5fa297a1ea4c32512e5fea47e))



## [2.3.7](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.3.6...v2.3.7) (2022-10-21)


### Bug Fixes

* **deps:** bump @salesforce/command from 5.2.12 to 5.2.13 ([#353](https://github.com/jayree/sfdx-plugin-manifest/issues/353)) ([c9da8ab](https://github.com/jayree/sfdx-plugin-manifest/commit/c9da8ab680a54ea002b2b50add4979d3168a9ccb))
  * update flag types ([fa0a5f1](https://github.com/salesforcecli/command/commit/fa0a5f1c0af963d3c6a814e5909a1e56bad33429))
* **deps:** bump @salesforce/source-deploy-retrieve from 6.9.1 to 7.0.1 ([5fcfa0a](https://github.com/jayree/sfdx-plugin-manifest/commit/5fcfa0a3b72c4f37983857538d73fa894389eb7b))
  * remove deployStrategies, bump devScripts ([f7a86ad](https://github.com/forcedotcom/source-deploy-retrieve/commit/f7a86ad0455bbd9830d415bbc2126fc648312b39))
  * bump major version ([7d157c8](https://github.com/forcedotcom/source-deploy-retrieve/commit/7d157c808fb9c00c45e5e16813c98bb20004133f))



## [2.3.6](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.3.5...v2.3.6) (2022-10-14)


### Bug Fixes

* **deps:** bump @salesforce/command from 5.2.11 to 5.2.12 ([#339](https://github.com/jayree/sfdx-plugin-manifest/issues/339)) ([ebec171](https://github.com/jayree/sfdx-plugin-manifest/commit/ebec171d2e5fbdca940dcdf7ad4176f24f99ea69))
  * bump sfdx-core ([18aa31a](https://github.com/salesforcecli/command/commit/18aa31a123c8f61f306abe44dd767a628beed2d0))
* **deps:** bump @salesforce/source-deploy-retrieve from 6.9.0 to 6.9.1 ([#341](https://github.com/jayree/sfdx-plugin-manifest/issues/341)) ([313d7c2](https://github.com/jayree/sfdx-plugin-manifest/commit/313d7c2c11d435157eee366963209123d002ab18))
  * **deps:** bump @salesforce/kit from 1.6.1 to 1.7.0 ([#733](https://github.com/forcedotcom/source-deploy-retrieve/issues/733)) ([27db5ea](https://github.com/forcedotcom/source-deploy-retrieve/commit/27db5ea104d98bb8371441bffd13c9b1245915f3))



## [2.3.5](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.3.4...v2.3.5) (2022-10-07)


### Bug Fixes

* **deps:** bump @salesforce/kit from 1.6.1 to 1.7.0 ([#327](https://github.com/jayree/sfdx-plugin-manifest/issues/327)) ([c662c3a](https://github.com/jayree/sfdx-plugin-manifest/commit/c662c3a273d125d3f76a7f352d8bffea9466aca8))
  * create on asyncOptionalCreatable requires that P extend object ([e294798](https://github.com/forcedotcom/kit/commit/e2947982366f8318ad395ce682cf8b75d9e69262))
* **deps:** bump @salesforce/source-deploy-retrieve from 6.8.2 to 6.9.0 ([#331](https://github.com/jayree/sfdx-plugin-manifest/issues/331)) ([4297f9e](https://github.com/jayree/sfdx-plugin-manifest/commit/4297f9e87148e52851bfedf26a334d8a0bef133f))
  * 5 new metadata type support ([c031034](https://github.com/forcedotcom/source-deploy-retrieve/commit/c031034cf847c15a195acac797c83844c8a4e270))
  * bump core ([7c7922b](https://github.com/forcedotcom/source-deploy-retrieve/commit/7c7922bba6e6b60528c9d82ee5c08c7534f79dd0))
  * show individual cft in a retrieve ([#728](https://github.com/forcedotcom/source-deploy-retrieve/issues/728)) ([44dae0c](https://github.com/forcedotcom/source-deploy-retrieve/commit/44dae0cdb3f88d8cdc4adf1b4b017278f1435add))
  * deploy/push a CustomFieldTranslation without its parent ([89214fd](https://github.com/forcedotcom/source-deploy-retrieve/commit/89214fd5f5caf0a2aadbee69c9614984cec95862))
* **deps:** bump fast-xml-parser from 4.0.10 to 4.0.11 ([#332](https://github.com/jayree/sfdx-plugin-manifest/issues/332)) ([ad6d6d2](https://github.com/jayree/sfdx-plugin-manifest/commit/ad6d6d20b608405f4c6e600c428868af495aa84c))
  *   fix [#501](https://github-redirect.dependabot.com/NaturalIntelligence/fast-xml-parser/issues/501): parse for entities only once
* **deps:** bump semver from 7.3.7 to 7.3.8 ([#334](https://github.com/jayree/sfdx-plugin-manifest/issues/334)) ([c1cd1a9](https://github.com/jayree/sfdx-plugin-manifest/commit/c1cd1a9fde362d2bf70bdf5d80cd83b196dbcb6b))
  * [`d8ef32c`](https://github.com/npm/node-semver/commit/d8ef32cee7a7e34310838f32451c9bcf52956b64) [#383](https://github.com/npm/node-semver/pull/383) add support for node.js esm auto exports (#383) (@MylesBorins)
  * [`7209b14`](https://github.com/npm/node-semver/commit/7209b14ccd7ca35b9a1077a0b67d9ce884fe6d00) [#477](https://github.com/npm/node-semver/pull/477) update range.js comments to clarify the caret ranges examples (#477) (@amitse)



## [2.3.4](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.3.3...v2.3.4) (2022-10-02)


### Bug Fixes

* **deps:** bump marked from 4.1.0 to 4.1.1 ([#325](https://github.com/jayree/sfdx-plugin-manifest/issues/325)) ([1d051d3](https://github.com/jayree/sfdx-plugin-manifest/commit/1d051d3b84f3465d963dc67972069fc0885d883a))
  * remove smartLists from docs and code ([#2596](https://github.com/markedjs/marked/issues/2596)) ([f6ba2e3](https://github.com/markedjs/marked/commit/f6ba2e39f754cfa8c261426e83641ccc08fb213f)), closes [#2582](https://github.com/markedjs/marked/issues/2582) [#2582](https://github.com/markedjs/marked/issues/2582) [#2582](https://github.com/markedjs/marked/issues/2582) [#2582](https://github.com/markedjs/marked/issues/2582) [#2582](https://github.com/markedjs/marked/issues/2582) [#2582](https://github.com/markedjs/marked/issues/2582) [#2582](https://github.com/markedjs/marked/issues/2582)



## [2.3.3](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.3.2...v2.3.3) (2022-10-01)


### Bug Fixes

* **deps:** bump @salesforce/command from 5.2.10 to 5.2.11 ([#322](https://github.com/jayree/sfdx-plugin-manifest/issues/322)) ([c89bf60](https://github.com/jayree/sfdx-plugin-manifest/commit/c89bf608097a4a42934c83dc4bc89962302f3615))
  * **deps:** bump @salesforce/core from 3.30.8 to 3.30.9 ([1220eeb](https://github.com/salesforcecli/command/commit/1220eeb5102417dd3f957d058197ecb3be687f02))



## [2.3.2](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.3.1...v2.3.2) (2022-09-25)


### Bug Fixes

* **deps:** bump @oclif/core from 1.16.3 to 1.16.4 ([1935e3a](https://github.com/jayree/sfdx-plugin-manifest/commit/1935e3a981ec8041d718a6f1750c09660a9304cb))
  * work with 4.8.3 ([#493](https://github.com/oclif/core/issues/493)) ([2f09a72](https://github.com/oclif/core/commit/2f09a725bb7ff7ef8b4f4d6d6f67d0d83a1ed1f8))
* **deps:** bump @salesforce/command from 5.2.8 to 5.2.10 ([#309](https://github.com/jayree/sfdx-plugin-manifest/issues/309)) ([d955de5](https://github.com/jayree/sfdx-plugin-manifest/commit/d955de5c1334445b922d08a69b625e283eac596d))
  * **deps:** bump @salesforce/core from 3.30.2 to 3.30.8 ([b06f455](https://github.com/salesforcecli/command/commit/b06f4556d01a57a1058711eb56222cfee3f9d591))
  * **deps:** bump @salesforce/kit from 1.6.0 to 1.6.1 ([63d6627](https://github.com/salesforcecli/command/commit/63d6627dd43475b3c0e5918f137ff3be75ab68ea))
* **deps:** bump @salesforce/source-deploy-retrieve from 6.8.1 to 6.8.2 ([e0a449c](https://github.com/jayree/sfdx-plugin-manifest/commit/e0a449c250b0d35738f9f2a0f02ad5ad45049fc2))
  * **deps:** bump @salesforce/core from 3.26.3 to 3.30.8 ([#716](https://github.com/forcedotcom/source-deploy-retrieve/issues/716)) ([51d9a6d](https://github.com/forcedotcom/source-deploy-retrieve/commit/51d9a6d310f58db1ad03c42b9930d34458bab5f5))



## [2.3.1](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.3.0...v2.3.1) (2022-09-21)


### Bug Fixes

* **deps:** bump @oclif/core from 1.16.1 to 1.16.3 ([216b626](https://github.com/jayree/sfdx-plugin-manifest/commit/216b626492407f3ed28a67de73513eb9dac81d1e))
  * throw if unexpected argument ([#491](https://github.com/oclif/core/issues/491)) ([da6d20c](https://github.com/oclif/core/commit/da6d20c388e48f65560822cee141d4f2fc5955a5))
* **deps:** bump @salesforce/kit from 1.6.0 to 1.6.1 ([b0605fe](https://github.com/jayree/sfdx-plugin-manifest/commit/b0605fea7239cf808d17effec9f2452514262610))
  * **deps:** bump @salesforce/ts-types from 1.5.20 to 1.5.21 ([b8acc98](https://github.com/forcedotcom/kit/commit/b8acc98412570eb9a6c14bb5a6bcc60384f53e63))
* **deps:** bump @salesforce/source-deploy-retrieve from 6.7.0 to 6.8.0 ([7c9bfca](https://github.com/jayree/sfdx-plugin-manifest/commit/7c9bfcaa3d91f9294577589ff3b7b1c4681200fc))
  * support digitalExperienceBundle md types ([585aa1d](https://github.com/forcedotcom/source-deploy-retrieve/commit/585aa1da151447bf1e93ef93a4fe6697ac28b146))
* **deps:** bump @salesforce/source-deploy-retrieve from 6.8.0 to 6.8.1 ([52486bd](https://github.com/jayree/sfdx-plugin-manifest/commit/52486bd6d37cbef4b81bb80d6cdb2c17dd400c94))
  * handle empty files for deploy ([2a76c26](https://github.com/forcedotcom/source-deploy-retrieve/commit/2a76c26c0c9caefcfa8d7a945f265b207818a561))
* **deps:** bump @salesforce/ts-types from 1.5.20 to 1.5.21 ([a94fc4f](https://github.com/jayree/sfdx-plugin-manifest/commit/a94fc4f2daa84cedfe30b97f85150b07c3fdbdc1))
* **deps:** bump fast-xml-parser from 4.0.9 to 4.0.10 ([360bf42](https://github.com/jayree/sfdx-plugin-manifest/commit/360bf42440db0433489daf52aa64e39fa1df7a7b))



# [2.3.0](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.2.10...v2.3.0) (2022-09-08)


### Bug Fixes

* **deps:** bump @oclif/core from 1.13.10 to 1.16.0 ([c4b4bec](https://github.com/jayree/sfdx-plugin-manifest/commit/c4b4bec2c97d6857b2c1c8bbc3648fd15ac4aae9))
  * all oclif flag types support custom parsers ([ad86faf](https://github.com/oclif/core/commit/ad86faf08f7a6d7984afe356819df458aaf04674))
  * add InferredFlags type ([#473](https://github.com/oclif/core/issues/473)) ([ee5ce65](https://github.com/oclif/core/commit/ee5ce651899c0ef586d425567ef3b78468dca627))
  * support complex flag relationships ([#468](https://github.com/oclif/core/issues/468)) ([222d1f6](https://github.com/oclif/core/commit/222d1f67012557ac0707077d6c8840966dbf00cb))
  * more custom flag type overloads ([#471](https://github.com/oclif/core/issues/471)) ([ac4baf2](https://github.com/oclif/core/commit/ac4baf260f8e87bb5618c7b790f35372d55096c7))
  * parser doesn't validate against options parameter if the value is provided through a env var ([#474](https://github.com/oclif/core/issues/474)) ([fe6dfea](https://github.com/oclif/core/commit/fe6dfea0bcc5cae69c91962430996670decf7887))
  * add overloads to enum flag ([799455b](https://github.com/oclif/core/commit/799455bbb526b221c806bf8feff6b625dcf50a56))
* **deps:** bump @oclif/core from 1.16.0 to 1.16.1 ([e8c8488](https://github.com/jayree/sfdx-plugin-manifest/commit/e8c848876f1371d8ee36fdeaf6c738c7e009b0ac))
  * support environment variables for boolean flags ([#488](https://github.com/oclif/core/issues/488)) ([#490](https://github.com/oclif/core/issues/490)) ([506945c](https://github.com/oclif/core/commit/506945c6ea2f8b75f0d56ad1f6e62a3717384a42)), closes [#487](https://github.com/oclif/core/issues/487)
* **deps:** bump @salesforce/kit from 1.5.45 to 1.6.0 ([712f64b](https://github.com/jayree/sfdx-plugin-manifest/commit/712f64ba1dc7f858419072ab0933428936e37856))
* **deps:** bump @salesforce/source-deploy-retrieve from 6.3.0 to 6.5.0 ([9c5ce03](https://github.com/jayree/sfdx-plugin-manifest/commit/9c5ce030017497b89e13301af86ce427d807dd21))
  * add 'MarketingAppExtension' to the registry ([a3ea5ab](https://github.com/forcedotcom/source-deploy-retrieve/commit/a3ea5ab9258691060ac6fe4019507f42a879fbcc))
  * fix pjson major version ([a7ccf7f](https://github.com/forcedotcom/source-deploy-retrieve/commit/a7ccf7fde1d55c5e10d5095c4c283b400481f07e))
  * remove pjson bump from 688 ([#698](https://github.com/forcedotcom/source-deploy-retrieve/issues/698)) ([32673d6](https://github.com/forcedotcom/source-deploy-retrieve/commit/32673d647249416f5a7d7fb3318f94a4c230b457))
  * use standard xmldom module ([5d2fc96](https://github.com/forcedotcom/source-deploy-retrieve/commit/5d2fc968df16f784c8f5d3b57d056c4a5772aa53))
* **deps:** bump @salesforce/source-deploy-retrieve from 6.5.0 to 6.7.0 ([95f721e](https://github.com/jayree/sfdx-plugin-manifest/commit/95f721e3f834408fd1b85b7354e065bb3d0d528c))
  * Enable CLI support for ExternalClientApplication ([a67ee80](https://github.com/forcedotcom/source-deploy-retrieve/commit/a67ee80945bd760a8e7a47868bf5db03ec1e9136))
  * new metadata types and script improvements ([a768e0c](https://github.com/forcedotcom/source-deploy-retrieve/commit/a768e0ccb1338ea250813604f3aa63c2814d6b77))
* **deps:** bump isomorphic-git from 1.19.1 to 1.21.0 ([9eae30d](https://github.com/jayree/sfdx-plugin-manifest/commit/9eae30d028bce8e3ea70ada4d9c4a1c7f9402a05))
  * **branch:** add force param to overwrite existing branch ([#1637](https://github.com/isomorphic-git/isomorphic-git/issues/1637)) ([e65ad37](https://github.com/isomorphic-git/isomorphic-git/commit/e65ad3753bb7d8b2c27ad710ac37f61c28e72c9d))
  * **branch:** add object param to specify start point for new branch ([#1635](https://github.com/isomorphic-git/isomorphic-git/issues/1635)) ([4687812](https://github.com/isomorphic-git/isomorphic-git/commit/4687812b9ab518e7eb41447e5a31b2316526f5ed))
  * Use 127.0.0.1 instead of localhost in tests ([#1633](https://github.com/isomorphic-git/isomorphic-git/issues/1633)) ([1c95995](https://github.com/isomorphic-git/isomorphic-git/commit/1c95995d53a214b9f30c5b9d1c8728832d92fd41))
  * **push:** force push if no change (oids match) ([#1625](https://github.com/isomorphic-git/isomorphic-git/issues/1625)) ([e795ef6](https://github.com/isomorphic-git/isomorphic-git/commit/e795ef6a4258bef8b0e64d6d85f4d029d98a8050))
* **deps:** bump listr2 from 5.0.2 to 5.0.5 ([7462e79](https://github.com/jayree/sfdx-plugin-manifest/commit/7462e79356ea670a8848c89e7fc5e4bec34a0058))
  * **listr-error:** changes the types for the listrerror ([306a304](https://github.com/cenk1cenk2/listr2/commit/306a3047b443a5b15336a1d5bce8d348c988a325)), closes [#653](https://github.com/cenk1cenk2/listr2/issues/653)
  * Use 'isObservable' utility instance of 'instanceof' ([197e373](https://github.com/cenk1cenk2/listr2/commit/197e3733a223cbb23ca45537324b14a003078977))
  * esm dynamic import of enquirer ([55bed0a](https://github.com/cenk1cenk2/listr2/commit/55bed0af68de2e1d6caf89100d4a2825150ef6bd)), closes [#631](https://github.com/cenk1cenk2/listr2/issues/631)


### Features

* move to ESM ([6eb55f1](https://github.com/jayree/sfdx-plugin-manifest/commit/6eb55f18522515ca0a20fae00824bd8d8a7b3818))



## [2.2.10](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.2.9...v2.2.10) (2022-08-11)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 6.2.9 to 6.3.0 ([5d52aff](https://github.com/jayree/sfdx-plugin-manifest/commit/5d52aff21ebcfecc0ae176d8235e212eba71c62a))



## [2.2.9](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.2.8...v2.2.9) (2022-08-10)


### Bug Fixes

* **deps:** bump @oclif/core from 1.13.0 to 1.13.10 ([22b579e](https://github.com/jayree/sfdx-plugin-manifest/commit/22b579e242ba6ee240f851dfb519ca6f7f71bd8f))
  * throw appropriate error in runCommand ([#455](https://github.com/oclif/core/issues/455)) ([66e9bbc](https://github.com/oclif/core/commit/66e9bbca08f9e1f4a08e1c8c144bf85c274b7f82))
  * improve flag types ([6d0b4e1](https://github.com/oclif/core/commit/6d0b4e1f1761baba0e085ea8d342a7bc913e7e5d))
  * retain enable json flag get/set apply flag at parse ([#460](https://github.com/oclif/core/issues/460)) ([9812937](https://github.com/oclif/core/commit/9812937e43a573cf4a10d4b03fca47555de5a1d9))
  * flag types ([#454](https://github.com/oclif/core/issues/454)) ([2938ba4](https://github.com/oclif/core/commit/2938ba4082d1b0c603a55678fe47f5beed9acbb5))
  * skip loadDevPlugins ([#459](https://github.com/oclif/core/issues/459)) ([21c948c](https://github.com/oclif/core/commit/21c948cd41b08b3aad4df5c3439d33e235f6979e))
  * revert [#460](https://github.com/oclif/core/issues/460) ([#466](https://github.com/oclif/core/issues/466)) ([4c28acf](https://github.com/oclif/core/commit/4c28acfc2131eadbac423fa722b8cc0dc16a1b5b))
  * types on custom flags ([#463](https://github.com/oclif/core/issues/463)) ([2728e23](https://github.com/oclif/core/commit/2728e2310406137e0356d039a90d321daafd6578))
  * remove json flag if subclass overrides enableJsonFlag ([#467](https://github.com/oclif/core/issues/467)) ([05dd12a](https://github.com/oclif/core/commit/05dd12ad114f37d0512df2d89a8e51d0984fa3d4))
  * flush not hitting drain condition ([#448](https://github.com/oclif/core/issues/448)) ([05dd5fe](https://github.com/oclif/core/commit/05dd5fe08b57aa716c07cc51e8ed407c9e7b6aa5))
* **deps:** bump @salesforce/source-deploy-retrieve from 6.2.6 to 6.2.9 ([8d0c93d](https://github.com/jayree/sfdx-plugin-manifest/commit/8d0c93daa2f177f51970f838e116d209f492826f))
* **deps:** bump listr2 from 5.0.1 to 5.0.2 ([d00b56d](https://github.com/jayree/sfdx-plugin-manifest/commit/d00b56d7b3c49fa78589f83665a2a31197dc8230))
  * update build configuration because of seg fault ([54b54dd](https://github.com/cenk1cenk2/listr2/commit/54b54dd398049cadfae507b9c9ffd00f53f51681))
* remove datamappingobjectdefinition ([95c1e02](https://github.com/jayree/sfdx-plugin-manifest/commit/95c1e026209b0eeb60b9ebd802f8a278f45a3139))



## [2.2.8](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.2.7...v2.2.8) (2022-08-02)


### Bug Fixes

* **deps:** bump @oclif/core from 1.12.1 to 1.13.0 ([6764a85](https://github.com/jayree/sfdx-plugin-manifest/commit/6764a850fbd199e34e2093397000f45f0e7d1ea4))
  * drop node12, use es2020 ([ac749e3](https://github.com/oclif/core/commit/ac749e32917400386f0ee4056aa5b66a52f3d0e0))
  * min/max for integer flag ([7e05ef7](https://github.com/oclif/core/commit/7e05ef7195269012055f30095552e61359fad47e))
  * node14/es2020 for bigint, pr feedback ([03a50b8](https://github.com/oclif/core/commit/03a50b874a8e7ef621c23d846e63864e3850ee4a))
* **deps:** bump @salesforce/kit from 1.5.44 to 1.5.45 ([9420779](https://github.com/jayree/sfdx-plugin-manifest/commit/9420779e93f1ec65b92c3a8729de109ee953cea8))



## [2.2.7](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.2.6...v2.2.7) (2022-07-26)


### Bug Fixes

* **deps:** bump @oclif/core from 1.9.3 to 1.12.1 ([d319ac7](https://github.com/jayree/sfdx-plugin-manifest/commit/d319ac7a14695d5ab0fc843f5c1ade2089f95378))
  * add stderr method ([#441](https://github.com/oclif/core/issues/441)) ([d9490f7](https://github.com/oclif/core/commit/d9490f77ff4cac0ee9767f1386f18c7357e0666e))
  * print error info when module not found ([#427](https://github.com/oclif/core/issues/427)) ([223e79b](https://github.com/oclif/core/commit/223e79b363ad01da327e264244daf23810849d70))
  * improve the instantiation of global flags ([#445](https://github.com/oclif/core/issues/445)) ([d264535](https://github.com/oclif/core/commit/d2645358ccf1cddd0bb65d236e73ecf4c5ac7c0c))
  * can not find module 'cli-ux' ([#403](https://github.com/oclif/core/issues/403)) ([f16b67f](https://github.com/oclif/core/commit/f16b67f8b6cd3eaaf24c26d4e7c4d490c0937ff3))
  * help for single command CLIs ([#442](https://github.com/oclif/core/issues/442)) ([44aacc1](https://github.com/oclif/core/commit/44aacc12fbc68f9909796c4ad2a1c9d45f47e653))
  * flag setter order ([#450](https://github.com/oclif/core/issues/450)) ([a02f86c](https://github.com/oclif/core/commit/a02f86cb1094a86ba0cd8689fd82908ff3d46386))
* **deps:** bump @salesforce/kit from 1.5.42 to 1.5.44 ([1cb9ce7](https://github.com/jayree/sfdx-plugin-manifest/commit/1cb9ce7755690ab62ac5983ab548d36c4a148d27))
* **deps:** bump @salesforce/source-deploy-retrieve from 6.0.4 to 6.2.6 ([b1bc5b6](https://github.com/jayree/sfdx-plugin-manifest/commit/b1bc5b6db5457329336b35cef197ca3f660043a9))
* **deps:** bump fast-xml-parser from 4.0.8 to 4.0.9 ([e067348](https://github.com/jayree/sfdx-plugin-manifest/commit/e067348a74b54425a5c76a8a578865b6e8901e5d))
* **deps:** bump isomorphic-git from 1.18.3 to 1.19.0 ([cdd7253](https://github.com/jayree/sfdx-plugin-manifest/commit/cdd725337544cd1b7697a30927410658a8c777d4))
  * Added prune & pruneTags parameter to pull command ([#1614](https://github.com/isomorphic-git/isomorphic-git/issues/1614)) ([fb6f6e9](https://github.com/isomorphic-git/isomorphic-git/commit/fb6f6e93886257aa4b7729d3691a7282ec917523))
* **deps:** bump isomorphic-git from 1.19.0 to 1.19.1 ([6b7a8aa](https://github.com/jayree/sfdx-plugin-manifest/commit/6b7a8aaf68d3bcfe3173b5bdcd23490a3d3b3dec))
  * **onProgress:** the "Resolving deltas" count was off by 1 ([#1615](https://github.com/isomorphic-git/isomorphic-git/issues/1615)) ([efde23b](https://github.com/isomorphic-git/isomorphic-git/commit/efde23be59efd801f6f481f347d977365ba49134))
* **deps:** bump listr2 from 4.0.5 to 5.0.1 ([72b2adb](https://github.com/jayree/sfdx-plugin-manifest/commit/72b2adb71a01ce4e13d74dfed2faf01a417bc1c9))
  * update command for docs ([6e42d91](https://github.com/cenk1cenk2/listr2/commit/6e42d916fc28b5ab3a87a2b33619570171447d79))
  * drop node 12 support ([84fd3fc](https://github.com/cenk1cenk2/listr2/commit/84fd3fc810876a9118103f4f8d7816caf12e1f73))
  * drops support for node12, migrate build to gitlab
  * badge ([b6d9bcd](https://github.com/cenk1cenk2/listr2/commit/b6d9bcda584520ecc8a732b946cb30f6f24c5c7a))
* **deps:** bump marked from 4.0.17 to 4.0.18 ([70efd50](https://github.com/jayree/sfdx-plugin-manifest/commit/70efd506113d58a8df877c5860ace146eb5e8bc2))
  * fix heading in list item ([#2520](https://github.com/markedjs/marked/issues/2520)) ([01c98d1](https://github.com/markedjs/marked/commit/01c98d1c4eb42e5c4a2ad820a4a9bdb30ba10536))



## [2.2.6](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.2.5...v2.2.6) (2022-06-19)


### Bug Fixes

* **deps:** bump @oclif/core from 1.9.0 to 1.9.3 ([fa49218](https://github.com/jayree/sfdx-plugin-manifest/commit/fa4921879fde4fb9578450cea42c19f7f9af48aa))
  * support CLIs with single top level command ([#426](https://github.com/oclif/core/issues/426)) ([44adb4d](https://github.com/oclif/core/commit/44adb4d387695548a017b38249b0bc3453aedbdf))
* **deps:** bump @salesforce/source-deploy-retrieve from 6.0.2 to 6.0.4 ([ac70433](https://github.com/jayree/sfdx-plugin-manifest/commit/ac704338ad193d5aec30fdc363baff7068825f83))
* **deps:** bump isomorphic-git from 1.17.3 to 1.18.3 ([dbd63dc](https://github.com/jayree/sfdx-plugin-manifest/commit/dbd63dc8e07954e1073f5df4b57e70a5cc297ba7))
  * **merge:** Added 'mergeDriver' parameter  ([#1588](https://github.com/isomorphic-git/isomorphic-git/issues/1588)) ([6663ba1](https://github.com/isomorphic-git/isomorphic-git/commit/6663ba1da437c1fa18d77d33953b9850adde1bdf))
  * **docs:** add id and original_id fields to mergeDriver documentation ([#1597](https://github.com/isomorphic-git/isomorphic-git/issues/1597)) ([22e383b](https://github.com/isomorphic-git/isomorphic-git/commit/22e383bc1baf81541e8a3844b738337d4987062d))
  * **merge:** ensure correct value of cleanMerge ([#1599](https://github.com/isomorphic-git/isomorphic-git/issues/1599)) ([1e35265](https://github.com/isomorphic-git/isomorphic-git/commit/1e352658598dec76dc6014a9970953372041e35b))
  * **docs:** add mergeDriver to version 1.x docs ([#1595](https://github.com/isomorphic-git/isomorphic-git/issues/1595)) ([8a210a4](https://github.com/isomorphic-git/isomorphic-git/commit/8a210a4bc357a3a98b36f10f1debb28ec686dab1))
* **deps:** bump marked from 4.0.16 to 4.0.17 ([8db1462](https://github.com/jayree/sfdx-plugin-manifest/commit/8db1462b1426b36d711c5eb7c0bed81aa87794eb))
  * Code and heading after list without blank line ([#2483](https://github.com/markedjs/marked/issues/2483)) ([15f3f15](https://github.com/markedjs/marked/commit/15f3f157de6ec4bce90707b848c7026034388a39))



## [2.2.5](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.2.4...v2.2.5) (2022-06-04)


### Bug Fixes

* fix getPackageXml ([84236f3](https://github.com/jayree/sfdx-plugin-manifest/commit/84236f34bc1656adb6d6de2158b0039ce07e54c3))
* resolve components hotfix where type string is empty ([8e2a504](https://github.com/jayree/sfdx-plugin-manifest/commit/8e2a5043e4f5d028af4a57ee99ce78911da77c30))



## [2.2.4](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.2.3...v2.2.4) (2022-05-29)


### Bug Fixes

* **deps:** bump fast-xml-parser from 4.0.7 to 4.0.8 ([627b3a0](https://github.com/jayree/sfdx-plugin-manifest/commit/627b3a05f0e69b80b7e7f611f9ea44fb186dabcf))



## [2.2.3](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.2.2...v2.2.3) (2022-05-27)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 5.15.0 to 6.0.2 ([98a9f5c](https://github.com/jayree/sfdx-plugin-manifest/commit/98a9f5cec33250f4eda1dfda194f6a08acf8bd31))
* **deps:** bump marked from 4.0.15 to 4.0.16 ([cd081ed](https://github.com/jayree/sfdx-plugin-manifest/commit/cd081edd57a55d137977bd2d232927978e670f08))
  * fix ref links inside table ([#2471](https://github.com/markedjs/marked/issues/2471)) ([81daa2a](https://github.com/markedjs/marked/commit/81daa2ae47924f7da04289f7c43cbb2a1f58cfa7))
* upgrade to oclif/core ([73adf80](https://github.com/jayree/sfdx-plugin-manifest/commit/73adf80f37fbd3f3ea09497bb2ee36f2acc57cfd))



## [2.2.2](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.2.1...v2.2.2) (2022-05-14)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve ([960f5c6](https://github.com/jayree/sfdx-plugin-manifest/commit/960f5c6bcfebcfde4e61eee354d866e357d8c247))
* **deps:** bump isomorphic-git from 1.17.1 to 1.17.2 ([527e6a1](https://github.com/jayree/sfdx-plugin-manifest/commit/527e6a16632453ca2260025e516714fbdf5f7c0f))
  * **config:** keep correct casing and support comment tokens in value ([#1573](https://github.com/isomorphic-git/isomorphic-git/issues/1573)) ([e29fb40](https://github.com/isomorphic-git/isomorphic-git/commit/e29fb40251bc9deb542bb2469ea3cdffe8eeb637))



## [2.2.1](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.2.0...v2.2.1) (2022-05-06)


### Bug Fixes

* **gitdiff:** support customobjecttranslation and bot again after SDR fix ([99d650d](https://github.com/jayree/sfdx-plugin-manifest/commit/99d650de4bf04647ea0b11a3317e4d8a2c2e89dc))



# [2.2.0](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.1.9...v2.2.0) (2022-03-03)


### Bug Fixes

* **deps:** bump @oclif/config from 1.18.2 to 1.18.3 ([9709aa3](https://github.com/jayree/sfdx-plugin-manifest/commit/9709aa36b5faf551fc79edd2a170b3718854488e))
* **deps:** bump @salesforce/command from 4.2.1 to 4.2.2 ([ba50496](https://github.com/jayree/sfdx-plugin-manifest/commit/ba50496e38744a10d749a60751b1d7f2b8e0420e))
* **deps:** bump @salesforce/core from 2.33.1 to 2.35.3 ([1d0e655](https://github.com/jayree/sfdx-plugin-manifest/commit/1d0e65560e6fa8b15a4201181a1a71d42fe0c3d7))
* **deps:** bump @salesforce/kit from 1.5.30 to 1.5.34 ([4c4822a](https://github.com/jayree/sfdx-plugin-manifest/commit/4c4822a9fe5a19e9ff9063950034ef48f54274cc))
* **deps:** bump @salesforce/source-deploy-retrieve from 5.9.2 to 5.12.3 ([5b07ec3](https://github.com/jayree/sfdx-plugin-manifest/commit/5b07ec3b2fde338b6a519daed112e1e2102cdd75))
* **deps:** bump fast-xml-parser from 4.0.1 to 4.0.4 ([7048e7d](https://github.com/jayree/sfdx-plugin-manifest/commit/7048e7db139fb07b84cc1a7d54fdf718b9f0421e))
* **deps:** bump fs-extra from 10.0.0 to 10.0.1 ([2fa0396](https://github.com/jayree/sfdx-plugin-manifest/commit/2fa0396e22b8f7e3f073184187dc71cada96ee0c))
* **deps:** bump isomorphic-git from 1.10.4 to 1.13.0 ([2872b09](https://github.com/jayree/sfdx-plugin-manifest/commit/2872b09db46f376700b762c1bb371b2f82d419fb))
  * **http:** add agent parameter to request function of http plugin for Node.js ([#1493](https://github.com/isomorphic-git/isomorphic-git/issues/1493)) ([af9a3e6](https://github.com/isomorphic-git/isomorphic-git/commit/af9a3e64b3c22b30098a2f2540b3c0f079689746)), closes [#1491](https://github.com/isomorphic-git/isomorphic-git/issues/1491)
  * add `track` option to checkout ([#1463](https://github.com/isomorphic-git/isomorphic-git/issues/1463)) ([6450626](https://github.com/isomorphic-git/isomorphic-git/commit/64506265ff1cb7c0ebe56472705239fb8d636d2e))
  * add flag to turn off fast forward merges ([#1503](https://github.com/isomorphic-git/isomorphic-git/issues/1503)) ([173f6e8](https://github.com/isomorphic-git/isomorphic-git/commit/173f6e8b4dadc7a038603ec7b698fc39d01cac53))
  * update the config parser to handle dots in key name ([#1461](https://github.com/isomorphic-git/isomorphic-git/issues/1461)) ([4ef6fd6](https://github.com/isomorphic-git/isomorphic-git/commit/4ef6fd6a0c9676856f7423e8ad146cc0286dc657)), closes [#1460](https://github.com/isomorphic-git/isomorphic-git/issues/1460)
  * **resetIndex:** allow resetting index on new empty repository ([#1489](https://github.com/isomorphic-git/isomorphic-git/issues/1489)) ([4716867](https://github.com/isomorphic-git/isomorphic-git/commit/471686769e137584f3a59e0194567212879f2bb3))
  * suggestion can be undefined in UnknownTransportError ([#1477](https://github.com/isomorphic-git/isomorphic-git/issues/1477)) ([956699b](https://github.com/isomorphic-git/isomorphic-git/commit/956699bd2f0f6162c4a5ad1c40236e1d09b23edc)), closes [/github.com/isomorphic-git/isomorphic-git/blob/82433d2c4866c14657444c3d18554ba2dd365aee/src/managers/GitRemoteManager.js#L61](https://github.com//github.com/isomorphic-git/isomorphic-git/blob/82433d2c4866c14657444c3d18554ba2dd365aee/src/managers/GitRemoteManager.js/issues/L61)
  * set remote tracking branch on clone ([#1475](https://github.com/isomorphic-git/isomorphic-git/issues/1475)) ([82433d2](https://github.com/isomorphic-git/isomorphic-git/commit/82433d2c4866c14657444c3d18554ba2dd365aee))
  * **docs:** update android logo ([#1497](https://github.com/isomorphic-git/isomorphic-git/issues/1497)) ([6d434a3](https://github.com/isomorphic-git/isomorphic-git/commit/6d434a335fcfeefaa70e1d926726a7716c9b8776))
* **deps:** bump listr2 from 4.0.1 to 4.0.4 ([ed1e01e](https://github.com/jayree/sfdx-plugin-manifest/commit/ed1e01e8ad9ed00ec3bbcd59949148d8d5fdad98))
  * update dependencies ([fe614d0](https://github.com/cenk1cenk2/listr2/commit/fe614d0e9d200d31a6cb555a9dca0d1bb28c52b4))
  * update linting rules and ts-up configuration ([80eaf67](https://github.com/cenk1cenk2/listr2/commit/80eaf676b428a29902f3250d185318afe86d1bb7))
  * **deps:** update dependency rxjs to ^7.5.4 ([52f8725](https://github.com/cenk1cenk2/listr2/commit/52f87253539bfd57cd6c49bcc8ce28152bfcd8e8))
  * **enquirer:** Add hint attr for array prompts ([5f49b34](https://github.com/cenk1cenk2/listr2/commit/5f49b340868f10abd4cdcf5b377de973e0a23a4a))
* **deps:** bump marked from 4.0.10 to 4.0.12 ([d7314d0](https://github.com/jayree/sfdx-plugin-manifest/commit/d7314d053302fca98afb184d350a22b497073a33))
  * fix nbsp after table ([#2372](https://github.com/markedjs/marked/pull/2372)) ([ed66bf8](https://github.com/markedjs/marked/commit/ed66bf8abdb2638cc3b9e20fdfd0afad061a2ee0))
  * fix blank line after table header ([#2332](https://github.com/markedjs/marked/issues/2332)) ([6e1f923](https://github.com/markedjs/marked/commit/6e1f9235dca5d8732046506c435b25e6788a1d4f))
* fix changelog hook ([2883fbd](https://github.com/jayree/sfdx-plugin-manifest/commit/2883fbd045fca98a65636d1d5b29f5fe81bb27a7))


### Features

* **manifestgenerate:** add --excludeall flag to exclude managed and unlocked packages ([396a76f](https://github.com/jayree/sfdx-plugin-manifest/commit/396a76f91ab5b6da8630c9faff0621296c7c3944))



## [2.1.9](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.1.8...v2.1.9) (2022-01-15)


### Bug Fixes

* **deps:** bump @salesforce/kit from 1.5.26 to 1.5.28 ([de56726](https://github.com/jayree/sfdx-plugin-manifest/commit/de56726b58aace2e6d2ae7f63ba488e147a7b5cf))
* **deps:** bump @salesforce/source-deploy-retrieve from 5.9.1 to 5.9.2 ([30004f9](https://github.com/jayree/sfdx-plugin-manifest/commit/30004f9e65e6b716e4d9aeb3671c780e62f4becc))
* **deps:** bump fast-xml-parser from 4.0.0 to 4.0.1 ([debdbf0](https://github.com/jayree/sfdx-plugin-manifest/commit/debdbf0f87c8fa0658108de0d0d21ed4a2e40d3e))
* **deps:** bump isomorphic-git from 1.10.3 to 1.10.4 ([735fef3](https://github.com/jayree/sfdx-plugin-manifest/commit/735fef33d244b487f3f13edc37c35f8ef5375efb))
  * **is-ignored:** allow paths ending with / ([#1453](https://github.com/isomorphic-git/isomorphic-git/issues/1453)) ([611b04b](https://github.com/isomorphic-git/isomorphic-git/commit/611b04bbc09aa93f01381bf9543aa855e918c1ea))
* **deps:** bump listr2 from 4.0.0 to 4.0.1 ([e9474ec](https://github.com/jayree/sfdx-plugin-manifest/commit/e9474ec6ceb6d5be6cc501c4619d962a372f93f4))
  * **deps:** update dependency rxjs to ^7.5.2 ([14c1153](https://github.com/cenk1cenk2/listr2/commit/14c11537f092451a4fc19df61c62578406054aa1))
* **deps:** bump marked from 4.0.9 to 4.0.10 ([1f7712c](https://github.com/jayree/sfdx-plugin-manifest/commit/1f7712c95a7c4b2e069a22c8e4f25dba9ab7ac32))
  * **security:** fix redos vulnerabilities ([8f80657](https://github.com/markedjs/marked/commit/8f806573a3f6c6b7a39b8cdb66ab5ebb8d55a5f5))



## [2.1.8](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.1.7...v2.1.8) (2022-01-07)


### Bug Fixes

* **deps:** bump @salesforce/kit from 1.5.25 to 1.5.26 ([860f606](https://github.com/jayree/sfdx-plugin-manifest/commit/860f606e9d91ee43ce6ea1956caf401197098c24))
* **deps:** bump fast-xml-parser from 3.21.1 to 4.0.0 ([7feaf6f](https://github.com/jayree/sfdx-plugin-manifest/commit/7feaf6ffc410da4dd6a8f2e03370b3f507faf561))
  * Generating different combined, parser only, builder only, validator only browser bundles
  * Keeping cjs modules as they can be imported in cjs and esm modules both. Otherwise refer `esm` branch.
  * call tagValueProcessor for stop nodes
  * fix Validator bug when an attribute has no value but '=' only
  * XML Builder should suppress unpaired tags by default.
  * documents update for missing features
  * refactoring to use Object.assign
  * refactoring to remove repeated code
  * Support PI Tags processing
  * Support `suppressBooleanAttributes` by XML Builder for attributes with value `true`.
  * fix: when a tag with name "attributes"
  * Support HTML document parsing
  * skip stop nodes parsing when building the XML from JS object
  * Support external entites without DOCTYPE
  * update dev dependency: strnum v1.0.5 to fix long number issue
  * support global stopNodes expression like "*.stop"
  * support self-closing and paired unpaired tags
  * fix: CDATA should not be parsed.
  * Fix typings for XMLBuilder (#396)(By [Anders Emil Salvesen](https://github.com/andersem))
  * supports XML entities, HTML entities, DOCTYPE entities
  * rename `attrMap` to `attibutes` in parser output when `preserveOrder:true`
  * supports unpairedTags
  * Parser returns an array now
  * to make the structure common
  * and to return root level detail
  * renamed `cdataTagName` to `cdataPropName`
  * Added `commentPropName`
  * fix typings
  * Name change of many configuration properties.
  * `attrNodeName` to `attributesGroupName`
  * `attrValueProcessor` to `attributeValueProcessor`
  * `parseNodeValue` to `parseTagValue`
  * `ignoreNameSpace` to `removeNSPrefix`
  * `numParseOptions` to `numberParseOptions`
  * spelling correction for `suppressEmptyNode`
  * Name change of cli and browser bundle to **fxparser**
  * `isArray` option is added to parse a tag into array
  * `preserveOrder` option is added to render XML in such a way that the result js Object maintains the order of properties same as in XML.
  * Processing behaviour of `tagValueProcessor` and `attributeValueProcessor` are changes with extra input parameters
  * j2xparser is renamed to XMLBuilder.
  * You need to build XML parser instance for given options first before parsing XML.
  * fix #327, #336: throw error when extra text after XML content
  * fix #330: attribute value can have '\n',
  * fix #350: attributes can be separated by '\n' from tagname
* **deps:** bump listr2 from 3.14.0 to 4.0.0 ([cee5f4e](https://github.com/jayree/sfdx-plugin-manifest/commit/cee5f4eac31c57b3f79a3197eb065623f25ca80b))
  * implement updating renderer with stdout-update ([4c371b9](https://github.com/cenk1cenk2/listr2/commit/4c371b96f1e65b091f5d6ac5170719660b80e08b)), closes [#310](https://github.com/cenk1cenk2/listr2/issues/310)
  * swap log-update out for stdout-update ([7fcfc0e](https://github.com/cenk1cenk2/listr2/commit/7fcfc0e269875c3060b09f08d911499cf9f0a72e))
  * since log-update is swapped with stdout-update and how it handles line clears, it
  * fix deleting something from the render if array is empty ([d5237ed](https://github.com/cenk1cenk2/listr2/commit/d5237ed12ae631fa11323828f98c30d0abbd65cf))
  * ditch node 10 support because of stdout-update ([9b6e934](https://github.com/cenk1cenk2/listr2/commit/9b6e93412d5a49b8d3f39222b6c81fb057ac92e8))
  * drops node 10.x support, now starts from 12.x
  * change build system, support esm ([eec658b](https://github.com/cenk1cenk2/listr2/commit/eec658b29d9af84a242c349b33fabc7dc1ef4bdf)), closes [#616](https://github.com/cenk1cenk2/listr2/issues/616) [#615](https://github.com/cenk1cenk2/listr2/issues/615) [#600](https://github.com/cenk1cenk2/listr2/issues/600)
  * update error collection mechanism ([171b1c1](https://github.com/cenk1cenk2/listr2/commit/171b1c1f9c6dba4ed2010798ff4cde7e3739bd80))
  * - This package now supports ESM. CommonJS is still supported.
  * This changes the default behavior of error collection mechanism.



## [2.1.7](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.1.6...v2.1.7) (2022-01-06)


### Bug Fixes

* downgrade cli-ux ([a0a27a8](https://github.com/jayree/sfdx-plugin-manifest/commit/a0a27a8623558f739264c1c8eb380227970dc93e))



## [2.1.6](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.1.5...v2.1.6) (2021-12-23)


### Bug Fixes

* set node version to 14.17.1 ([e6bf30c](https://github.com/jayree/sfdx-plugin-manifest/commit/e6bf30c1de943b085a379db5cc83e06e12f2a2bb))



## [2.1.5](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.1.4...v2.1.5) (2021-12-22)


### Bug Fixes

* update dependencies ([8f40458](https://github.com/jayree/sfdx-plugin-manifest/commit/8f4045871e8ad89982b7c788ce688ce1af01fd69))



## [2.1.4](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.1.3...v2.1.4) (2021-12-19)


### Bug Fixes

* update dependencies ([fb282ee](https://github.com/jayree/sfdx-plugin-manifest/commit/fb282ee2c59688f70dffedf9879b1c95c95a2d77))



## [2.1.3](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.1.2...v2.1.3) (2021-12-18)


### Bug Fixes

* **deps:** bump @oclif/command from 1.8.7 to 1.8.16 ([f0e7468](https://github.com/jayree/sfdx-plugin-manifest/commit/f0e746854ecbb5f3c6400c8eadc7ec6a40894c92))
  * more dep bumps ([#289](https://github.com/oclif/command/issues/289)) ([468abae](https://github.com/oclif/command/commit/468abae0ca09d769e74be61b593022c46324d85a))
  * bump plugin-help versions ([#297](https://github.com/oclif/command/issues/297)) ([1af07cd](https://github.com/oclif/command/commit/1af07cd6c9df6a3a962cf5200c9470a63de7a815))
  * bump version to 1.8.12 ([32d9d93](https://github.com/oclif/command/commit/32d9d93395dcea80cbed959e72a31522750f015e))
  * bump plugin-help versions ([#297](https://github.com/oclif/command/issues/297)) ([1af07cd](https://github.com/oclif/command/commit/1af07cd6c9df6a3a962cf5200c9470a63de7a815))
  * bump version to 1.8.12 ([32d9d93](https://github.com/oclif/command/commit/32d9d93395dcea80cbed959e72a31522750f015e))
  * bump-deps ([#283](https://github.com/oclif/command/issues/283)) ([4c7aee6](https://github.com/oclif/command/commit/4c7aee6d03ba57371279a3044877c0ce996bf669))
  * remove transient dep on lodash.template ([#295](https://github.com/oclif/command/issues/295)) ([77e135c](https://github.com/oclif/command/commit/77e135c0470f45f90c1b358c6542ebe7273553ec))
  * bump deps ([#296](https://github.com/oclif/command/issues/296)) ([9daa780](https://github.com/oclif/command/commit/9daa780cd6b8cb0ecae757c0fd84b830a748572d))
  * remove @oclif/plugin-help ([#302](https://github.com/oclif/command/issues/302)) ([3a00d2a](https://github.com/oclif/command/commit/3a00d2a212f2e5848634110efbbf10f97e39c1cb))
  * bump @oclif/help ([#303](https://github.com/oclif/command/issues/303)) ([d088346](https://github.com/oclif/command/commit/d0883463de1de61fb77211713642f2198ace1c84))
  * bump deps ([#298](https://github.com/oclif/command/issues/298)) ([938a11c](https://github.com/oclif/command/commit/938a11c4ddaa03e60c7682f5a90a1a8d62d96288))
  * recursive installation failure due to dep cycle ([18af8a4](https://github.com/oclif/command/commit/18af8a4f042593189b50d4663771867a854da09c))
  * bump deps ([#298](https://github.com/oclif/command/issues/298)) ([938a11c](https://github.com/oclif/command/commit/938a11c4ddaa03e60c7682f5a90a1a8d62d96288))
  * recursive installation failure due to dep cycle ([18af8a4](https://github.com/oclif/command/commit/18af8a4f042593189b50d4663771867a854da09c))
* **deps:** bump @salesforce/command from 4.2.0 to 4.2.1 ([613c442](https://github.com/jayree/sfdx-plugin-manifest/commit/613c442e7df858a9ed59a9156b67cb49e284973d))
  * restore before attempting stub ([79cffa8](https://github.com/salesforcecli/command/commit/79cffa8c1b3b4e0f138dceb522627a8dfe8933bc))
* **deps:** bump @salesforce/core from 2.31.0 to 2.33.1 ([f716837](https://github.com/jayree/sfdx-plugin-manifest/commit/f71683729023733a1b0788860b2966510ccf875e))
* **deps:** bump @salesforce/kit from 1.5.18 to 1.5.22 ([a9a9c31](https://github.com/jayree/sfdx-plugin-manifest/commit/a9a9c310039827ed3eec825c20821e5718be049f))
* **deps:** bump @salesforce/source-deploy-retrieve from 5.8.0 to 5.8.2 ([709f36a](https://github.com/jayree/sfdx-plugin-manifest/commit/709f36ab3c5099abc86787a2197ae07a536c1004))
* **deps:** bump cli-ux from 5.6.5 to 6.0.6 ([aac3fb2](https://github.com/jayree/sfdx-plugin-manifest/commit/aac3fb23750e4418b92981e4cf9de4266fa03752))
  * use oclif/core ([#416](https://github.com/oclif/cli-ux/issues/416)) ([d9c5619](https://github.com/oclif/cli-ux/commit/d9c56192741a121593217f81781fa2c7ab2f234e))
  * require node 12+ ([#413](https://github.com/oclif/cli-ux/issues/413)) ([19f01a9](https://github.com/oclif/cli-ux/commit/19f01a9ce9bb699eb97a49b420c811a66a8f71c2))
  * bump deps and correct/suppress lint errors ([#450](https://github.com/oclif/cli-ux/issues/450)) ([bc0935c](https://github.com/oclif/cli-ux/commit/bc0935ccfdf049f738be142bd3346ff34b7b1358))
  * update oclif/core imports ([74fdab5](https://github.com/oclif/cli-ux/commit/74fdab55fed2767f920d7dca430e73ebed772a79))
  * bump deps ([#462](https://github.com/oclif/cli-ux/issues/462)) ([2b8699d](https://github.com/oclif/cli-ux/commit/2b8699dd2a2227279e7ea12a64c528e24186ca19))
  * module load workaround ([#460](https://github.com/oclif/cli-ux/issues/460)) ([c8407c3](https://github.com/oclif/cli-ux/commit/c8407c350530cd9ff0592db8cb2661ff415ac8f1))
  * bump deps and fix tests ([#465](https://github.com/oclif/cli-ux/issues/465)) ([44eecd0](https://github.com/oclif/cli-ux/commit/44eecd0df4471f47f7ba8d4bf7e43ea4b9ead4a0))
  * bump deps ([#459](https://github.com/oclif/cli-ux/issues/459)) ([d1cf5f5](https://github.com/oclif/cli-ux/commit/d1cf5f55d9089c52b80396bb782fbd806e42fb64))
  * require node 12+ (#413)
* **deps:** bump isomorphic-git from 1.10.1 to 1.10.3 ([ec74cc4](https://github.com/jayree/sfdx-plugin-manifest/commit/ec74cc4a31c751c12f27724e217f0fe6757b9f87))
  * **statusMatrix, walk:** don't remove the executable bit from file mode (Windows-only bug) ([#1444](https://github.com/isomorphic-git/isomorphic-git/issues/1444)) ([72b3987](https://github.com/isomorphic-git/isomorphic-git/commit/72b3987c29817392360cba80407f6d4625f5ba77))
  * **tags:** do not peel tag when cloning ([#1442](https://github.com/isomorphic-git/isomorphic-git/issues/1442)) ([267b017](https://github.com/isomorphic-git/isomorphic-git/commit/267b0171ed027317aab7979339aeb3bee1585cb3))
* **deps:** bump marked from 4.0.5 to 4.0.7 ([6dab24f](https://github.com/jayree/sfdx-plugin-manifest/commit/6dab24fcd5cb5e8407aadf93b5a2bdcd8993ea82))
  * speed up parsing long lists ([#2302](https://github.com/markedjs/marked/issues/2302)) ([e0005d8](https://github.com/markedjs/marked/commit/e0005d8232a08827f5e99b8b35b09728b2b07503))
  * Fix every third list item broken ([#2318](https://github.com/markedjs/marked/issues/2318)) ([346b162](https://github.com/markedjs/marked/commit/346b162bb787d3b7fb1d4879c859f64155c6ca3c)), closes [#2314](https://github.com/markedjs/marked/issues/2314)



## [2.1.2](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.1.1...v2.1.2) (2021-12-01)


### Bug Fixes

* **deps:** bump @oclif/command from 1.8.4 to 1.8.7 ([51aa301](https://github.com/jayree/sfdx-plugin-manifest/commit/51aa30145b942c00669dababd4889d171ed4becf))
  * bump once more ([#277](https://github.com/oclif/command/issues/277)) ([23ffce7](https://github.com/oclif/command/commit/23ffce74ce02285f664b2bbc02748411dbf1c7f1))
  * remove lodash.template transitive dep ([#274](https://github.com/oclif/command/issues/274)) ([6211a83](https://github.com/oclif/command/commit/6211a834478620e20a388f90639b35052e612d24))
  * bump deps ([#282](https://github.com/oclif/command/issues/282)) ([5504b70](https://github.com/oclif/command/commit/5504b700b7ac4b876fd966b647dd4143931d1a19))
* **deps:** bump @salesforce/command from 4.1.5 to 4.2.0 ([dae11dd](https://github.com/jayree/sfdx-plugin-manifest/commit/dae11ddf4a1711c54361b7a2cfff14bc86dc7660))
  * bump core version ([d7c0bf2](https://github.com/salesforcecli/command/commit/d7c0bf2f6ba559638e5ce0917e553e1c4068769a))
* **deps:** bump @salesforce/source-deploy-retrieve from 5.7.0 to 5.8.0 ([319d731](https://github.com/jayree/sfdx-plugin-manifest/commit/319d73190bad8d06436d3e3b7e2eed20f0a2c773))
  * update version of core ([#511](https://github.com/forcedotcom/source-deploy-retrieve/issues/511)) ([172df7a](https://github.com/forcedotcom/source-deploy-retrieve/commit/172df7ab980aed2b25d92f9d950147eeae76b846))
* **deps:** bump cli-ux from 5.6.4 to 5.6.5 ([c703395](https://github.com/jayree/sfdx-plugin-manifest/commit/c703395bf02b57f533d583a75e53394fe5017f96))
* **deps:** bump jsforce from 1.10.1 to 1.11.0 ([6c3ac23](https://github.com/jayree/sfdx-plugin-manifest/commit/6c3ac232e64ca9c4fc0ad32ee37c165500b00a01))



## [2.1.1](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.1.0...v2.1.1) (2021-11-26)


### Bug Fixes

* **deps:** bump @salesforce/core from 2.29.0 to 2.30.0 ([d8bc5ae](https://github.com/jayree/sfdx-plugin-manifest/commit/d8bc5aedd267d576a6f50e8d880faaf8de1f57eb))



# [2.1.0](https://github.com/jayree/sfdx-plugin-manifest/compare/v2.0.0...v2.1.0) (2021-11-25)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 5.6.4 to 5.7.0 ([7498326](https://github.com/jayree/sfdx-plugin-manifest/commit/74983262d24882b5059a43097ea8b62c945d27a3))
  * add metadata types StnryAssetEnvSrcCnfg, BldgEnrgyIntensityCnfg, VehicleAssetEmssnSrcCnfg ([#508](https://github.com/forcedotcom/source-deploy-retrieve/issues/508)) ([e3dc3ef](https://github.com/forcedotcom/source-deploy-retrieve/commit/e3dc3ef51d8fba19ec9dfda43ca41ddaf26c9bc0))
* **deps:** bump cli-ux from 5.6.3 to 5.6.4 ([afb7005](https://github.com/jayree/sfdx-plugin-manifest/commit/afb7005c3d442068e1e25e697289519474733b66))
* **deps:** bump listr2 from 3.13.4 to 3.13.5 ([ecd6587](https://github.com/jayree/sfdx-plugin-manifest/commit/ecd65877852c1da6fa2f9460756b17484e09d459))
  * swap clone package for rfdc to improve speed of error reporting ([a75c857](https://github.com/cenk1cenk2/listr2/commit/a75c8571e069f3aaca9538187027c9d72450635d))
* **deps:** bump marked from 4.0.4 to 4.0.5 ([ec93f7a](https://github.com/jayree/sfdx-plugin-manifest/commit/ec93f7ac1eea05896d051fb778ba57814be6df30))
  * table after paragraph without blank line ([#2298](https://github.com/markedjs/marked/issues/2298)) ([5714212](https://github.com/markedjs/marked/commit/5714212afd4a9ee0864fff70bad034f7c0842a3c))


### Features

* **gitdiff:** add parameter to generate a destructiveChanges manifest with empty package.xml for mdapi:deploy ([60f417f](https://github.com/jayree/sfdx-plugin-manifest/commit/60f417f19bf16e2d80be7e4cd2e39179c14f5f1d))



# [2.0.0](https://github.com/jayree/sfdx-plugin-manifest/compare/v1.0.6...v2.0.0) (2021-11-21)


### Bug Fixes

* catch more MetadataResolver errors ([cd82847](https://github.com/jayree/sfdx-plugin-manifest/commit/cd82847e58efa2ca95e425f2a1719a48af144d53))
* **deps:** bump @oclif/command from 1.8.0 to 1.8.3 ([6f9e532](https://github.com/jayree/sfdx-plugin-manifest/commit/6f9e5324f249bf9ff30d82fd22983046cde7680a))
  * apply sf orb for circle ([#270](https://github.com/oclif/command/issues/270)) ([d24409b](https://github.com/oclif/command/commit/d24409badb713418132c684b1d1e51538804a826))
  * bump plugin-help version ([#268](https://github.com/oclif/command/issues/268)) ([ddfe384](https://github.com/oclif/command/commit/ddfe384cad8158d53d3be3112828598d60a0aa35))
  * circular dependencies ([#165](https://github.com/oclif/command/issues/165)) ([780e1df](https://github.com/oclif/command/commit/780e1df947fd26f01786e19898436bce34b58ea4))
  * force a release ([443d94f](https://github.com/oclif/command/commit/443d94f05a3427bfac7d9545b8ee0ef86dae2585))
  * force release ([e2eaff3](https://github.com/oclif/command/commit/e2eaff3906d6b2e7b7e99857916e5f2072d2f924))
  * apply sf orb for circle ([#270](https://github.com/oclif/command/issues/270)) ([d24409b](https://github.com/oclif/command/commit/d24409badb713418132c684b1d1e51538804a826))
  * bump plugin-help version ([#268](https://github.com/oclif/command/issues/268)) ([ddfe384](https://github.com/oclif/command/commit/ddfe384cad8158d53d3be3112828598d60a0aa35))
  * circular dependencies ([#165](https://github.com/oclif/command/issues/165)) ([780e1df](https://github.com/oclif/command/commit/780e1df947fd26f01786e19898436bce34b58ea4))
  * force a release ([443d94f](https://github.com/oclif/command/commit/443d94f05a3427bfac7d9545b8ee0ef86dae2585))
  * force release ([e2eaff3](https://github.com/oclif/command/commit/e2eaff3906d6b2e7b7e99857916e5f2072d2f924))
* **deps:** bump @oclif/config from 1.17.0 to 1.17.1 ([4f89c92](https://github.com/jayree/sfdx-plugin-manifest/commit/4f89c929ff9d2c06ca81f349531b2e6bca36ca6e))
* **deps:** bump @salesforce/command from 4.1.4 to 4.1.5 ([21c6572](https://github.com/jayree/sfdx-plugin-manifest/commit/21c657228e47f2984b017e01af81a12d5f7a0ae9))
  * manual verson bump ([9de1622](https://github.com/salesforcecli/command/commit/9de162222a678c329956d746512ad72a85c2ac15))
  * outputArgs wasn't generic ([87627fd](https://github.com/salesforcecli/command/commit/87627fd9a498b07bdcd95ce130ba7c13235a387b))
  * resolve parser from top-level ([7342c92](https://github.com/salesforcecli/command/commit/7342c92497b4a06399ff84acec52bd2d87f7cf8e))
  * ts errors and changd eslint comment rule name ([8c021c2](https://github.com/salesforcecli/command/commit/8c021c2fab0a8658f2cc485a6ccf67afcd3cce8c))
* **deps:** bump @salesforce/source-deploy-retrieve from 5.5.0 to 5.6.3 ([e4f92f9](https://github.com/jayree/sfdx-plugin-manifest/commit/e4f92f9fbdb6b34e868ee1c1061f73f6697ba9c8))
  * support new OmniScript and OmniIntegrationProcedure type ([#502](https://github.com/forcedotcom/source-deploy-retrieve/issues/502)) ([9e1c089](https://github.com/forcedotcom/source-deploy-retrieve/commit/9e1c089fcff06491a3dca55c86098b29377b3764))
* **deps:** bump listr2 from 3.13.3 to 3.13.4 ([3f3c9c3](https://github.com/jayree/sfdx-plugin-manifest/commit/3f3c9c357abe85bbb378c005923608285350e2d6))
  * mark enquirer as optional as peer ([742395e](https://github.com/cenk1cenk2/listr2/commit/742395ec2d1674a1eae11e943bea1a0cd6733f16)), closes [#589](https://github.com/cenk1cenk2/listr2/issues/589)
* **deps:** bump marked from 4.0.3 to 4.0.4 ([95c2ba2](https://github.com/jayree/sfdx-plugin-manifest/commit/95c2ba2e079ad9542c03d7b694ba9eeed8bd6b74))
  * fix cli ([#2294](https://github.com/markedjs/marked/issues/2294)) ([ab2977a](https://github.com/markedjs/marked/commit/ab2977a3363230df51ccbb2b3f8bf46389c50283))
* **gitdiff:** make debugging easier ([cf18cca](https://github.com/jayree/sfdx-plugin-manifest/commit/cf18ccac20c018e721c6913b7c976d4628845941))
* **manifestgenerate:** metadata api not returning valid metadata type ([909bf7e](https://github.com/jayree/sfdx-plugin-manifest/commit/909bf7e5d680c56c3a6ed123e3d6ee798ac8dacd))


### Features

* **gitdiff:** add outputdir parameter ([fe95206](https://github.com/jayree/sfdx-plugin-manifest/commit/fe9520637b9b9370470d37d1dde54f7c769c31ac))


### BREAKING CHANGES

* **gitdiff:** To support the destructivechanges parameters of the source:deploy command all files are written to outputdir (defaults to '')



## [1.0.6](https://github.com/jayree/sfdx-plugin-manifest/compare/v1.0.5...v1.0.6) (2021-11-16)


### Bug Fixes

* **gitdiff:** restore support for caret and tilde in refs ([50ea6b6](https://github.com/jayree/sfdx-plugin-manifest/commit/50ea6b6f3cebe7af4d46d3cbfd1e5d3807009d59))



## [1.0.5](https://github.com/jayree/sfdx-plugin-manifest/compare/v1.0.4...v1.0.5) (2021-11-13)


### Bug Fixes

* **deps:** bump @salesforce/core from 2.28.3 to 2.28.4 ([e7769e4](https://github.com/jayree/sfdx-plugin-manifest/commit/e7769e4fc079f9f87fb75ef51cda7264495bb901))
* **deps:** bump @salesforce/kit from 1.5.17 to 1.5.18 ([9cc8e13](https://github.com/jayree/sfdx-plugin-manifest/commit/9cc8e1393894b2ed23f22112b8c3e0bf647bd8b7))
* **deps:** bump @salesforce/source-deploy-retrieve from 5.4.1 to 5.5.0 ([feb9769](https://github.com/jayree/sfdx-plugin-manifest/commit/feb97693b964baa1f386d90ee892ea33b04484d5))
  * construct virtual tree from name/type ([e475175](https://github.com/forcedotcom/source-deploy-retrieve/commit/e475175799c90c0d62fe9eda782e9ebd025c3990))
  * adds an action when only one of the required for MCT was ignored ([#494](https://github.com/forcedotcom/source-deploy-retrieve/issues/494)) ([3ee999c](https://github.com/forcedotcom/source-deploy-retrieve/commit/3ee999c84ad52077e5d090a854baabd4853a1957))
* **deps:** bump marked from 4.0.0 to 4.0.3 ([ba08e91](https://github.com/jayree/sfdx-plugin-manifest/commit/ba08e91131ffae0b5becba419e790924a007ce3d))
  * Create separate CJS and UMD builds ([#2281](https://github.com/markedjs/marked/issues/2281)) ([62faaf4](https://github.com/markedjs/marked/commit/62faaf4c912151dfe361d0459d5e89a439c38fd4))
  * Set commonJS code as `main` in `package.json` ([#2276](https://github.com/markedjs/marked/issues/2276)) ([7e636d5](https://github.com/markedjs/marked/commit/7e636d5a0b04b43f2b67a2abb2b8ae35a5122a42))
  * build min from umd ([#2283](https://github.com/markedjs/marked/issues/2283)) ([ea26ea9](https://github.com/markedjs/marked/commit/ea26ea9bdf7aad4e4c645f85e8e816e80a2be6c2))



## [1.0.4](https://github.com/jayree/sfdx-plugin-manifest/compare/v1.0.3...v1.0.4) (2021-11-08)


### Bug Fixes

* **deps:** bump @salesforce/core from 2.28.2 to 2.28.3 ([da85585](https://github.com/jayree/sfdx-plugin-manifest/commit/da85585fbec455f20d6f785709e93f9167d8db92))
* **deps:** bump @salesforce/source-deploy-retrieve from 5.1.2 to 5.4.1 ([45ab5ce](https://github.com/jayree/sfdx-plugin-manifest/commit/45ab5ce975692b9fbd41496e0cc3c922eb01fb6a))
  * registry support for fieldRestrictionRule ([#486](https://github.com/forcedotcom/source-deploy-retrieve/issues/486)) ([abf0cdd](https://github.com/forcedotcom/source-deploy-retrieve/commit/abf0cdd722507fcc8c8d66aa37a13b02b2f72776))
  * modify fileResponse for not found in org on Deletes ([#472](https://github.com/forcedotcom/source-deploy-retrieve/issues/472)) ([9d258fc](https://github.com/forcedotcom/source-deploy-retrieve/commit/9d258fc3f46989de2a89d429ca4994d5ed756eab))
  * new types OmniUiCard, OmniDataTransform ([3460dde](https://github.com/forcedotcom/source-deploy-retrieve/commit/3460dde71a274c23031f33ae8d408f755198f65d))
  * unconfuse sitedotcom vs site ([#498](https://github.com/forcedotcom/source-deploy-retrieve/issues/498)) ([5a55d02](https://github.com/forcedotcom/source-deploy-retrieve/commit/5a55d0290a5aed128be061d249aa4b5245be1f5d))
* **deps:** bump listr2 from 3.13.1 to 3.13.3 ([a20b53e](https://github.com/jayree/sfdx-plugin-manifest/commit/a20b53ee87376e53c9cdd185420e4cf4ee4010c4))
  * cloneing objects ([15e8317](https://github.com/cenk1cenk2/listr2/commit/15e8317cb3854e74a8c6d5f86983909cf34f89d8)), closes [#571](https://github.com/cenk1cenk2/listr2/issues/571) [#569](https://github.com/cenk1cenk2/listr2/issues/569) [#538](https://github.com/cenk1cenk2/listr2/issues/538)
  * upgrade to rxjs7 ([f5fab40](https://github.com/cenk1cenk2/listr2/commit/f5fab401bb7e50023022abd7a0a77b6a02196ae7)), closes [#493](https://github.com/cenk1cenk2/listr2/issues/493) [#409](https://github.com/cenk1cenk2/listr2/issues/409)
* **deps:** bump marked from 3.0.8 to 4.0.0 ([36f8f55](https://github.com/jayree/sfdx-plugin-manifest/commit/36f8f55b5968a794e9e00e4b795abd6b9e648723))
  * Convert to ESM ([#2227](https://github.com/markedjs/marked/issues/2227)) ([4afb228](https://github.com/markedjs/marked/commit/4afb228d956a415624c4e5554bb8f25d047676fe))
  * Default export removed. Use `import { marked } from 'marked'` or `const { marked } = require('marked')` instead.
  * `/lib/marked.js` removed. Use `/marked.min.js` in script tag instead.
  * When using marked in a script tag use `marked.parse(...)` instead of `marked(...)`
* **gitdiff:** optimize the comparison of childComponents ([0dfe979](https://github.com/jayree/sfdx-plugin-manifest/commit/0dfe979cba37ea5ab5eba8d6ecdb2acb64358938))
* **manifestgenerate:** optimize StandardValueSet query ([3d98d83](https://github.com/jayree/sfdx-plugin-manifest/commit/3d98d83e3ef8112b15c188c59b2138ae79b9a720))



## [1.0.3](https://github.com/jayree/sfdx-plugin-manifest/compare/v1.0.2...v1.0.3) (2021-10-31)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 5.1.1 to 5.1.2 ([3f061e8](https://github.com/jayree/sfdx-plugin-manifest/commit/3f061e80f3ee66e9af306baaa8c0dd640694d52c))
* **deps:** bump fast-xml-parser from 3.21.0 to 3.21.1 ([ea4c7b6](https://github.com/jayree/sfdx-plugin-manifest/commit/ea4c7b696381e3a9b9bf656e71332b58fec71d66))



## [1.0.2](https://github.com/jayree/sfdx-plugin-manifest/compare/v1.0.1...v1.0.2) (2021-10-29)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 5.0.1 to 5.1.1 ([bb40fac](https://github.com/jayree/sfdx-plugin-manifest/commit/bb40fac5c2f8facbfe36df10908b9ae0ed342503))
  * construct virtual tree from array of paths ([#480](https://github.com/forcedotcom/source-deploy-retrieve/issues/480)) ([99954dc](https://github.com/forcedotcom/source-deploy-retrieve/commit/99954dc731d078e99283eed940b98ee63688a024))
  * doesn't call Object.entries on undefined ([#484](https://github.com/forcedotcom/source-deploy-retrieve/issues/484)) ([089198e](https://github.com/forcedotcom/source-deploy-retrieve/commit/089198e7e1472724951765c2bca7be7003609b64))
  * ensure component.content is always assigned ([#485](https://github.com/forcedotcom/source-deploy-retrieve/issues/485)) ([d77f475](https://github.com/forcedotcom/source-deploy-retrieve/commit/d77f47502634206ac59181362b7f17da82ed01e7))
  * keys split into 2 strings, which allows # in fullName ([#474](https://github.com/forcedotcom/source-deploy-retrieve/issues/474)) ([79aec1f](https://github.com/forcedotcom/source-deploy-retrieve/commit/79aec1f7af6db21ee498721f425b122a53f14310))
* **deps:** bump fast-xml-parser from 3.20.3 to 3.21.0 ([77cceff](https://github.com/jayree/sfdx-plugin-manifest/commit/77cceffd9546cf262cdb341a5cb8c0a27e2a587b))
* **deps:** bump listr2 from 3.12.2 to 3.13.1 ([0afae6e](https://github.com/jayree/sfdx-plugin-manifest/commit/0afae6ea8729afeb069998d2fc5cb192e5e65440))
  * pass options to the custom logger, implement it with types ([4cecba8](https://github.com/cenk1cenk2/listr2/commit/4cecba8a0b1f3efae5d89d982c67edcc82969218))
  * ditch api-extractor update colorrette ([7ae6752](https://github.com/cenk1cenk2/listr2/commit/7ae6752d7da59e54c28caeb7b3297f1792b0c7c8))
  * pass options to custom logger ([3004640](https://github.com/cenk1cenk2/listr2/commit/30046409eddba749b460d34cd9ef089bfcf300a4))
  * use v8 functions for error collection ([be37833](https://github.com/cenk1cenk2/listr2/commit/be37833807b2f915c53e58946543d257c723ac4b))
* **deps:** bump marked from 3.0.7 to 3.0.8 ([fb76d91](https://github.com/jayree/sfdx-plugin-manifest/commit/fb76d91ef590575bab75c0e12188b13aa4794b2b))
  * walkTokens uses marked as this ([#2251](https://github.com/markedjs/marked/issues/2251)) ([2da5885](https://github.com/markedjs/marked/commit/2da588598992065d7bf54a740d2011f8326d46cd))
* **gitdiff:** optimize createVirtualTreeContainer method ([8a0579a](https://github.com/jayree/sfdx-plugin-manifest/commit/8a0579ae1fb4b7ce39f0c515344b1db05913af77))
* **gitdiff:** set sourceApiVersion ([cc3d5df](https://github.com/jayree/sfdx-plugin-manifest/commit/cc3d5df8e3455867f5d8628e28f4c36a85b745da))
* **gitdiff:** sort types and members in manifest ([7f76423](https://github.com/jayree/sfdx-plugin-manifest/commit/7f76423a0566ba34091b81b442901f5fe17f51f1))



## [1.0.1](https://github.com/jayree/sfdx-plugin-manifest/compare/v1.0.0...v1.0.1) (2021-10-21)


### Bug Fixes

* **deps:** bump @salesforce/source-deploy-retrieve from 4.5.11 to 5.0.1 ([6c30cfa](https://github.com/jayree/sfdx-plugin-manifest/commit/6c30cfad891ecda913838b01d86e1e3a5e575a29))



# [1.0.0](https://github.com/jayree/sfdx-plugin-manifest/compare/74cd7194727665ae1f25b056780aeb4861f58137...v1.0.0) (2021-10-19)


### Features

* add manifest:generate :cleanup :git:diff commands ([74cd719](https://github.com/jayree/sfdx-plugin-manifest/commit/74cd7194727665ae1f25b056780aeb4861f58137))


