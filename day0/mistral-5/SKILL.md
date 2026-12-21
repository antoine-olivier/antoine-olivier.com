---
name: day0-case-decisive-replay
description: "Rejouer hors ligne l'épreuve La Case décisive sur un modèle IA et vérifier les 3 distances exactes."
---

# Rejouer La Case décisive

- **Crédit** : @_antoineolivier · @Rastats (https://github.com/antoine-olivier)
- **Expérience** : `la-case-decisive-2026-12-mistral5-nano` · **SHA-256 cas** : `994fed0f08e2a305e07a7a000ddd6f4e2f32d14cccd6afb33b9417356d7253bf`
- **Candidat** : `mistral-5-nano` (8/8) · **Témoin** : `mistral-large-4` (1/8)
- **Limite** : 8 trios 11×11 (plafond commun 16 384 jetons, 0 outil) : Mistral 5 Nano (6,7B actifs) et Mistral 5 Flash (24,1B actifs) concluent 8/8 en 17,9 s et 47,0 s moy. ; Mistral Large 4 conclut 1/8 et coupe 7/8 au plafond (finish_reason=length).

## Rejeu en une commande

```bash
python cases.py grade cases.json responses.json --out scores.json
```

Utiliser uniquement des entrées publiques ou fictives. Garder toutes les réponses invalides dans le bilan.
