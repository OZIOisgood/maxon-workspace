# Changelog

This file was generated using [@jscutlery/semver](https://github.com/jscutlery/semver).

## [0.24.1](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.24.0...0.24.1) (2025-08-18)


### 🧰 Refactors

* update Dockerfiles to copy Prisma clients from custom output locations ([02144e7](https://gitlab.com/maxon-studios/maxon-workspace/commit/02144e717b876989ae9d9b513e747a75f2cc7079))

## [0.24.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.23.0...0.24.0) (2025-08-18)


### 🦋 Features

* refactor database service structure and update Prisma client paths for alpha API ([0f92504](https://gitlab.com/maxon-studios/maxon-workspace/commit/0f92504d087f669642c1d968c153c0791d372ac6))

## [0.23.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.22.1...0.23.0) (2025-08-14)


### 🦋 Features

* implement OnModuleDestroy lifecycle hook in PrismaService for proper disconnection ([5ce26c6](https://gitlab.com/maxon-studios/maxon-workspace/commit/5ce26c609d821fd80987e59f497d10a83bdc6ca3))

## [0.22.1](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.22.0...0.22.1) (2025-08-14)


### 🧰 Refactors

* remove assets configuration from webpack files for alpha and beta APIs ([8937e7c](https://gitlab.com/maxon-studios/maxon-workspace/commit/8937e7c07cebc3566e4fca2846c9eba95a0d856e))

## [0.22.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.21.0...0.22.0) (2025-08-14)


### 🦋 Features

* add beta API prisma schema path and update build dependencies for alpha and beta apps ([75f8650](https://gitlab.com/maxon-studios/maxon-workspace/commit/75f8650857974ec6983e283fe5018f9d59a55624))

## [0.21.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.20.0...0.21.0) (2025-08-14)


### 🦋 Features

* add beta API and app configurations, including Cloud Run services and domain mappings ([1381e68](https://gitlab.com/maxon-studios/maxon-workspace/commit/1381e68d643689dbc6123f1ca5770e19178dd6e5))
* add beta-api application with Dockerfile, configuration files, and initial setup ([a3b59ee](https://gitlab.com/maxon-studios/maxon-workspace/commit/a3b59ee5f37f974959ccade177dc965909b6b89f))

## [0.20.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.19.3...0.20.0) (2025-08-14)


### 🦋 Features

* initialize beta-app with environment configurations and basic structure ([e80a534](https://gitlab.com/maxon-studios/maxon-workspace/commit/e80a534da729d80ce0d24e076fc23ec9ba22117c))

## [0.19.3](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.19.2...0.19.3) (2025-08-14)


### 🧰 Refactors

* remove N8N service configuration and related files ([884b6c6](https://gitlab.com/maxon-studios/maxon-workspace/commit/884b6c6d66c2e0722800260b1a9db99e147f74f8))

## [0.19.2](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.19.1...0.19.2) (2025-08-13)


### 🪲 Bug Fixes

* remove startup probe from N8N service configuration ([0dbe0a8](https://gitlab.com/maxon-studios/maxon-workspace/commit/0dbe0a88e75bd7fbcbf74b651290b0d115368e93))

## [0.19.1](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.19.0...0.19.1) (2025-08-13)


### 🪲 Bug Fixes

* adjust N8N service configuration by reordering startup probe and adding timeout for migrations ([c8880c8](https://gitlab.com/maxon-studios/maxon-workspace/commit/c8880c83cfebbed69d9c54d9928f4de8a97a519d))

## [0.19.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.18.0...0.19.0) (2025-08-13)


### 🦋 Features

* update N8N service configuration with environment variables and adjust default port ([948dc38](https://gitlab.com/maxon-studios/maxon-workspace/commit/948dc3886bdd76d1924863bc22f1d1c886d1ff41))

## [0.18.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.17.1...0.18.0) (2025-07-31)


### 🦋 Features

* [#7](https://gitlab.com/maxon-studios/maxon-workspace/issues/7) - update N8N database configuration variables for improved clarity and structure ([fbb8063](https://gitlab.com/maxon-studios/maxon-workspace/commit/fbb806339ad7c38be70ba797ddca7163180e0c46))

## [0.17.1](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.17.0...0.17.1) (2025-07-31)


### 🪲 Bug Fixes

* [#7](https://gitlab.com/maxon-studios/maxon-workspace/issues/7) - remove unnecessary N8N port environment variable and container port configuration; add startup timeout for migrations ([9a324f0](https://gitlab.com/maxon-studios/maxon-workspace/commit/9a324f0c0cefeed5f1871bf9b30b99324decf745))

## [0.17.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.16.4...0.17.0) (2025-07-31)


### 🦋 Features

* [#7](https://gitlab.com/maxon-studios/maxon-workspace/issues/7) - add application paths for N8N and Alpha services in .gitlab-ci.yml ([09cbe61](https://gitlab.com/maxon-studios/maxon-workspace/commit/09cbe61c7e54d146c69b69b196c7121df16e2ecf))
* [#7](https://gitlab.com/maxon-studios/maxon-workspace/issues/7) - add N8N service configuration and deployment setup ([a057188](https://gitlab.com/maxon-studios/maxon-workspace/commit/a05718803db079b8835fb12924dd7e0a10f2a6bc))
* add script to generate random key in package.json ([b02ae49](https://gitlab.com/maxon-studios/maxon-workspace/commit/b02ae49332ad1a4395aa24a71a96abbd76efc05b))

## [0.16.4](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.16.3...0.16.4) (2025-07-28)


### 🧰 Refactors

* [#5](https://gitlab.com/maxon-studios/maxon-workspace/issues/5) - update variable names for consistency in .gitlab-ci.yml ([2566f97](https://gitlab.com/maxon-studios/maxon-workspace/commit/2566f978c2c6101cae9c6b0d568dd83e975319d0))

## [0.16.3](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.16.2...0.16.3) (2025-07-28)


### 🪲 Bug Fixes

* [#5](https://gitlab.com/maxon-studios/maxon-workspace/issues/5) - correct variable name for ALPHA API image in variables.tf ([ae6fe33](https://gitlab.com/maxon-studios/maxon-workspace/commit/ae6fe33bf1a14c287fcb0df5b6c58c9344421938))
* [#6](https://gitlab.com/maxon-studios/maxon-workspace/issues/6) - update default artifact expiration for all jobs in .gitlab-ci.yml ([8bdf04f](https://gitlab.com/maxon-studios/maxon-workspace/commit/8bdf04f7372ba8ee4303f62a34a07256f3d0118c))

## [0.16.2](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.16.1...0.16.2) (2025-07-28)


### 🧰 Refactors

* [#5](https://gitlab.com/maxon-studios/maxon-workspace/issues/5) - update Dockerfile comments for clarity on file copying from workspace root ([b0433f0](https://gitlab.com/maxon-studios/maxon-workspace/commit/b0433f0897b86464ad012e70a99605b2dc3dd881))

## [0.16.1](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.16.0...0.16.1) (2025-07-28)


### 🧰 Refactors

* [#5](https://gitlab.com/maxon-studios/maxon-workspace/issues/5) - reorganize imports in app.config.ts for better clarity ([3a5bcfd](https://gitlab.com/maxon-studios/maxon-workspace/commit/3a5bcfdf4f25d248ef5c1ac0227382036a7b0270))

## [0.16.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.15.0...0.16.0) (2025-07-28)


### 🦋 Features

* [#4](https://gitlab.com/maxon-studios/maxon-workspace/issues/4) - remove unused Telegram app dependencies from package.json and pnpm-lock.yaml ([8069260](https://gitlab.com/maxon-studios/maxon-workspace/commit/8069260232cc38c4665bd8be2867dd3c5726b528))
* **alpha:** [#5](https://gitlab.com/maxon-studios/maxon-workspace/issues/5) -initialize alpha-api and alpha-app with Docker, Prisma, and NestJS setup ([2eb85ab](https://gitlab.com/maxon-studios/maxon-workspace/commit/2eb85ab3361638e94c33ab6c2945e9b1cc90be23))

## [0.15.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.14.1...0.15.0) (2025-07-27)


### 🦋 Features

* add user settings feature with profile update functionality and UI components ([214ffc8](https://gitlab.com/maxon-studios/maxon-workspace/commit/214ffc8be9f7bf348238994f623eb1eef41fcd8a))
* enhance avatar handling by configuring request size limits and updating profile data structure ([1504cbe](https://gitlab.com/maxon-studios/maxon-workspace/commit/1504cbec0d872c4041ded97b18184e07bfbc86b2))
* enhance avatar upload process with loading indicators and image resizing functionality ([3a95bac](https://gitlab.com/maxon-studios/maxon-workspace/commit/3a95bac3941e5f7dccacf15b2bf5ac23a7f59076))
* improve form handling by removing loading state disabling for input fields and adding reactive state management ([a74c33b](https://gitlab.com/maxon-studios/maxon-workspace/commit/a74c33b4756b56ba24a38f0754c1cc7635332aaf))
* update user avatar handling by migrating from URL to base64 format and enhancing profile settings UI ([5842f94](https://gitlab.com/maxon-studios/maxon-workspace/commit/5842f948a8bc63de1047c0c4e05159d311012b56))

## [0.14.1](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.14.0...0.14.1) (2025-07-25)


### 🪲 Bug Fixes

* update Terraform variables in GitLab CI configuration for zap-mini-app build ([b8a943a](https://gitlab.com/maxon-studios/maxon-workspace/commit/b8a943a8fe4a8a7d0f15307a0e5a3ed06a377339))

## [0.14.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.13.1...0.14.0) (2025-07-25)


### 🦋 Features

* add JWT secret for ZAP API authentication and update related configurations ([435aba9](https://gitlab.com/maxon-studios/maxon-workspace/commit/435aba93e4b03feae4f8d793355960cf6e210a72))
* change button style from raised to flat for login and registration forms ([e3b6cbe](https://gitlab.com/maxon-studios/maxon-workspace/commit/e3b6cbe1505db928df6fbc9c2502806aad29c47e))
* enhance authentication flow with loading indicators and error handling in login and registration components ([d14375e](https://gitlab.com/maxon-studios/maxon-workspace/commit/d14375eeaeb6c66958a74c90e63331d4b7b23aae))

## [0.13.1](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.13.0...0.13.1) (2025-07-25)


### 🪲 Bug Fixes

* bump prisma version ([143a588](https://gitlab.com/maxon-studios/maxon-workspace/commit/143a588bcd8e62359d56daab90b68a773b129cd7))

## [0.13.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.12.0...0.13.0) (2025-07-25)


### 🦋 Features

* add add-post-button component and integrate into home layout ([713d0ec](https://gitlab.com/maxon-studios/maxon-workspace/commit/713d0ecc3b250cf3f9f941b211d204e9b97d4dfb))
* add post bottom sheet component and integrate animations ([880c08c](https://gitlab.com/maxon-studios/maxon-workspace/commit/880c08ca592ce963e551fef2cb30a41b4e5754f4))
* add post reactions feature with like and dislike functionality, update related models and services ([0fedfa9](https://gitlab.com/maxon-studios/maxon-workspace/commit/0fedfa9ff2fe72eedda790e9c9240bd736c9060b))
* add Posts module with controller and service, update tsconfig and paths ([c647f45](https://gitlab.com/maxon-studios/maxon-workspace/commit/c647f45ee5fc1be71af87e741cea360c74c82ab6))
* implement create post functionality with form validation in post bottom sheet ([d1b97a4](https://gitlab.com/maxon-studios/maxon-workspace/commit/d1b97a43f099007efa851ca31cc9df81d29068b8))
* implement environment configuration injection and update services to use environment variables ([08223a5](https://gitlab.com/maxon-studios/maxon-workspace/commit/08223a52cbd708b3f1710f39d7f0f369bf7a27d5))
* implement login and registration components with forms, validation, and routing ([d056c68](https://gitlab.com/maxon-studios/maxon-workspace/commit/d056c68d753e03a7b579794476ae8d0771ed3b0f))
* implement users and posts tables, add Prisma service, and create Posts module with CRUD operations ([9f72186](https://gitlab.com/maxon-studios/maxon-workspace/commit/9f72186a04452f27f35e0768a549d2283aaf1310))
* update tsconfig.base.json to include new path mappings and disable strict property initialization ([a13395e](https://gitlab.com/maxon-studios/maxon-workspace/commit/a13395e6a1426777db193479144832521a62dc5c))


### 🧰 Refactors

* add alpha/web subdirectory ([bc7a192](https://gitlab.com/maxon-studios/maxon-workspace/commit/bc7a19242a4bb93e790d45ba0b997b64feb65000))
* remove recommendations and tracks modules, controllers, and services for cleanup ([3494f6d](https://gitlab.com/maxon-studios/maxon-workspace/commit/3494f6d3fa84f2165421ed2ded3105b5496e1ca7))
* remove Track model and associated migration files ([b417869](https://gitlab.com/maxon-studios/maxon-workspace/commit/b417869ed68698d02462eee0669404981574fe13))
* update .gitignore to include new generated files and add VSCode settings ([b894811](https://gitlab.com/maxon-studios/maxon-workspace/commit/b8948116a4f66180a0165c1a3e91956ee30887e1))
* update component selectors and project names to use alpha-web prefix ([1eeb33a](https://gitlab.com/maxon-studios/maxon-workspace/commit/1eeb33ae9250e79cb8b0eb0d9ed1cd97e9b0f8d9))
* update import paths in configuration files for web modules ([0b4cfe1](https://gitlab.com/maxon-studios/maxon-workspace/commit/0b4cfe1477161385eda584ca8b8ff56f608cc9a6))
* update import paths to use the new alpha/web structure ([12730de](https://gitlab.com/maxon-studios/maxon-workspace/commit/12730de6aadc6a46ae5ab28a4fed3410adc07859))
* update project tags to use alpha-web prefix across multiple project.json files ([fb13835](https://gitlab.com/maxon-studios/maxon-workspace/commit/fb138350db67d28e6aeb35eec90274bd86435500))
* update TODO comment in PrismaService to indicate shared library replacement ([017f633](https://gitlab.com/maxon-studios/maxon-workspace/commit/017f633e606d6a3f4aa7f2fdb50ac586948d111d))

## [0.12.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.11.0...0.12.0) (2025-07-12)


### 🦋 Features

* Add footer component with styling and integrate into shell layout ([44d137b](https://gitlab.com/maxon-studios/maxon-workspace/commit/44d137b3f21fd50a1d38be6b1fb3f12db8886a04))
* add progress bar component and integrate into shell layout ([567bb7f](https://gitlab.com/maxon-studios/maxon-workspace/commit/567bb7fdbcaf8cb753c3c004f5271627417d5fb0))
* create post-card component and integrate with post-list component ([230c528](https://gitlab.com/maxon-studios/maxon-workspace/commit/230c52828f29af1f460137ef5f0a9065798c0026))
* Enhance post actions with Like, Dislike, and Share buttons ([d9a9f16](https://gitlab.com/maxon-studios/maxon-workspace/commit/d9a9f1634353cd884fc75decf842f6205293589c))
* Enhance post-card component with improved styling and reaction handling ([501a5cc](https://gitlab.com/maxon-studios/maxon-workspace/commit/501a5cc22e5de108d41476c07153909bc03b0b96))
* implement progress bar component and integrate with loading state management ([ea05eb6](https://gitlab.com/maxon-studios/maxon-workspace/commit/ea05eb611fb82c3870db474e20599e58129d53b0))
* Implement zap-navbar component with toolbar and action buttons ([f594c2a](https://gitlab.com/maxon-studios/maxon-workspace/commit/f594c2a436646b6a778ab738adbb1616d777a556))
* refactor home component to use PostListComponent and integrate PostsStore for fetching posts ([7009fe2](https://gitlab.com/maxon-studios/maxon-workspace/commit/7009fe27df6e21dfdf564d1c709b35e618a02ab3))
* Refactor zap-mini-app structure and add zap-home library with initial components ([76489d6](https://gitlab.com/maxon-studios/maxon-workspace/commit/76489d65d46ccad111e3627852cb77aeab6430db))
* Refactor zap-navbar and zap-home components for improved layout and styling ([1597715](https://gitlab.com/maxon-studios/maxon-workspace/commit/159771593d0d8c4a6fbb1e2a217b82732d8f470d))
* Remove tgInitDataInterceptor as it is no longer needed ([19ce333](https://gitlab.com/maxon-studios/maxon-workspace/commit/19ce333521f452e4f24a0e75841b68f3d818923c))
* simplify post list component by removing nullability from posts input and optimizing template structure ([fa2eb89](https://gitlab.com/maxon-studios/maxon-workspace/commit/fa2eb89c43985bb6bae7c7dea1f87129588a55ae))
* Update navbar component with new icon and title, and adjust styling ([fb5fa3e](https://gitlab.com/maxon-studios/maxon-workspace/commit/fb5fa3e9669f7f7a16d4583b0c9a0b69ee1f3fdb))
* update project names to include 'alpha' prefix for consistency ([b271b9a](https://gitlab.com/maxon-studios/maxon-workspace/commit/b271b9aa668b03e8b6d41082d736eeb199e9791e))
* Update zap-navbar component to include menu functionality and improve structure ([f9b4c6c](https://gitlab.com/maxon-studios/maxon-workspace/commit/f9b4c6c9e455eb5a18cfb819d0b0326152c36ac2))


### 🪲 Bug Fixes

* change progress bar position to absolute and adjust pointer events for better interaction ([9c290d5](https://gitlab.com/maxon-studios/maxon-workspace/commit/9c290d595ee0b45ff9445d9780b211952eacc023))


### 🧰 Refactors

* migrate zap-mini-app to use alpha libraries ([54bb0d2](https://gitlab.com/maxon-studios/maxon-workspace/commit/54bb0d2828729ba832e65439f3f12af35d02d4cb))

## [0.11.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.10.0...0.11.0) (2025-05-16)


### 🦋 Features

* Add DeezerTrack model and integrate with ZapTrack service for fetching track details ([aec1de6](https://gitlab.com/maxon-studios/maxon-workspace/commit/aec1de66a96e6c178395743198232cae74329a99))
* Add disableHostCheck option to development configuration and move Post interface definition ([359a26d](https://gitlab.com/maxon-studios/maxon-workspace/commit/359a26d33a602684e2334d807387ab3980e5e8b4))
* Add Recommendations module and service with endpoint for fetching recommended tracks ([f0ef732](https://gitlab.com/maxon-studios/maxon-workspace/commit/f0ef7328bd3d8038b5b9e284d16523f9cc6cba39))
* Add tgInitDataInterceptor for handling Telegram initialization data ([75c3b4c](https://gitlab.com/maxon-studios/maxon-workspace/commit/75c3b4c4a46855b7028eba9e362819aa1e185894))

## [0.10.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.9.0...0.10.0) (2025-05-15)


### 🦋 Features

* Implement Track model and related services for Deezer integration ([ea5054b](https://gitlab.com/maxon-studios/maxon-workspace/commit/ea5054ba00c04b40ba044a10be1eb52a4932fe58))


### 🧰 Refactors

* Remove unused migration files and the Post model from schema.prisma ([bfe50bb](https://gitlab.com/maxon-studios/maxon-workspace/commit/bfe50bb525c6c96b5520a6629a5e246c82770512))

## [0.9.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.8.5...0.9.0) (2025-05-07)


### 🦋 Features

* Add ZAP_DB_URL environment variable and corresponding Terraform variable for ZAP API ([7f8f51a](https://gitlab.com/maxon-studios/maxon-workspace/commit/7f8f51a2e3b0cf4dcf49e9650ddc2cd5eef44b59))

## [0.8.5](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.8.4...0.8.5) (2025-05-07)


### 🪲 Bug Fixes

* Copy Prisma schema and migration files in production stage of Dockerfile ([fdabe90](https://gitlab.com/maxon-studios/maxon-workspace/commit/fdabe90c884f02a2f7de9fb5f8927761cb8740d1))

## [0.8.4](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.8.3...0.8.4) (2025-05-06)


### 🪲 Bug Fixes

* Ensure Prisma client generation occurs after source code is copied in Dockerfile ([d5ce5ce](https://gitlab.com/maxon-studios/maxon-workspace/commit/d5ce5cec1afe07a7e0767b849b79cc4b84f18e41))

## [0.8.3](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.8.2...0.8.3) (2025-05-06)


### 🪲 Bug Fixes

* Specify schema path for Prisma client generation in Dockerfile ([a2e861d](https://gitlab.com/maxon-studios/maxon-workspace/commit/a2e861d634789f07f4317d924a7d6f4366a5fe90))

## [0.8.2](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.8.1...0.8.2) (2025-05-06)


### 🪲 Bug Fixes

* Move Prisma client generation step to the correct position in Dockerfile ([8b2fd6b](https://gitlab.com/maxon-studios/maxon-workspace/commit/8b2fd6b04bf0b4ee2fe30ed5ba96a5f5b55eb4cc))

## [0.8.1](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.8.0...0.8.1) (2025-05-06)


### 🪲 Bug Fixes

* Update prisma migration command and add client generation step ([d71206e](https://gitlab.com/maxon-studios/maxon-workspace/commit/d71206e2c6807bf26b5110eef32cf4213bc9fb54))

## [0.8.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.7.0...0.8.0) (2025-05-06)


### 🦋 Features

* Refactor API service and controller to integrate Prisma for post management ([ac42f14](https://gitlab.com/maxon-studios/maxon-workspace/commit/ac42f1420587def0c9d6ea58ecfebe0f1267c807))


### 🪲 Bug Fixes

* Set default port for zap-api and add port configuration for development in zap-mini-app ([9184114](https://gitlab.com/maxon-studios/maxon-workspace/commit/9184114f7650c99ec70ef394e556bfb1e9b9818a))

## [0.7.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.6.2...0.7.0) (2025-05-05)


### 🦋 Features

* Enable CORS for all origins ([17d15b8](https://gitlab.com/maxon-studios/maxon-workspace/commit/17d15b8f4749d2ef58b09114a17c0254747f46c5))

## [0.6.2](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.6.1...0.6.2) (2025-05-05)


### 🧰 Refactors

* Update Dockerfiles for zap-api and zap-mini-app to include build stages ([c551074](https://gitlab.com/maxon-studios/maxon-workspace/commit/c551074ee7a86e36aa573890214440a5c3532635))

## [0.6.1](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.6.0...0.6.1) (2025-05-05)


### 🧰 Refactors

* Remove development stage from Dockerfiles for zap-api and zap-mini-app ([8571e4f](https://gitlab.com/maxon-studios/maxon-workspace/commit/8571e4fd65f88e2f804b6d557c44338a8575e7f6))
* Remove Dockerfile and README-DOCKER.md as part of project cleanup ([26dcec4](https://gitlab.com/maxon-studios/maxon-workspace/commit/26dcec47032bde39edaed5277f686191150d5082))
* Remove Tiltfile as part of project cleanup ([fb6d4d4](https://gitlab.com/maxon-studios/maxon-workspace/commit/fb6d4d4dbd0c5b15584b9864c52ad2812b370bc2))
* Remove unused runtime configuration files from zap-mini-app ([bc1f11a](https://gitlab.com/maxon-studios/maxon-workspace/commit/bc1f11abc41a04cb9ca2c1c88b3c2ba3f9745cae))
* Remove zap-api and zap-mini-app services from docker-compose.yml ([4015615](https://gitlab.com/maxon-studios/maxon-workspace/commit/4015615b2c1a470b2e9bf7ef3fe38a1ed7cdbcbf))
* Replace RuntimeConfigService with EnvService and update environment handling ([6a0f1f0](https://gitlab.com/maxon-studios/maxon-workspace/commit/6a0f1f05acb98224430f355bfc7846206de4f41a))
* Simplify Dockerfile for zap-mini-app by removing unused scripts and dependencies ([056f8bb](https://gitlab.com/maxon-studios/maxon-workspace/commit/056f8bba9a87b6e1a6216a731016f56255552b05))

## [0.6.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.5.7...0.6.0) (2025-05-05)


### 🦋 Features

* Implement runtime configuration and entrypoint script for zap-mini-app ([ce3fbbf](https://gitlab.com/maxon-studios/maxon-workspace/commit/ce3fbbfb57483dbd54f6f3d0931dc991110d1bc3))
* Refactor app component to use Angular signals and integrate HTTP client for API calls ([dcb4992](https://gitlab.com/maxon-studios/maxon-workspace/commit/dcb49926af44b3a0f5ea7b4fb9dd79143b30e16d))


### 🧰 Refactors

* Update Dockerfile for zap-mini-app to streamline development stage and set entrypoint ([de0fdf3](https://gitlab.com/maxon-studios/maxon-workspace/commit/de0fdf3e9625aa385a4211b88db0c73182bf541b))

## [0.5.7](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.5.6...0.5.7) (2025-05-02)


### 🧰 Refactors

* correct server block comment in Nginx configuration ([785f14f](https://gitlab.com/maxon-studios/maxon-workspace/commit/785f14f355857a2f502075def7a254ef6d9dd7fb))

## [0.5.6](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.5.5...0.5.6) (2025-04-30)


### 🪲 Bug Fixes

* update Nginx configuration to listen on port 8080 ([d7a2253](https://gitlab.com/maxon-studios/maxon-workspace/commit/d7a2253c0a3a7a9614726c2e0d822d9c7f7fc023))


### 🧰 Refactors

* replace hardcoded port with environment variable for Nginx configuration ([9c0ca2a](https://gitlab.com/maxon-studios/maxon-workspace/commit/9c0ca2a4f56c24e1263351bbccb0fe3def82981a))

## [0.5.5](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.5.4...0.5.5) (2025-04-30)


### 🧰 Refactors

* align variable formatting in GitLab CI/CD configuration ([f311aa7](https://gitlab.com/maxon-studios/maxon-workspace/commit/f311aa7a4c240726299bc05e9b3d96f2e5a73294))

## [0.5.4](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.5.3...0.5.4) (2025-04-30)


### 🧰 Refactors

* remove unused test job and associated variables from CI/CD configuration ([55fd395](https://gitlab.com/maxon-studios/maxon-workspace/commit/55fd395dbe5012c5af438386115d7fc2c3ff5d73))

## [0.5.3](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.5.2...0.5.3) (2025-04-30)


### 🧰 Refactors

* add test job with Terraform variables for infrastructure production stage ([b2fce5e](https://gitlab.com/maxon-studios/maxon-workspace/commit/b2fce5e4ba194ad99fdb9de529e0a12ac8506931))
* update job names for zap-api and zap-mini-app build containers ([126569a](https://gitlab.com/maxon-studios/maxon-workspace/commit/126569ac05eed1c822f13ee16cd00e367734102d))

## [0.5.2](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.5.1...0.5.2) (2025-04-30)


### 🧰 Refactors

* rename IAM policy resources for clarity and consistency ([7da5a2f](https://gitlab.com/maxon-studios/maxon-workspace/commit/7da5a2f78e70f814f53eded0e24bc6b6ec3e3644))
* simplify GitLab CI/CD configuration and enhance variable handling ([529e7c5](https://gitlab.com/maxon-studios/maxon-workspace/commit/529e7c59e45d0f348ccb03ad1397f969665374d0))
* streamline GitLab CI/CD configuration and enhance variable management ([84371d1](https://gitlab.com/maxon-studios/maxon-workspace/commit/84371d143df722eddee95056f00a310d71c0f6f7))

## [0.5.1](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.5.0...0.5.1) (2025-04-29)


### 🧰 Refactors

* reorganize Terraform variables in GitLab CI/CD configuration ([982830b](https://gitlab.com/maxon-studios/maxon-workspace/commit/982830bdfcf817eb8c4fbc711780f7d0aca1c103))

## [0.5.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.4.5...0.5.0) (2025-04-29)


### 🦋 Features

* add Terraform backend HTTP configuration variables and update initialization script ([0709b45](https://gitlab.com/maxon-studios/maxon-workspace/commit/0709b459bfcb21d67d8b189fc9fc73284acced39))
* add zap-mini-app service and domain mapping to Cloud Run ([c257118](https://gitlab.com/maxon-studios/maxon-workspace/commit/c257118cd85f61501a6f8eea8d975298da848e31))


### 🪲 Bug Fixes

* correct version syntax for TF_VAR_zap_api_image in CI configuration ([44d6539](https://gitlab.com/maxon-studios/maxon-workspace/commit/44d6539a8b09d3e0c047ff996c70f574d7dd1f14))
* update IAM policy resource references to use zap-api service ([8844f3a](https://gitlab.com/maxon-studios/maxon-workspace/commit/8844f3aaa71e5e5ec51140af4a3ae9e1854f379d))
* update TF_VAR_zap_api_image version to 0.4.4 in CI configuration ([d675b49](https://gitlab.com/maxon-studios/maxon-workspace/commit/d675b490b7cf0c385a39966d62b33d777cf52510))
* update TF_VAR_zap_api_image version to 0.4.5 and uncomment IAM policy configuration in main.tf ([f942a99](https://gitlab.com/maxon-studios/maxon-workspace/commit/f942a991f38cfcd96cb49f6d40dcffda463b644b))
* update tofu init command with backend configuration options ([5f2de05](https://gitlab.com/maxon-studios/maxon-workspace/commit/5f2de05ff958789a1b0189d32e4c8499caf329e7))


### 🧰 Refactors

* enhance GitLab CI/CD configuration with improved variable handling and structure ([351d2ac](https://gitlab.com/maxon-studios/maxon-workspace/commit/351d2ac4fc7c61465b9bb493272ade41c29c0995))
* organize GitLab CI variables and add zap-mini-app build configuration ([a986b66](https://gitlab.com/maxon-studios/maxon-workspace/commit/a986b669b75fbbfca426ec8bea5504ef12917539))
* uncomment domain mapping resource in main.tf and organize variable sections in variables.tf ([a2bdcf1](https://gitlab.com/maxon-studios/maxon-workspace/commit/a2bdcf161a73ce46f4a7297a9f7efe134a5d9748))

## [0.4.5](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.4.4...0.4.5) (2025-04-25)


### 🧰 Refactors

* comment out unused domain mapping and IAM policy resources in Cloud Run configuration ([d1a9687](https://gitlab.com/maxon-studios/maxon-workspace/commit/d1a968704dd99b2e0f4727310f08b54aca774000))

## [0.4.4](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.4.3...0.4.4) (2025-04-25)


### 🪲 Bug Fixes

* update IAM policy resource references to use zap-api service ([ffdc782](https://gitlab.com/maxon-studios/maxon-workspace/commit/ffdc782bcb901157db4f3f3f44f32271b8e94f36))

## [0.4.3](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.4.2...0.4.3) (2025-04-25)


### 🧰 Refactors

* reorganize Cloud Run resources and clean up commented code ([026f4b7](https://gitlab.com/maxon-studios/maxon-workspace/commit/026f4b7fe3fcb2061aba48815cd60f43a906c81d))

## [0.4.2](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.4.1...0.4.2) (2025-04-23)


### 🪲 Bug Fixes

* adjust GCP credentials handling in CI and remove commented domain mapping ([1b6b77a](https://gitlab.com/maxon-studios/maxon-workspace/commit/1b6b77ae175539768336d59e74f056fce96dca59))

## [0.4.1](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.4.0...0.4.1) (2025-04-23)


### 🪲 Bug Fixes

* update GitLab CI configuration for build and lint stages, refine Terraform settings ([c167206](https://gitlab.com/maxon-studios/maxon-workspace/commit/c167206dd28c47a76d4b4601542bb1476e4acdbc))
* update semantic-release rules and remove temporary needs ([6a2b362](https://gitlab.com/maxon-studios/maxon-workspace/commit/6a2b362451cf7acdd218d076aff4e7d86a2ca390))

## [0.4.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.3.8...0.4.0) (2025-04-23)


### 🦋 Features

* add IAM policy for Cloud Run service to allow public access ([a074713](https://gitlab.com/maxon-studios/maxon-workspace/commit/a07471356b8a24cef6e0060b4b9c12e848617ff9))

## [0.3.8](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.3.7...0.3.8) (2025-04-23)


### 🪲 Bug Fixes

* refactor GCP settings and app names in GitLab CI configuration ([7e4da6d](https://gitlab.com/maxon-studios/maxon-workspace/commit/7e4da6dd267f5278f8f437f797f0ad649419ca7f))

## [0.3.7](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.3.6...0.3.7) (2025-04-23)


### 🪲 Bug Fixes

* update Dockerfile and main.ts for Cloud Run port configuration ([45e1732](https://gitlab.com/maxon-studios/maxon-workspace/commit/45e1732f68e0759bc2fea4f9fc01de8f41029f19))

## [0.3.6](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.3.5...0.3.6) (2025-04-22)


### 🪲 Bug Fixes

* update port exposure in Dockerfile for Cloud Run compatibility ([9506b9d](https://gitlab.com/maxon-studios/maxon-workspace/commit/9506b9db339b4cdf705ffae5d4351def4dad0af4))

## [0.3.5](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.3.4...0.3.5) (2025-04-22)


### 🪲 Bug Fixes

* update port configuration for ZAP API to support Cloud Run environment ([78d651b](https://gitlab.com/maxon-studios/maxon-workspace/commit/78d651b3bb8f69309c0775a19d2927eb9691687b))

## [0.3.4](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.3.3...0.3.4) (2025-04-22)


### 🪲 Bug Fixes

* add missing environment variable for ZAP API container ([fd676ca](https://gitlab.com/maxon-studios/maxon-workspace/commit/fd676cafe9ce1e11a68b3f3573e78bb9742ec887))

## [0.3.3](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.3.2...0.3.3) (2025-04-22)


### 🪲 Bug Fixes

* update Dockerfile and Terraform configuration for ZAP API environment variables and port exposure ([a1155ca](https://gitlab.com/maxon-studios/maxon-workspace/commit/a1155ca4e04e348e0ec7afff0d7a0cb9eb689628))

## [0.3.2](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.3.1...0.3.2) (2025-04-21)


### 🪲 Bug Fixes

* correct GCP Docker registry path for zap-api image variable ([95b56bd](https://gitlab.com/maxon-studios/maxon-workspace/commit/95b56bdf143e88f89f5b0e3abf355c5def4c85bb))

## [0.3.1](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.3.0...0.3.1) (2025-04-21)


### 🪲 Bug Fixes

* update GitLab CI variables and refactor remote URL configuration for semantic-release ([0e5db2b](https://gitlab.com/maxon-studios/maxon-workspace/commit/0e5db2be1bae108f50596e6831a2ec9e36299b74))

## [0.3.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.2.11...0.3.0) (2025-04-21)


### 🦋 Features

* add GCP region and credentials variable for improved configuration management ([d61e3cf](https://gitlab.com/maxon-studios/maxon-workspace/commit/d61e3cfe0ba195f146539ecd6c0b0194a44d9f6b))


### 🪲 Bug Fixes

* refactor variables and update image paths for zap-api in CI and Terraform configurations ([53354bf](https://gitlab.com/maxon-studios/maxon-workspace/commit/53354bfac06fc877810459b3312bac25746beb2a))

## [0.2.11](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.2.10...0.2.11) (2025-04-21)


### 🪲 Bug Fixes

* update zap-api configuration to use variables for name and image path ([040437c](https://gitlab.com/maxon-studios/maxon-workspace/commit/040437cffb8e782165c08be33b596997af459f03))

## [0.2.10](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.2.9...0.2.10) (2025-04-21)


### 🪲 Bug Fixes

* include common scripts in zap-api build container and add dependency for apply stage ([c32a683](https://gitlab.com/maxon-studios/maxon-workspace/commit/c32a683d1face39a143d65f60d1e56b2197470e0))

## [0.2.9](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.2.8...0.2.9) (2025-04-21)


### 🪲 Bug Fixes

* correct job names and update Google Cloud credentials handling in CI configuration ([eb6d028](https://gitlab.com/maxon-studios/maxon-workspace/commit/eb6d0280ad7f987b4e38c8b2f1194dc217871c1c))

## [0.2.8](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.2.7...0.2.8) (2025-04-21)


### 🪲 Bug Fixes

* update Google Cloud credentials handling in CI configuration and Terraform provider ([ed04289](https://gitlab.com/maxon-studios/maxon-workspace/commit/ed042897eb5ae5d437186c51b9234c5809c9c8af))

## [0.2.7](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.2.6...0.2.7) (2025-04-21)


### 🪲 Bug Fixes

* update semantic-release job to always run on default branch and improve Google Cloud credentials handling ([2239617](https://gitlab.com/maxon-studios/maxon-workspace/commit/223961701551304447dccf154dab5b9e216606ca))

## [0.2.6](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.2.5...0.2.6) (2025-04-21)


### 🪲 Bug Fixes

* update terraform job to use google/cloud-sdk image and install necessary packages ([48af619](https://gitlab.com/maxon-studios/maxon-workspace/commit/48af619c9182f407de9a9e2a15602e962477aab1))

## [0.2.5](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.2.4...0.2.5) (2025-04-21)


### 🪲 Bug Fixes

* update semantic-release job to include Docker configuration and remove sensitive echo statements ([00d88c9](https://gitlab.com/maxon-studios/maxon-workspace/commit/00d88c98d434effbfb5602bd5f20de15871e4030))

## [0.2.4](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.2.3...0.2.4) (2025-04-21)


### 🧰 Refactors

* enhance CI configuration by introducing a basic node job template and improving build, lint, and publish stages ([0150138](https://gitlab.com/maxon-studios/maxon-workspace/commit/01501388cecea99b72e7063bbe337bbae97f3d04))
* simplify CI configuration by removing unused job definitions and updating build process ([95e26c6](https://gitlab.com/maxon-studios/maxon-workspace/commit/95e26c68b7de7b907f432321fb4769b306eacc47))

## [0.2.3](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.2.2...0.2.3) (2025-04-20)


### 🪲 Bug Fixes

* update GCP credentials handling in semantic-release job for improved security ([e5718b2](https://gitlab.com/maxon-studios/maxon-workspace/commit/e5718b25584b052b6466f8365b6419c8434d421a))

## [0.2.2](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.2.1...0.2.2) (2025-04-20)


### 🧰 Refactors

* simplify CI configuration by removing unused job definitions and updating test stage ([e0d9beb](https://gitlab.com/maxon-studios/maxon-workspace/commit/e0d9beb50d355fb8b487ae9577b025dba646f12f))
* streamline CI configuration by consolidating job definitions and improving build process ([17a7f56](https://gitlab.com/maxon-studios/maxon-workspace/commit/17a7f563ee85bc5201f1723e0cbe97f8ba96c126))

## [0.2.1](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.2.0...0.2.1) (2025-04-20)


### 🪲 Bug Fixes

* update Docker image build step to use correct path for GCP credentials ([716d4d4](https://gitlab.com/maxon-studios/maxon-workspace/commit/716d4d45fc51e2faecb2aabf354fb64dbf93ce2c))

## [0.2.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.1.3...0.2.0) (2025-04-20)


### 🦋 Features

* add Docker image build step to semantic-release job ([3a17b8c](https://gitlab.com/maxon-studios/maxon-workspace/commit/3a17b8c69185a84a481e66ac206113c85531a16f))
* add linting stage and update semantic-release dependencies ([0a576c5](https://gitlab.com/maxon-studios/maxon-workspace/commit/0a576c5c228c66d351fc0d2fd61882cc05819d14))


### 🧰 Refactors

* comment out unused dependencies and service account activation in CI configuration ([aeafbfd](https://gitlab.com/maxon-studios/maxon-workspace/commit/aeafbfdf8bc0c7daac558a805170bffa762731fa))
* comment out unused lint and terraform stages in CI configuration ([7aaaa3d](https://gitlab.com/maxon-studios/maxon-workspace/commit/7aaaa3d3d3dd8b3b2861bf5f418bacc1d88da112))
* remove commented-out lint and terraform stages from CI configuration ([793e012](https://gitlab.com/maxon-studios/maxon-workspace/commit/793e01222ac1e11379637dad2c6b5413c7a124b6))
* update CI configuration by removing unused Docker build steps and commenting out Terraform stage ([ac41113](https://gitlab.com/maxon-studios/maxon-workspace/commit/ac411132e4cc94c162705e73c206245aa0d5e2fa))

## [0.1.3](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.1.2...0.1.3) (2025-04-20)


### 🪲 Bug Fixes

* simplify Google Cloud service account activation command ([3b032ed](https://gitlab.com/maxon-studios/maxon-workspace/commit/3b032edf847d542b05afbc89dfa308b9431e5a26))

## [0.1.2](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.1.1...0.1.2) (2025-04-20)


### 🪲 Bug Fixes

* update Google Cloud service account activation command to use tr for line endings ([f015077](https://gitlab.com/maxon-studios/maxon-workspace/commit/f015077721f4900f15e6e9f34394d4e718935eb7))

## [0.1.1](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.1.0...0.1.1) (2025-04-20)


### 🪲 Bug Fixes

* decode Google Cloud service account credentials before activation ([d132d17](https://gitlab.com/maxon-studios/maxon-workspace/commit/d132d1718a3c831aa2545b1aabb22e7f7d2094fd))

## [0.1.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.0.2...0.1.0) (2025-04-20)


### 🦋 Features

* add artifacts configuration to save gcp-key.json for later stages in Terraform ([226d02b](https://gitlab.com/maxon-studios/maxon-workspace/commit/226d02b60664b0af4a552824cd1702870a6c67c7))
* add Route 53 hosted zone and output for nameservers in Terraform ([df9a133](https://gitlab.com/maxon-studios/maxon-workspace/commit/df9a133f9d5fde969b1a822a58f15055fe208a98))
* implement GCP Cloud Run services and domain mapping for zap-api ([15f1529](https://gitlab.com/maxon-studios/maxon-workspace/commit/15f1529a750357dbc063f35cfa59a631a9b46ded))
* refactor zap-api image handling and add gitlab proxy repository ([e0a448c](https://gitlab.com/maxon-studios/maxon-workspace/commit/e0a448c012518faefcb4e335e79700a360795a01))


### 🪲 Bug Fixes

* change echo to printf for saving GCP credentials in Terraform job ([f960a7f](https://gitlab.com/maxon-studios/maxon-workspace/commit/f960a7fec00041e5c272f14fb4559d347ba9ab0d))
* comment out GCP login command in Terraform job to prevent credential exposure ([f3c7f44](https://gitlab.com/maxon-studios/maxon-workspace/commit/f3c7f44aefe5f859251e7e958735208defbaaaa3))
* log GCP credentials after saving to gcp-key.json in Terraform job ([e6ec2dc](https://gitlab.com/maxon-studios/maxon-workspace/commit/e6ec2dc8802ae1dced7f16384f2b969d3ba254ad))
* rename function prepare_terraform to install_terraform for consistency ([20e03d7](https://gitlab.com/maxon-studios/maxon-workspace/commit/20e03d77656f9039844692595d6b3352ac81d795))
* uncomment docker_repository configuration in gitlab_proxy repository ([2036b96](https://gitlab.com/maxon-studios/maxon-workspace/commit/2036b96a1def33d76ccf2449e998c56296d4ccf5))
* update Docker registry references to use Google Container Registry (GCR) ([df3ce76](https://gitlab.com/maxon-studios/maxon-workspace/commit/df3ce769c1ca19687dd1c60a0fe911cd470527b9))
* update GCP credentials handling in Terraform CI job ([1411b0c](https://gitlab.com/maxon-studios/maxon-workspace/commit/1411b0ceada8a564818f2cd578418a371da4da37))
* update GCP credentials handling in Terraform job to use file path directly ([0605b88](https://gitlab.com/maxon-studios/maxon-workspace/commit/0605b880a64228d8c9f08cd6dc1b8d9b0fb99395))
* update mode in gitlab_proxy repository configuration to use REMOTE_REPOSITORY ([5e01ddd](https://gitlab.com/maxon-studios/maxon-workspace/commit/5e01dddba8187090a1673be10a94f086c12c0214))
* update Terraform setup in CI pipeline to install required packages and Terraform ([8257bb5](https://gitlab.com/maxon-studios/maxon-workspace/commit/8257bb5b737a6647658f3630aba0742eab85defc))


### 🧰 Refactors

* restore and update CI jobs for building and linting; remove unused remote repository configuration ([77b4706](https://gitlab.com/maxon-studios/maxon-workspace/commit/77b470658413d0b91cee8b9a75d146ca7926b148))

## [0.0.2](https://gitlab.com/maxon-studios/maxon-workspace/compare/0.0.1...0.0.2) (2025-04-09)


### 🪲 Bug Fixes

* correct syntax for Docker image path and directory change ([5aac747](https://gitlab.com/maxon-studios/maxon-workspace/commit/5aac7472843be9bcbd3458ba4318863a63d67275))


### 🧰 Refactors

* rename basic job reference and streamline build container definitions ([c51cb0f](https://gitlab.com/maxon-studios/maxon-workspace/commit/c51cb0f0b815be4efef78e5ae9faae032c2e10a2))

## 0.0.1 (2025-04-09)


### 🪲 Bug Fixes

* add missing tagPrefix field in project configuration ([e1d4d3b](https://gitlab.com/maxon-studios/maxon-workspace/commit/e1d4d3b86af7ac3d69d0188b825e4f0232a90c35))
* correct variable reference in docker build job path ([d4e69bc](https://gitlab.com/maxon-studios/maxon-workspace/commit/d4e69bca8b002b50806a75e105e076303a6ff78a))
* update greeting message in AppService ([c3857e6](https://gitlab.com/maxon-studios/maxon-workspace/commit/c3857e6f52e1bfe8dc448dad7a82ab9e52ea274b))


### 🧰 Refactors

* move semantic-release job definition to the correct position in the CI configuration ([9ba9b76](https://gitlab.com/maxon-studios/maxon-workspace/commit/9ba9b7646afd310cf2ad56767091336b4d89c8d8))
* streamline Docker build job by removing redundant script references ([b08078c](https://gitlab.com/maxon-studios/maxon-workspace/commit/b08078c48fc86b52ecbb17111eb23e91273cf1d5))


### 🌐 Continuous Integration

* add rules to docker build job for conditional execution ([475c887](https://gitlab.com/maxon-studios/maxon-workspace/commit/475c887c6b02bda7ce20de8879f4aab4a8c7b2c6))
* disable AWS instance configuration for t4g.micro ([a558bf1](https://gitlab.com/maxon-studios/maxon-workspace/commit/a558bf1819c64e751fbbc7e71dde77244e80cf69))
* enable AWS instance configuration for t4g.micro ([b2e325c](https://gitlab.com/maxon-studios/maxon-workspace/commit/b2e325c9d9b5649cbdd08aa76d4eb59ad540ff8b))
* refactor Docker build process and remove unused package.json files ([8c88d2e](https://gitlab.com/maxon-studios/maxon-workspace/commit/8c88d2ee1a2067ca6252a01b57943876d9d29794))
* remove commented-out Terraform installation steps from common-scripts.yml ([f20027a](https://gitlab.com/maxon-studios/maxon-workspace/commit/f20027a5b15a9b167e8fe3270b68434338bbc4db))
* remove terraform.zip cleanup step from common-scripts.yml ([9bbf81f](https://gitlab.com/maxon-studios/maxon-workspace/commit/9bbf81fdfcf2c59b576f1445922f8e8396f83f00))
* remove terraform.zip cleanup step from common-scripts.yml ([3261e48](https://gitlab.com/maxon-studios/maxon-workspace/commit/3261e48ffe6537adb6cda0533fdd95ee882373c0))
* update AWS instance type from t3.micro to t4g.micro ([dd63475](https://gitlab.com/maxon-studios/maxon-workspace/commit/dd6347599d42495dfac9e4522352b934ab2fbfad))
* update AWS instance type from t3.micro to t4g.micro ([0954857](https://gitlab.com/maxon-studios/maxon-workspace/commit/09548572bc84abed7a43f072e5d1cacc4f788c04))
* update CI pipeline to use Tofu commands instead of Terraform ([e492f1c](https://gitlab.com/maxon-studios/maxon-workspace/commit/e492f1c102c87b8bd479449578597649d3f4e83a))
* update CI pipeline to use Tofu commands instead of Terraform ([f1b5a65](https://gitlab.com/maxon-studios/maxon-workspace/commit/f1b5a655bb000cd9c71fdf4d31ff686502a79f82))
* update CI/CD configuration and Docker setup for zap-api and zap-mini-app ([f30c156](https://gitlab.com/maxon-studios/maxon-workspace/commit/f30c156ef85f59b3214ca777d464f791666a18b3))
* update package installation in CI pipeline to include gnupg ([b1c1dfa](https://gitlab.com/maxon-studios/maxon-workspace/commit/b1c1dfa437ea73956400fd93e8a1611729462bc1))
* update Terraform installation method to use OpenTofu installer script ([6643897](https://gitlab.com/maxon-studios/maxon-workspace/commit/6643897be3b30bd8142aa447b398b9fad9d814c4))

## 0.0.1 (2025-04-09)


### 🪲 Bug Fixes

* update greeting message in AppService ([c3857e6](https://gitlab.com/maxon-studios/maxon-workspace/commit/c3857e6f52e1bfe8dc448dad7a82ab9e52ea274b))


### 🧰 Refactors

* move semantic-release job definition to the correct position in the CI configuration ([9ba9b76](https://gitlab.com/maxon-studios/maxon-workspace/commit/9ba9b7646afd310cf2ad56767091336b4d89c8d8))
* streamline Docker build job by removing redundant script references ([b08078c](https://gitlab.com/maxon-studios/maxon-workspace/commit/b08078c48fc86b52ecbb17111eb23e91273cf1d5))


### 🌐 Continuous Integration

* add rules to docker build job for conditional execution ([475c887](https://gitlab.com/maxon-studios/maxon-workspace/commit/475c887c6b02bda7ce20de8879f4aab4a8c7b2c6))
* disable AWS instance configuration for t4g.micro ([a558bf1](https://gitlab.com/maxon-studios/maxon-workspace/commit/a558bf1819c64e751fbbc7e71dde77244e80cf69))
* enable AWS instance configuration for t4g.micro ([b2e325c](https://gitlab.com/maxon-studios/maxon-workspace/commit/b2e325c9d9b5649cbdd08aa76d4eb59ad540ff8b))
* enable build stage in .gitlab-ci.yml and clean up debug output ([bbc5aac](https://gitlab.com/maxon-studios/maxon-workspace/commit/bbc5aac437f04552aa3462eda32957a80af41b30))
* refactor Docker build process and remove unused package.json files ([8c88d2e](https://gitlab.com/maxon-studios/maxon-workspace/commit/8c88d2ee1a2067ca6252a01b57943876d9d29794))
* remove commented-out Terraform installation steps from common-scripts.yml ([f20027a](https://gitlab.com/maxon-studios/maxon-workspace/commit/f20027a5b15a9b167e8fe3270b68434338bbc4db))
* remove terraform.zip cleanup step from common-scripts.yml ([9bbf81f](https://gitlab.com/maxon-studios/maxon-workspace/commit/9bbf81fdfcf2c59b576f1445922f8e8396f83f00))
* remove terraform.zip cleanup step from common-scripts.yml ([3261e48](https://gitlab.com/maxon-studios/maxon-workspace/commit/3261e48ffe6537adb6cda0533fdd95ee882373c0))
* update AWS instance type from t3.micro to t4g.micro ([dd63475](https://gitlab.com/maxon-studios/maxon-workspace/commit/dd6347599d42495dfac9e4522352b934ab2fbfad))
* update AWS instance type from t3.micro to t4g.micro ([0954857](https://gitlab.com/maxon-studios/maxon-workspace/commit/09548572bc84abed7a43f072e5d1cacc4f788c04))
* update CI pipeline for Terraform integration and repository preparation ([321164e](https://gitlab.com/maxon-studios/maxon-workspace/commit/321164ee0fe30bde4728011dd19968b1a41b71cd))
* update CI pipeline for Terraform integration and repository preparation ([814a926](https://gitlab.com/maxon-studios/maxon-workspace/commit/814a92650700cdb0975adcf1ee6d0f6729dca458))
* update CI pipeline to use Tofu commands instead of Terraform ([e492f1c](https://gitlab.com/maxon-studios/maxon-workspace/commit/e492f1c102c87b8bd479449578597649d3f4e83a))
* update CI pipeline to use Tofu commands instead of Terraform ([f1b5a65](https://gitlab.com/maxon-studios/maxon-workspace/commit/f1b5a655bb000cd9c71fdf4d31ff686502a79f82))
* update CI/CD configuration and Docker setup for zap-api and zap-mini-app ([f30c156](https://gitlab.com/maxon-studios/maxon-workspace/commit/f30c156ef85f59b3214ca777d464f791666a18b3))
* update package installation in CI pipeline to include gnupg ([b1c1dfa](https://gitlab.com/maxon-studios/maxon-workspace/commit/b1c1dfa437ea73956400fd93e8a1611729462bc1))
* update Terraform installation method to use OpenTofu installer script ([6643897](https://gitlab.com/maxon-studios/maxon-workspace/commit/6643897be3b30bd8142aa447b398b9fad9d814c4))

## [0.11.7](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.11.6...maxon-workspace@0.11.7) (2025-03-29)


### 🌐 Continuous Integration

* update CI_COMMIT_AUTHOR format for workflow rules in .gitlab-ci.yml ([f86df41](https://gitlab.com/maxon-studios/maxon-workspace/commit/f86df41f69f32e3132b027b0a9a50c50678e3eef))

## [0.11.6](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.11.5...maxon-workspace@0.11.6) (2025-03-29)


### 🌐 Continuous Integration

* add debug information for CI_COMMIT_TAG and CI_COMMIT_AUTHOR in .gitlab-ci.yml ([3bfed51](https://gitlab.com/maxon-studios/maxon-workspace/commit/3bfed51f1e1fc789cc25f56b078768f5578d15de))

## [0.11.5](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.11.4...maxon-workspace@0.11.5) (2025-03-29)


### 🌐 Continuous Integration

* refine workflow rules in .gitlab-ci.yml for semantic-release-bot ([f4bf284](https://gitlab.com/maxon-studios/maxon-workspace/commit/f4bf2849a16a30110187823a5430c7e936bf5e66))

## [0.11.4](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.11.3...maxon-workspace@0.11.4) (2025-03-29)


### 🌐 Continuous Integration

* add curl installation and Release CLI setup to CI pipeline ([c5071d4](https://gitlab.com/maxon-studios/maxon-workspace/commit/c5071d40603bf340d54e45256eb0e494c6ca166e))
* add curl installation and Release CLI setup to CI pipeline ([af5e897](https://gitlab.com/maxon-studios/maxon-workspace/commit/af5e8971c2506651a7593525cf49fcb67b6e21aa))
* comment out workflow rules in .gitlab-ci.yml ([79beb3d](https://gitlab.com/maxon-studios/maxon-workspace/commit/79beb3d2dc9666fdd9d3f3bc375e1aeaf3f3c96a))
* update CI rules and improve release CLI setup ([19da4b6](https://gitlab.com/maxon-studios/maxon-workspace/commit/19da4b6c610deb7a3c7a638aa7c285b0581bc2a4))

## [0.11.3](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.11.2...maxon-workspace@0.11.3) (2025-03-29)


### 🌐 Continuous Integration

* update CI rules to skip jobs based on commit message ([697a355](https://gitlab.com/maxon-studios/maxon-workspace/commit/697a355250c47d16e6f6dffb488ed46f258f6cda))

## [0.11.2](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.11.1...maxon-workspace@0.11.2) (2025-03-29)


### 🌐 Continuous Integration

* update CI rules to skip jobs based on commit message ([fa59d5b](https://gitlab.com/maxon-studios/maxon-workspace/commit/fa59d5b7750f90e27b7ae9d52884ed31fa1b4cf8))
* update CI rules to skip jobs based on commit message ([832c7c1](https://gitlab.com/maxon-studios/maxon-workspace/commit/832c7c19fd659b023df5e5524768eb6654f96411))

## [0.11.1](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.11.0...maxon-workspace@0.11.1) (2025-03-29)

## [0.11.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.10.0...maxon-workspace@0.11.0) (2025-03-29)


### 🦋 Features

* **maxon-workspace:** update release configuration for semantic versioning ([b86cbab](https://gitlab.com/maxon-studios/maxon-workspace/commit/b86cbabfcc7990f5093ebd79f59bba72ad377fc9))


### 🌐 Continuous Integration

* **project:** update commit message format to include [skip ci on prod] ([e7e3a96](https://gitlab.com/maxon-studios/maxon-workspace/commit/e7e3a9670dcc650e01f1b0af334ed7868dc852be))

## [0.10.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.9.0...maxon-workspace@0.10.0) (2025-03-28)


### Features

* **zap-api:** update semrel ([19c9ec9](https://gitlab.com/maxon-studios/maxon-workspace/commit/19c9ec967da9a685999beb44459adb372f8045d6))

## [0.9.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.8.0...maxon-workspace@0.9.0) (2025-03-28)


### Features

* **zap-api:** update semrel ([94862b4](https://gitlab.com/maxon-studios/maxon-workspace/commit/94862b4fe9a77dd9b9909c1f5b0c9ee8bfcb9f9e))

## [0.8.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.7.0...maxon-workspace@0.8.0) (2025-03-28)


### Features

* **zap-api:** update semrel ([d62b59f](https://gitlab.com/maxon-studios/maxon-workspace/commit/d62b59fac3bca421d9c40efda9582a6526564c40))
* **zap-api:** update semrel ([a30e2f3](https://gitlab.com/maxon-studios/maxon-workspace/commit/a30e2f344460c2a4a8945127bdf581cfc0688a4d))

## [0.7.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.6.0...maxon-workspace@0.7.0) (2025-03-28)


### Features

* **zap-api:** update semrel ([758c578](https://gitlab.com/maxon-studios/maxon-workspace/commit/758c578b2c49fcd424405c002e8051714e1c0ff2))

## [0.6.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.5.0...maxon-workspace@0.6.0) (2025-03-28)


### Features

* **zap-api:** update semrel ([458c6af](https://gitlab.com/maxon-studios/maxon-workspace/commit/458c6afebd05d9a871be5034290461b55868a8fe))

## [0.5.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.4.0...maxon-workspace@0.5.0) (2025-03-28)


### Features

* **zap-api:** update semrel ([af5aa99](https://gitlab.com/maxon-studios/maxon-workspace/commit/af5aa9908405fd37283982afbd538bdd00f83f64))

## [0.4.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.3.0...maxon-workspace@0.4.0) (2025-03-28)


### Features

* **zap-api:** update semrel ([44f4e1c](https://gitlab.com/maxon-studios/maxon-workspace/commit/44f4e1c1265dabb3f645cea058ed60b0b73156a8))

## [0.3.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.2.0...maxon-workspace@0.3.0) (2025-03-28)


### Features

* **zap-api:** update semrel ([6f89d98](https://gitlab.com/maxon-studios/maxon-workspace/commit/6f89d98dfe8ac9e30386b3e044fe1d3e6cd6989e))
* **zap-api:** update semrel ([7c93ff8](https://gitlab.com/maxon-studios/maxon-workspace/commit/7c93ff8f8013be1c196f44d5bacbea99ad18d3e6))
* **zap-api:** update semrel ([2390628](https://gitlab.com/maxon-studios/maxon-workspace/commit/23906280586df089dd2c412691cb6de544990b0b))
* **zap-api:** update semrel ([a8b7179](https://gitlab.com/maxon-studios/maxon-workspace/commit/a8b717935d94b1cb0863540e2127dcd057cc82d4))
* **zap-api:** update semrel ([b6ae52a](https://gitlab.com/maxon-studios/maxon-workspace/commit/b6ae52a41caca1c68143b16a6653618a1fecaf57))
* **zap-api:** update semrel ([bbfaf06](https://gitlab.com/maxon-studios/maxon-workspace/commit/bbfaf063a153f3edb9bf3ee1a0da6a3b93f0d5e0))

## [0.2.0](https://gitlab.com/maxon-studios/maxon-workspace/compare/maxon-workspace@0.1.0...maxon-workspace@0.2.0) (2025-03-28)


### Features

* **zap-api:** update semrel ([7604669](https://gitlab.com/maxon-studios/maxon-workspace/commit/760466986fc7acb211019215dd66ef3d2b1bedab))
* **zap-api:** update semrel ([ae5ba70](https://gitlab.com/maxon-studios/maxon-workspace/commit/ae5ba70d0c91dea83ae707767975d8d3d87a9d5b))

## 0.1.0 (2025-03-28)


### Features

* **ci:** update CI rules for linting and publishing, add build-container job ([3d504ff](https://gitlab.com/maxon-studios/maxon-workspace/commit/3d504fff954ab2663a0edc29e3b597de704f9f54))
* **mini-app:** update semrel ([4d732e9](https://gitlab.com/maxon-studios/maxon-workspace/commit/4d732e998f6891fbc8c14d4cbb6142f2642a0cc0))
* **tilt:** adds angular zap-mini-app project ([b74885d](https://gitlab.com/maxon-studios/maxon-workspace/commit/b74885d244f2ada80b4f2d2c497ae9dda75ae811))
* **zap-api:** update semrel ([9462b2d](https://gitlab.com/maxon-studios/maxon-workspace/commit/9462b2dd5f7f292f4270d430e6bd122f31f59e66))
* **zap-api:** update semrel ([d399225](https://gitlab.com/maxon-studios/maxon-workspace/commit/d399225a82009c354d3f11497eea18a7228fbdc2))
* **zap-api:** update semrel ([18999e0](https://gitlab.com/maxon-studios/maxon-workspace/commit/18999e0d450d922ae5f78d3c6295da86ba11b2fa))
* **zap-mini-app:** adds angular material ([c0290bd](https://gitlab.com/maxon-studios/maxon-workspace/commit/c0290bd4538b38e21b0a9f361780689d4f35548d))
* **zap-mini-app:** update semrel ([dcbfc6f](https://gitlab.com/maxon-studios/maxon-workspace/commit/dcbfc6f8f21205dc20d998ebcafd4e600e0020d7))
