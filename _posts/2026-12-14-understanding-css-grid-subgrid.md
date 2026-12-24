---
title: "Aligning Nested Cards with CSS Subgrid"
topic: "Design & Web"
difficulty: "Beginner"
reading_time: "4 min"
author: "Elena Rostova"
summary: "Solving the classic uneven-card-title alignment problem in pure CSS without fixed heights or JavaScript."
tags: [css, layout, web-design]
takeaways:
  - "grid-template-rows: subgrid lets child cards inherit row tracks from their parent grid."
  - "Titles, summaries, and footers align across sibling cards regardless of text length."
  - "Supported across all modern evergreen browsers."
---

Every multi-column card grid hits the same visual snag: Card A has a one-line title, Card B has a two-line title, and suddenly the summaries and action links below them no longer line up horizontally.

## The Subgrid Pattern

Instead of guessing `min-height` values on headings, let each card span 3 rows of the parent grid and adopt those rows with `subgrid`:

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  row-gap: 0.65rem;
}
```

## Why It Works

Because `.card` spans three parent tracks (`title`, `summary`, `footer`), the parent grid automatically sizes each row track to fit the tallest item in that row across **all** cards in the same horizontal band. No JavaScript measurement, no clipped text, and clean responsive wrapping.
