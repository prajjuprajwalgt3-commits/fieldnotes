---
title: "Spaced Repetition for Engineering Concepts"
topic: "Learning Science"
difficulty: "Beginner"
reading_time: "5 min"
author: "Maya Lin"
summary: "How to turn dense documentation and debugging discoveries into durable long-term recall without memorizing trivia."
tags: [learning, memory, study-habits]
takeaways:
  - "Test yourself on mental models and trade-offs, not API method signatures."
  - "Wait 24 hours after learning something new before writing your recall prompts."
  - "Keep each prompt atomic: one clear question, one crisp answer."
---

Most engineers try spaced repetition once, create 80 flashcards of syntax trivia, burn out in a week, and conclude it only works for vocabulary. The problem isn't spaced repetition—it's **what** we put on the cards.

## What Is Worth Remembering?

Syntax is cheap to look up. What actually makes you faster is having **mental models, failure modes, and architectural trade-offs** ready in working memory when you're designing a system or debugging at 2 AM.

Compare these two prompts:

| Weak Prompt (Trivia) | Strong Prompt (Mental Model) |
| :--- | :--- |
| "What is the 3rd argument to `bisect.insort`?" | "Why does modulo hashing fail during cluster resizing?" |
| "List every HTTP 4xx status code." | "When should an API return `429` vs `503`?" |

## The 24-Hour Rule

Don't write prompts while you're mid-tutorial. Wait until the next day and ask yourself: *"What surprised me yesterday, or what did I have to re-read three times?"* Those friction points are the highest-leverage items to retain.

> Good learning notes double as retrieval cues: summarize the *why* in your own words first, and only then link to the reference docs.
