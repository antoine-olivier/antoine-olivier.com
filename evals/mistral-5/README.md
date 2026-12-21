# La Case décisive — Mistral 5 Nano & Flash vs Mistral Large 4

Reproducible Day-0 spatial benchmark testing three Mistral models on 8 sealed 11×11 paired maze trios (24 grids: base, optimal 1-wall bridge, equal-open-cell decoy). Zero API calls required to explore the interactive page or verify every score locally.

## Measured Results (2026-12-21, shared `max_tokens=16384`, no tools)

| Served Model ID | Exact Trios (3/3) | Mean Latency | Completion Tokens | `finish_reason=length` |
| --- | --- | --- | --- | --- |
| `mistral-5-nano` (6.7B active) | **8 / 8** (1/1 cont., 7/7 unseen) | **17.92 s** | 49,589 (6,199/case) | 0 |
| `mistral-5-flash` (24.1B active) | **8 / 8** (1/1 cont., 7/7 unseen) | 46.95 s | 48,858 (6,107/case) | 0 |
| `mistral-large-4` (witness N-1) | **1 / 8** (1/1 cont., 0/7 unseen) | 120.65 s | 127,596 (15,950/case) | 7 |

**Declared limit.** Mistral Large 4 solved the continuity anchor (`s41-n5`) in 107.45 s, then hit the shared `16,384`-token ceiling while thinking on all 7 unseen trios (`finish_reason=length`, empty text). Raising the ceiling above 32k tokens could recover some Large 4 cases; this experiment measures fixed-budget reasoning efficiency and termination.

## Verify Locally in 2 Commands (Python 3.10+, stdlib only)

```bash
python replay/day0.py verify data/mistral5-flash-receipt.json 8b45908ce0a905a58dc55f690dc5b534c8611facd8c1f511b16c7ab208bc4d73
python replay/cases.py grade data/mistral5-flash-cases.json data/responses-nano.json
python replay/cases.py grade data/mistral5-flash-cases.json data/responses-flash.json
```

## Files

- `index.html` / `flash.html`: standalone zero-API interactive blind duel and live BFS wall simulator.
- `og.jpg` / `og-flash.jpg`: 1200×630 Open Graph preview cards (69 KB).
- `card-4x5-*.jpg`: 1080×1350 social cards (FR & EN, <= 140 KB).
- `data/`: frozen sealed cases, answer-free prompts, SHA-256 receipt, raw responses, and graded scores.
- `replay/`: offline verification scripts (`cases.py`, `day0.py`, `shortcut.py`).
- `SKILL.md` / `ERRATA.md`: minimal public replay skill and corrections ledger.

Credit: Antoine Olivier (`@_antoineolivier` · `@Rastats`, independent researcher).
