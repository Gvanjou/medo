# Nondeterministic Automaton for L = {1^i : i ≡ 0 mod 3} ∪ {1^i : i ≡ 0 mod 5}

## Idea

Use nondeterminism to split into two parallel branches at the start via ε-transitions:
one branch checks divisibility by 3 (a 3-state cycle), the other checks divisibility by 5
(a 5-state cycle). The NFA accepts if either branch reaches an accepting state.

## Formal Definition

**M = (Q, Σ, δ, s, F)** where:

- **Q** = { s, q₀, q₁, q₂, p₀, p₁, p₂, p₃, p₄ }
- **Σ** = { 1 }
- **Start state** = s
- **Accepting states** F = { q₀, p₀ }

### Transition Table

| State | ε         | 1     |
|-------|-----------|-------|
| s     | {q₀, p₀} | ∅     |
| q₀    | ∅         | {q₁}  |
| q₁    | ∅         | {q₂}  |
| q₂    | ∅         | {q₀}  |
| p₀    | ∅         | {p₁}  |
| p₁    | ∅         | {p₂}  |
| p₂    | ∅         | {p₃}  |
| p₃    | ∅         | {p₄}  |
| p₄    | ∅         | {p₀}  |

## State Diagram

```
                        ε           1          1          1
                  ┌──────→ ((q₀)) ────→ q₁ ────→ q₂ ──┐
                  │           ↑                         │
                  │           └──────── 1 ──────────────┘
                  │
            ──→  s
                  │
                  │         ε           1          1          1          1          1
                  └──────→ ((p₀)) ────→ p₁ ────→ p₂ ────→ p₃ ────→ p₄ ──┐
                              ↑                                           │
                              └──────────────── 1 ────────────────────────┘
```

- `──→ s` : start state (arrow from nowhere)
- `((q₀))`, `((p₀))` : accepting states (double circles)
- Top branch: 3-state cycle (mod 3)
- Bottom branch: 5-state cycle (mod 5)

## How It Works

1. From **s**, take an ε-transition to **q₀** (mod 3 branch) or **p₀** (mod 5 branch).
2. **Mod 3 branch:** q₀ → q₁ → q₂ → q₀ → … cycles every 3 inputs.
   After reading i symbols, you are at q_{i mod 3}. Accept iff i ≡ 0 (mod 3).
3. **Mod 5 branch:** p₀ → p₁ → p₂ → p₃ → p₄ → p₀ → … cycles every 5 inputs.
   After reading i symbols, you are at p_{i mod 5}. Accept iff i ≡ 0 (mod 5).
4. The NFA accepts if at least one branch reaches an accepting state → **union**.

## Examples

| Input | Length | mod 3 branch | mod 5 branch | Accept? |
|-------|--------|-------------|-------------|---------|
| ε     | 0      | q₀ ✓       | p₀ ✓       | ✓       |
| 111   | 3      | q₀ ✓       | p₃ ✗       | ✓       |
| 11111 | 5      | q₂ ✗       | p₀ ✓       | ✓       |
| 111111| 6      | q₀ ✓       | p₁ ✗       | ✓       |
| 1111111| 7     | q₁ ✗       | p₂ ✗       | ✗       |
| 1^15  | 15     | q₀ ✓       | p₀ ✓       | ✓       |
