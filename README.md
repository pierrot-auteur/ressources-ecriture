# Ressources d'écriture

Boîte à outils personnelle construite avec **Hugo** et le thème [Hugo Foxx](https://github.com/foxihd/hugo-foxx), regroupant mes pense-bêtes typographiques et mes modèles de documents pour **novelWriter**.

🌐 **Accès en ligne :** [site web](https://pierrot-auteur.github.io/ressources-ecriture/)

## Structure du projet

- `hugo.toml` : configuration du site.
- `themes/hugo-foxx/` : thème Hugo Foxx, installé comme sous-module Git.
- `content/` : pages Markdown rangées dans les sections `Guides` et `novelWriting`.
- `static/modeles/` : fichiers sources téléchargeables.
- `assets/css/hugo-foxx/custom.css` : adaptations visuelles.
- `static/js/custom.js` : aperçu impression et copie du modèle Markdown.
- `.github/workflows/hugo.yml` : compilation et déploiement GitHub Pages.

## Consultation en local

Hugo 0.141 ou supérieur est requis.

```sh
git submodule add --branch main https://github.com/foxihd/hugo-foxx themes/hugo-foxx
hugo server
```

Après un clonage ultérieur du dépôt, initialisez le sous-module avec `git submodule update --init --recursive`.

## Utilisation d'un modèle dans novelWriter

1. Ouvrir la page **Modèle de fiche personnage** et cliquer sur **Copier le modèle**.
2. Dans **novelWriter**, créer ou ouvrir le dossier racine **Modèles** (_Templates_).
3. Créer un document de type **Note** nommé `Modèle Personnage` et y coller le contenu.
