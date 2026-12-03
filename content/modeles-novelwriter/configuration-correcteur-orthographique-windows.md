---
title: "Configuration du correcteur orthographique (Windows)"
date: 2026-12-03
weight: 20
description: "Installer le dictionnaire français requis par novelWriter sous Windows."
---

Le projet novelWriter documenté dans le dépôt [Atryone](https://github.com/pierrot-auteur/atryone#configuration-du-correcteur-orthographique-windows) utilise le dictionnaire français (`fr_FR`). Si vous l’installez sur un nouveau PC Windows à l’aide de `setup.exe`, installez aussi les fichiers du dictionnaire en suivant l’une des méthodes ci-dessous.

### Installation automatique via PowerShell (recommandé)

Ouvrez PowerShell et exécutez le bloc suivant. Il crée le dossier `%LOCALAPPDATA%\enchant\hunspell` et télécharge les fichiers du dictionnaire français depuis le dépôt [LibreOffice Dictionaries](https://github.com/LibreOffice/dictionaries), en les enregistrant sous les noms attendus par le projet :

```powershell
$ErrorActionPreference = "Stop"
$dest = Join-Path $env:LOCALAPPDATA "enchant\hunspell"
$baseUrl = "https://raw.githubusercontent.com/LibreOffice/dictionaries/master/fr_FR/dictionaries"

New-Item -Path $dest -ItemType Directory -Force | Out-Null
Invoke-WebRequest -Uri "$baseUrl/fr.aff" -OutFile (Join-Path $dest "fr_FR.aff")
Invoke-WebRequest -Uri "$baseUrl/fr.dic" -OutFile (Join-Path $dest "fr_FR.dic")
```

### Alternative manuelle (hors ligne)

Vous pouvez copier les fichiers depuis une installation locale de LibreOffice ou Firefox, ou depuis le dossier `dictionnaires/` du dépôt Atryone, si vous l'avez cloné :

1. Ouvrez l'Explorateur de fichiers Windows, saisissez `%LOCALAPPDATA%` dans la barre d'adresse et appuyez sur **Entrée**.
2. Créez l'arborescence `enchant\hunspell` (par exemple `C:\Users\<VotreNom>\AppData\Local\enchant\hunspell`).
3. Copiez-y les deux fichiers en veillant à les nommer exactement **`fr_FR.dic`** et **`fr_FR.aff`**.
4. Redémarrez novelWriter.
