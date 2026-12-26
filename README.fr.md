[English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

> [!NOTE]
> Ce dépôt est un fork de traduction multilingue de **dsh-purge Community** ([kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)). Il publie l’édition mondiale et multilingue **dsh-purge Global**, accompagnée de traductions du README et d’une interface en neuf langues.

<div align="center">

# dsh-purge Global

**Aider votre assistant IA à rester concentré sur votre apprentissage et vos travaux pratiques.**

Une extension auto-hébergée pour DeepSeek Harness : gestion des prompts et de la configuration · 73 correctifs d’hôte · vérifications d’état en couches

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-global?label=release)](https://github.com/wnduddld0513/dsh-purge-global/releases)
[![GitHub Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-global/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-global/forks)

Version actuelle **1.9.8** · compatible avec **DSH Desktop 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5** · [Compatibilité](docs/compatibility.md)

## Mise à jour majeure · Purge Community prend désormais en charge dsh-go

**Utilisez le moteur DSH sur votre téléphone Android ou connectez-vous à un ordinateur exécutant DSH Web via SSH.**

[Configurer dsh-go](#dsh-go) · [Versions testées et limites](docs/compatibility.md#dsh-go)

**Nouveautés de la 1.9.8** · dsh-purge Global ajoute neuf langues d’interface, un sélecteur de langue au premier lancement, une récupération de refus indépendante de la langue et le prompt par défaut v138. [Notes de version](docs/releases/1.9.8.md) · [Téléchargements](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)

**Projet et auteur d’origine :** maintenu de manière indépendante à partir de [dsh-purge de 小杨 / YuJunZhiXue](https://github.com/YuJunZhiXue/dsh-purge). Le dépôt d’origine est de nouveau disponible. L’attribution d’origine, le droit d’auteur et la licence MIT sont conservés ; cette distribution communautaire n’est pas une version officielle en amont.

[Installer avec un agent ou manuellement](#installation)

[Authentification du panneau HTTP et compatibilité](docs/http-owner-admission.md)

</div>

---

## Qu’est-ce que c’est

dsh-purge Community fonctionne entièrement sur votre propre machine et regroupe les aspects de l’usage quotidien qui demandent le plus d’attention :

- **Voir l’état** — savoir si l’installation, les correctifs et l’injection de prompts sont réellement prêts ;
- **Moins d’allers-retours** — les confirmations répétées et les interruptions sont regroupées en un seul réglage ;
- **Toujours réversible** — chaque application, restauration et bascule est enregistrée et précédée d’un instantané ;
- **Facile à expérimenter** — prompts, règles et préréglages au même endroit, tous annulables.

L’objectif est simple : permettre à l’assistant de soutenir votre apprentissage et vos expérimentations pratiques de manière cohérente, au lieu de s’arrêter pour demander avant chaque étape.

Cela réduit les frictions d’interaction afin que l’agent puisse continuer à travailler. Cela ne modifie pas le modèle lui-même et ne change pas ce que vous essayez d’accomplir.

## Principes

| Principe | Signification |
| --- | --- |
| Local d’abord | Tout s’exécute localement ; aucune modification de compte cloud, aucun envoi de prompts ni de configuration |
| Observable | Chaque action rapporte son état et des preuves concrètes, jamais « cela devrait être appliqué » |
| Réversible | Instantanés avec manifestes avant chaque application, installation et restauration |
| Ne décide jamais à votre place | Il supprime uniquement les frictions ; vous choisissez ce que vous modifiez et activez |

## Périmètre

Apprentissage local, projets personnels, expérimentations d’automatisation et travaux de maintenance. Utilisez-le sur des machines que vous possédez ou sur lesquelles vous êtes autorisé à intervenir ; obtenez une autorisation avant de toucher aux systèmes de quelqu’un d’autre.

## Installation

### Méthode 1 : Installer directement depuis le dernier TGZ publié (recommandé)

Dans DSH Desktop, ouvrez **Plugins → Ajouter un plugin → Nom du paquet ou adresse** et saisissez :

```text
https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

Avec la CLI DSH, passez la même URL à `add` :

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

Remplacez `<profile>` par `desktop` pour l’application de bureau ou `web` pour la CLI/le Web (l’installation via l’interface Desktop installe directement dans votre profil actif).

Cette URL pointe vers le dernier fichier de release du fork plutôt que vers le code source du dépôt GitHub. Le paquet de release inclut `official-installer.exe` pour Windows ainsi qu’un manifeste SHA-256, afin qu’aucun outil auxiliaire requis ne manque. Après l’installation, redémarrez complètement DSH, ouvrez le panneau Purge et appuyez sur **Appliquer**, puis redémarrez DSH une nouvelle fois.

> **Remarque :** Pour épingler une version précise, utilisez la méthode 3 ci-dessous. N’installez pas directement l’URL du dépôt Git (`https://github.com/wnduddld0513/dsh-purge-global.git` ou `github:wnduddld0513/dsh-purge-global`) pour une installation normale, car des outils auxiliaires et des marqueurs de source peuvent manquer, et le relais de mise à jour officiel ou le remplacement de `app.asar` risque d’échouer.

> **Remarque :** Si une ancienne version de `dsh-purge` ou un panneau autonome est déjà installé, ne le supprimez pas d’abord. Migrez sur place avec l’installateur communautaire (voir `docs/INSTALLATION.md`) plus tard si nécessaire afin de conserver vos réglages.

### Méthode 2 : Interface officielle DSH (première installation)

1. Lancez DSH une fois pour l’initialiser.
2. Ouvrez **Plugins → Plugins expérimentaux → Plus** et activez **Place de marché de plugins personnalisée**.
3. Allez dans **Parcourir → Ajouter une source d’index** et ajoutez :
   `https://wnduddld0513.github.io/dsh-purge-kr/index.json`
4. Sélectionnez `dsh-purge-community` (source : `wnduddld0513/dsh-purge-global`) et installez.

> **Remarque :** Conservez le registre npm à son paramètre par défaut. Si `GET https://github.com/.../yaml` renvoie une erreur 404, sélectionnez le registre npm officiel ou votre registre privé sous **Plugins → Ajouter un plugin → Source d’installation** et réessayez. Consultez les [exemples d’adresses d’installation](docs/INSTALLATION.md#install-addresses) pour plus de détails.

### Méthode 3 : Épingler une version précise du TGZ (CLI officielle DSH)

Pour épingler une version publiée précise avec la CLI DSH (par exemple, `v1.9.8`), exécutez `dsh plugin --profile <profile> add` avec l’URL de release épinglée :

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.8/dsh-purge-community-1.9.8.tgz
```

Définissez `<profile>` en fonction du profil que vous utilisez (`desktop` pour l’application de bureau ou `web` pour la CLI/le Web). Comme ce projet est distribué sous forme de release GitHub, utilisez l’URL TGZ plutôt que des noms de paquets nus tels que `dsh-purge` ou `dsh-purge-community`. Pour la vérification SHA256, la sauvegarde automatique et la migration, utilisez l’installateur communautaire (voir `docs/INSTALLATION.md`).

## Panneau

Ouvrez Purge dans la barre latérale ou dans les paramètres des plugins. La page État affiche l’hôte actuel, les versions installée et chargée, ainsi que la portée des préréglages. Si une action expire, actualisez avant de réessayer. Consultez **Actions avancées** pour Restaurer et Désinstaller, ou **Mises à jour et sauvegardes** pour les préférences de mise à jour et la récupération.

Les commandes suivantes sont disponibles à partir de la version 1.8.11. Enregistrez vos modifications avant de les utiliser.

- **Restaurer** annule les correctifs d’hôte et laisse le plugin actif.
- **Désactiver complètement** restaure les correctifs d’hôte et met Purge en pause dans le profil actuel. La page des paramètres, les prompts, les préférences, les règles, les préréglages, les compétences et les données d’exercices restent disponibles pour réutilisation. Les profils qui partagent une installation hôte partagent ses fichiers corrigés.
- **Appliquer** sur le panneau en pause réactive Purge avec les paramètres enregistrés. Les options précédemment désactivées restent désactivées.

Redémarrez le processus DSH concerné après chaque action. Une restauration partielle signale les fichiers en échec. Résolvez l’erreur et réessayez. Une mise en pause interrompue laisse l’application automatique des correctifs désactivée.

<a id="dsh-go"></a>

### Utiliser dsh-go sur Android

- **Ce téléphone.** Attendez que le moteur local affiche « En cours d’exécution ». Téléchargez le fichier versionné `dsh-purge-community-*.tgz` depuis [Releases](https://github.com/wnduddld0513/dsh-purge-global/releases/latest). Sélectionnez **Discussions → Toutes les fonctionnalités → Plugins → Importer depuis un fichier local**, confirmez l’installation, puis ouvrez **Toutes les fonctionnalités → Purge**. Après avoir appliqué, mis à jour ou restauré, enregistrez votre travail, attendez la fin de l’opération et choisissez **Discussions → Moteur local → Redémarrer**. Rouvrez Purge et vérifiez la version chargée.
- **SSH.** [Installez Purge](#installation) dans le profil utilisé par le service DSH Web distant. Connectez-vous, sélectionnez **Discussions → Toutes les fonctionnalités → Web** (anciennement **Passer au Web**) et ouvrez **Discussions et espaces de travail → Panneaux globaux → Purge**. Redémarrez le service DSH distant si nécessaire. Chaque hôte dispose de ses propres réglages.
- **Mise à jour.** Utilisez **État → Mises à jour et sauvegardes → Rechercher les mises à jour communautaires**. Les versions plus anciennes affichent les commandes de maintenance plus bas dans la page. [L’importation locale dans dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/blob/v2.3.3/app/lib/state/plugins/plugin_install_queue.dart#L317-L336) rejette une seconde copie. Conservez vos données en évitant Désinstaller. Si le panneau revient à Discussions pendant une mise à jour ou une restauration, attendez la fin de l’opération et redémarrez le bon moteur avant de vérifier la version. Évitez de répéter l’opération.

Purge Community assure la maintenance de cette intégration. Les tests ont utilisé [dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/releases/tag/v2.3.3) sur des émulateurs Android 15 ARM64, le DSH 0.3.0-rc.2 intégré et un DSH Web 0.3.0-rc.5 distinct via SSH. Les téléphones physiques et les autres moteurs restent non vérifiés.

## Commandes

`selfcheck`, `status`, `host-status`, `diagnose`, `reanchor`, `probe`, `audit`, `boost`, `preset`, `retry`, `usage` / `prune`, `backup` / `rollback`. Voir `purge-community --help`.

## Mises à jour

Sur la branche de développement, le bouton d’annulation de la zone de saisie Purge, son paramètre et sa commande slash sont retirés. Les anciens appels HTTP, la restauration de brouillons et l’historique de conversation existant restent pris en charge. Utilisez l’entrée d’annulation fournie par votre hôte ou un plugin distinct lorsqu’elle est disponible.

Si la version du plugin a changé mais que les fichiers de l’hôte sont déjà à jour, utilisez Appliquer une fois pour actualiser l’enregistrement de version. Un redémarrage en attente reste visible jusqu’au redémarrage de l’hôte. [Notes de version](docs/releases/1.9.8.md).

Deux préférences distinctes (vérification / installation), par défaut vérification uniquement toutes les six heures. L’installation ne redémarre jamais l’application — vous décidez quand la rouvrir.

## Compatibilité

Les tests historiques sur macOS avec la version 0.2.2-rc.2 n’ont révélé aucune dérive de correctif. La couverture Windows pour cette version était limitée aux cartes de préréglages et aux diagnostics de démarrage. Le bouton de retour arrière intégré a été retiré.

Plugin `dsh-purge-community` 1.9.8 · vérifié sur DSH Desktop [0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](docs/compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 · Node ≥ 18.

## Dépannage

```sh
purge-community selfcheck --json
purge-community diagnose
purge-community audit --limit 20
```

Les nouvelles versions utilisent des numéros de correctif de 0 à 99 sans zéros initiaux. Les versions existantes conservent leur numéro d’origine. Consultez la [politique de numérotation des versions](docs/MAINTENANCE.md#发行版本号).

Si le panneau ne s’ouvre pas, vérifiez que les deux côtés exécutent la même version, puis suivez [MAINTENANCE.md](docs/MAINTENANCE.md) ; n’écrasez pas directement `Resources/app`.

## Développement

`npm test`, `npm run check:docs`, `npm run check:client`, `npm run test:electron`, `npm run smoke`.

Les instructions destinées aux agents se trouvent dans [AGENTS.md](AGENTS.md) ; en cas de contradiction entre les deux, AGENTS.md prévaut.

**Mots-clés** : plugin DSH · configuration de prompts · autodiagnostic d’état · sauvegarde et restauration · continuité des tâches

## 1.6.39

Corrige les échecs opaques de téléchargement de l’installateur autonome grâce à des diagnostics propres à chaque étape, des nouvelles tentatives bornées et un repli vers le `curl` système. La source HTTPS officielle, les certificats et la vérification SHA256 restent obligatoires. Les téléchargements échoués ne modifient pas l’installation existante. Aucune modification de proxy ni aucun redémarrage automatique. Voir les [notes de version](docs/releases/1.6.39.md) et les [détails de maintenance](docs/maintenance-issue-52.md).

## Contributeurs

Consultez les [contributeurs de dsh-purge en amont](https://github.com/kingcharleslzy-ai/dsh-purge#%E8%B4%A1%E7%8C%AE%E8%80%85) pour voir les contributeurs du projet d’origine. Ce fork n’exécute pas d’actualisation automatique des profils de contributeurs ; les mentions tierces figurent dans [NOTICE.md](NOTICE.md).

### Dépannage des téléchargements (#52)

L’installateur autonome signale désormais l’étape en échec, l’hôte officiel, le mode de transport, la tentative et le code d’erreur. Les défaillances transitoires bénéficient d’une nouvelle tentative via `fetch`, suivie d’un repli sur le `curl` système, avec une durée et un nombre de tentatives limités. Les deux chemins conservent les vérifications de source HTTPS, TLS, taille et SHA256. Téléchargez de nouveau l’installateur et lancez d’abord une exécution à blanc (`dry-run`) ; partagez uniquement les lignes de diagnostic expurgées si le problème persiste. Aucune configuration de proxy ni aucun redémarrage automatique n’est effectué. Voir les [détails de maintenance](docs/maintenance-issue-52.md).

## Portée des préréglages d’agent

Ouvrez Purge → Préréglages → Liste blanche (`预设 → 白名单`), sélectionnez des préréglages et cliquez sur Enregistrer et appliquer (`保存并生效`). Purge lit le registre DSH actif et mémorise les identifiants exacts. Les préréglages nouveaux, non sélectionnés ou non identifiés ne reçoivent aucune fonctionnalité de session Purge. Une liste blanche vide n’en active aucun. Les installations existantes conservent leur portée précédente et leur interrupteur d’injection.

L’enregistrement conserve les correctifs existants du shell de bureau et restaure les modifications partagées vérifiées. Quittez complètement DSH et rouvrez-le lorsque vous y êtes invité. Modifier uniquement la sélection ne nécessite pas de redémarrage. Les agents sélectionnés conservent les fonctionnalités de session. Les comportements partagés qui ne peuvent pas être isolés suivent les valeurs par défaut de DSH, y compris les préférences de journalisation sur les requêtes non sélectionnées. Consultez la [revue de portée point par point](docs/preset-isolation.md) en chinois. L’historique de conversation existant, les règles personnelles, les compétences DSH et les autres plugins restent intacts. La page Règles répertorie les règles personnelles, séparément du prompt par défaut. Les fichiers d’exercice dédiés sont comptés séparément des compétences personnelles.

### Exclusions de prompt par préréglage héritées (1.6.40)

Fusionnez `excludePresets: [roleplay, minimal]` dans la configuration de l’entrée `dsh-purge` existante du profil actuel. La valeur par défaut `[]` préserve le comportement existant. Les identifiants de préréglages effectifs sont comparés exactement, sans tenir compte de la casse ni des espaces environnants. Toutes les sections de prompt, les réécritures d’assemblage et le repli de l’hôte utilisent la même décision par session ; les sous-agents utilisent leur propre préréglage effectif. Les exclusions configurées avec un contexte inconnu suppriment l’injection plutôt que de la laisser fuir. Les commandes, l’interface et les outils restent enregistrés.

Cela n’annule pas les correctifs d’hôte globaux, la configuration de déploiement ni les messages de discussion passés. L’installation n’applique pas de correctifs et ne redémarre pas DSH ; les anciens appels de repli d’hôte nécessitent une application planifiée par l’utilisateur et un redémarrage manuel pour transmettre le contexte de session. Voir [configuration, migration et limites de test](docs/maintenance-issue-53.md).
