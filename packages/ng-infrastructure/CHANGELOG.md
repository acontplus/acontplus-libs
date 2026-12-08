## 4.0.9 (2026-12-08)

### 🧱 Updated Dependencies

- Updated ng-components to 10.2.2

## 4.0.8 (2026-12-04)

### 🧱 Updated Dependencies

- Updated ng-components to 10.2.1

## 4.0.7 (2026-12-03)

### 🧱 Updated Dependencies

- Updated ng-components to 10.2.0

## 4.0.6 (2026-11-27)

### 🧱 Updated Dependencies

- Updated ng-components to 10.1.0

## 4.0.5 (2026-11-25)

### 🧱 Updated Dependencies

- Updated ng-notifications to 3.1.0
- Updated ng-components to 10.0.0

## 4.0.4 (2026-11-20)

### 🧱 Updated Dependencies

- Updated ng-components to 9.2.0

## 4.0.3 (2026-11-18)

### 🧱 Updated Dependencies

- Updated ng-components to 9.1.0

## 4.0.2 (2026-11-16)

### 🩹 Fixes

- `apiInterceptor` no longer shows the generic "Operation completed successfully" toast for responses ([#157](https://github.com/acontplus/acontplus-libs/pull/157))
  without a body (for example `204 No Content`). The consumer now receives `null` as the body instead
  of a synthesized `ApiResponse` envelope.

### 🧱 Updated Dependencies

- Updated ng-notifications to 3.0.4
- Updated ng-components to 9.0.0

### ❤️ Thank You

- Claude Opus 5.5
- Emilio Senguana @senguanasoft
- emiliosw-dev

## 4.0.1 (2026-11-15)

### 🩹 Fixes

- No functional changes. This release carries a formatting fix in the generated ([#156](https://github.com/acontplus/acontplus-libs/pull/156))
  changelog so the project no longer fails the release version-plan check.

### 🧱 Updated Dependencies

- Updated ng-components to 8.0.0

### ❤️ Thank You

- Claude Opus 5.5
- Emilio Senguana @senguanasoft
- emiliosw-dev

# 4.0.0 (2026-11-11)

### ⚠️ Breaking Changes

- **Breaking:** `AngularHttpAdapter` was removed — it was unused public API. Consumers needing an `HttpPort` implementation can implement the `@acontplus/core` `HttpPort` interface directly. ([#155](https://github.com/acontplus/acontplus-libs/pull/155))

  `@acontplus/ng-infrastructure` HTTP interceptors: global toast notification modes, per-request idempotency keys, and a single error-notification path.

  `HttpContextConfig` gains `notifications?: 'all' | 'errors-only' | 'off'` (default `'all'`, backward compatible) so apps can disable automatic toasts entirely or keep only error notifications. Precedence is `SKIP_NOTIFICATION` > `SHOW_NOTIFICATIONS` > global mode > automatic heuristic (mutations only, excluding read-like URLs); `SHOW_NOTIFICATIONS: true` still forces a toast even when the mode is `'off'`.

  `httpContextInterceptor` gains opt-in `Idempotency-Key` support for mutation requests (POST/PUT/PATCH/DELETE): `enableIdempotency` + `idempotencyKeyHeader` config options, and a new `withIdempotencyKey(key?)` HttpContext helper that sends an explicit or auto-generated UUID key per request.

  Bug fixes in `apiInterceptor`: error envelopes (`status: 'error'` inside HTTP 200) no longer produce a duplicate toast, warning envelopes without a primary `message` now show their individual `warnings[]` entries, and individual `errors[]` entries are still surfaced as detail toasts. The interceptor implementation was split into `api-response.ts` (standardization/transform) and `api-notifications.ts` (toast policy); the public API is unchanged.

### 🧱 Updated Dependencies

- Updated ng-components to 7.0.0

### ❤️ Thank You

- Devin @devin-ai-integration[bot]
- Emilio Senguana @senguanasoft
- emiliosw-dev
- Ivan Fernando Paz @iferpaz7

## 3.1.6 (2026-11-11)

### 🧱 Updated Dependencies

- Updated ng-components to 6.0.0

## 3.1.5 (2026-11-06)

### 🧱 Updated Dependencies

- Updated ng-components to 5.0.0

## 3.1.4 (2026-11-05)

### 🧱 Updated Dependencies

- Updated ng-components to 4.0.0

## 3.1.3 (2026-09-25)

### 🧱 Updated Dependencies

- Updated ng-components to 3.2.1

## 3.1.2 (2026-09-11)

### 🩹 Fixes

- Normalize package repository URLs by removing the `git+` prefix across all libraries. ([#148](https://github.com/acontplus/acontplus-libs/pull/148))

### 🧱 Updated Dependencies

- Updated core to 1.3.2
- Updated ng-config to 3.0.3
- Updated ng-notifications to 3.0.3
- Updated ng-components to 3.2.0

### ❤️ Thank You

- Devin @devin-ai-integration[bot]
- Emilio Senguana @senguanasoft
- emilios-dev

## 3.1.1 (2026-08-23)

### 🩹 Fixes

- Normalize package repository URLs by removing the `git+` prefix across all libraries. ([#147](https://github.com/acontplus/acontplus-libs/pull/147))

### 🧱 Updated Dependencies

- Updated core to 1.3.1
- Updated ng-config to 3.0.2
- Updated ng-notifications to 3.0.2
- Updated ng-components to 3.1.0

### ❤️ Thank You

- Emilio Senguana @senguanasoft
- emilios-dev

## 3.1.0 (2026-08-04)

### 🚀 Features

- Normalize API base URL and endpoint joining without corrupting absolute URLs. ([#143](https://github.com/acontplus/acontplus-libs/pull/143))
  Align package documentation with the current Angular 22 APIs and configuration contracts.

### 🧱 Updated Dependencies

- Updated core to 1.3.0
- Updated ng-config to 3.0.1
- Updated ng-notifications to 3.0.1
- Updated ng-components to 3.0.1

### ❤️ Thank You

- Ivan Fernando Paz @iferpaz7

# 3.0.0 (2026-08-03)

### ⚠️ Breaking Changes

- Angular 22 compatibility release. ([a989c59](https://github.com/acontplus/acontplus-libs/commit/a989c59))

  BREAKING CHANGE: The affected Angular libraries now require Angular ^22.1.0.

### 🧱 Updated Dependencies

- Updated ng-config to 3.0.0
- Updated ng-notifications to 3.0.0
- Updated ng-components to 3.0.0

### ❤️ Thank You

- Ivan Paz

## 2.3.0 (2026-08-03)

### Features

- **release:** add manual dispatch for explicit version releases ([#142](https://github.com/acontplus/acontplus-libs/pull/142))

### 🧱 Updated Dependencies

- Updated core to 1.2.0
- Updated ng-config to 2.1.0
- Updated ng-notifications to 2.2.0
- Updated ng-components to 2.5.0

### ❤️ Thank You

- Ivan Fernando Paz @iferpaz7

## 2.2.1 (2026-08-03)

### Features

- ⚠️ **angular:** release Angular 22 majors ([#141](https://github.com/acontplus/acontplus-libs/pull/141))

### ⚠️ Breaking Changes

- **angular:** release Angular 22 majors ([#141](https://github.com/acontplus/acontplus-libs/pull/141))

### 🧱 Updated Dependencies

- Updated core to 1.1.7
- Updated ng-config to 2.0.6
- Updated ng-notifications to 2.1.3
- Updated ng-components to 2.4.1

### ❤️ Thank You

- Ivan Fernando Paz @iferpaz7

## 2.2.0 (2026-07-21)

### 🧱 Updated Dependencies

- Updated ng-components to 2.4.0

## 2.1.1 (2026-07-17)

### Features

- **ng-components:** implement AcpButton v2 component and apply code quality improvements ([#139](https://github.com/acontplus/acontplus-libs/pull/139))
- **ng-components:** implement AcpButton v2 component and apply code quality improvements ([#138](https://github.com/acontplus/acontplus-libs/pull/138))

### 🧱 Updated Dependencies

- Updated core to 1.1.6
- Updated ng-config to 2.0.5
- Updated ng-notifications to 2.1.2
- Updated ng-components to 2.3.0

### ❤️ Thank You

- Devin @devin-ai-integration[bot]
- Emilio Senguana @senguanasoft

## 2.1.0 (2026-07-16)

### 🧱 Updated Dependencies

- Updated ng-components to 2.2.0

## 2.0.20 (2026-07-12)

### 🩹 Fixes

- **release:** sync source package versions with git tags ([#124](https://github.com/acontplus/acontplus-libs/pull/124))

### 🧱 Updated Dependencies

- Updated core to 1.1.8
- Updated ng-config to 2.0.7
- Updated ng-notifications to 2.1.3
- Updated ng-components to 2.1.34

### ❤️ Thank You

- Ivan Fernando Paz @iferpaz7

## 2.0.19 (2026-07-12)

### 🧱 Updated Dependencies

- Updated core to 1.1.7
- Updated ng-config to 2.0.6
- Updated ng-notifications to 2.1.2
- Updated ng-components to 2.1.33

## 2.0.18 (2026-07-10)

### 🧱 Updated Dependencies

- Updated core to 1.1.6
- Updated ng-config to 2.0.5
- Updated ng-components to 2.1.32

## 2.0.17 (2026-07-10)

### 🩹 Fixes

- resolve ng-components build errors and add SCSS exports ([#110](https://github.com/acontplus/acontplus-libs/pull/110))

### 🧱 Updated Dependencies

- Updated core to 1.1.5
- Updated ng-config to 2.0.4
- Updated ng-notifications to 2.1.1
- Updated ng-components to 2.1.31

### ❤️ Thank You

- Emilio Senguana @senguanasoft

## 2.0.16 (2026-04-03)

### 🩹 Fixes

- **ng-infrastructure:** remove duplicate setTenant method in TenantInfo ([#106](https://github.com/acontplus/acontplus-libs/pull/106))

### ❤️ Thank You

- Christian Zarate
- iferpaz7 @iferpaz7

## 2.0.15 (2026-04-03)

### 🩹 Fixes

- **ng-infrastructure:** remove redundant condition in logging-service ([3643f5f](https://github.com/acontplus/acontplus-libs/commit/3643f5f))

### ❤️ Thank You

- iferpaz7 @iferpaz7

## 2.0.14 (2026-03-12)

### 🩹 Fixes

- disable retry logic in api-interceptor ([#102](https://github.com/acontplus/acontplus-libs/pull/102))

### ❤️ Thank You

- Emilio Senguana @senguanasoft
- iferpaz7 @iferpaz7

## 2.0.13 (2026-03-10)

### 🧱 Updated Dependencies

- Updated ng-notifications to 2.0.6

## 2.0.11 (2026-03-10)

### 🧱 Updated Dependencies

- Updated core to 1.1.5
- Updated ng-config to 2.0.4
- Updated ng-notifications to 2.0.6
- Updated ng-components to 2.1.31
