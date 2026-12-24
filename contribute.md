---
layout: page
title: Share a Learning Note
permalink: /contribute/
description: How to publish your own study notes, TILs, and worked examples to Fieldnotes.
---
<div class="prose contribute-prose">
  <p>
    Every note in <strong>Fieldnotes</strong> is a plain Markdown file stored in <code>_posts/</code> (for dated learning notes and TILs) or <code>_guides/</code> (for evergreen study guides). Writing in Markdown keeps notes portable, version-controlled, and easy to review.
  </p>

  <h2>1. Create a new note file</h2>
  <p>
    Add a file to <code>_posts/</code> named <code>YYYY-MM-DD-your-title.md</code> using the frontmatter template below:
  </p>

<pre><code>---
title: "Understanding Consistent Hashing"
topic: "Distributed Systems"
difficulty: "Intermediate"
reading_time: "6 min"
author: "Your Name"
summary: "Why naive modulo hashing breaks when nodes join or leave, and how hash rings solve it."
tags: [distributed-systems, caching, algorithms]
takeaways:
  - "Modulo hashing remaps nearly all keys when cluster size changes."
  - "Consistent hashing maps both nodes and keys onto a 0..2^32-1 ring."
  - "Virtual nodes smooth out uneven key distribution."
---

Write your explanation, diagrams, and code examples here...</code></pre>

  <h2>2. Preview locally with Jekyll</h2>
  <p>
    Run the local development server with live reload to check formatting, code blocks, and search indexing:
  </p>

<pre><code>bundle exec jekyll serve --livereload</code></pre>

  <h2>3. What makes a great learning note?</h2>
  <ul>
    <li><strong>Start with the intuition:</strong> Explain <em>why</em> a concept exists before diving into notation or syntax.</li>
    <li><strong>Include a concrete example:</strong> A 10-line runnable snippet or worked calculation is worth paragraphs of theory.</li>
    <li><strong>List 2–3 key takeaways:</strong> Help readers reviewing the topic weeks later grasp the core insight immediately.</li>
  </ul>
</div>
