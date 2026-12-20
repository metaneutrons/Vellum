# Changelog

## [1.24.1](https://github.com/metaneutrons/Vellum/compare/v1.24.0...v1.24.1) (2026-12-20)


### Bug Fixes

* **deps:** migrate property tests to fast-check 5 ([#435](https://github.com/metaneutrons/Vellum/issues/435)) ([57e5d75](https://github.com/metaneutrons/Vellum/commit/57e5d75ad376475361cd38575b1f98c7b27a575d))
* **deps:** patch vulnerable development dependencies ([#437](https://github.com/metaneutrons/Vellum/issues/437)) ([824aea6](https://github.com/metaneutrons/Vellum/commit/824aea613f21eb8eace09869dc3ceb37e07e15d8))

## [1.24.0](https://github.com/metaneutrons/Vellum/compare/v1.23.4...v1.24.0) (2026-11-12)


### Features

* **updater:** refuse self-update when the stack is deployed by Coolify ([#400](https://github.com/metaneutrons/Vellum/issues/400)) ([851c062](https://github.com/metaneutrons/Vellum/commit/851c06266500ecf9ca208582d8d53a300a085499))


### Bug Fixes

* **provisioning:** find Improv frames behind console text that contains IMPROV ([#408](https://github.com/metaneutrons/Vellum/issues/408)) ([8b1aab4](https://github.com/metaneutrons/Vellum/commit/8b1aab405234b39685b2abd9c60a9764e20f5a0e))
* **updater:** signal the whole process group when a command runs out of time ([#402](https://github.com/metaneutrons/Vellum/issues/402)) ([4479a2f](https://github.com/metaneutrons/Vellum/commit/4479a2f172c623798fed679f9107631db3e3d878))

## [1.23.4](https://github.com/metaneutrons/Vellum/compare/v1.23.3...v1.23.4) (2026-10-27)


### Bug Fixes

* **deps:** upgrade Vitest to 5 ([#391](https://github.com/metaneutrons/Vellum/issues/391)) ([694ff3c](https://github.com/metaneutrons/Vellum/commit/694ff3ccd5e9c4b2ec48df1931733917b11d154d))

## [1.23.3](https://github.com/metaneutrons/Vellum/compare/v1.23.2...v1.23.3) (2026-10-27)


### Bug Fixes

* **deps:** patch server and toolchain dependencies ([#389](https://github.com/metaneutrons/Vellum/issues/389)) ([0f39d95](https://github.com/metaneutrons/Vellum/commit/0f39d951cbf509df22812507ef8f3c95859c83b4))
* **microsoft365:** use patched MSAL for Graph authentication ([#387](https://github.com/metaneutrons/Vellum/issues/387)) ([4a5f955](https://github.com/metaneutrons/Vellum/commit/4a5f9559797cfe910f2fb490ad50e98fc0e69a9f))

## [1.23.2](https://github.com/metaneutrons/Vellum/compare/v1.23.1...v1.23.2) (2026-09-06)


### Bug Fixes

* **docker:** skip the hook install when there is no git to install into ([#359](https://github.com/metaneutrons/Vellum/issues/359)) ([f176e9a](https://github.com/metaneutrons/Vellum/commit/f176e9aaf7695ae16f353eb58f79d41a9b3bf8f8))

## [1.23.1](https://github.com/metaneutrons/Vellum/compare/v1.23.0...v1.23.1) (2026-09-06)


### Bug Fixes

* **calendar:** parse the Graph answer instead of reading it as any ([#351](https://github.com/metaneutrons/Vellum/issues/351)) ([38635be](https://github.com/metaneutrons/Vellum/commit/38635be412b49776e84e05c0b26186f8437047f3))
* **security:** close the defects the strict type and lint work found ([#357](https://github.com/metaneutrons/Vellum/issues/357)) ([dbd79bc](https://github.com/metaneutrons/Vellum/commit/dbd79bc84beb9782120018cc604646aab4bdcdc5))

## [1.23.0](https://github.com/metaneutrons/Vellum/compare/v1.22.0...v1.23.0) (2026-08-28)


### Features

* **profiles:** streamline editor experience ([#334](https://github.com/metaneutrons/Vellum/issues/334)) ([e106b23](https://github.com/metaneutrons/Vellum/commit/e106b23080b2741d7af128c1faa30b5225e6df55))

## [1.22.0](https://github.com/metaneutrons/Vellum/compare/v1.21.0...v1.22.0) (2026-08-27)


### Features

* **profiles:** define explicit baseline behavior ([#332](https://github.com/metaneutrons/Vellum/issues/332)) ([0c95c26](https://github.com/metaneutrons/Vellum/commit/0c95c26afd7f0d2621ae902cf822a320881d396b))

## [1.21.0](https://github.com/metaneutrons/Vellum/compare/v1.20.2...v1.21.0) (2026-08-27)


### Features

* **profiles:** harden profile engine and editor ([#330](https://github.com/metaneutrons/Vellum/issues/330)) ([bb8daad](https://github.com/metaneutrons/Vellum/commit/bb8daad57a71709be8d9047b05e32ec5f38ed052))

## [1.20.2](https://github.com/metaneutrons/Vellum/compare/v1.20.1...v1.20.2) (2026-08-27)


### Bug Fixes

* **deps:** upgrade next to 16.3.3 ([#328](https://github.com/metaneutrons/Vellum/issues/328)) ([63fda67](https://github.com/metaneutrons/Vellum/commit/63fda676c6dcc905713d9ab6433afe68db0c9884))

## [1.20.1](https://github.com/metaneutrons/Vellum/compare/v1.20.0...v1.20.1) (2026-08-27)


### Bug Fixes

* **profiles:** widen profile editor ([#326](https://github.com/metaneutrons/Vellum/issues/326)) ([ae0fa19](https://github.com/metaneutrons/Vellum/commit/ae0fa19b1a116d0b94e51fb8c31a627180ad940a))

## [1.20.0](https://github.com/metaneutrons/Vellum/compare/v1.19.1...v1.20.0) (2026-08-26)


### Features

* **profiles:** add source-aware night power policies ([#321](https://github.com/metaneutrons/Vellum/issues/321)) ([ed2dd86](https://github.com/metaneutrons/Vellum/commit/ed2dd860780a0b42c9e5ada8d1b999e9faa19aef))

## [1.19.1](https://github.com/metaneutrons/Vellum/compare/v1.19.0...v1.19.1) (2026-08-26)


### Bug Fixes

* **calendar:** recover missing Anny booking links ([#318](https://github.com/metaneutrons/Vellum/issues/318)) ([9ab9cb9](https://github.com/metaneutrons/Vellum/commit/9ab9cb9c750cc3487715aeff3c1aeb30e5b95a85))

## [1.19.0](https://github.com/metaneutrons/Vellum/compare/v1.18.0...v1.19.0) (2026-08-25)


### Features

* **content:** a name plate that lays itself out ([b488967](https://github.com/metaneutrons/Vellum/commit/b48896785f3644122fded4aef805e9dd02d498d1))
* **firmware:** dim the D1001 indicators the way its vendor does ([d2dc067](https://github.com/metaneutrons/Vellum/commit/d2dc0673409ae7db16c42e2e07469fdbf1fa96dd))
* **firmware:** say something with the indicator LEDs, per board ([e535867](https://github.com/metaneutrons/Vellum/commit/e53586790f98896ba54fb68a0bfe859627676941))


### Bug Fixes

* **firmware:** initialise the indicators on every board, and drop a broken profile ([c71d3bb](https://github.com/metaneutrons/Vellum/commit/c71d3bb631b3be9a204aced6e065bc5fe5a44840))

## [1.18.0](https://github.com/metaneutrons/Vellum/compare/v1.17.0...v1.18.0) (2026-08-19)


### Features

* **display:** brightness by time of day, power source and operator choice ([#298](https://github.com/metaneutrons/Vellum/issues/298)) ([3fd0635](https://github.com/metaneutrons/Vellum/commit/3fd0635740999ca8a304f141f52775bded712615))
* **settings:** introduce sites as the layer between defaults and a display ([#296](https://github.com/metaneutrons/Vellum/issues/296)) ([72d0418](https://github.com/metaneutrons/Vellum/commit/72d041858df6e68575082f16629498e22371d9c3))
* **settings:** make brightness editable, and name the profile for what it is ([#299](https://github.com/metaneutrons/Vellum/issues/299)) ([e09edec](https://github.com/metaneutrons/Vellum/commit/e09edec3c08eaa44f5d2cee1b31d81fe1aaf7281))


### Bug Fixes

* **admin:** stop refusing browser mutations behind a TLS-terminating proxy ([#300](https://github.com/metaneutrons/Vellum/issues/300)) ([905dc23](https://github.com/metaneutrons/Vellum/commit/905dc23e637935b4c977e214e6bfe3cf9640df7a))
* **diagnostics:** make the batches readable, and the page reachable ([#292](https://github.com/metaneutrons/Vellum/issues/292)) ([7882c17](https://github.com/metaneutrons/Vellum/commit/7882c17d3fa07f722c8ad1e0fe57822e931dcf42))

## [1.17.0](https://github.com/metaneutrons/Vellum/compare/v1.16.1...v1.17.0) (2026-08-19)


### Features

* **diagnostics:** let a display report why it failed, without a cable ([#288](https://github.com/metaneutrons/Vellum/issues/288)) ([23679c5](https://github.com/metaneutrons/Vellum/commit/23679c5afd326258d3f8599fc97345e735436f5f))

## [1.16.1](https://github.com/metaneutrons/Vellum/compare/v1.16.0...v1.16.1) (2026-08-19)


### Bug Fixes

* **devices:** make landscape the default and stop guessing the mounting ([0148be4](https://github.com/metaneutrons/Vellum/commit/0148be47346fdda2b6e5edfb8d4c38c619bd0711))
* **render:** render the first frame from what the device reports ([f8a409f](https://github.com/metaneutrons/Vellum/commit/f8a409fa3eb757ba4bfe666d50712457a63455bd))
* **render:** render the first frame from what the device reports, not the row ([c64886f](https://github.com/metaneutrons/Vellum/commit/c64886f75344a3f694b589bd8b548e5f3b6c7aad))

## [1.16.0](https://github.com/metaneutrons/Vellum/compare/v1.15.0...v1.16.0) (2026-08-18)


### Features

* **devices:** tell the device how it is mounted ([e63ec2c](https://github.com/metaneutrons/Vellum/commit/e63ec2c3a5dc9481e667945ff3d32c89eecd77ef))
* **devices:** tell the device how it is mounted ([9e65d28](https://github.com/metaneutrons/Vellum/commit/9e65d28c48f03461efcd857bd74ad3753ed50a09))


### Bug Fixes

* **ci:** keep open release PRs current with the base branch ([5fb74ea](https://github.com/metaneutrons/Vellum/commit/5fb74eaeca9b0d0b078297aa6d7aec067334af31))
* **ci:** keep open release PRs current with the base branch ([ba40c76](https://github.com/metaneutrons/Vellum/commit/ba40c766b952a213260d5a6b30f7b1c8f6df3bdc))

## [1.15.0](https://github.com/metaneutrons/Vellum/compare/v1.14.0...v1.15.0) (2026-08-18)


### Features

* **firmware:** give every panel a font that can draw European text ([b80cb4f](https://github.com/metaneutrons/Vellum/commit/b80cb4f700f32c34dd3ae910fcbd9625ea77303f))


### Bug Fixes

* **ci:** restore the server release as "Latest" after a firmware release ([8fada6d](https://github.com/metaneutrons/Vellum/commit/8fada6df1751d10c6455765a446234d61834328a))
* **ci:** restore the server release as "Latest" after a firmware release ([01fef14](https://github.com/metaneutrons/Vellum/commit/01fef144454d198431047a3371a72dcdd4598f91))
* **display:** let the driver own its capabilities, and report them on every poll ([a809823](https://github.com/metaneutrons/Vellum/commit/a8098230cad7a69924a30cd179cbbdea7ed7ecc6))
* **display:** let the driver own its capabilities, and report them on every poll ([a63b497](https://github.com/metaneutrons/Vellum/commit/a63b4973d6de60d4952deebb54089c8c3756d547))
* **firmware:** guard boot, gate factory reset, quiet the chime, widen the fonts ([1e8a386](https://github.com/metaneutrons/Vellum/commit/1e8a3860d24543ad1875091575fdabbd50c70ee6))
* **firmware:** reboot the display when its poll loop stalls ([e058988](https://github.com/metaneutrons/Vellum/commit/e05898817451493cd601a4c5bd6c3f17dca5fcb7))
* **provisioning:** stop reporting an unanswered security probe as old firmware ([12acd97](https://github.com/metaneutrons/Vellum/commit/12acd97e48bb6ab54fe14e99401c374c0d072e9e))
* **provisioning:** stop reporting an unanswered security probe as old firmware ([0b9cbc7](https://github.com/metaneutrons/Vellum/commit/0b9cbc7ee3fe4d046d0c13ebf503ff38ddee13c9))

## [1.14.0](https://github.com/metaneutrons/Vellum/compare/v1.13.2...v1.14.0) (2026-08-17)


### Features

* **db:** make drizzle-kit generate trustworthy again ([36c4886](https://github.com/metaneutrons/Vellum/commit/36c48867c0e3e7771b6da9d79903e906ee438742))
* **dev:** refuse to start the dev server against a stale database ([cb408a2](https://github.com/metaneutrons/Vellum/commit/cb408a2e96c17707eee737a368ad3d2aa6fac051))
* **security:** add reversible device enrollment ([3d8b65b](https://github.com/metaneutrons/Vellum/commit/3d8b65b0908dfad8341e26319a4d51964ebef318))
* **security:** add reversible device enrollment ([0dd72e9](https://github.com/metaneutrons/Vellum/commit/0dd72e90920f03bf3f6941829145e13701c25a57))
* **security:** attest device flash layouts ([d03f41b](https://github.com/metaneutrons/Vellum/commit/d03f41b174953b16b23a4ce3875140241f8e9456))
* **security:** attest device flash layouts ([8da7978](https://github.com/metaneutrons/Vellum/commit/8da7978f45a4572bdf110098dce97337b6259455))


### Bug Fixes

* **admin:** adopt server-rendered device rows after an assignment change ([1944995](https://github.com/metaneutrons/Vellum/commit/1944995ff256063eef72a5e7b21b1c9a71fc9361))
* **admin:** device assignment dropdown reverts until reload ([e7e19b1](https://github.com/metaneutrons/Vellum/commit/e7e19b18efe6313bda0a8f00859fd7e53b192253))
* **db:** close model/SQL drift and an unchecked column in the guard ([b2a0cb9](https://github.com/metaneutrons/Vellum/commit/b2a0cb953d8c2110f3a3bd644a1ffe0744e6be9d))
* **db:** normalize constraint names on self-baselined databases ([edfb2aa](https://github.com/metaneutrons/Vellum/commit/edfb2aaaf429fd2248eb0ed7218f169c16378240))
* **db:** normalize constraint names on self-baselined databases ([a45903b](https://github.com/metaneutrons/Vellum/commit/a45903b4499601f4747ca8206e1ca9f952cf398c))
* **db:** stop silent migration drift and make db:generate trustworthy ([34c985c](https://github.com/metaneutrons/Vellum/commit/34c985c796511021c50afaf1e72c3e773a350abf))
* **server:** survive an unreachable or unmigrated database at boot ([f3b5fb9](https://github.com/metaneutrons/Vellum/commit/f3b5fb9cb551cef1c786738bac5948538949a113))
* **test:** give the coverage gate margin above its own noise floor ([62bb951](https://github.com/metaneutrons/Vellum/commit/62bb951fcf8fe588322f08311ff0916d08e4331b))
* **test:** give the coverage gate margin above its own noise floor ([2cb005c](https://github.com/metaneutrons/Vellum/commit/2cb005c9e5feeb99d0055c530535cf1de682e233))

## [1.13.2](https://github.com/metaneutrons/Vellum/compare/v1.13.1...v1.13.2) (2026-08-17)


### Bug Fixes

* **server:** remove GitHub from dashboard cold path ([f868dd5](https://github.com/metaneutrons/Vellum/commit/f868dd5bf77b994041b4f8ca4be9474f110140d5))
* **server:** remove GitHub from dashboard cold path ([ebcefda](https://github.com/metaneutrons/Vellum/commit/ebcefdaf4174ea91501ba5b0cea490414ce89e3b))

## [1.13.1](https://github.com/metaneutrons/Vellum/compare/v1.13.0...v1.13.1) (2026-08-17)


### Bug Fixes

* **updater:** tolerate transient release API failures ([ad0ee15](https://github.com/metaneutrons/Vellum/commit/ad0ee15303793d6c73c386962e743f6157aab1df))
* **updater:** tolerate transient release API failures ([37fb071](https://github.com/metaneutrons/Vellum/commit/37fb0719372d382cc0b05e5b5b197688147ce0fb))

## [1.13.0](https://github.com/metaneutrons/Vellum/compare/v1.12.2...v1.13.0) (2026-08-17)


### Features

* **devices:** stream live fleet updates ([d3bfd8a](https://github.com/metaneutrons/Vellum/commit/d3bfd8a5af4480985ce524bf295d3eebec98705b))
* make device updates live and e-paper refreshes cache-aware ([b261e52](https://github.com/metaneutrons/Vellum/commit/b261e52d386d8555bb003f675cb6d38d87f84005))


### Bug Fixes

* **firmware:** cache retained e-paper frames ([56c47c7](https://github.com/metaneutrons/Vellum/commit/56c47c75c23cdfcee166e6ef99cd9de4af0269a3))
* **firmware:** report indeterminate E1002 power source ([6635a04](https://github.com/metaneutrons/Vellum/commit/6635a04d8262509ba5732a2aa46abfdb9d98e9ca))
* **firmware:** report indeterminate E1002 power source ([c6d52fe](https://github.com/metaneutrons/Vellum/commit/c6d52fe8e064a6fe987bd64bd7eb231bc3f98aa6))
* **flash:** streamline post-flash provisioning ([bedf6a0](https://github.com/metaneutrons/Vellum/commit/bedf6a0d9e0206983edc2618ba14fd75d42de1e0))

## [1.12.2](https://github.com/metaneutrons/Vellum/compare/v1.12.1...v1.12.2) (2026-08-17)


### Bug Fixes

* **firmware:** use full D1001 flash capacity ([#253](https://github.com/metaneutrons/Vellum/issues/253)) ([ac57565](https://github.com/metaneutrons/Vellum/commit/ac575659c697b104dbf21272df00081dcbdf2fb6))

## [1.12.1](https://github.com/metaneutrons/Vellum/compare/v1.12.0...v1.12.1) (2026-08-16)


### Bug Fixes

* **updater:** reject stale update progress ([#249](https://github.com/metaneutrons/Vellum/issues/249)) ([b69f128](https://github.com/metaneutrons/Vellum/commit/b69f128a942cc4478e7716255dfebb13a1e77333))

## [1.12.0](https://github.com/metaneutrons/Vellum/compare/v1.11.6...v1.12.0) (2026-08-16)


### Features

* **admin:** complete i18n and service account lifecycle ([#247](https://github.com/metaneutrons/Vellum/issues/247)) ([f825c54](https://github.com/metaneutrons/Vellum/commit/f825c546404cc4924a5c985dfa9ef666a26bb23c))

## [1.11.6](https://github.com/metaneutrons/Vellum/compare/v1.11.5...v1.11.6) (2026-08-16)


### Bug Fixes

* **updater:** reset progress for each server update ([#243](https://github.com/metaneutrons/Vellum/issues/243)) ([11c4a48](https://github.com/metaneutrons/Vellum/commit/11c4a488dc03c16676a6c7e1aa551a6048de5e1b))

## [1.11.5](https://github.com/metaneutrons/Vellum/compare/v1.11.4...v1.11.5) (2026-08-16)


### Bug Fixes

* **firmware:** harden D1001 branding and OTA rendering ([56453b7](https://github.com/metaneutrons/Vellum/commit/56453b7375db8ad02c4cd3f2e67c9f2bd0ac823e))
* **firmware:** restore D1001 branding and OTA recovery ([290000b](https://github.com/metaneutrons/Vellum/commit/290000bb468d5d93bdc6ff3c725f0bf27ded82ef))

## [1.11.4](https://github.com/metaneutrons/Vellum/compare/v1.11.3...v1.11.4) (2026-08-16)


### Bug Fixes

* handle updater reconnects after server updates ([90ff2d1](https://github.com/metaneutrons/Vellum/commit/90ff2d17ed82f85034df4e33dc8f3f9db743d046))
* handle updater reconnects after server updates ([de9251b](https://github.com/metaneutrons/Vellum/commit/de9251b4e70f08e1b4779c6b03aaecd828267b81))

## [1.11.3](https://github.com/metaneutrons/Vellum/compare/v1.11.2...v1.11.3) (2026-08-16)


### Bug Fixes

* unify Vellum brand assets ([6518f31](https://github.com/metaneutrons/Vellum/commit/6518f31507cfb6f1505409eb38ecbf77c62c69ed))
* unify Vellum brand assets ([ebb996e](https://github.com/metaneutrons/Vellum/commit/ebb996eb585057a05009aeee0ed2d037bb478c7a))

## [1.11.2](https://github.com/metaneutrons/Vellum/compare/v1.11.1...v1.11.2) (2026-08-16)


### Bug Fixes

* server update progress experience ([49bbf43](https://github.com/metaneutrons/Vellum/commit/49bbf43b2e2ad78a23ed5d278567b877ad872e7a))

## [1.11.1](https://github.com/metaneutrons/Vellum/compare/v1.11.0...v1.11.1) (2026-08-16)


### Bug Fixes

* publish calibrated battery telemetry ([61e50aa](https://github.com/metaneutrons/Vellum/commit/61e50aae4a3efcdc952972bcb5c443f4bc7249f7))

## [1.11.0](https://github.com/metaneutrons/Vellum/compare/v1.10.8...v1.11.0) (2026-08-15)


### Features

* deliver firmware updates through server ([df03240](https://github.com/metaneutrons/Vellum/commit/df0324056201c3784cd69c5948bfa35e06e6308a))
* deliver firmware updates through Vellum ([fc63b1a](https://github.com/metaneutrons/Vellum/commit/fc63b1ad81c6c73eebcf447ea367c20c89b29b30))
* guide admins through updater setup ([2297174](https://github.com/metaneutrons/Vellum/commit/22971740fb1cf6eabf9784194075640c304f1ba8))

## [1.10.8](https://github.com/metaneutrons/Vellum/compare/v1.10.7...v1.10.8) (2026-08-15)


### Bug Fixes

* **updater:** resolve compose env inside the container ([011113d](https://github.com/metaneutrons/Vellum/commit/011113d2bf9941fe2e6edbe6e758988693d0107b))
* **updater:** resolve Compose env inside the container ([245dbb2](https://github.com/metaneutrons/Vellum/commit/245dbb2198877a3badce2a1207428b21cdf68205))

## [1.10.7](https://github.com/metaneutrons/Vellum/compare/v1.10.6...v1.10.7) (2026-08-15)


### Bug Fixes

* **release:** publish the deployment installer ([907ca18](https://github.com/metaneutrons/Vellum/commit/907ca1828ab3b79f0b2a90196c4405f3f77b80e9))
* **release:** publish the deployment installer ([4a84b6b](https://github.com/metaneutrons/Vellum/commit/4a84b6b4cd8e1acc28bc2b3f51dd785978b12c70))

## [1.10.6](https://github.com/metaneutrons/Vellum/compare/v1.10.5...v1.10.6) (2026-08-15)


### Bug Fixes

* **firmware:** make release lifecycle monotonic ([6534054](https://github.com/metaneutrons/Vellum/commit/6534054cad10636c7056d2f8e5c739670b2656c6))
* **firmware:** stabilize D1001 audio and release lifecycle ([89e8467](https://github.com/metaneutrons/Vellum/commit/89e84675e303dd0472b7439b59f32916e2a38439))
* **updater:** make server updates reliable and observable ([9ca4190](https://github.com/metaneutrons/Vellum/commit/9ca41904a8d5e24d258234958281dcd718409b06))
* **updater:** preserve the host stack path ([b494395](https://github.com/metaneutrons/Vellum/commit/b494395416db2af8874b740055f4623dc217d537))
* **updater:** report deployment outcomes truthfully ([b2d805f](https://github.com/metaneutrons/Vellum/commit/b2d805f6a9315ec28809db46b88a561124c766a5))
* **updater:** retain terminal progress and errors ([b7e57f8](https://github.com/metaneutrons/Vellum/commit/b7e57f8da170f71220c116e28cb8d16a036dc516))

## [1.10.5](https://github.com/metaneutrons/Vellum/compare/v1.10.4...v1.10.5) (2026-08-15)


### Bug Fixes

* **server:** make update readiness and outcomes truthful ([4c0df06](https://github.com/metaneutrons/Vellum/commit/4c0df06255c58f7ee35a61bc2a8b3fb631641d8c))
* **server:** make update readiness and outcomes truthful ([2c9e4c7](https://github.com/metaneutrons/Vellum/commit/2c9e4c79aa7b718ce2748c850137e1377ec43f34))

## [1.10.4](https://github.com/metaneutrons/Vellum/compare/v1.10.3...v1.10.4) (2026-08-14)


### Bug Fixes

* **server:** harden database integrity and migrations ([201c46d](https://github.com/metaneutrons/Vellum/commit/201c46d89a8b27fdd01067734884a943b6255084))
* **server:** harden database integrity and migrations ([aafb7d6](https://github.com/metaneutrons/Vellum/commit/aafb7d6a51c8212baa355ad0e2668d018bfb1d85))

## [1.10.3](https://github.com/metaneutrons/Vellum/compare/v1.10.2...v1.10.3) (2026-08-14)


### Bug Fixes

* **updater:** select server releases by component ([2826c1a](https://github.com/metaneutrons/Vellum/commit/2826c1a11da3be8fad0f34e447c8ef39d73c4d7c))
* **updater:** select server releases by component ([bbd3780](https://github.com/metaneutrons/Vellum/commit/bbd3780172a26c7ffda51b60c55dbab65deee650))

## [1.10.2](https://github.com/metaneutrons/Vellum/compare/v1.10.1...v1.10.2) (2026-08-14)


### Bug Fixes

* harden updater and USB provisioning UX ([b2adee4](https://github.com/metaneutrons/Vellum/commit/b2adee44f813e3074cc4b150208696574315c3bd))
* **provisioning:** keep USB sessions connected ([5fca838](https://github.com/metaneutrons/Vellum/commit/5fca838abdc18807cdccfacd913a36cf05240865))
* **ui:** align navigation controls ([d4eb751](https://github.com/metaneutrons/Vellum/commit/d4eb751513854933305c7d5b320878d8f507ad9b))
* **updater:** enable safe self-updates ([f6f8e5f](https://github.com/metaneutrons/Vellum/commit/f6f8e5feda79bc26f71a0d0dd79570ed92e76640))

## [1.10.1](https://github.com/metaneutrons/Vellum/compare/v1.10.0...v1.10.1) (2026-08-13)


### Bug Fixes

* **firmware:** stabilize status screens and USB Wi-Fi scans ([#199](https://github.com/metaneutrons/Vellum/issues/199)) ([87ab4c1](https://github.com/metaneutrons/Vellum/commit/87ab4c1e5395600032ad7689d1eac7ca06c091f7))

## [1.10.0](https://github.com/metaneutrons/Vellum/compare/v1.9.6...v1.10.0) (2026-08-13)


### Features

* **deploy:** let the updater replace itself via a detached helper ([#189](https://github.com/metaneutrons/Vellum/issues/189)) ([394436e](https://github.com/metaneutrons/Vellum/commit/394436efb623f5dc645889c8b7c6d541b79b73b2))
* **firmware:** give D1001 an audible confirmation chime ([#194](https://github.com/metaneutrons/Vellum/issues/194)) ([b281df8](https://github.com/metaneutrons/Vellum/commit/b281df89f54c14f9a3a2f4a3862ed83c7ea7fca7))
* **server:** operator-chosen default profile, and a responsive cadence while awaiting content ([#197](https://github.com/metaneutrons/Vellum/issues/197)) ([d8c0aa5](https://github.com/metaneutrons/Vellum/commit/d8c0aa5e55b03d8552189a537a87d1ba89b1629a))
* **system:** narrate the server update instead of failing mid-way ([#190](https://github.com/metaneutrons/Vellum/issues/190)) ([2296ac3](https://github.com/metaneutrons/Vellum/commit/2296ac3e5b91fbef7be52e4ee6dd638107041f2d))
* **system:** surface the updater's own version so a stale sidecar is visible ([#187](https://github.com/metaneutrons/Vellum/issues/187)) ([f5c92a2](https://github.com/metaneutrons/Vellum/commit/f5c92a28a20eb4eaaae74219b296ac2ffba2684b))


### Bug Fixes

* **ci:** make the Schema Guard compare table+column, not bare names ([#196](https://github.com/metaneutrons/Vellum/issues/196)) ([792b427](https://github.com/metaneutrons/Vellum/commit/792b4274c5ba269afa459fc9f31618a068655403))
* **firmware:** status screens that fit the panel and tell the truth ([#191](https://github.com/metaneutrons/Vellum/issues/191)) ([cc1528d](https://github.com/metaneutrons/Vellum/commit/cc1528d232d4fcbc00ca3edf05853940deb639ee))
* one-command install, three false README claims, and the E1002 palette ([#193](https://github.com/metaneutrons/Vellum/issues/193)) ([037f5be](https://github.com/metaneutrons/Vellum/commit/037f5bee61bea77c4aaa6f12d7a8a704fcfba30b))
* **provisioning:** explain a busy serial port instead of leaking the DOMException ([#195](https://github.com/metaneutrons/Vellum/issues/195)) ([c0235d3](https://github.com/metaneutrons/Vellum/commit/c0235d3eb629198c3b9dad8a80bd98ff4d4359fe))

## [1.9.6](https://github.com/metaneutrons/Vellum/compare/v1.9.5...v1.9.6) (2026-08-12)


### Bug Fixes

* **api:** resolve the device model from its request header ([#185](https://github.com/metaneutrons/Vellum/issues/185)) ([935e10d](https://github.com/metaneutrons/Vellum/commit/935e10df4f66f93f8dbb0900d3fe6816b4744d73))
* **db:** add missing orientation_override migration and guard the class ([#178](https://github.com/metaneutrons/Vellum/issues/178)) ([44d0b64](https://github.com/metaneutrons/Vellum/commit/44d0b647bcd9c405f727e5b36b601a843541a9a2))
* **deploy:** grant the updater DAC_OVERRIDE so updates can persist ([#181](https://github.com/metaneutrons/Vellum/issues/181)) ([b679ce2](https://github.com/metaneutrons/Vellum/commit/b679ce2525c9ebe2805af3efc5f3da7bf5649204))
* **firmware:** put E1001 console on its CH340C UART bridge ([#180](https://github.com/metaneutrons/Vellum/issues/180)) ([c3faf51](https://github.com/metaneutrons/Vellum/commit/c3faf512b88f35c6ca6ab9c8bac69748f1404227))
* **firmware:** read USB power from the charger on E1001 too ([#184](https://github.com/metaneutrons/Vellum/issues/184)) ([680a97b](https://github.com/metaneutrons/Vellum/commit/680a97b4465a4078a4fb4b42926a7bb4cbf7769d))
* **security:** reject shipped placeholder secrets instead of booting ([#179](https://github.com/metaneutrons/Vellum/issues/179)) ([e923bc4](https://github.com/metaneutrons/Vellum/commit/e923bc40b4f57abe4bd9ca80abcc897d40188e2e))

## [1.9.5](https://github.com/metaneutrons/Vellum/compare/v1.9.4...v1.9.5) (2026-08-12)


### Bug Fixes

* **ci:** harden release artifact routing ([#176](https://github.com/metaneutrons/Vellum/issues/176)) ([7765782](https://github.com/metaneutrons/Vellum/commit/776578295756a41d146d52ca605d771a8fc9f783))

## [1.9.4](https://github.com/metaneutrons/Vellum/compare/v1.9.3...v1.9.4) (2026-08-12)


### Bug Fixes

* complete D1001 bring-up and native USB provisioning ([#173](https://github.com/metaneutrons/Vellum/issues/173)) ([9b80d46](https://github.com/metaneutrons/Vellum/commit/9b80d46a882def6a1990ed871c5532d74e8a1125))

## [1.9.3](https://github.com/metaneutrons/Vellum/compare/v1.9.2...v1.9.3) (2026-08-12)


### Bug Fixes

* **deploy:** enforce reproducible image pins ([#171](https://github.com/metaneutrons/Vellum/issues/171)) ([3fb5896](https://github.com/metaneutrons/Vellum/commit/3fb589644599b5be2277d298458360119bbcee45))

## [1.9.2](https://github.com/metaneutrons/Vellum/compare/v1.9.1...v1.9.2) (2026-08-11)


### Bug Fixes

* **deploy:** simplify portable compose setup ([#168](https://github.com/metaneutrons/Vellum/issues/168)) ([5284209](https://github.com/metaneutrons/Vellum/commit/52842095c9e02824b360831f104f9815481782b9))
* **system:** repair server update management ([#170](https://github.com/metaneutrons/Vellum/issues/170)) ([434d602](https://github.com/metaneutrons/Vellum/commit/434d6022393ee3d054cc7215289eeb4e1b9a7617))

## [1.9.1](https://github.com/metaneutrons/Vellum/compare/v1.9.0...v1.9.1) (2026-08-11)


### Bug Fixes

* pin images in deployment backfills ([#166](https://github.com/metaneutrons/Vellum/issues/166)) ([196b8d9](https://github.com/metaneutrons/Vellum/commit/196b8d9761d124ec27ed33c83dff52e1bd939cca))
* publish portable deployment assets ([#164](https://github.com/metaneutrons/Vellum/issues/164)) ([39d2d1b](https://github.com/metaneutrons/Vellum/commit/39d2d1be05e4197b0f770e9fbd7c1489c8c77ac0))

## [1.9.0](https://github.com/metaneutrons/Vellum/compare/v1.8.1...v1.9.0) (2026-08-10)


### Features

* add managed server updates ([19abdcd](https://github.com/metaneutrons/Vellum/commit/19abdcd2e2b367232b465d8dba9782f0f5f76f80))
* add managed server updates ([cc207b7](https://github.com/metaneutrons/Vellum/commit/cc207b7a965c9c01cc7d9edcfa75eaac4579954f))

## [1.8.1](https://github.com/metaneutrons/Vellum/compare/v1.8.0...v1.8.1) (2026-08-10)


### Bug Fixes

* **provisioning:** prevent invalid timestamp reservation ([3be924a](https://github.com/metaneutrons/Vellum/commit/3be924af395237c83ae1f1e272e6ed42bb749716))
* **provisioning:** use valid timestamp reservation ([8d68af6](https://github.com/metaneutrons/Vellum/commit/8d68af675ad4cc8f85ad8a7f1a94690366e6423a))

## [1.8.0](https://github.com/metaneutrons/Vellum/compare/v1.7.2...v1.8.0) (2026-08-10)


### Features

* **firmware:** add D1001 RTC support ([525255c](https://github.com/metaneutrons/Vellum/commit/525255c8c5587aab52fa8074a9eecffbe1a121da))
* **firmware:** add D1001 RTC support ([f77a8a6](https://github.com/metaneutrons/Vellum/commit/f77a8a66a618614ed2e9465beb0cfcf4254ef14d))
* **provisioning:** support NTP server overrides ([613ea5c](https://github.com/metaneutrons/Vellum/commit/613ea5c894c7c7b2c5b9f9f626175a43f7fb33b5))
* **provisioning:** support NTP server overrides ([0b45a08](https://github.com/metaneutrons/Vellum/commit/0b45a08be0563bd5b402c2eaca140f7148e4aaf0))

## [1.7.2](https://github.com/metaneutrons/Vellum/compare/v1.7.1...v1.7.2) (2026-08-10)


### Bug Fixes

* **ci:** publish stable firmware after release-please ([#146](https://github.com/metaneutrons/Vellum/issues/146)) ([c33aa16](https://github.com/metaneutrons/Vellum/commit/c33aa1659f6b19d7da97f4714cc770286deb5935))

## [1.7.1](https://github.com/metaneutrons/Vellum/compare/v1.7.0...v1.7.1) (2026-08-10)


### Bug Fixes

* harden firmware connectivity and USB refresh ([#142](https://github.com/metaneutrons/Vellum/issues/142)) ([d049f0f](https://github.com/metaneutrons/Vellum/commit/d049f0f4a3d87edb215d3a44dba8302d968350e1))

## [1.7.0](https://github.com/metaneutrons/Vellum/compare/v1.6.5...v1.7.0) (2026-08-10)


### Features

* pin flashed firmware during enrollment ([9bc8e6c](https://github.com/metaneutrons/Vellum/commit/9bc8e6ccc8a579b8f17a3c318b3b43e1b44d3033))
* preserve intentional USB firmware flashes ([37c2f60](https://github.com/metaneutrons/Vellum/commit/37c2f6088e21fbc3ed66c5a2d9bc5329ecbb55e9))


### Bug Fixes

* improve firmware flash selection flow ([daf3683](https://github.com/metaneutrons/Vellum/commit/daf3683f882b9244361d70ef91b285084e99accf))
* show scanned Wi-Fi networks during provisioning ([a32f7e9](https://github.com/metaneutrons/Vellum/commit/a32f7e98573f16426334ff8b7904ccb2cb91d5d5))

## [1.6.5](https://github.com/metaneutrons/Vellum/compare/v1.6.4...v1.6.5) (2026-08-09)


### Bug Fixes

* avoid global pnpm config in Docker build ([#136](https://github.com/metaneutrons/Vellum/issues/136)) ([48fc7f3](https://github.com/metaneutrons/Vellum/commit/48fc7f399224c952c93adce874c07566f19260e3))

## [1.6.4](https://github.com/metaneutrons/Vellum/compare/v1.6.3...v1.6.4) (2026-08-09)


### Bug Fixes

* **firmware:** make E1002 USB provisioning reliable ([#126](https://github.com/metaneutrons/Vellum/issues/126)) ([4a3ccef](https://github.com/metaneutrons/Vellum/commit/4a3ccefaf116f1fcb639719900ce55b0851d6280))
* wake sleeping displays during USB provisioning ([#135](https://github.com/metaneutrons/Vellum/issues/135)) ([aee7b04](https://github.com/metaneutrons/Vellum/commit/aee7b046e0cb17d5a65bcba323f92a96f4b2ead3))

## [1.6.3](https://github.com/metaneutrons/Vellum/compare/v1.6.2...v1.6.3) (2026-08-08)


### Bug Fixes

* **web:** add Vellum favicon ([#124](https://github.com/metaneutrons/Vellum/issues/124)) ([6a03e8a](https://github.com/metaneutrons/Vellum/commit/6a03e8a381ba2f895e58709d8a35cf71a8de452f))

## [1.6.2](https://github.com/metaneutrons/Vellum/compare/v1.6.1...v1.6.2) (2026-08-07)


### Bug Fixes

* **firmware:** make E1003 OTA updates reliable ([#122](https://github.com/metaneutrons/Vellum/issues/122)) ([72f7552](https://github.com/metaneutrons/Vellum/commit/72f7552b1e967ccec8468eedb8adbb7056c99518))

## [1.6.1](https://github.com/metaneutrons/Vellum/compare/v1.6.0...v1.6.1) (2026-08-07)


### Bug Fixes

* **firmware:** support E1003 USB-C provisioning ([#119](https://github.com/metaneutrons/Vellum/issues/119)) ([2994990](https://github.com/metaneutrons/Vellum/commit/2994990dcdeb36156411dbba8fe900d2afdaba15))
* **i18n:** add device firmware channel label ([#121](https://github.com/metaneutrons/Vellum/issues/121)) ([39c026a](https://github.com/metaneutrons/Vellum/commit/39c026ac7cf777a5430bd22a0dc9ae85e10f76f8))

## [1.6.0](https://github.com/metaneutrons/Vellum/compare/v1.5.0...v1.6.0) (2026-07-17)


### Features

* add configurable booking QR codes ([#96](https://github.com/metaneutrons/Vellum/issues/96)) ([d91f2f4](https://github.com/metaneutrons/Vellum/commit/d91f2f49140d8250c258e97935c82f75e7b86353))
* complete i18n migration ([e44b57f](https://github.com/metaneutrons/Vellum/commit/e44b57f4c76ba57a2482f8450b092bfed3879584))

## [1.5.0](https://github.com/metaneutrons/Vellum/compare/v1.4.0...v1.5.0) (2026-07-15)


### Features

* **nav:** add Overview item and make the logo link to the dashboard ([#91](https://github.com/metaneutrons/Vellum/issues/91)) ([f1f3880](https://github.com/metaneutrons/Vellum/commit/f1f388060a8ab939e3b525d214ac430495de3301))


### Bug Fixes

* **firmware:** D1001 (ESP32-P4) boots past the battery gate; add P4 CI coverage ([#95](https://github.com/metaneutrons/Vellum/issues/95)) ([a40ab71](https://github.com/metaneutrons/Vellum/commit/a40ab7140a1169caff3c2fc866ba230e2a800b44))
* **flash:** correct chipFamily per model so ESP32-P4 (D1001) can flash ([9a146f5](https://github.com/metaneutrons/Vellum/commit/9a146f5514b8fda776af77faa15d9050a25ac3c2))
* **flash:** send correct chipFamily per model so ESP32-P4 (D1001) can flash ([2443fbd](https://github.com/metaneutrons/Vellum/commit/2443fbddcfbdba79bd0c0bda4634db4e21b85432))
* **provisioning:** show all serial ports so bridge-chip devices appear ([#92](https://github.com/metaneutrons/Vellum/issues/92)) ([9d32915](https://github.com/metaneutrons/Vellum/commit/9d329156dcd84f70ac331094f766e7ab6f0ee141))

## [1.4.0](https://github.com/metaneutrons/Vellum/compare/v1.3.0...v1.4.0) (2026-07-15)


### Features

* **dashboard:** distinguish device connectivity from approval status ([#89](https://github.com/metaneutrons/Vellum/issues/89)) ([0aa16ef](https://github.com/metaneutrons/Vellum/commit/0aa16efd5d876648a184ca4bf02cafcd18578fb6))

## [1.3.0](https://github.com/metaneutrons/Vellum/compare/v1.2.1...v1.3.0) (2026-07-15)


### Features

* show version, repo link and copyright in the footer ([#86](https://github.com/metaneutrons/Vellum/issues/86)) ([a1eb07d](https://github.com/metaneutrons/Vellum/commit/a1eb07d788b09bfd98f85ca098065ba64cd14de1))

## [1.2.1](https://github.com/metaneutrons/Vellum/compare/v1.2.0...v1.2.1) (2026-07-14)


### Bug Fixes

* **room-booking:** sort timeline events before column packing ([#79](https://github.com/metaneutrons/Vellum/issues/79)) ([2a619f1](https://github.com/metaneutrons/Vellum/commit/2a619f1a30ad09fb7123d4a40bb17902d6ff5e05))

## [1.2.0](https://github.com/metaneutrons/Vellum/compare/v1.1.2...v1.2.0) (2026-07-13)


### Features

* USB-serial WebUI provisioning — replace SoftAP (Phases 0-2) ([#76](https://github.com/metaneutrons/Vellum/issues/76)) ([ab29355](https://github.com/metaneutrons/Vellum/commit/ab29355e1e2addd2e3a0b0c8afe4175125f1dbb8))

## [1.1.2](https://github.com/metaneutrons/Vellum/compare/v1.1.1...v1.1.2) (2026-07-13)


### Bug Fixes

* paginate anny bookings ([#74](https://github.com/metaneutrons/Vellum/issues/74)) ([55e7357](https://github.com/metaneutrons/Vellum/commit/55e73573b385deb996f44df83234c1a7cf693ed7))

## [1.1.1](https://github.com/metaneutrons/Vellum/compare/v1.1.0...v1.1.1) (2026-07-13)


### Bug Fixes

* **anny:** skip recurring-series master bookings (room stuck BELEGT) ([#73](https://github.com/metaneutrons/Vellum/issues/73)) ([a256090](https://github.com/metaneutrons/Vellum/commit/a256090441d13c6c36f46be656e76c917f23036e))
* **firmware:** factory-reset combo, conditional OTA confirm, battery-0%, panel hangs (audit H[#3](https://github.com/metaneutrons/Vellum/issues/3) + 6) ([72d45f2](https://github.com/metaneutrons/Vellum/commit/72d45f224e721dc808e1db9607525322aecb256b))
* **firmware:** factory-reset combo, conditional OTA confirm, battery-0%, panel hangs (audit H[#3](https://github.com/metaneutrons/Vellum/issues/3),M[#9](https://github.com/metaneutrons/Vellum/issues/9)/10/11/12,L[#17](https://github.com/metaneutrons/Vellum/issues/17)/18) ([8afec23](https://github.com/metaneutrons/Vellum/commit/8afec23b0cc3877af09124493ceaea4cfb07f1b7))
* **ota,ical:** halt/canary gate uses target channel; iCal honors TZID + all-day (audit H[#2](https://github.com/metaneutrons/Vellum/issues/2), M[#8](https://github.com/metaneutrons/Vellum/issues/8)) ([7a8746a](https://github.com/metaneutrons/Vellum/commit/7a8746a5c7cb4b94bee7d04aea45730f72874579))
* **ota,ical:** halt/canary uses target channel; iCal TZID + all-day (audit H[#2](https://github.com/metaneutrons/Vellum/issues/2), M[#8](https://github.com/metaneutrons/Vellum/issues/8)) ([3848276](https://github.com/metaneutrons/Vellum/commit/3848276c1ed1ff9ee120fe319262d6ac498998bd))
* **ota:** make the OTA digest Secure-Boot-robust; wire optional SB signing ([cd4318e](https://github.com/metaneutrons/Vellum/commit/cd4318e065f704c5b830362b71353ad04d487a6d))
* **ota:** Secure-Boot-robust OTA digest (esptool image-info) + optional SB signing (off in dev) ([e4c5bf4](https://github.com/metaneutrons/Vellum/commit/e4c5bf4546614cd47731497fa2f644c0d43d0255))
* **safe-fetch:** close DNS-rebinding TOCTOU by pinning the resolved IP (path-to-100) ([#71](https://github.com/metaneutrons/Vellum/issues/71)) ([e7c602f](https://github.com/metaneutrons/Vellum/commit/e7c602fbb3a4f8c4bb90e71f63f64d200d09cd92))
* **security:** close device-token impersonation + SSRF + rate-limit bypass (audit H[#1](https://github.com/metaneutrons/Vellum/issues/1),M[#7](https://github.com/metaneutrons/Vellum/issues/7),L[#15](https://github.com/metaneutrons/Vellum/issues/15),L[#16](https://github.com/metaneutrons/Vellum/issues/16)) ([87b90ff](https://github.com/metaneutrons/Vellum/commit/87b90ff4ea440c5ea45cf7d05eac05e6acfacd82))
* **security:** device-token impersonation + SSRF + rate-limit (audit H[#1](https://github.com/metaneutrons/Vellum/issues/1), M[#7](https://github.com/metaneutrons/Vellum/issues/7), L[#15](https://github.com/metaneutrons/Vellum/issues/15), L[#16](https://github.com/metaneutrons/Vellum/issues/16)) ([d93bf03](https://github.com/metaneutrons/Vellum/commit/d93bf037f7fb0d0597359c3ab7c46c07df58b866))
* **test:** gcc -Werror=unused-value on UNITY_BEGIN comma expression ([#58](https://github.com/metaneutrons/Vellum/issues/58)) ([3b4d477](https://github.com/metaneutrons/Vellum/commit/3b4d477a4840d6afddfc7df6ed22ff31298a5e74))
* **tsconfig:** exclude firmware build output from type-check ([#67](https://github.com/metaneutrons/Vellum/issues/67)) ([f3c316d](https://github.com/metaneutrons/Vellum/commit/f3c316d65a90d83ecf0e1f97dc741895672a438d))

## [1.1.0](https://github.com/metaneutrons/Vellum/compare/v1.1.0-beta.4-962608a...v1.1.0) (2026-07-11)


### ⚠ BREAKING CHANGES

* **firmware:** firmware-d1001-v6/ is now superseded by firmware/

### Features

* add E1003 support (10.3" 16-grayscale, 1404x1872) ([fded87f](https://github.com/metaneutrons/Vellum/commit/fded87f488bc5189ef2c12641c89af09adeb246e))
* add reTerminal D1001 (ESP32-P4, 8" LCD) firmware + server JPEG support ([133cfe6](https://github.com/metaneutrons/Vellum/commit/133cfe638e070c10763795457fa0d98d4672fc49))
* admin dashboard (dark theme, Tailwind) ([1a62d73](https://github.com/metaneutrons/Vellum/commit/1a62d736d661cd3495a83c765849567bd0004d5d))
* **admin:** auto-poll settings in dashboard ([7ea9653](https://github.com/metaneutrons/Vellum/commit/7ea9653d269f87ca422fb317fd4bdb1e34a4fb4d))
* **admin:** test button for content instances ([9b34087](https://github.com/metaneutrons/Vellum/commit/9b34087c716466575c2db7f2704c3e5ada03e81f))
* **admin:** test button for data providers ([64fc26f](https://github.com/metaneutrons/Vellum/commit/64fc26fb9b8f86c71b6cd636cdcb74984468f583))
* **admin:** unified device dashboard with telemetry + firmware + preview ([1d959e3](https://github.com/metaneutrons/Vellum/commit/1d959e3102f7496ad96a08f1029b9a2da130a57a))
* anny provider — auto-select org + searchable room picker ([d51b9c7](https://github.com/metaneutrons/Vellum/commit/d51b9c7a1c704cc8c443bf2a5a1fb1f11faecd0d))
* anny.co calendar provider with searchable room picker ([481bd49](https://github.com/metaneutrons/Vellum/commit/481bd49d1c9872778eb7446bfad1b55881a3f48a))
* auto-delete telemetry older than 90 days (daily cleanup) ([4df96f3](https://github.com/metaneutrons/Vellum/commit/4df96f38018da211a36c3c6626fb77437f55df4c))
* auto-extract anny organization ID from JWT token ([c622a08](https://github.com/metaneutrons/Vellum/commit/c622a0811c848aa1944845a2a1235ccf57268b2a))
* **boot:** boot screen with Vellum logo + firmware version ([fe802ae](https://github.com/metaneutrons/Vellum/commit/fe802ae30b0a911078590709d76be48e73b103ae))
* branding assets + firmware signing public key ([ad81897](https://github.com/metaneutrons/Vellum/commit/ad81897a18c27e7dbc4c12bf965ad4798e48663e))
* **buttons:** configurable active level (HIGH for D1001, LOW for E-Paper) ([2509fdc](https://github.com/metaneutrons/Vellum/commit/2509fdc75545434b39771709bf562505dd008d92))
* **buttons:** green button triggers beep+refresh even while awake ([121cf7e](https://github.com/metaneutrons/Vellum/commit/121cf7e5d86d594dbe4939468bfe36f2d6063b9c))
* calendar provider plugin system ([d780af7](https://github.com/metaneutrons/Vellum/commit/d780af773d2281a7beb902fe8552e1b487fdc644))
* compact sidebar controls — flags, theme toggle, logout ([47d1fe0](https://github.com/metaneutrons/Vellum/commit/47d1fe0b8f28b295cb14922e34328bc34a3a10e5))
* configurable timeline shift interval (default 2h) ([8966224](https://github.com/metaneutrons/Vellum/commit/8966224eee60cf022e7a05767b4b31c1d85e1868))
* **content:** add door-sign renderer with visual WYSIWYG editor ([192f86e](https://github.com/metaneutrons/Vellum/commit/192f86e86cee46144cd7908a661dd184e600f4db))
* core library modules ([275a406](https://github.com/metaneutrons/Vellum/commit/275a406d624525f0313bc8cce0a70b49f31f41e0))
* **d1001-v6:** dark mode boot/status screens (white on black) ([e08af59](https://github.com/metaneutrons/Vellum/commit/e08af597793e791ec7a4c7921b2b8c44b7da2671))
* **d1001:** button monitor task (short=reboot, 5s=reboot, 10s=factory reset) ([f5c9e2f](https://github.com/metaneutrons/Vellum/commit/f5c9e2f6700476e8477ae006e1ef09d8e9978736))
* **d1001:** countdown timer on factory reset screen (5...4...3...2...1...0) ([fa52139](https://github.com/metaneutrons/Vellum/commit/fa5213996f0105dec4f640c80480874bf4761873))
* **d1001:** embedded RGB565 logo (pre-compiled, instant display) ([d69fbbc](https://github.com/metaneutrons/Vellum/commit/d69fbbc690807636d004f2bdf3b1b2f513a2516a))
* **d1001:** ESP-IDF v6.0 firmware — builds successfully! ([cb0ea43](https://github.com/metaneutrons/Vellum/commit/cb0ea4333fb20b291d618de32a11f1a4ca37e39c))
* **d1001:** extract BSP into own components for ESP-IDF v6.0 ([c8190d0](https://github.com/metaneutrons/Vellum/commit/c8190d00d7ce4b0a099f641ee47bcefc00680aa0))
* **d1001:** green button with hold detection ([2bd5cbc](https://github.com/metaneutrons/Vellum/commit/2bd5cbc1afd6d61ac733775bab8325779de7577b))
* **d1001:** interpret X-Sleep-Mode header for deep sleep vs poll ([3da18d6](https://github.com/metaneutrons/Vellum/commit/3da18d6856c23d4c90e0374ffd8d735f589476d1))
* **d1001:** large red countdown number on factory reset screen ([b5f84fb](https://github.com/metaneutrons/Vellum/commit/b5f84fb85a94dad45242040da8a41e5ec3de9805))
* **d1001:** send battery/power telemetry headers in render request ([cb6a39e](https://github.com/metaneutrons/Vellum/commit/cb6a39edc7b1890d4c3a8212eaf178636174fda2))
* **d1001:** server content on 8" LCD ([534b2cf](https://github.com/metaneutrons/Vellum/commit/534b2cf7a1f2077a6644b0b01f4abc1fa7f3a943))
* **d1001:** server content rendering on 8" LCD! 🎉 ([d9d24ac](https://github.com/metaneutrons/Vellum/commit/d9d24ace8ba43b4c6cda6bcf9180881220fce13e))
* **d1001:** short button press triggers immediate refresh/retry ([815de2f](https://github.com/metaneutrons/Vellum/commit/815de2f11f3391415f94a2f48a8f3a7cc01ab914))
* **d1001:** show 'Connecting to...' status on LCD (was no-op) ([df6363a](https://github.com/metaneutrons/Vellum/commit/df6363ab1f828b6793224aeb079fd62a7a1e2362))
* database schema with Drizzle ORM ([e6b4bf6](https://github.com/metaneutrons/Vellum/commit/e6b4bf6ffd8dc58092dc6d059c4bbca9abb16d44))
* device API endpoints ([154efc6](https://github.com/metaneutrons/Vellum/commit/154efc60377f460d414387c39892155777efaba4))
* device authentication with X25519 ECDH ([7d33acd](https://github.com/metaneutrons/Vellum/commit/7d33acdd37faab21b725fb27bbf9f49ce7e58daa))
* device telemetry ingestion ([5fc9228](https://github.com/metaneutrons/Vellum/commit/5fc92281f5e822bf41afc558ac6f93518a3e99a7))
* **devices:** battery time series chart with prediction ([2034ac1](https://github.com/metaneutrons/Vellum/commit/2034ac17fc40e9c424c5f05a36c306c8cc146ab7))
* **devices:** content name links directly to content editor ([cd49079](https://github.com/metaneutrons/Vellum/commit/cd490791668fbf68140643f828d8a784d5f83aa2))
* **devices:** inline content editor modal — no page navigation ([7bb9883](https://github.com/metaneutrons/Vellum/commit/7bb9883c9b978f7b7a19172920974cfac8e81273))
* display-agnostic theme rendering — snap colors to palette ([3013094](https://github.com/metaneutrons/Vellum/commit/3013094eb8081a232ca7c9aba5f3507bfde2c271))
* **display:** add orientation to display_caps schema ([dff76b2](https://github.com/metaneutrons/Vellum/commit/dff76b2ec9d4087a5e73eae5b881aa0beb763898))
* **display:** dark mode theme for LCD, light for E-Paper ([630464d](https://github.com/metaneutrons/Vellum/commit/630464d72508b80491c3f90fe5dc436f3f06bbf3))
* door-sign-multi renderer for shared offices ([e3cec5a](https://github.com/metaneutrons/Vellum/commit/e3cec5a0101a7a3741ba3bc9ed0b50ae823e9af8))
* **door-sign:** support all displays from registry ([632eb44](https://github.com/metaneutrons/Vellum/commit/632eb447bf5255098904a8a32f665c42a4c31b4f))
* **e1003:** IT8951 TCON communicating — SPI protocol needs tuning ([8e3fff8](https://github.com/metaneutrons/Vellum/commit/8e3fff814b4b996115e30b2bc73ba78c942c7d66))
* **e1003:** IT8951 TCON display driver working! ✅ ([d7c5e81](https://github.com/metaneutrons/Vellum/commit/d7c5e810b74694b9bdc2502cc5959bc900e3f5de))
* **e1003:** server content rendering on display! 🎉 ([b3bd17c](https://github.com/metaneutrons/Vellum/commit/b3bd17c724a8f0242fed9df1d32a75e44eb7b221))
* **e1003:** test pattern renders correctly — 16-gray working! 🎉 ([c5e00ef](https://github.com/metaneutrons/Vellum/commit/c5e00ef31ab3447fe86dda934ccebde411a0c310))
* **editor:** add X delete button directly on selected text box ([275f660](https://github.com/metaneutrons/Vellum/commit/275f6602402f157bf313f9d47c91d8e82c332cb6))
* ESP32-S3 firmware for reTerminal E-Series ([a91ad7e](https://github.com/metaneutrons/Vellum/commit/a91ad7e2eb498d5e93bb5412182158350337fb0d))
* **firmware:** add E1001 (GDEY075T7) and E1003 (ED103TC2) panel drivers ([2ac0004](https://github.com/metaneutrons/Vellum/commit/2ac00047628167e9ef90fb606f6f33afbc978eaf))
* **firmware:** configurable auto-poll for automatic OTA updates ([cb2964f](https://github.com/metaneutrons/Vellum/commit/cb2964f76a33ab8bcc7e00acf2c8eae30f6bee15))
* **firmware:** enforce validated HTTPS transport to the backend ([974dd23](https://github.com/metaneutrons/Vellum/commit/974dd2303d70115cebaa8d46e7ecf46a11381ca0))
* **firmware:** Improv WiFi Serial + interactive console ([529322c](https://github.com/metaneutrons/Vellum/commit/529322c68b99f22aa4913d16159a0c79e2ed3b0d))
* **firmware:** Makefile + CI merged binary for web flash ([ec06b0b](https://github.com/metaneutrons/Vellum/commit/ec06b0b8f0d31d8c3f51fc809b88ba2fd76157ea))
* **firmware:** migrate to ESP-IDF v6.0 ([d340df2](https://github.com/metaneutrons/Vellum/commit/d340df235cacef8d60c7d44aee90714031bc7a8f))
* **firmware:** OTA progress bar on fast displays, static text on slow ([569196d](https://github.com/metaneutrons/Vellum/commit/569196d97d6b078ae618dd21d600b084414a3c15))
* **firmware:** Phase 4 — buttons, retry, deep sleep ([ae07079](https://github.com/metaneutrons/Vellum/commit/ae0707964d9651ce9993a3e6b18591c611868525))
* **firmware:** pre-generated LVGL logos, L8 grayscale E1003, captive portal ([ad9cae2](https://github.com/metaneutrons/Vellum/commit/ad9cae2cca26e164803f0c5e3185bc5790df6011))
* **firmware:** real Vellum logo on init screen ([838dcc4](https://github.com/metaneutrons/Vellum/commit/838dcc4897361aab54b1ac38c2ac837645525ee8))
* **firmware:** Secure Boot v2 build profiles + KMS-backed OTA signing + runbook ([f305676](https://github.com/metaneutrons/Vellum/commit/f305676ca79872acbd3de7819b1376135f7d5d6e))
* **firmware:** Secure Boot v2 profiles + KMS-backed OTA signing + runbook (Phase 3b) ([ed55bf6](https://github.com/metaneutrons/Vellum/commit/ed55bf6d8f7820d7b0504772f7d494123818b980))
* **firmware:** single init screen — logo + QR + instructions ([8a2bb35](https://github.com/metaneutrons/Vellum/commit/8a2bb352f3e4bf7ac2613700a977fb9d857050e8))
* **firmware:** track esp_epaper component with E1001/E1003 drivers ([96576b3](https://github.com/metaneutrons/Vellum/commit/96576b3a339b38811ed3e94abe9a076e7851e268))
* **firmware:** UNIFIED BUILD for E1003 (S3) and D1001 (P4)! 🎉 ([b0bee37](https://github.com/metaneutrons/Vellum/commit/b0bee379e79e89f6ea5270ffdccff967a3fe9c85))
* **firmware:** unified codebase with D1001 LCD support ([6a12b70](https://github.com/metaneutrons/Vellum/commit/6a12b70d1fa9560cb4db303c9936348b06d5373e))
* **firmware:** wifi command + Improv accept optional server URL ([d4ead46](https://github.com/metaneutrons/Vellum/commit/d4ead46cc07433a46f1351f7ee341a097324f52d))
* **firmware:** working display with esp_epaper + LVGL ([e9497dd](https://github.com/metaneutrons/Vellum/commit/e9497dd710b22c13ffb49a260a42e6c175b60c38))
* **flash:** binary proxy + proper ESP Web Tools integration ([0497b0b](https://github.com/metaneutrons/Vellum/commit/0497b0b901bfc6f3f731306d362d131df2ac81da))
* i18n infrastructure with next-intl (EN/DE/FR/IT/ES) ([301d563](https://github.com/metaneutrons/Vellum/commit/301d5637bbed84f4a906b9e1ef4995d33e88e4e9))
* **i18n:** complete admin UI localization (all 5 languages) ([61db79c](https://github.com/metaneutrons/Vellum/commit/61db79cb4140eb44dcebde23aad63fd38b507db8))
* **i18n:** complete door-sign editor internationalization ([98697cb](https://github.com/metaneutrons/Vellum/commit/98697cbe40891b6e32dcb4923053d3413642d709))
* **i18n:** translate content type names per locale ([7c6d8c8](https://github.com/metaneutrons/Vellum/commit/7c6d8c89afc83db37e914ecb56e84692c25190ce))
* **kconfig:** add D1001 panel option + VELLUM_DISPLAY_IS_LCD flag ([28d7b3b](https://github.com/metaneutrons/Vellum/commit/28d7b3b55d868fb32fe834128d02758cdfab7ae7))
* manual language picker in sidebar + auto-detect from browser ([675e921](https://github.com/metaneutrons/Vellum/commit/675e9217ed787b79f02872e7d19a0225297ce705))
* midnight separator in calendar timeline ([373874a](https://github.com/metaneutrons/Vellum/commit/373874aa24253480e773cac820c3742798cd9bf8))
* migrate all components to i18n (next-intl) ([6f3e1b9](https://github.com/metaneutrons/Vellum/commit/6f3e1b9e0b2984015544bf97143e5acfc1ca54ba))
* **orientation:** full orientation support across all devices ([80a9e2e](https://github.com/metaneutrons/Vellum/commit/80a9e2eca3a786a15e3bda5b99b23a6d1729412a))
* **orientation:** server swaps dimensions, firmware rotates framebuffer ([87725b2](https://github.com/metaneutrons/Vellum/commit/87725b2f522cee8e9523c166f7907c0290de17e2))
* **ota:** multi-key Ed25519 trust store for zero-cutover key rotation ([faa3a52](https://github.com/metaneutrons/Vellum/commit/faa3a529fd29d75d5c302e8e8efbb40bfc60d3c0))
* **ota:** multi-key Ed25519 trust store for zero-cutover key rotation (Phase 3a) ([8baf2d1](https://github.com/metaneutrons/Vellum/commit/8baf2d149eefd48e7a1a2aca302b6d7830b0b48b))
* **ota:** Phase 1 — staged rollout, kill-switch & brick-loop guard ([c10cdf0](https://github.com/metaneutrons/Vellum/commit/c10cdf017ed9971db69c9a159c5ad018a6009630))
* **ota:** Phase 1 — staged rollout, kill-switch & brick-loop guard (server) ([f6de647](https://github.com/metaneutrons/Vellum/commit/f6de647bc69ee95e27326f9d6805677720796486))
* **ota:** Phase 1b — device reports OTA outcomes (activates brick-loop guard) ([38e8be4](https://github.com/metaneutrons/Vellum/commit/38e8be4c5d32bb0ea6f4fc0dfec0b61f3d72045d))
* **ota:** Phase 1b — device reports OTA outcomes (activates the brick-loop guard) ([27c0a20](https://github.com/metaneutrons/Vellum/commit/27c0a203cd5674d7d3e597b6cc5ab5d9c6c45aa7))
* **ota:** Phase 1c — rollout dashboard (operate the kill-switch & canary) ([0214c17](https://github.com/metaneutrons/Vellum/commit/0214c17bbefa5d379b7628cb54da6d0de475d0d1))
* **ota:** Phase 1c — rollout dashboard (operate the kill-switch & canary) ([0cc365c](https://github.com/metaneutrons/Vellum/commit/0cc365c3c5a33cc83a34b0efea1a4059b5f58167))
* **ota:** refuse unsanctioned firmware downgrades (defense-in-depth) ([9587682](https://github.com/metaneutrons/Vellum/commit/9587682311db3d461f73085740d4dd197ca2dcca))
* **ota:** refuse unsanctioned firmware downgrades (Phase 2b) ([e80110b](https://github.com/metaneutrons/Vellum/commit/e80110bb4fa1795bc772819459f93b2ccf06bf3a))
* overlapping events side-by-side (Outlook-style) + 5px minimum ([68a07fd](https://github.com/metaneutrons/Vellum/commit/68a07fd6992667aeff59e2326fda51d4b8e0bf2b))
* per-content locale picker for multilingual display installations ([72c01d8](https://github.com/metaneutrons/Vellum/commit/72c01d84603debad5da3bcb48b0ced6dce1fc676))
* pixel-perfect rendering pipeline ([c31e862](https://github.com/metaneutrons/Vellum/commit/c31e862a2b3bfe38282d49ca0303667e23ee5a2f))
* plugin content renderer system ([000e1f9](https://github.com/metaneutrons/Vellum/commit/000e1f96d2e6412b3ef55bd253b571bc3e375ec5))
* refresh profiles with schedule rules + OTA resolver ([e906dc1](https://github.com/metaneutrons/Vellum/commit/e906dc1704b9536ee19c8152a133e924e89ccb2a))
* **renderer:** add 'stacked' layout for room-booking ([2e61da0](https://github.com/metaneutrons/Vellum/commit/2e61da06a7f6be4783d468711887c78296ae4540))
* **renderer:** configurable date format in room-booking ([bf7ff3f](https://github.com/metaneutrons/Vellum/commit/bf7ff3f3040c8de6fec01e83885deb7f52e9d12d))
* **renderer:** scale room-booking layout to display size + anti-aliasing ([2b6587c](https://github.com/metaneutrons/Vellum/commit/2b6587cf54564327df7d60e51002779b6198578c))
* **resilience:** global + login error boundaries for DB failures ([ef21696](https://github.com/metaneutrons/Vellum/commit/ef216961670b6f785c4622bf84eb93fe7ab97f1c))
* **server:** baseline security headers + document XFF trust assumption ([273f2f8](https://github.com/metaneutrons/Vellum/commit/273f2f8dcb01aec72a72401e0b3f25633177d8d4))
* shared UI component library ([6bb4344](https://github.com/metaneutrons/Vellum/commit/6bb43446a224fa16522497752488995802f6fcd4))
* **simulator:** add D1001, fix display specs, support JPEG ([459213d](https://github.com/metaneutrons/Vellum/commit/459213d7a9f32937496b97bc0671a3af1553c600))
* **simulator:** add orientation toggle (portrait/landscape) ([6ea13c7](https://github.com/metaneutrons/Vellum/commit/6ea13c70ec9f69de0dc1cec6998a09f645bcfd22))
* **sleep:** add mode (poll/sleep) to schedule rules ([9663fda](https://github.com/metaneutrons/Vellum/commit/9663fda5c5be6c03d7a1896e1084245fc73a2e75))
* structured logging for anny provider ([27675ef](https://github.com/metaneutrons/Vellum/commit/27675ef5bb859ccc7721508cccf3d036799b2614))
* telemetry on every device API call (hello, config, render, report) ([60246db](https://github.com/metaneutrons/Vellum/commit/60246db672fbecc7b10927bc5c239e4423319706))
* **ui:** date format dropdown in room-booking editor ([40d9814](https://github.com/metaneutrons/Vellum/commit/40d98145636e175ee24114bfe3687ec54559bea4))
* **ui:** LocalePicker component with country flags + full names ([9bb1591](https://github.com/metaneutrons/Vellum/commit/9bb1591c4087de3b2d8f889b7d4b06b8f16bd2cc))
* **ui:** orientation dropdown per device in device table ([720f81d](https://github.com/metaneutrons/Vellum/commit/720f81d08b78d4f8aa6669d8b8bb038ccce9b91a))
* **ui:** resilient error boundary for DB connection failures ([e8274c2](https://github.com/metaneutrons/Vellum/commit/e8274c264ba1321a3671c7cf5ff97f6cba25c6a4))
* **ui:** TimezonePicker component with flags + city names ([f4571d4](https://github.com/metaneutrons/Vellum/commit/f4571d4316ed922ff951a172ca2a7d1cf213d89c))
* web-based E-Paper device simulator (dev only) ([baec3e1](https://github.com/metaneutrons/Vellum/commit/baec3e1a2d3d0a8dba1024eba07c063660f4ee29))
* **web:** Aurora app shell — translucent sidebar + real icons ([063d5f7](https://github.com/metaneutrons/Vellum/commit/063d5f750fb159d999b428213f8995abf4c5ddef))
* **web:** Aurora design system foundation + Apple-style login ([1523627](https://github.com/metaneutrons/Vellum/commit/1523627b26309c57bc9aab4eb01b99967ff4642c))
* **web:** complete Aurora migration — modals, editors & remove .legacy-skin ([f04dc27](https://github.com/metaneutrons/Vellum/commit/f04dc270009e3cef35021b3248c76a06a9b067c0))
* **web:** complete Aurora migration (screens + modals; remove .legacy-skin) ([23912b3](https://github.com/metaneutrons/Vellum/commit/23912b32cb4170bd89bdf8276f112c65da848d85))
* **web:** database resilience layer with disconnect overlay ([0aedc2e](https://github.com/metaneutrons/Vellum/commit/0aedc2ec06d0af699fc9fe54e44c0ccff01de889))
* **web:** migrate providers, profiles, content, themes & firmware screens to Aurora ([424fc92](https://github.com/metaneutrons/Vellum/commit/424fc92d8d82ed0533c426ded7c818ef44294c35))
* **web:** migrate the Devices screen to Aurora (per-page strangler) ([6040581](https://github.com/metaneutrons/Vellum/commit/604058111a50b945d5cb3343c339017ec60b355f))
* **web:** real-time admin Overview dashboard at /admin ([ea3c83c](https://github.com/metaneutrons/Vellum/commit/ea3c83c5ffef85ab49173a37ee2a2c919d9c887b))
* **web:** real-time admin Overview dashboard at /admin ([944da84](https://github.com/metaneutrons/Vellum/commit/944da843661a0f4f649d22c64e563936888e336a))
* word-wrap event subject text when space allows ([a2ba31d](https://github.com/metaneutrons/Vellum/commit/a2ba31d22d56958acb937864e06fa9d87c1758b6))


### Bug Fixes

* accurate event block heights + configurable event color ([0e10bdd](https://github.com/metaneutrons/Vellum/commit/0e10bdd0dc6d308f3645d7a6ee60d126f9186365))
* add .gitignore for D1001 v6.0, remove build artifacts ([6a68d05](https://github.com/metaneutrons/Vellum/commit/6a68d0502cdafab7f7f08b01b67a8837bb14a6a5))
* add orientation_override to Device interface ([e3c8f9d](https://github.com/metaneutrons/Vellum/commit/e3c8f9d151ac05051c4f95abaf859bd7ddbcfc1c))
* **admin:** device card text sizes + dark mode contrast ([2137086](https://github.com/metaneutrons/Vellum/commit/2137086cbbdb72ce48b07672440882ccb13124ce))
* **admin:** device card UX polish + fix preview thumbnail ([1dd68c3](https://github.com/metaneutrons/Vellum/commit/1dd68c3379587b993a46d10ff4c793ba19c94400))
* **admin:** firmware pin version as dropdown instead of free text ([4f3b8a4](https://github.com/metaneutrons/Vellum/commit/4f3b8a4cb5eb6091923dbedd4b6650f178b60b7f))
* **admin:** improve contrast in device cards — darken muted grays ([9273c3f](https://github.com/metaneutrons/Vellum/commit/9273c3fbf9dc2b8e01b576c033644b4896d08fee))
* **admin:** language picker as compact flag dropdown ([b96af58](https://github.com/metaneutrons/Vellum/commit/b96af587d9a75acec7119f118bd91175febb406d))
* **admin:** preview modal closes on click anywhere or Escape ([7e45ee2](https://github.com/metaneutrons/Vellum/commit/7e45ee27a1a765089dd394b6c3aa2d63071f7a18))
* **admin:** provider test uses native auth — no extra dependencies ([db0bea9](https://github.com/metaneutrons/Vellum/commit/db0bea95776474fd1776dd45bb1659555373f24c))
* **admin:** replace warning box with inline ⚠️ indicator per row ([b89a223](https://github.com/metaneutrons/Vellum/commit/b89a22390b4349139bab13a1bb827727357ccf65))
* **admin:** telemetry timestamps treated as UTC ([22fbbcb](https://github.com/metaneutrons/Vellum/commit/22fbbcb6102edae4f66b358ab1c4210e98105f41))
* **admin:** use release tag as unique key in firmware version list ([36581e0](https://github.com/metaneutrons/Vellum/commit/36581e053dd06e060a5d7da0b08fe82aeb8c921e))
* **admin:** wrap re-export as async fn in 'use server' file ([abb5c44](https://github.com/metaneutrons/Vellum/commit/abb5c44b74bf1cbeedbd4e4e73d0871a91c01b90))
* always draw event block, skip only text if too small ([2789a6f](https://github.com/metaneutrons/Vellum/commit/2789a6fb374b7a0ba9c2f3a1bcbbbb8a8cd2be5a))
* anny provider — organizationId back in credentials ([9e08437](https://github.com/metaneutrons/Vellum/commit/9e08437beeb32281108fa07edc6ab9af8f49678c))
* **anny:** correct API filter params and attribute names ([6602b4b](https://github.com/metaneutrons/Vellum/commit/6602b4b2e18fec098ef5d1d6474dee373f0bc490))
* **api:** handle timeout in resource-properties route ([b19e4d7](https://github.com/metaneutrons/Vellum/commit/b19e4d754ca9c8c0018c9c434b4622e5e6853d2a))
* **ci:** add contents:write permission to firmware workflow ([513f577](https://github.com/metaneutrons/Vellum/commit/513f577bc6c2c4a40dac05e0063255a0c38eedfe))
* **ci:** firmware workflow — proper release asset upload + manifest ([67cdb97](https://github.com/metaneutrons/Vellum/commit/67cdb97ff5e2d0ed922d501d10a39cbc732dd701))
* **ci:** fix Ed25519 signing — avoid process substitution in CI ([03df03a](https://github.com/metaneutrons/Vellum/commit/03df03afd24410837ee9eafbabb897e83007242c))
* **ci:** make beta release git tag valid (drop '+' from the ref) ([b6eaefd](https://github.com/metaneutrons/Vellum/commit/b6eaefd02a51584bb7e80b27a11ac05a304f6ffc))
* **ci:** POSIX-safe version sanitization in firmware build ([2aebb2a](https://github.com/metaneutrons/Vellum/commit/2aebb2a2c328b41e5709a0b299e8e2d833086722))
* **ci:** single rolling firmware-beta tag instead of per-commit releases ([c8e403d](https://github.com/metaneutrons/Vellum/commit/c8e403db3d36172090b072dc4b413f713a89ffc5))
* **ci:** valid beta release git tag (drop '+' from ref) ([0de92de](https://github.com/metaneutrons/Vellum/commit/0de92defd1fd0d826655e2010dd3e15fdc619aaa))
* **d1001-v6:** display working! Direct LVGL + DPI framebuffers ([27b2af8](https://github.com/metaneutrons/Vellum/commit/27b2af8cd6b04013cf6be73f7931eef20f1a2f2d))
* **d1001-v6:** larger status text (48px) ([cd36ff8](https://github.com/metaneutrons/Vellum/commit/cd36ff81f700fe8235ed49dddbacf0e17a5058e0))
* **d1001-v6:** restore Vellum logo on all status screens ([65a9aee](https://github.com/metaneutrons/Vellum/commit/65a9aeed6020eafee5f45b21030f550351eff76c))
* **d1001-v6:** set ESP32P4_REV_MIN_100 for chip rev v1.3 ([0badc3b](https://github.com/metaneutrons/Vellum/commit/0badc3b3833a4de0a8ee23a1d1bee51442afafc5))
* **d1001-v6:** use 192.168.18.1 (reachable from D1001 WiFi subnet) ([fb21c4b](https://github.com/metaneutrons/Vellum/commit/fb21c4b987433e193bc8dfa71d353280020c2e49))
* **d1001-v6:** use lvgl_port_add_disp_dsi for MIPI-DSI panel ([23240f4](https://github.com/metaneutrons/Vellum/commit/23240f41d3540fa2d644cd48d57a3dbd86f755ef))
* **d1001:** 'Release now for reboot!' text ([a5a9d5e](https://github.com/metaneutrons/Vellum/commit/a5a9d5e2e499c4d4387b6da18e6fa4919ff0495e))
* **d1001:** 50px min gap in portrait, larger WiFi SSID font (32px) ([69abb38](https://github.com/metaneutrons/Vellum/commit/69abb38d8aae6ab2b907dcfd7067f212e85e55e5))
* **d1001:** 80px gap between elements, hint text 32px ([d3260df](https://github.com/metaneutrons/Vellum/commit/d3260df77036886512f2878b490d7990e9165cde))
* **d1001:** add LVGL handler task for continuous LCD rendering ([e7f2ad1](https://github.com/metaneutrons/Vellum/commit/e7f2ad1739745a42188b027eafd784959ddb53e2))
* **d1001:** add Vellum logo to WiFi setup screen ([8dd968c](https://github.com/metaneutrons/Vellum/commit/8dd968c3874e438dcdc11027bc636b5fc173042d))
* **d1001:** board init before display, LVGL DPI framebuffer init ([6b9c8b0](https://github.com/metaneutrons/Vellum/commit/6b9c8b00a07c91afd7922621a943831254f034a1))
* **d1001:** button is active HIGH (not LOW), fix polarity everywhere ([a622979](https://github.com/metaneutrons/Vellum/commit/a622979796c3ecaf3093e7e4d32efc5ba02501da))
* **d1001:** call lvgl_refresh on boot screen (clears both framebuffers) ([8061251](https://github.com/metaneutrons/Vellum/commit/8061251983bdc52853b8efc03accf82de67f0c87))
* **d1001:** clear both framebuffers on screen change (no ghost content) ([475b67e](https://github.com/metaneutrons/Vellum/commit/475b67e28f9a57e7f3c422457c811f5ba2326353))
* **d1001:** display-first init, battery telemetry, wake source ([6f7a94a](https://github.com/metaneutrons/Vellum/commit/6f7a94ab28de0bbcfab3b2e4d6bccaf39b0b6b82))
* **d1001:** error/countdown text in white (THEME_FG) ([121b925](https://github.com/metaneutrons/Vellum/commit/121b9253392840e2ce05efd9482d29ab7ad7655f))
* **d1001:** ignore button press during boot to prevent reset loop ([99a1eff](https://github.com/metaneutrons/Vellum/commit/99a1eff4ef76d37c88c93e3d8e98ca1fc42a4c85))
* **d1001:** increase spacing between logo and QR code ([7cbb06e](https://github.com/metaneutrons/Vellum/commit/7cbb06e7ec2a773523482fc3f4d7e78350359ad1))
* **d1001:** increase WDT timeout to 60s (SDIO init can take 30s+) ([f401ef7](https://github.com/metaneutrons/Vellum/commit/f401ef7fefd32669fb8e2d23258a83fa77abb5ca))
* **d1001:** keep esp_restart on error (clean state), 30s max retry ([6db2c6c](https://github.com/metaneutrons/Vellum/commit/6db2c6c9cba7dd85b9913b00104b6460b438b676))
* **d1001:** lightweight countdown (no framebuffer clear, just label update) ([bea7cc9](https://github.com/metaneutrons/Vellum/commit/bea7cc99edb3db3251161c1304eea56ead7ab0dc))
* **d1001:** match standalone LVGL init (tick_inc in handler task, no esp_timer) ([cb866d3](https://github.com/metaneutrons/Vellum/commit/cb866d3dd7aeaa9fe48192676bc4630b50aaf837))
* **d1001:** max 30s retry delay, center error screen, 48px error text ([15841ce](https://github.com/metaneutrons/Vellum/commit/15841ce8a558bcd9fe0a5f5e16336eeb5af6f8b0))
* **d1001:** move logo up (reduce top padding to 30px) ([c5ebde0](https://github.com/metaneutrons/Vellum/commit/c5ebde071e89a9efe2e7de7150bda4a2a1f755ad))
* **d1001:** no deep sleep, delay+restart instead ([27a0eeb](https://github.com/metaneutrons/Vellum/commit/27a0eeb54ea772acf84311153e41351c5dde52a1))
* **d1001:** no reboot on error - retry in loop (always-on display) ([c2d27e8](https://github.com/metaneutrons/Vellum/commit/c2d27e880356316253a7743c9647ee0067b1ade8))
* **d1001:** remove lv_refr_now (causes WDT), increase WDT to 10s ([2a1b962](https://github.com/metaneutrons/Vellum/commit/2a1b962f7ea8198549b2bf1aa8dfb8132a8cac11))
* **d1001:** render logo as canvas (same approach as QR code) ([d7bb949](https://github.com/metaneutrons/Vellum/commit/d7bb949c406390897a563561b1eeba59ebb0dd22))
* **d1001:** scale countdown number 2x (96px effective) ([e32c6a3](https://github.com/metaneutrons/Vellum/commit/e32c6a3c043ed4ce67f1e13449d8ebec81b891ac))
* **d1001:** set main task stack to 8KB (MIPI-DSI init needs deep call stack) ([097f4b6](https://github.com/metaneutrons/Vellum/commit/097f4b62cb72faebbb0a1edafba9b5ea19ca8229))
* **d1001:** short press does nothing, only 5s+ triggers reboot/reset ([ddc1258](https://github.com/metaneutrons/Vellum/commit/ddc12584e0ce84765bfe8fa0aac2d53c3914e7c2))
* **d1001:** split delay into 1s chunks to prevent watchdog trigger ([74e8255](https://github.com/metaneutrons/Vellum/commit/74e8255705e94cc8fe0b009f06d3a7fdb6e50230))
* **d1001:** start button task immediately after display init ([7b3b923](https://github.com/metaneutrons/Vellum/commit/7b3b9232e95903eb5508026f5820fade83606019))
* **d1001:** use 7-color palette for full-color theme rendering ([2dd060b](https://github.com/metaneutrons/Vellum/commit/2dd060b3715bfd6a7ce64cace0f81dd68d48366f))
* **d1001:** use FULL render mode to eliminate ghost artifacts ([0377506](https://github.com/metaneutrons/Vellum/commit/03775060f12542ea9d85bd8d0d63b62d53b775cd))
* **d1001:** use text 'Vellum' instead of bitmap logo on LCD ([1b37ea7](https://github.com/metaneutrons/Vellum/commit/1b37ea701809710d2d5bb83200caa65319cf67cb))
* **db, firmware:** configure pg pool connection timeout and integrate esp-idf component manager for pca9535 and jd9365 drivers ([be6ea6f](https://github.com/metaneutrons/Vellum/commit/be6ea6f714c0d32f77a4b7d086270548833d3b79))
* **dev:** allow 10.10.10.10 origin so dev resources aren't 403'd ([87edad0](https://github.com/metaneutrons/Vellum/commit/87edad0c1579c82b1707f3b4a3481adf2fcc5ccc))
* **dev:** allow 10.10.10.10 origin so dev resources aren't 403'd ([f713ffb](https://github.com/metaneutrons/Vellum/commit/f713ffbe91416a75e0e6ce74c0052621891fe35a))
* **display:** invert QR code in dark mode (white on black) ([7339ea3](https://github.com/metaneutrons/Vellum/commit/7339ea3f28bf2e4b70d814fd02cb2c880c26052a))
* **display:** logo always at top (consistent position across all screens) ([3855eca](https://github.com/metaneutrons/Vellum/commit/3855ecabeb7903e7d3a68c752d891fd16dbe0d46))
* **display:** QR code fills canvas correctly (use static size var) ([953915d](https://github.com/metaneutrons/Vellum/commit/953915d9fb76421d170256c30200387703c786b8))
* **display:** use PANEL_FAST_REFRESH for transient screens ([3ec7518](https://github.com/metaneutrons/Vellum/commit/3ec7518c963dcc9ded92ba32ac08daa4696627b8))
* **door-sign:** fall back to occupied layout when freeTextBoxes is empty ([ccf2d0e](https://github.com/metaneutrons/Vellum/commit/ccf2d0e00a96d48a26bc3465a4b80a8803f56ab3))
* **door-sign:** paginate resource-properties + add manual custom properties UI ([d211542](https://github.com/metaneutrons/Vellum/commit/d2115426025703d555557aff7edc2f2d7930cc35))
* **door-sign:** resolve all audit findings — enterprise grade ([9058bca](https://github.com/metaneutrons/Vellum/commit/9058bca7fd8c0dec706946b316066b7f4a672858))
* **door-sign:** resolve final audit findings ([bbb1fe0](https://github.com/metaneutrons/Vellum/commit/bbb1fe0bfeab3c4146013f0803732e2267b517ea))
* **e1003:** beep immediately on button wake, only on cold boot otherwise ([fb24c5e](https://github.com/metaneutrons/Vellum/commit/fb24c5e9cb384b4ae630c631beb13f34cc1ba771))
* **e1003:** don't disable GPIO21 after battery read — shared with IT8951 ([4780c5f](https://github.com/metaneutrons/Vellum/commit/4780c5f25500caa0ba68cea83d0e6c962cf12531))
* **e1003:** EXT1 wake with RTC_PERIPH powered, factory reset on button hold ([77e63ec](https://github.com/metaneutrons/Vellum/commit/77e63ec6c616a089d07e0c2f1282723e5a965f87))
* **e1003:** increase HTTP buffer to 2MB, BUSY timeout to 30s ([1d1ee86](https://github.com/metaneutrons/Vellum/commit/1d1ee8685a2a9e03dc094aca87d9ceecb8f260d4))
* **e1003:** IT8951 TCON fully initialized — manual CS control ([df41ad1](https://github.com/metaneutrons/Vellum/commit/df41ad1de175e1123e5a14555516a916ed606351))
* **e1003:** restore working sdkconfig (esp_hosted + GPIO_SLP_PULL=n required) ([3c47b00](https://github.com/metaneutrons/Vellum/commit/3c47b00c2774afcf4aff94982c1a1bf6594477f1))
* **editor:** fix delete button + template chip interaction ([323d967](https://github.com/metaneutrons/Vellum/commit/323d9673d8cdc10d9ae20dae07cceaf517db16f6))
* event blocks extend ±1px to fully cover grid lines at boundaries ([1039e3d](https://github.com/metaneutrons/Vellum/commit/1039e3d718db76bf7039d38d961dbe0fb1b9306f))
* events align to hour grid lines + dynamic font size ([5036731](https://github.com/metaneutrons/Vellum/commit/503673120a82245b7a32793c536ac0e9775f49d5))
* extend event block +2px bottom only to cover end grid line ([369086d](https://github.com/metaneutrons/Vellum/commit/369086d84fdfa956c559d20ba721a1a875f3e1bc))
* **firmware:** add missing ED103TC2 controller for E1003 panel ([c41b0c4](https://github.com/metaneutrons/Vellum/commit/c41b0c4ae35d56a164622334fea01bf8e64f13db))
* **firmware:** add PSA_KEY_USAGE_EXPORT flag to X25519 key generation ([50ad3a4](https://github.com/metaneutrons/Vellum/commit/50ad3a424238fd08a95beb2c86c78138057a0d11))
* **firmware:** add X-Display-Model header to render request ([cd42dab](https://github.com/metaneutrons/Vellum/commit/cd42dab8f8a4a68d3d63dcdfe96d82f9f93046b1))
* **firmware:** adjust logo Y position and text spacing ([11d9569](https://github.com/metaneutrons/Vellum/commit/11d95694f235e4ccddd2a2888784b9ab112b1a76))
* **firmware:** boot screen + beep on every wakeup (wrong wake-cause API) ([c22fde3](https://github.com/metaneutrons/Vellum/commit/c22fde302a81ca701a6fd5ad4c6d95c92df6da27))
* **firmware:** center logo and QR in respective screen halves ([7de594d](https://github.com/metaneutrons/Vellum/commit/7de594d30886ad510a95c28fe7d389832c4b9af8))
* **firmware:** close memory-safety and input-validation gaps ([f015e01](https://github.com/metaneutrons/Vellum/commit/f015e01d6a59d4d8a81da353ee1cbf80a9a17996))
* **firmware:** D1001 display rendering and SoftAP on ESP32-P4 ([65f9739](https://github.com/metaneutrons/Vellum/commit/65f9739120f4bfbe3afcafc48cb9a6633eca0d28))
* **firmware:** don't poke the D1001 Wi-Fi-reset GPIO on every render ([b778f00](https://github.com/metaneutrons/Vellum/commit/b778f00138c210dbdee954d90d02e428fad80238))
* **firmware:** don't reconfigure the D1001 Wi-Fi-reset GPIO every render ([962608a](https://github.com/metaneutrons/Vellum/commit/962608a10258fbda16bd6fad925eca7f680f288f))
* **firmware:** draw logo as 1-bit bitmap on canvas (PSRAM) ([5d9a49c](https://github.com/metaneutrons/Vellum/commit/5d9a49cc4450d66971e104d1311f1239de91efe6))
* **firmware:** E1003 battery reads 0% — settle divider 200ms not 10ms ([2c13cc8](https://github.com/metaneutrons/Vellum/commit/2c13cc86020011ecc3101bc212157bd8774ebb93))
* **firmware:** E1003 battery reads 0% — settle the divider 200ms, not 10ms ([2654ea4](https://github.com/metaneutrons/Vellum/commit/2654ea49b113d499bd9cd2833c3b3aab0ade29ee))
* **firmware:** enlarge OTA app partitions 1.92MB -&gt; 3MB ([b9fa0b0](https://github.com/metaneutrons/Vellum/commit/b9fa0b054af09b919d6900686c0658019d44a7a7))
* **firmware:** increase HTTP response limit to 512KB ([e7629bf](https://github.com/metaneutrons/Vellum/commit/e7629bf2e79b5bb0b43ed16545e4e4f4665a7910))
* **firmware:** inverted logo alpha + centered/bigger text ([ce12790](https://github.com/metaneutrons/Vellum/commit/ce1279057c47c7ba7d92e3b371cfea52a663d066))
* **firmware:** make the OTA trust chain real — verify before boot + rollback ([19abff8](https://github.com/metaneutrons/Vellum/commit/19abff8c5b0d10b1905af0a852223f4cfa65bad3))
* **firmware:** no buzzer beep on timer wake (only power-on/button) ([fd8ee5b](https://github.com/metaneutrons/Vellum/commit/fd8ee5b1071b1e23131036e8f699052a16779fd2))
* **firmware:** OTA screen — no progress bar on slow E-Paper ([26b998d](https://github.com/metaneutrons/Vellum/commit/26b998d17f3d6a37c711b223c56962e6388e0f32))
* **firmware:** poll every 15min instead of 60s ([6496dc8](https://github.com/metaneutrons/Vellum/commit/6496dc869d34a2da16ff4fc757229415ce884915))
* **firmware:** proper logo conversion (A1 format) + bigger text ([2dcc0a3](https://github.com/metaneutrons/Vellum/commit/2dcc0a3fb7c1cc367624bbec86286549b62f5c29))
* **firmware:** put the IT8951 (E1003) panel to sleep before deep sleep ([09159a2](https://github.com/metaneutrons/Vellum/commit/09159a2be26ddaeca6b69be0b554a3ee3960aebc))
* **firmware:** read wake cause with the singular API so wakes classify right ([465f1fc](https://github.com/metaneutrons/Vellum/commit/465f1fcca5d10a3da684899b1e6992de6233f3ec))
* **firmware:** remove connecting screen, bigger error text (48pt) ([3ca5355](https://github.com/metaneutrons/Vellum/commit/3ca5355d6fc3d1f61924035376a12adcd9848831))
* **firmware:** send display capabilities in hello request ([0409659](https://github.com/metaneutrons/Vellum/commit/04096594d7fb6a8cd7031f439f12a425c41759ce))
* **firmware:** show error screen on server errors, not OTA screen ([39f3fb4](https://github.com/metaneutrons/Vellum/commit/39f3fb4c2919532be838461e76d1da762359570d))
* **firmware:** use png2lvgl for proper logo conversion ([d856e7e](https://github.com/metaneutrons/Vellum/commit/d856e7e0b7165de6fdc55e0f6cff95470bb4d22b))
* **flash:** add empty sw.js to suppress 404 ([29261ab](https://github.com/metaneutrons/Vellum/commit/29261abcb8d1343f336fc786a7370b1359db88bf))
* **flash:** bundle full ESP Web Tools distribution ([de0765a](https://github.com/metaneutrons/Vellum/commit/de0765a93840af92b9d44db4d91c4d67045b16ca))
* grid lines drawn BEHIND events — events always on top ([cb47252](https://github.com/metaneutrons/Vellum/commit/cb4725266924ef18c6698f19f4ec54d72b50ce6d))
* grid lines drawn ON TOP of events for crisp boundaries ([098c0c4](https://github.com/metaneutrons/Vellum/commit/098c0c401541fe2891f6122b17fc8861b4ac3227))
* grid lines only drawn AFTER events — always on top ([23b5e92](https://github.com/metaneutrons/Vellum/commit/23b5e928a3d42930a472619ac1ccee2c09a5b6ad))
* hour grid uses timestamp arithmetic — fixes midnight crossover ([186d060](https://github.com/metaneutrons/Vellum/commit/186d0609a6e2c60d1b9123e34f8d73071ddbf080))
* **i18n:** Datenschutzrichtlinie → Datenschutz ([0dcd4a7](https://github.com/metaneutrons/Vellum/commit/0dcd4a75c474ffd81a27ff8c174992cd7b65ad79))
* **i18n:** localize 'Reserved' and 'Booked by' in room policy ([42e5f22](https://github.com/metaneutrons/Vellum/commit/42e5f22a44868205252ec0b1aa9da4e06b9a3a9e))
* **i18n:** localize error boundary (all 5 languages) ([0476a56](https://github.com/metaneutrons/Vellum/commit/0476a56b9d1df533ed7cfe7ad900195267f5f416))
* **i18n:** localize renderOffline text, fix renderer name ([3d5d482](https://github.com/metaneutrons/Vellum/commit/3d5d482a63c06d5a09ca40344afff47b353915ad))
* midnight separator only shown when hours follow after 0:00 ([dce63ff](https://github.com/metaneutrons/Vellum/commit/dce63ff6226320111fdc5ec70927f6d68b875c53))
* move ROOM_POLICIES to client-safe module ([cdaa9f6](https://github.com/metaneutrons/Vellum/commit/cdaa9f6b60e3674cee59d8023d65b80380d8e12b))
* **ota:** align the CI release path with on-device verification ([83ec2e5](https://github.com/metaneutrons/Vellum/commit/83ec2e54b5732c4d6a0e8e13ffc7ffb18e9e4dd4))
* **ota:** fail closed on signature verification and require https images ([583cf57](https://github.com/metaneutrons/Vellum/commit/583cf5705fe18e084d66e351b8c3fadac4502926))
* **ota:** Phase 0 hardening — live correctness + bricking bugs ([0e6cc6c](https://github.com/metaneutrons/Vellum/commit/0e6cc6c42517769099dfe82c2657ee9904b826af))
* **ota:** Phase 0 hardening — live correctness + bricking bugs ([9759dd7](https://github.com/metaneutrons/Vellum/commit/9759dd711d29830686c9f9b551810369ea7acc7e))
* pack color render output to 4-bit native format ([b33ae1f](https://github.com/metaneutrons/Vellum/commit/b33ae1f37378b63932f775258e3440b1fadf07e1))
* **preview:** full-size modal also uses device-specific MAC ([b62c243](https://github.com/metaneutrons/Vellum/commit/b62c24317b15cbe4575401f3b2483ad0fe350a10))
* **preview:** render at device-specific resolution ([3bcf9c9](https://github.com/metaneutrons/Vellum/commit/3bcf9c900dcc734f17de16f036a5ddbba9979602))
* **preview:** use device quantize mode for accurate preview output ([edd0de2](https://github.com/metaneutrons/Vellum/commit/edd0de2c58bd2d48768390a584ee83a9f1f23fe8))
* **preview:** use device-specific MAC for accurate preview ([b488ebc](https://github.com/metaneutrons/Vellum/commit/b488ebc9c78a676bcf46ca7524040fa5aa37c0c0))
* reduce header height 80→75px, re-center elements ([ecf91f1](https://github.com/metaneutrons/Vellum/commit/ecf91f1e1780c660a2932980cb10726117de82c7))
* **renderer:** enable anti-aliasing for all displays except color e-paper ([70a241e](https://github.com/metaneutrons/Vellum/commit/70a241e0b68f091699af94ae7b148c135e81d970))
* **renderer:** increase top padding between header and time grid ([a5c450a](https://github.com/metaneutrons/Vellum/commit/a5c450a311a410be7ce666d2a7583722b91c2793))
* **renderer:** lowercase 'aktualisiert' + 'Uhr' suffix for German ([29ad7b3](https://github.com/metaneutrons/Vellum/commit/29ad7b3dc5dd78b4803a739a11ef58b957352e7c))
* **renderer:** scale all hardcoded pixel values in room-booking ([40f2110](https://github.com/metaneutrons/Vellum/commit/40f2110b30503a6f5ee262df04abb00667da0d42))
* **renderer:** scale based on shorter dimension for portrait support ([598d114](https://github.com/metaneutrons/Vellum/commit/598d114230fb4f3782cd8015121f5311a5c04696))
* **renderer:** scale grid line spacing, offsets, and thickness ([fc4daf3](https://github.com/metaneutrons/Vellum/commit/fc4daf30c9a431a54d3233516774c2a56f3413d9))
* **renderer:** use locale-correct date format (Sonntag, 3. Mai 2026) ([9509bfb](https://github.com/metaneutrons/Vellum/commit/9509bfb222fe45cbc7d17fe066d3e8ded7672dff))
* **renderer:** use PPPP locale-aware date format ([df947f7](https://github.com/metaneutrons/Vellum/commit/df947f7248b8165dac1177c6f745a9170dfa72dd))
* resolve all remaining audit findings ([483ce1f](https://github.com/metaneutrons/Vellum/commit/483ce1fd13dc8be447cec99c74cf73b2bd2e8436))
* resolve Edge Runtime warnings in instrumentation ([41354f3](https://github.com/metaneutrons/Vellum/commit/41354f34073ea9f5731ca60d9a22ee647663df89))
* **security:** authenticate admin surface, sign sessions, guard SSRF ([9de2b97](https://github.com/metaneutrons/Vellum/commit/9de2b97bdec2b198039be187b88dbce89e572c9a))
* shift timeline 3px more down ([0784bfd](https://github.com/metaneutrons/Vellum/commit/0784bfd42104aa8fb8c12650b18ebc6c5fd0199c))
* shift timeline 8px down to avoid clipping top hour label ([1b367a6](https://github.com/metaneutrons/Vellum/commit/1b367a6e411c3d3f4549126740645a3e73c1eb88))
* show 'No Server' instead of 'Unauthorized' on connection failure ([55e58ae](https://github.com/metaneutrons/Vellum/commit/55e58ae665b1c06b3d62413b280761b26823ae8b))
* stable calendar rendering for E-Paper displays ([12a37fa](https://github.com/metaneutrons/Vellum/commit/12a37faac99cfd382fcff18a90f1a1aef812df09))
* timeline +1px down ([6dacf3c](https://github.com/metaneutrons/Vellum/commit/6dacf3c3fb0a238c2944b57ca13ba84e0085672c))
* timeline rendering + wider event fetch window ([81b792c](https://github.com/metaneutrons/Vellum/commit/81b792c2428874eaf24a9c7d7c90e6da428add96))
* **ui:** default content locale from UI language ([22a9b18](https://github.com/metaneutrons/Vellum/commit/22a9b184275f51d2cb17699c585f0cd8b03caba1))
* **ui:** TimezonePicker with all IANA timezones + search ([499a6a6](https://github.com/metaneutrons/Vellum/commit/499a6a60170695efe9be2b63b063cfbeb5c6f286))
* update lastSeen on every telemetry log, not just hello ([7f10789](https://github.com/metaneutrons/Vellum/commit/7f107895d86462f0a62a1d567f72e85004661846))
* **web:** clear lint errors in PR-touched files ([28bd982](https://github.com/metaneutrons/Vellum/commit/28bd982cf863dd6fda8b579a78a9516a530a5419))
* **web:** green the lint job, add DB indexes, drop telemetry off render path ([d4af902](https://github.com/metaneutrons/Vellum/commit/d4af902ddc8bd8badb344287b1755bbaaf6026a2))
* **wifi:** use esp_wifi_get_mac for correct MAC on P4 (via esp_hosted) ([504d84f](https://github.com/metaneutrons/Vellum/commit/504d84ffc1afac4e430e2d763b97e6e7a7aa7203))


### Performance Improvements

* cache preview images for 60s (stale-while-revalidate 5min) ([54be37e](https://github.com/metaneutrons/Vellum/commit/54be37e1d301edf7dc8f0387cf0407da066698a7))
* **d1001-v6:** pre-render logo to RGB565 buffer, use lv_image ([f86c1cd](https://github.com/metaneutrons/Vellum/commit/f86c1cd45d6773ddb4306cd7807ed474a53c04fb))
* **d1001:** pre-render logo buffer once, no per-frame pixel loop ([f989a95](https://github.com/metaneutrons/Vellum/commit/f989a95835d05e120b977b43f7a84f14e36a04ac))
* **firmware:** ETag conditional requests + permanent manifest cache ([350f045](https://github.com/metaneutrons/Vellum/commit/350f0452a6a6d0873e899d2c4d1a24288e00c5cb))
* **firmware:** flash at 921600 baud (2x faster) ([b766580](https://github.com/metaneutrons/Vellum/commit/b7665808a3badc2a027ceafa4d52b5335dbadfa5))
* **firmware:** persist ETag + last screen in NVS ([a92a8af](https://github.com/metaneutrons/Vellum/commit/a92a8afd5363226e8b15745935816398ce6a4bb9))
* skip unnecessary display refreshes ([c1f85da](https://github.com/metaneutrons/Vellum/commit/c1f85da1f9ba86eb664d51123a7f99058498eda6))
* timeline shifts every 4 hours instead of every hour ([dc55122](https://github.com/metaneutrons/Vellum/commit/dc5512228bb399e7198591adfb7b0899d8734e91))


### Miscellaneous Chores

* reset release-please baseline to 1.1.0 ([733aa24](https://github.com/metaneutrons/Vellum/commit/733aa24fc6c07952e9064d308769a44058948226))


### Code Refactoring

* **firmware:** unify D1001 and E-series into single codebase ([b7c31b0](https://github.com/metaneutrons/Vellum/commit/b7c31b07635b7c1a845d2c3775eed18efe4bb0f9))
