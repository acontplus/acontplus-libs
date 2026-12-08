## 3.0.17 (2026-12-08)

### 🧱 Updated Dependencies

- Updated ng-components to 10.2.2

## 3.0.16 (2026-12-04)

### 🧱 Updated Dependencies

- Updated ng-components to 10.2.1

## 3.0.15 (2026-12-03)

### 🧱 Updated Dependencies

- Updated ng-components to 10.2.0

## 3.0.14 (2026-11-27)

### 🧱 Updated Dependencies

- Updated ng-components to 10.1.0

## 3.0.13 (2026-11-25)

### 🧱 Updated Dependencies

- Updated ng-notifications to 3.1.0
- Updated ng-components to 10.0.0

## 3.0.12 (2026-11-20)

### 🧱 Updated Dependencies

- Updated ng-components to 9.2.0

## 3.0.11 (2026-11-18)

### 🧱 Updated Dependencies

- Updated ng-components to 9.1.0

## 3.0.10 (2026-11-16)

### 🧱 Updated Dependencies

- Updated ng-notifications to 3.0.4
- Updated ng-components to 9.0.0

## 3.0.9 (2026-11-15)

### 🧱 Updated Dependencies

- Updated ng-components to 8.0.0

## 3.0.8 (2026-11-11)

### 🩹 Fixes

- Reworked `AcpCard` props: `title`/`subtitle` inputs, `color`, `hoverable`, `loading`, `actionsAlign`, `clicked` output with keyboard support, typed slot directives (`acpCardTitle`, `acpCardActions`, ...) and `provideAcpCardDefaults()`. `appearance`, `elevation`, `imageRatio` and `padding="none"` now take effect. ([#155](https://github.com/acontplus/acontplus-libs/pull/155))

  Reworked `AcpKpiCard`: locale-aware `Intl.NumberFormat` formatting (`valueFormat`, `locale`, `prefix`, `suffix`), trend inferred from `percentage`, sentiment-colored delta badge with `lowerIsBetter`, `trendLabel` and optional trend icon (`showTrendIcon`), `align` (`start` | `center` | `end`), working `size` variants, readable `outlined`/`tonal` variants, keyboard support for `clickable`, and a value of `0` is now displayed.

  Added `AcpSearchSelect` (`acp-search-select`): searchable select on `mat-autocomplete` with groups, accent-insensitive search, forms support with error state, clear button and server-side search.

  `ng-customer` now uses `AcpCard` in the customer form, so section titles render.

  BREAKING CHANGE: removed `DynamicCard` (`acp-dynamic-card`); use `AcpCard`. `AcpCard`: removed `backgroundColor` (use `color`), `hover` (use `hoverable`) and `outlined` (use `appearance="outlined"`) inputs; removed the `default`, `interactive` and `compact` appearances; removed the `AcpCardBadge` and `AcpCardBackgroundColor` types; `AcpCardConfig` no longer accepts per-instance state. `AcpKpiCard`: removed `href` and the `actionClicked` output (both unused), the `white` color (use `surface`), `KPI_CARD_TOKENS`, `AcpKpiCardLayout`, `formatValue` and the `color` field of `AcpKpiCardTrendConfig`; the header icon is no longer replaced by the trend icon; the `kpi-card-container-height` and `kpi-card-container-elevation` theme tokens were removed.

### 🧱 Updated Dependencies

- Updated ng-components to 7.0.0

### ❤️ Thank You

- Devin @devin-ai-integration[bot]
- Emilio Senguana @senguanasoft
- emiliosw-dev
- Ivan Fernando Paz @iferpaz7

## 3.0.7 (2026-11-11)

### 🩹 Fixes

- Reworked `AcpCard` props: `title`/`subtitle` inputs, `color`, `hoverable`, `loading`, `actionsAlign`, `clicked` output with keyboard support, typed slot directives (`acpCardTitle`, `acpCardActions`, ...) and `provideAcpCardDefaults()`. `appearance`, `elevation`, `imageRatio` and `padding="none"` now take effect. ([#154](https://github.com/acontplus/acontplus-libs/pull/154))

  Reworked `AcpKpiCard`: locale-aware `Intl.NumberFormat` formatting (`valueFormat`, `locale`, `prefix`, `suffix`), trend inferred from `percentage`, sentiment-colored delta badge with `lowerIsBetter`, `trendLabel` and optional trend icon (`showTrendIcon`), `align` (`start` | `center` | `end`), working `size` variants, readable `outlined`/`tonal` variants, keyboard support for `clickable`, and a value of `0` is now displayed.

  Added `AcpSearchSelect` (`acp-search-select`): searchable select on `mat-autocomplete` with groups, accent-insensitive search, forms support with error state, clear button and server-side search.

  `ng-customer` now uses `AcpCard` in the customer form, so section titles render.

  BREAKING CHANGE: removed `DynamicCard` (`acp-dynamic-card`); use `AcpCard`. `AcpCard`: removed `backgroundColor` (use `color`), `hover` (use `hoverable`) and `outlined` (use `appearance="outlined"`) inputs; removed the `default`, `interactive` and `compact` appearances; removed the `AcpCardBadge` and `AcpCardBackgroundColor` types; `AcpCardConfig` no longer accepts per-instance state. `AcpKpiCard`: removed `href` and the `actionClicked` output (both unused), the `white` color (use `surface`), `KPI_CARD_TOKENS`, `AcpKpiCardLayout`, `formatValue` and the `color` field of `AcpKpiCardTrendConfig`; the header icon is no longer replaced by the trend icon; the `kpi-card-container-height` and `kpi-card-container-elevation` theme tokens were removed.

### 🧱 Updated Dependencies

- Updated ng-components to 6.0.0

### ❤️ Thank You

- Devin @devin-ai-integration[bot]
- Emilio Senguana @senguanasoft
- emiliosw-dev
- Ivan Fernando Paz @iferpaz7

## 3.0.6 (2026-11-06)

### 🧱 Updated Dependencies

- Updated ng-components to 5.0.0

## 3.0.5 (2026-11-05)

### 🩹 Fixes

- Reworked `AcpCard` props: `title`/`subtitle` inputs, `color`, `hoverable`, `loading`, `actionsAlign`, `clicked` output with keyboard support, typed slot directives (`acpCardTitle`, `acpCardActions`, ...) and `provideAcpCardDefaults()`. `appearance`, `elevation`, `imageRatio` and `padding="none"` now take effect. ([#150](https://github.com/acontplus/acontplus-libs/pull/150))

  Reworked `AcpKpiCard`: locale-aware `Intl.NumberFormat` formatting (`valueFormat`, `locale`, `prefix`, `suffix`), trend inferred from `percentage`, sentiment-colored delta badge with `lowerIsBetter`, `trendLabel` and optional trend icon (`showTrendIcon`), `align` (`start` | `center` | `end`), working `size` variants, readable `outlined`/`tonal` variants, keyboard support for `clickable`, and a value of `0` is now displayed.

  Added `AcpSearchSelect` (`acp-search-select`): searchable select on `mat-autocomplete` with groups, accent-insensitive search, forms support with error state, clear button and server-side search.

  `ng-customer` now uses `AcpCard` in the customer form, so section titles render.

  BREAKING CHANGE: removed `DynamicCard` (`acp-dynamic-card`); use `AcpCard`. `AcpCard`: removed `backgroundColor` (use `color`), `hover` (use `hoverable`) and `outlined` (use `appearance="outlined"`) inputs; removed the `default`, `interactive` and `compact` appearances; removed the `AcpCardBadge` and `AcpCardBackgroundColor` types; `AcpCardConfig` no longer accepts per-instance state. `AcpKpiCard`: removed `href` and the `actionClicked` output (both unused), the `white` color (use `surface`), `KPI_CARD_TOKENS`, `AcpKpiCardLayout`, `formatValue` and the `color` field of `AcpKpiCardTrendConfig`; the header icon is no longer replaced by the trend icon; the `kpi-card-container-height` and `kpi-card-container-elevation` theme tokens were removed.

### 🧱 Updated Dependencies

- Updated ng-components to 4.0.0

### ❤️ Thank You

- Devin @devin-ai-integration[bot]
- Emilio Senguana @senguanasoft
- emiliosw-dev

## 3.0.4 (2026-09-25)

### 🧱 Updated Dependencies

- Updated ng-components to 3.2.1

## 3.0.3 (2026-09-11)

### 🩹 Fixes

- Normalize package repository URLs by removing the `git+` prefix across all libraries. ([#148](https://github.com/acontplus/acontplus-libs/pull/148))

### 🧱 Updated Dependencies

- Updated utils to 1.2.2
- Updated core to 1.3.2
- Updated ng-notifications to 3.0.3
- Updated ng-components to 3.2.0

### ❤️ Thank You

- Devin @devin-ai-integration[bot]
- Emilio Senguana @senguanasoft
- emilios-dev

## 3.0.2 (2026-08-23)

### 🩹 Fixes

- Normalize package repository URLs by removing the `git+` prefix across all libraries. ([#147](https://github.com/acontplus/acontplus-libs/pull/147))

### 🧱 Updated Dependencies

- Updated utils to 1.2.1
- Updated core to 1.3.1
- Updated ng-notifications to 3.0.2
- Updated ng-components to 3.1.0

### ❤️ Thank You

- Emilio Senguana @senguanasoft
- emilios-dev

## 3.0.1 (2026-08-04)

### 🩹 Fixes

- Normalize API base URL and endpoint joining without corrupting absolute URLs. ([#143](https://github.com/acontplus/acontplus-libs/pull/143))
  Align package documentation with the current Angular 22 APIs and configuration contracts.

### 🧱 Updated Dependencies

- Updated core to 1.3.0
- Updated ng-notifications to 3.0.1
- Updated ng-components to 3.0.1

### ❤️ Thank You

- Ivan Fernando Paz @iferpaz7

# 3.0.0 (2026-08-03)

### ⚠️ Breaking Changes

- Angular 22 compatibility release. ([a989c59](https://github.com/acontplus/acontplus-libs/commit/a989c59))

  BREAKING CHANGE: The affected Angular libraries now require Angular ^22.1.0.

### 🧱 Updated Dependencies

- Updated ng-notifications to 3.0.0
- Updated ng-components to 3.0.0

### ❤️ Thank You

- Ivan Paz

## 2.5.0 (2026-08-03)

### Features

- **release:** add manual dispatch for explicit version releases ([#142](https://github.com/acontplus/acontplus-libs/pull/142))

### 🧱 Updated Dependencies

- Updated utils to 1.2.0
- Updated core to 1.2.0
- Updated ng-notifications to 2.2.0
- Updated ng-components to 2.5.0

### ❤️ Thank You

- Ivan Fernando Paz @iferpaz7

## 2.4.1 (2026-08-03)

### Features

- ⚠️ **angular:** release Angular 22 majors ([#141](https://github.com/acontplus/acontplus-libs/pull/141))

### ⚠️ Breaking Changes

- **angular:** release Angular 22 majors ([#141](https://github.com/acontplus/acontplus-libs/pull/141))

### 🧱 Updated Dependencies

- Updated utils to 1.1.3
- Updated core to 1.1.7
- Updated ng-notifications to 2.1.3
- Updated ng-components to 2.4.1

### ❤️ Thank You

- Ivan Fernando Paz @iferpaz7

## 2.4.0 (2026-07-21)

### 🧱 Updated Dependencies

- Updated ng-components to 2.4.0

## 2.3.1 (2026-07-17)

### Features

- **ng-components:** implement AcpButton v2 component and apply code quality improvements ([#138](https://github.com/acontplus/acontplus-libs/pull/138))

### 🧱 Updated Dependencies

- Updated utils to 1.1.2
- Updated core to 1.1.6
- Updated ng-notifications to 2.1.2
- Updated ng-components to 2.3.0

### ❤️ Thank You

- Devin @devin-ai-integration[bot]
- Emilio Senguana @senguanasoft

## 2.3.0 (2026-07-16)

### 🧱 Updated Dependencies

- Updated ng-components to 2.2.0

## 2.2.9 (2026-07-12)

### 🩹 Fixes

- **release:** sync source package versions with git tags ([#124](https://github.com/acontplus/acontplus-libs/pull/124))

### 🧱 Updated Dependencies

- Updated utils to 1.1.4
- Updated core to 1.1.8
- Updated ng-notifications to 2.1.3
- Updated ng-components to 2.1.34

### ❤️ Thank You

- Ivan Fernando Paz @iferpaz7

## 2.2.8 (2026-07-12)

### 🧱 Updated Dependencies

- Updated utils to 1.1.3
- Updated core to 1.1.7
- Updated ng-notifications to 2.1.2
- Updated ng-components to 2.1.33

## 2.2.7 (2026-07-10)

### 🧱 Updated Dependencies

- Updated utils to 1.1.2
- Updated core to 1.1.6
- Updated ng-components to 2.1.32

## 2.2.6 (2026-07-10)

### 🩹 Fixes

- resolve ng-components build errors and add SCSS exports ([#110](https://github.com/acontplus/acontplus-libs/pull/110))

### 🧱 Updated Dependencies

- Updated utils to 1.1.1
- Updated core to 1.1.5
- Updated ng-notifications to 2.1.1
- Updated ng-components to 2.1.31

### ❤️ Thank You

- Emilio Senguana @senguanasoft

## 2.2.5 (2026-03-10)

### 🧱 Updated Dependencies

- Updated ng-notifications to 2.0.6

## 2.1.1 (2026-03-10)

### 🧱 Updated Dependencies

- Updated utils to 1.1.1
- Updated core to 1.1.5
- Updated ng-notifications to 2.0.6
- Updated ng-components to 2.1.31
