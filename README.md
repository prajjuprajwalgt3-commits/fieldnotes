# Fieldnotes — Learning Sharing Website (Jekyll)

A clean, editorial Jekyll application for sharing learning notes, study guides, and mental models.

## Features

- **Learning Notes (`_posts/`)**: Dated notes with `topic`, `difficulty`, `reading_time`, `summary`, `tags`, and optional `takeaways` callouts.
- **Evergreen Study Guides (`_guides/`)**: Structured learning paths and reference guides.
- **Topic & Level Filtering**: Instant client-side filtering on the home feed.
- **Client-Side Search**: Press `/` or `Cmd/Ctrl + K` to search across all notes and guides via `/search.json`.
- **Auto-Generated Table of Contents**: Sticky sidebar outline on desktop for notes and guides.
- **Light & Dark Themes**: Warm paper light mode and charcoal slate dark mode persisted in `localStorage`.
- **SEO, RSS & Sitemap**: Configured with `jekyll-seo-tag`, `jekyll-feed`, and `jekyll-sitemap`.

## Local Development

```bash
bundle install
bundle exec jekyll serve --livereload
```

Then open `http://localhost:4000`.
