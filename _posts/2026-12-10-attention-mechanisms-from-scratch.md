---
title: "Scaled Dot-Product Attention from Scratch"
topic: "Machine Learning"
difficulty: "Deep Dive"
reading_time: "8 min"
author: "Devon Park"
summary: "A step-by-step walkthrough of Queries, Keys, Values, and why dividing by sqrt(d_k) keeps gradients healthy."
tags: [transformers, deep-learning, pytorch]
takeaways:
  - "Attention computes a weighted average of Values based on Query-Key similarity."
  - "Dividing by sqrt(d_k) prevents dot products from growing too large and saturating softmax."
  - "Causal masking sets future positions to -infinity before softmax."
---

Self-attention lets every token in a sequence look at every other token and decide how much information to borrow from it. Despite the hype, the core math is just three matrix multiplications and a softmax.

## Queries, Keys, and Values

Think of a library lookup:

- **Query (`Q`)**: What the current token is looking for.
- **Key (`K`)**: What each token advertises it contains.
- **Value (`V`)**: The actual information each token passes along if matched.

We measure compatibility with `Q @ K.T`, scale it, normalize with softmax to get attention weights summing to `1`, and multiply by `V`.

```python
import math
import torch
import torch.nn.functional as F

def scaled_dot_product_attention(Q, K, V, mask=None):
    d_k = Q.size(-1)
    scores = (Q @ K.transpose(-2, -1)) / math.sqrt(d_k)
    if mask is not None:
        scores = scores.masked_fill(mask == 0, float("-inf"))
    weights = F.softmax(scores, dim=-1)
    return weights @ V, weights
```

## Why Divide by `sqrt(d_k)`?

If `Q` and `K` have independent entries with mean `0` and variance `1`, their dot product has variance `d_k`. When `d_k` is 64 or 128, large dot products push `softmax` into flat regions where gradients approach zero. Dividing by `math.sqrt(d_k)` brings the variance back to `1`, keeping training stable.
