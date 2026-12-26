# dsh-purge-global

Édition mondiale et multilingue de dsh-purge pour DeepSeek Harness.

## Points forts

- Prompt système et documentation en anglais ; les commentaires de code et messages de commit sont en anglais par défaut.
- Langues de l'interface : 한국어, 中文, 日本語, English, Español, Français, Deutsch, Русский, Português.
- Sélecteur de langue au premier lancement : affiché une seule fois lors d'une nouvelle installation ou d'une mise à jour depuis le fork uniquement coréen. Le choix est enregistré dans `$DSH_HOME/dsh-purge-multilingual/language.json`.
- La langue peut être modifiée à tout moment dans les paramètres du plugin.
- Garde-fou de refus CoT : surveille la trace de raisonnement en anglais et réessaie lorsque la décision CoT finale est un refus. Une décision ultérieure de conformité annule la nouvelle tentative.
- Noyau indépendant de la langue : les chaînes de l'interface résident dans des dictionnaires de locales ; les motifs de refus propres à chaque langue sont des packs optionnels.
- Hôtes pris en charge : DSH Desktop 0.4.0-alpha.3, 0.4.0-alpha.2, 0.4.0-alpha.1 et 0.3.0-rc.5.

## Langue

[한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [English](README.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

## Installation

Installez via l'interface de plugins de DSH ou une archive de version. Au premier lancement, choisissez une langue une seule fois. Vous pourrez la modifier ensuite dans les paramètres du plugin.

## Crédits et licence

Basé sur dsh-purge Community et ses contributeurs en amont. Licence MIT ; voir [LICENSE](LICENSE) et [NOTICE.md](NOTICE.md).
