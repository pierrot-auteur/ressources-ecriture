---
title: "Configuration du correcteur orthographique (Windows)"
date: 2026-12-03
weight: 20
description: "Installer le dictionnaire français requis par novelWriter sous Windows."
---

Sous Windows, le correcteur orthographique de novelWriter s’appuie sur un dictionnaire externe. Pour activer la vérification en français (`fr_FR`) après une installation avec `setup.exe`, ajouter les fichiers du dictionnaire en suivant l’une des méthodes ci-dessous.

### Installation automatique via PowerShell (recommandé)

Ouvrir PowerShell et exécuter le bloc suivant. Il crée le dossier `%LOCALAPPDATA%\enchant\hunspell` et télécharge les fichiers du dictionnaire français depuis le dépôt [LibreOffice Dictionaries](https://github.com/LibreOffice/dictionaries), en les enregistrant sous les noms attendus par le projet :

```powershell
# Arrêter le script dès qu'une commande échoue.
$ErrorActionPreference = "Stop"

# Dossier où Enchant recherche les dictionnaires Hunspell.
$dest = Join-Path $env:LOCALAPPDATA "enchant\hunspell"

# Emplacement des fichiers du dictionnaire français.
$baseUrl = "https://raw.githubusercontent.com/LibreOffice/dictionaries/master/fr_FR/dictionaries"

New-Item -Path $dest -ItemType Directory -Force | Out-Null
Invoke-WebRequest -Uri "$baseUrl/fr.aff" -OutFile (Join-Path $dest "fr_FR.aff")
Invoke-WebRequest -Uri "$baseUrl/fr.dic" -OutFile (Join-Path $dest "fr_FR.dic")
```

### Alternative manuelle (hors ligne)

Récupérer les fichiers depuis une installation locale de LibreOffice ou Firefox, ou depuis un dossier de dictionnaires déjà disponible hors ligne :

1. Ouvrir l'Explorateur de fichiers Windows, saisir `%LOCALAPPDATA%` dans la barre d'adresse et appuyer sur **Entrée**.
2. Créer l'arborescence `enchant\hunspell` (par exemple `C:\Users\<VotreNom>\AppData\Local\enchant\hunspell`).
3. Y copier les deux fichiers en les nommant exactement **`fr_FR.dic`** et **`fr_FR.aff`**.
4. Redémarrer novelWriter.

{{< script "js/custom.js" >}}
