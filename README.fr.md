[English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

> [!NOTE]
> Ce dépôt est un fork de traduction multilingue de **dsh-purge Community** ([kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)). Il publie l'édition mondiale multilingue **dsh-purge Global**, avec des traductions du README et une interface en neuf langues.

<div align="center">

# dsh-purge Global

**Aider votre assistant IA à rester concentré sur votre apprentissage et vos travaux pratiques.**

Une extension auto-hébergée pour DeepSeek Harness : gestion des prompts et de la configuration · 73 correctifs hôte · vérifications d'état en couches

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-global?label=release)](https://github.com/wnduddld0513/dsh-purge-global/releases)
[![GitHub Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-global/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-global/forks)

Version actuelle **1.9.8** · prend en charge **DSH Desktop 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5** · [Compatibilité](docs/compatibility.md)

## Mise à jour majeure · Purge Community prend désormais en charge dsh-go

**Utilisez le moteur DSH sur votre téléphone Android ou connectez-vous à un ordinateur exécutant DSH Web via SSH.**

[Configurer dsh-go](#dsh-go) · [Versions testées et limites](docs/compatibility.md#dsh-go)

**Nouveautés de la version 1.9.8** · dsh-purge Global ajoute neuf langues d'interface, un sélecteur de langue au premier lancement, une récupération après refus indépendante de la langue et le prompt par défaut v138. [Notes de version](docs/releases/1.9.8.md) · [Téléchargements](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)

**Projet et auteur d'origine :** maintenu indépendamment à partir de [dsh-purge de 小杨 / YuJunZhiXue](https://github.com/YuJunZhiXue/dsh-purge). Le dépôt d'origine est de nouveau disponible. L'attribution d'origine, les droits d'auteur et la licence MIT sont conservés ; cette distribution communautaire n'est pas une version officielle en amont.

[Installer avec un agent ou manuellement](#install)

[Authentification et compatibilité du panneau HTTP](docs/http-owner-admission.md)

</div>

---

## Ce que c'est

dsh-purge Community fonctionne entièrement sur votre propre machine et regroupe les aspects de l'usage quotidien qui demandent le plus d'attention :

- **Voir l'état** — vérifier si l'installation, les correctifs et l'injection de prompt sont réellement prêts ;
- **Moins d'allers-retours** — les confirmations répétées et les interruptions sont regroupées dans un seul paramètre ;
- **Toujours réversible** — chaque application, restauration et bascule est enregistrée et précédée d'un instantané ;
- **Facile à expérimenter** — prompts, règles et préréglages au même endroit, tous annulables.

L'objectif est simple : permettre à l'assistant de soutenir votre apprentissage et vos expériences pratiques de manière cohérente, au lieu de s'arrêter pour demander avant chaque étape.

Il réduit les frictions d'interaction afin que l'agent puisse continuer à travailler. Il ne modifie ni le modèle lui-même ni ce que vous cherchez à accomplir.

## Principes

| Principe | Signification |
| --- | --- |
| Local d'abord | Tout s'exécute localement ; aucune modification de compte cloud, aucun envoi de prompts ou de configuration |
| Observable | Chaque action rapporte son état et ses preuves, jamais « cela devrait être appliqué » |
| Réversible | Instantanés avec manifestes avant chaque application, installation et restauration |
| Ne décide jamais à votre place | Il supprime uniquement les frictions ; vous choisissez ce que vous modifiez et activez |

## Portée

Apprentissage local, projets personnels, expériences d'automatisation et travaux de maintenance. Utilisez-le sur des machines que vous possédez ou sur lesquelles vous êtes autorisé à intervenir ; obtenez une autorisation avant de toucher aux systèmes de quelqu'un d'autre.

## Installation

**Demandez à votre agent** en copiant cette requête :

> Install the latest stable release of https://github.com/wnduddld0513/dsh-purge-global into the DSH instance I use. Read the installation section in AGENTS.md first. If an older Purge is installed, migrate it in place and keep my settings. Report the installed version and profile. Leave the restart to me.

**Installer manuellement dans DSH Desktop**

1. Ouvrez Plugins → Découvrir → Ajouter une source d'index. Si Découvrir n'apparaît pas, activez le marché de plugins personnalisé dans Plugins → Plugins expérimentaux → Plus.
2. Collez `https://wnduddld0513.github.io/dsh-purge-global/index.json`, enregistrez et sélectionnez **dsh-purge Global**.
3. Vérifiez que le dépôt est `wnduddld0513/dsh-purge-global`, cliquez sur Installer, puis vérifiez la version dans la liste des plugins installés.

Les mainteneurs de catalogue peuvent synchroniser les cibles d'installation versionnées depuis l'[index dsh-purge Global](https://wnduddld0513.github.io/dsh-purge-global/index.json). Faites correspondre le nom du paquet et le dépôt, et conservez la version et le commit provenant de la même entrée.

Laissez le registre npm sur sa valeur fonctionnelle. Si pnpm demande `github.com/…/yaml` et obtient une erreur 404, ouvrez Ajouter un plugin, collez le lien TGZ versionné depuis la [dernière version stable](https://github.com/wnduddld0513/dsh-purge-global/releases/latest) dans le champ du paquet, sélectionnez le registre npm officiel (ou votre registre privé fonctionnel) et réessayez.

- Installations existantes de l'ancien Purge ou du panneau autonome : utilisez l'installateur communautaire ci-dessous pour une migration sur place qui préserve vos paramètres.
- Les utilisateurs CLI/Web qui disposent déjà de `dsh` dans leur PATH et utilisent le profil `web` peuvent employer la commande officielle ci-dessous. Les utilisateurs Desktop ne doivent pas télécharger un autre hôte npx pour installer dans leur profil de bureau existant.

```sh
dsh plugin --profile web add "https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.8/dsh-purge-community-1.9.8.tgz"
```

Utilisez le profil réel de l'instance et `DSH_HOME`. Ce projet est distribué via GitHub ; ne substituez pas de noms de paquets npm nus. La commande officielle n'exécute pas notre vérification SHA256 supplémentaire des releases, notre instantané de migration ni notre enveloppe de restauration.

Les [commandes d'installation copiables pour macOS, Windows et Linux](docs/INSTALLATION.md) commencent par le téléchargement du script ; aucun clone source n'est requis. macOS utilise par défaut `/Applications/DeepSeek Harness.app` ; Windows exige un exécutable identifié de manière unique (sinon passez `-DshExe`). Ouvrez DSH une première fois pour initialiser son profil. Les chemins, les emplacements home/profil personnalisés et les commandes de récupération sont expliqués dans le [guide d'installation](docs/INSTALLATION.md).

Le mode simulation (dry-run) vérifie les prérequis, le téléchargement et la somme SHA256, mais **pas** l'installation des dépendances ni le démarrage de l'application. Les scripts/bootstrap proviennent de la branche master de ce dépôt ; la somme de contrôle de l'archive ne constitue pas une signature indépendante pour ces scripts. Une installation réelle crée un instantané et invoque la CLI officielle sélectionnée. Pour les versions desktop dépaquetées, elle peut réparer `app/runtime` ; sur les hôtes Linux en lecture seule, elle peut préparer une copie hôte appartenant à l'utilisateur et basculer un lanceur utilisateur après réussite. Elle n'applique jamais de correctifs hôte, ne redémarre jamais DSH automatiquement et ne modifie ni le proxy ni le registre npm global.

Notez le code de sortie, la version installée et l'identifiant de sauvegarde. L'application en cours d'exécution peut conserver l'ancienne version jusqu'à ce que l'utilisateur la rouvre manuellement. `purge-community` est une commande locale au profil, pas nécessairement présente dans le PATH global ; consultez [Récupération CLI](docs/INSTALLATION.md#cli-rollback). Références officielles : [installation de bundle](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/develop/basic/publish.md) et [marchés de plugins](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/plugin-market.md).

## Panneau

Ouvrez Purge dans la barre latérale ou dans les paramètres du plugin. La page État affiche l'hôte actuel, les versions installée et chargée, ainsi que la portée des préréglages. Si une action expire, actualisez avant de réessayer. Consultez **Actions avancées** pour Restaurer et Désinstaller, ou **Mises à jour et sauvegardes** pour les préférences de mise à jour et la récupération.

Les contrôles suivants sont disponibles à partir de la version 1.8.11. Enregistrez vos modifications avant de les utiliser.

- **Restaurer** annule les correctifs hôte et laisse le plugin actif.
- **Désactiver complètement** restaure les correctifs hôte et met Purge en pause dans le profil actuel. La page de paramètres, les prompts, les préférences, les règles, les préréglages, les compétences et les données d'exercice restent disponibles pour une réutilisation ultérieure. Les profils partageant une même installation hôte partagent ses fichiers corrigés.
- **Appliquer** sur le panneau en pause réactive Purge avec les paramètres enregistrés. Les options précédemment désactivées restent désactivées.

Redémarrez le processus DSH concerné après chaque action. Une restauration partielle signale les fichiers en échec. Résolvez l'erreur et réessayez. Une pause interrompue maintient l'application automatique des correctifs désactivée.

<a id="dsh-go"></a>

### Utiliser dsh-go sur Android

- **Ce téléphone.** Attendez que le moteur local affiche En cours d'exécution. Téléchargez le fichier versionné `dsh-purge-community-*.tgz` depuis [Releases](https://github.com/wnduddld0513/dsh-purge-global/releases/latest). Choisissez **Chats → All features → Plugins → Import from local file**, confirmez l'installation, puis ouvrez **All features → Purge**. Après avoir appliqué, mis à jour ou restauré, enregistrez votre travail, attendez la fin de l'opération et choisissez **Chats → Local engine → Restart**. Rouvrez Purge et vérifiez la version chargée.
- **SSH.** [Installez Purge](#install) dans le profil utilisé par le service DSH Web distant. Connectez-vous, sélectionnez **Chats → All features → Web** (anciennement **Switch to Web**) et ouvrez **Chats and workspaces → Global panels → Purge**. Redémarrez le service DSH distant lorsque cela est nécessaire. Chaque hôte dispose de ses propres paramètres.
- **Mise à jour.** Utilisez **État → Mises à jour et sauvegardes → Rechercher des mises à jour communautaires**. Les versions plus anciennes affichent les contrôles de maintenance plus bas sur la page. L'[import local dans dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/blob/v2.3.3/app/lib/state/plugins/plugin_install_queue.dart#L317-L336) rejette une seconde copie. Préservez vos données en évitant Désinstaller. Si le panneau revient à Chats pendant une mise à jour ou une restauration, attendez la fin de l'opération et redémarrez le bon moteur avant de vérifier la version. Évitez de répéter l'opération.

Purge Community maintient cette intégration. Les tests ont été effectués avec [dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/releases/tag/v2.3.3) sur des émulateurs Android 15 ARM64, la version intégrée DSH 0.3.0-rc.2 et un serveur DSH Web 0.3.0-rc.5 distinct via SSH. Les téléphones physiques et autres moteurs restent non vérifiés.

## Commandes

`selfcheck`, `status`, `host-status`, `diagnose`, `reanchor`, `probe`, `audit`, `boost`, `preset`, `retry`, `usage` / `prune`, `backup` / `rollback`. Voir `purge-community --help`.

## Mises à jour

Sur la branche de développement, le bouton d'annulation du compositeur Purge, son paramètre et sa commande slash sont retirés. Les anciens appels HTTP, la restauration de brouillon et l'historique des conversations existant restent pris en charge. Utilisez l'entrée d'annulation fournie par votre hôte ou un plugin distinct lorsqu'elle est disponible.

Si la version du plugin a changé mais que les fichiers hôte sont déjà à jour, utilisez Appliquer une fois pour actualiser l'enregistrement de version. Un redémarrage en attente reste visible jusqu'au redémarrage de l'hôte. [Notes de version](docs/releases/1.9.8.md).

Deux préférences distinctes (vérification / installation), par défaut vérification uniquement toutes les six heures. L'installation ne redémarre jamais l'application — vous décidez du moment où la rouvrir.

## Compatibilité

Les tests historiques sur macOS avec la version 0.2.2-rc.2 n'ont révélé aucune dérive de correctif. La couverture Windows pour cette version était limitée aux cartes de préréglage et aux diagnostics de démarrage. Le bouton de retour en arrière intégré a été retiré.

Plugin `dsh-purge-community` 1.9.8 · vérifié sur DSH Desktop [0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](docs/compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 · Node ≥ 18.

## Dépannage

```sh
purge-community selfcheck --json
purge-community diagnose
purge-community audit --limit 20
```

Les nouvelles versions utilisent des numéros de correctif de 0 à 99 sans zéros initiaux. Les versions existantes conservent leurs numéros d'origine. Consultez la [politique de numérotation des versions](docs/MAINTENANCE.md#发行版本号).

Si le panneau ne s'ouvre pas, vérifiez que les deux côtés exécutent la même version, puis suivez [MAINTENANCE.md](docs/MAINTENANCE.md) ; n'écrasez pas `Resources/app` directement.

## Développement

`npm test`, `npm run check:docs`, `npm run check:client`, `npm run test:electron`, `npm run smoke`.

Les instructions destinées aux agents se trouvent dans [AGENTS.md](AGENTS.md) ; en cas de divergence entre les deux, AGENTS.md prévaut.

**Mots-clés** : plugin DSH · configuration des prompts · auto-vérification de l'état · sauvegarde et restauration · continuité des tâches

## 1.6.39

Corrige les échecs de téléchargement opaques de l'installateur autonome grâce à des diagnostics propres à chaque étape, des tentatives limitées et un repli vers le curl système. La source HTTPS officielle, le certificat et la vérification SHA256 restent obligatoires. Les téléchargements échoués ne modifient pas l'installation existante. Aucune modification de proxy ni redémarrage automatique. Voir les [notes de version](docs/releases/1.6.39.md) et les [détails de maintenance](docs/maintenance-issue-52.md).

## Contributeurs

Consultez les [contributeurs en amont de dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge#%E8%B4%A1%E7%8C%AE%E8%80%85) pour voir les contributeurs du projet d'origine. Ce fork n'exécute pas d'actualisation automatique des profils des contributeurs ; les mentions tierces figurent dans [NOTICE.md](NOTICE.md).

### Dépannage des téléchargements (#52)

L'installateur autonome signale désormais l'étape en échec, l'hôte officiel, le mode de transport, la tentative et le code d'erreur. Les défaillances transitoires bénéficient d'une nouvelle tentative fetch suivie du curl système, avec une durée et un nombre de tentatives limités. Les deux chemins conservent les vérifications HTTPS, TLS, de taille et SHA256. Retéléchargez l'installateur et exécutez d'abord un dry-run ; partagez uniquement les lignes de diagnostic expurgées si le problème persiste. Aucune configuration de proxy ni aucun redémarrage automatique n'est effectué. Voir les [détails de maintenance](docs/maintenance-issue-52.md).

## Portée des préréglages d'agent

Ouvrez Purge → 预设 → 白名单, sélectionnez les préréglages et cliquez sur 保存并生效. Purge lit le registre DSH actif et mémorise les identifiants exacts. Les préréglages nouveaux, non sélectionnés ou non identifiés ne reçoivent aucune fonctionnalité de session Purge. Une liste blanche vide n'en active aucun. Les installations existantes conservent leur portée précédente et leur commutateur d'injection.

L'enregistrement conserve les correctifs existants du shell desktop et restaure les modifications partagées vérifiées. Quittez complètement DSH et rouvrez-le lorsque cela vous est demandé. Modifier uniquement la sélection ne nécessite aucun redémarrage. Les agents sélectionnés conservent les fonctionnalités de session. Les comportements partagés qui ne peuvent pas être isolés suivent les valeurs par défaut de DSH, y compris les préférences de journalisation pour les requêtes non sélectionnées. Voir l'[examen de la portée élément par élément](docs/preset-isolation.md) en chinois. L'historique des conversations existant, les règles personnelles, les compétences DSH et les autres plugins restent intacts. La page Règles répertorie les règles personnelles, séparément du prompt par défaut. Les fichiers de pratique dédiés sont comptabilisés séparément des compétences personnelles.

### Exclusions de prompt héritées par préréglage (1.6.40)

Fusionnez `excludePresets: [roleplay, minimal]` dans la configuration de l'entrée `dsh-purge` existante du profil actuel. La valeur par défaut `[]` préserve le comportement existant. La correspondance avec les identifiants de préréglage effectifs est exacte, en ignorant la casse et les espaces environnants. Toutes les sections de prompt, les réécritures d'assemblage et le repli hôte utilisent la même décision par session ; les sous-agents utilisent leur propre préréglage effectif. Les exclusions configurées avec un contexte inconnu suppriment l'injection plutôt que de la laisser fuir. Les commandes, l'interface et les outils restent enregistrés.

Cela n'annule pas les correctifs hôte globaux, la configuration de déploiement ni les messages de conversation passés. L'installation n'applique pas de correctifs et ne redémarre pas DSH ; les anciens appels de repli hôte nécessitent une application planifiée par l'utilisateur et un redémarrage manuel pour transmettre le contexte de session. Voir [configuration, migration et limites de test](docs/maintenance-issue-53.md).
