# Test QA – Flux de commande (SauceDemo)

## Objectif

Valider le parcours utilisateur complet d'e-commerce sur SauceDemo :
Connexion → Ajout au panier → Paiement → Confirmation de commande

## Application

https://www.saucedemo.com

## Identifiants de Test

- Nom d'utilisateur : standard_user
- Mot de passe : secret_sauce

---

## Outils Utilisés

- Playwright (tests E2E)

---

## Couverture des Tests

- Fonctionnalité de connexion
- Ajout de produits au panier
- Validation du panier
- Processus de paiement
- Calcul des prix (Total des articles + Taxes = Total)
- Confirmation de commande

---

## Exécuter les Tests

```bash
npm install
npx playwright test
```

---

## Résultat Attendu

L'utilisateur peut placer une commande et voir :
**"Thank you for your order!"**

---

## Structure du Projet

- `test-plan.md` → Plan de test
- `tests/checkout.spec.js` → Test automatisé

---

## Notes

Focus était placé sur :

- Consistance des données
- Validation de l'interface utilisateur
- Reliabilité du parcours d'end-to-end
