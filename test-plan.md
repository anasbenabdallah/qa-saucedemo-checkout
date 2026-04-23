# Plan de Test – Flux de commande SauceDemo

## 1. Objectif

Ce plan de test décrit la validation end-to-end du processus de commande sur l’application SauceDemo, depuis la connexion jusqu’à la confirmation de commande.

## 2. Portée (Scope)

Le test couvre les étapes suivantes du parcours utilisateur :

- Connexion
- Consultation des produits
- Ajout au panier
- Vérification du panier
- Processus de checkout (Step 1 et Overview)
- Confirmation de la commande

## 3. Pages concernées

- Page de connexion
- Page des produits (Inventory)
- Page du panier (Cart)
- Page de checkout (Information et Overview)
- Page de confirmation

## 4. Hypothèses

- L’application est accessible et fonctionne correctement
- Le compte de test `standard_user` est valide
- Les produits, prix et taxes sont correctement configurés
- L’environnement de test est stable

## 5. Limitations

- Un seul utilisateur utilisé (`standard_user`)
- Aucun test multi-navigateurs
- Aucun test mobile
- Aucun test de performance ou de charge
- Données de test non dynamiques

## 6. Risques

- Modification de l’interface utilisateur (UI)
- Erreurs de calcul des prix ou taxes
- Problèmes de navigation entre les pages
- Sélecteurs instables (classes CSS changeantes)
- Temps de réponse du site pouvant provoquer des timeouts

## 7. Scénarios de test

### 7.1 Connexion

- Vérifier que l’utilisateur peut se connecter avec des identifiants valides
- Vérifier la redirection vers la page des produits

### 7.2 Ajout au panier

- Ajouter au moins deux produits au panier
- Vérifier que le badge du panier affiche le nombre correct de produits

### 7.3 Vérification du panier

- Vérifier que les produits ajoutés sont affichés dans le panier
- Vérifier que les prix des produits sont corrects

### 7.4 Processus de checkout

- Remplir les informations de l’utilisateur (prénom, nom, code postal)
- Vérifier que les informations de commande sont correctes (total, taxes, etc.)

### 7.5 Confirmation de la commande

- Vérifier que la commande est confirmée avec le message "Thank you for your order!"
- Image de confirmation visible
- Bouton "Back Home" visible et fonctionnel
- Vérifier la redirection vers la page des produits après confirmation
