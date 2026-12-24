---
title: "Consistent Hashing Without the Handwaving"
topic: "Distributed Systems"
difficulty: "Intermediate"
reading_time: "6 min"
author: "Aarav Mehta"
summary: "Why naive modulo hashing breaks when cache nodes join or leave, and how virtual nodes on a hash ring keep migrations minimal."
tags: [distributed-systems, caching, algorithms]
takeaways:
  - "Modulo hashing (hash(key) % N) remaps almost every key when N changes."
  - "Consistent hashing places both servers and keys on the same 0..2^32-1 ring."
  - "Virtual nodes (vnodes) prevent hot spots when cluster sizes are small."
---

When you distribute cached objects across `N` servers, the first instinct is to pick the server with `hash(key) % N`. That works—until a single server crashes or you scale from 4 nodes to 5. Suddenly `N` changes, and almost every key hashes to a different bucket, triggering a **cache stampede** against your database.

## The Hash Ring Idea

Consistent hashing decouples key placement from the exact node count. Imagine a circle representing integers from `0` to `2^32 - 1`.

1. Hash each server's identifier (e.g., `cache-01#0`) onto a point on the ring.
2. Hash each incoming key onto the same ring.
3. Walk **clockwise** from the key's position until you hit the first server.

When a node leaves, only the keys that mapped to that node move to its clockwise neighbor. Everyone else stays put.

## Why Virtual Nodes Matter

With only 3 or 4 physical servers, random hashing can leave one server owning 50% of the ring while another owns 10%. The fix is **virtual nodes**: instead of placing each server once on the ring, place it 100–200 times using salted names (`node-1#0`, `node-1#1`, ...).

```python
import bisect
import hashlib

class HashRing:
    def __init__(self, nodes=None, vnodes=100):
        self.vnodes = vnodes
        self.ring = []
        self.owners = {}
        for node in (nodes or []):
            self.add_node(node)

    def _hash(self, value: str) -> int:
        digest = hashlib.md5(value.encode("utf-8")).hexdigest()
        return int(digest[:8], 16)

    def add_node(self, node: str) -> None:
        for i in range(self.vnodes):
            point = self._hash(f"{node}#{i}")
            bisect.insort(self.ring, point)
            self.owners[point] = node

    def get_node(self, key: str) -> str:
        point = self._hash(key)
        idx = bisect.bisect(self.ring, point) % len(self.ring)
        return self.owners[self.ring[idx]]
```

## When to Reach for It

Use consistent hashing whenever you have **stateful caches, sharded queues, or sticky routing** where minimizing key movement during node churn matters more than exact round-robin balance.
