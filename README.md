# Ressources d'écriture

Boîte à outils personnelle construite avec **Hugo** et le thème [Hugo Foxx](https://github.com/foxihd/hugo-foxx), regroupant mes pense-bêtes typographiques et mes modèles de documents pour **novelWriter**.

🌐 **Accès en ligne :** [site web](https://pierrot-auteur.github.io/ressources-ecriture/)

## Structure du projet

- `hugo.toml` : configuration du site.
- `themes/hugo-foxx/` : thème Hugo Foxx, installé comme sous-module Git.
- `content/` : pages Markdown rangées dans les sections `Guides` et `Ressources novelWriter`.
- `static/modeles/` : fichiers sources téléchargeables.
- `assets/css/hugo-foxx/custom.css` : adaptations visuelles.
- `assets/js/custom.js` : copie des modèles Markdown et des blocs de code, et impression du pense-bête ; traitée par le pipeline d’assets Hugo.
- `.github/workflows/hugo.yml` : compilation et déploiement GitHub Pages.

## Développement local

Hugo Extended 0.168.0 est requis, comme dans la CI. Pour cloner le dépôt avec le thème :

```sh
git clone --recurse-submodules https://github.com/pierrot-auteur/ressources-ecriture.git
cd ressources-ecriture
hugo server
```

Si le dépôt est déjà cloné sans son thème, initialiser le sous-module avec :

```sh
git submodule update --init --recursive
```

Pour vérifier la version de production localement, exécuter `hugo --gc --minify`. Le site généré se trouve dans `public/`, dossier qui n’a pas à être commité.

## Maintenance

- `themes/hugo-foxx/` est verrouillé par le pointeur du sous-module Git ; les mises à jour du thème se font en révisant ce pointeur.
- Les overrides dans `layouts/` adaptent le titre, le menu et le panneau d’actions aux besoins du site. `assets/js/hugo-foxx.js` remplace volontairement le script homonyme du thème pour conserver le suivi du sommaire et intégrer les actions de page sans afficher les contrôles BionRead, partage et impression intégrés au thème.
- Goldmark autorise le HTML brut car les pages utilisent des composants éditoriaux HTML. Le contenu doit rester écrit et relu dans ce dépôt ; ne pas y publier du Markdown provenant de sources non fiables.
- L’historique Git et les versions du sous-module constituent le suivi des changements ; un changelog séparé n’est pas utile tant que le site n’a pas de versions publiées distinctes.

## Déploiement sur GitHub Pages

Dans les paramètres du dépôt GitHub, choisir **Settings > Pages > Build and deployment > Source: GitHub Actions**. Le workflow `.github/workflows/hugo-ci.yml` compile les pull requests vers `main` sans déployer. Une fois ce workflow présent sur `main`, il se lancera automatiquement sur les prochaines PR. Le workflow `.github/workflows/hugo.yml` compile et déploie le site à chaque push sur `main` ; il peut aussi être lancé manuellement depuis l’onglet **Actions**.

L’adresse du site et son chemin de base sont configurés dans `hugo.toml`. Le workflow reconstruit le site à chaque déploiement : il n’est pas nécessaire de versionner `public/`.

## Utilisation d'un modèle dans novelWriter

1. Ouvrir la page **Modèle de fiche personnage** et cliquer sur **Copier le modèle**.
2. Dans **novelWriter**, créer ou ouvrir le dossier racine **Modèles** (_Templates_).
3. Créer un document de type **Note** nommé `Modèle Personnage` et y coller le contenu.
