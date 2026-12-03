---
ng-components: patch
---

`acp-vanilla-date-range-picker`: inside `acp-layout` the picker is attached to the layout content
(`.acp-layout__content`) instead of the nearest `.mat-drawer-content`, so nested sidenavs such as
`acp-side-panel-layout` no longer clip it. The horizontal fit is measured against that container
instead of the window, so an input near its right edge no longer opens a narrowed picker with
stacked calendars on desktop.
