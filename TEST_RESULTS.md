# Test results

Real local run, Node v24.22.1, 2026-12-09.

## Price grounding

SOL reference price at call time: $59.98 at 2026-12-08 23:01 UTC
(2026-12-09 ~06:01 WIB), 24h range $58.58–$61.16, -17% on the week
(finance search, Finnhub SOL/USDT snapshot). Swing for the
retracement: Dec 5 low $53.02, Dec 6 high $63.00, Dec 6 low $56.49.
61.8% retracement: 63.00 − 0.618 × (63.00 − 53.02) = $56.83.

## Run

Command: `MAKEFUN_OUTPUT_DIR=/tmp/out-u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b node main.ts`

Output (stdout, exit 0):

```
**$56.83** — SOL low next 24h: -17% week puts $58.58 at risk; below it, 61.8% retrace of $53.02→$63.00 targets $56.83, above Dec 6's $56.49 low.
```

- Exit code 0, zero errors.
- `cmp` of the written `entry.txt` against the repo `entry.txt`:
  identical.
- Python check of the written file: 144 characters, 148 UTF-8 bytes,
  1 line, no trailing newline (gate: 180 characters).
- `.makefun/owner.json`: 58 bytes, wallet
  `G9dDsodYieJBpsE5wBZS2drwBBRrRCF6ait6z7fhdod`.
- `README.md` contains 3 live make.fun badges (bounty, rank, reward).
- Package files: `.makefun/owner.json`, `LICENSE`, `README.md`,
  `entry.txt`, `main.ts`, `TEST_RESULTS.md`.

## Validation inside main.ts

The entrypoint rejects, before writing anything: length outside
1–180 characters, any line break, edge/only whitespace, double
spaces, an opening that is not the bold predicted low, and any
missing grounding detail (61.8% retrace, the $53.02→$63.00 swing,
$58.58, $56.49). After writing, it reads `entry.txt` back and fails
if the round-trip differs.
