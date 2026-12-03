---
ng-components: minor
---

`acp-vanilla-date-range-picker`: new inputs `drops` (`auto` | `down` | `up`, default `auto`, as it
was hardcoded before) and `opens` (`left` | `right` | `center`, default `center`).

Inside `acp-layout` the picker is attached to the sidenav content (`.mat-drawer-content`) instead
of `<body>`, so it scrolls with the page and no longer adds a second scrollbar to `<body>`. `auto`
now measures the visible area instead of the parent's `scrollHeight`: it opens below when it fits,
above when it only fits above, and below (the page scrolls) when it fits in neither.

Styles: the hover of days and predefined ranges is visible again (it used the panel's own
background color), and calendar cells and panel font size match the original library (24px rows,
15px panel font).
