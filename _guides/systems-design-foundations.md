---
title: "Systems Design Mental Models"
topic: "Distributed Systems"
difficulty: "Foundational"
reading_time: "12 min"
prerequisites: "Basic networking & HTTP"
summary: "A structured guide to latency budgets, backpressure, idempotency, and graceful degradation in real-world services."
tags: [systems-design, reliability, architecture]
takeaways:
  - "Every network call needs a timeout, a retry budget, and a fallback."
  - "Idempotency keys turn unsafe retries into safe operations."
  - "Backpressure protects downstream databases better than unbounded queues."
---

Designing reliable backend systems is less about memorizing vendor architectures and more about applying a small set of durable principles under load.

## 1. Timeouts and Retry Amplification

Never leave an outbound HTTP or RPC client with an infinite timeout. When a downstream service slows down, hanging requests exhaust thread pools and connection limits upstream.

When adding retries:
- Use **exponential backoff with jitter** so clients don't synchronize into a thundering herd.
- Enforce a **retry budget** (e.g., never retry more than 10% of total requests) to avoid amplifying an outage by 3x–5x.

## 2. Idempotency by Default

Networks drop responses. If a client times out after sending `POST /charges`, it doesn't know whether the payment succeeded. Require an `Idempotency-Key` header on state-mutating endpoints and store the first response so safe retries return the exact same result.

## 3. Backpressure Over Unbounded Queues

An unbounded in-memory queue hides overload until the process runs out of memory and crashes. Prefer bounded queues that shed load early with `429 Too Many Requests` or `503 Service Unavailable`, keeping latency predictable for requests that *are* admitted.
