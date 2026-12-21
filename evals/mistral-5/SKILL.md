---
name: day0-case-decisive-replay
description: "Rejouer hors ligne l'épreuve The Decisive Cell sur un modèle IA et vérifier les 3 distances exactes."
---

# Rejouer The Decisive Cell

- **Crédit** : Antoine Olivier · antoine-olivier.com (https://github.com/antoine-olivier)
- **Expérience** : `eval-2026-12-mistral5-nano` · **SHA-256 cas** : `994fed0f08e2a305e07a7a000ddd6f4e2f32d14cccd6afb33b9417356d7253bf`
- **Candidat** : `mistral-5-nano` (8/8) · **Témoin** : `mistral-large-4` (1/8)
- **Limite** : 8 sealed 11x11 mazes (24 grids, shared 16,384-token cap, no tools): Mistral Large 4 solved s41-n5 in 107.5 s, then hit finish_reason=length while thinking on all 7 unseen cases.

## Rejeu en une commande

```bash
python replay/cases.py grade data/mistral5-flash-cases.json data/responses-nano.json
```

Utiliser uniquement des entrées publiques ou fictives. Garder toutes les réponses invalides dans le bilan.
