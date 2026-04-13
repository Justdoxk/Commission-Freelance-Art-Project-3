# Scratch NFT — Interactive NFT Showcase

## Description

Projet freelance réalisé pour une étudiante en art, **Scratch NFT** est une expérience web immersive qui détourne le principe du grattage pour révéler une collection de NFTs.

L'utilisateur interagit avec un canvas plein écran noir qu’il doit "gratter" à la souris. À mesure du mouvement, un effet organique de dispersion de pixels dévoile progressivement les œuvres cachées en dessous.

Le projet repose sur une logique d’exploration visuelle et tactile, transformant une simple galerie NFT en expérience artistique interactive.

---

## Fonctionnalités

* Canvas interactif avec effet de grattage dynamique
* Effet visuel basé sur un nuage de pixels (densité variable selon la vitesse)
* Calcul du pourcentage de surface grattée
* Révélation complète et activation des interactions à partir de 30%
* Affichage dynamique des NFTs
* Redirection vers les pages officielles (Tezos / TzKT)
* Chargement des données via API (fetch)

---

## API & Données

Les NFTs sont récupérés dynamiquement via l’API :
https://api.tzkt.io

Transformation automatique des URI IPFS en HTTP pour affichage web.

---

## Logique technique

* Manipulation du canvas via getImageData
* Suppression progressive du canal alpha pour effet de grattage
* Calcul en temps réel des pixels transparents
* Système de seuil pour déclencher la révélation globale
* Rendering DOM des NFTs après récupération API

---

## Objectif

Créer une expérience artistique digitale mêlant :

* interaction utilisateur
* esthétique glitch / pixel
* découverte progressive

---

## Stack

* HTML5 / CSS3
* JavaScript Vanilla
* Canvas API
* API Tezos (TzKT)

---

## Améliorations possibles

* Ajout d’animations lors du reveal final
* Effet sonore au grattage
* Version mobile optimisée (touch events)
* Mode multi-layer (plusieurs couches à gratter)

---

## Auteur

Projet réalisé en freelance dans un contexte artistique expérimental.
