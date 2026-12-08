---
ng-components: patch
---

`acp-tabulator`: a column width dragged by the user is kept across table redraws (container resize,
scrollbar appearing) and when the columns are applied again. A new `width` supplied by the host for
that column replaces the dragged one.
