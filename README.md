# Ressources d'écriture

Boîte à outils personnelle sous forme de site statique regroupant mes pense-bêtes typographiques et mes modèles de documents pour **novelWriter**.

🌐 **Accès en ligne :** [site web](https://pierrot-auteur.github.io/ressources-ecriture/)

## Structure du projet

- `index.html` : Page d'accueil du site statique.
- `guides/pense-bete-typographie.html` : Pense-bête typographique et codes Windows, avec aperçu avant impression et export PDF (A4 paysage, 2 colonnes).
- `modeles-novelwriter/modele-fiche-personnage.html` : Visionneuse web avec copie en un clic et téléchargement direct du modèle.
- `modeles-novelwriter/modele-fiche-personnage.md` : Source Markdown vierge de la fiche personnage.
- `assets/` : Feuilles de style CSS modulaires et scripts JavaScript natifs (navigation, aperçu impression, chargement Markdown).

## Consultation en local

Ce site utilise des modules JavaScript (`type="module"`) et l'API `fetch` pour charger les fichiers Markdown. Pour le tester en local, ouvrez le dossier via un serveur HTTP (par exemple l'extension _Live Server_ dans VS Code ou `python -m http.server`).

## Utilisation d'un modèle dans novelWriter

1. Ouvrir `modeles-novelwriter/modele-fiche-personnage.html` et cliquer sur **Copier le modèle**.
2. Dans **novelWriter**, créer ou ouvrir le dossier racine **Modèles** (_Templates_).
3. Créer un document de type **Note** nommé `Modèle Personnage` et y coller le contenu.
