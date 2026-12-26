# dsh-purge-global

Eine globale, mehrsprachige Edition von dsh-purge für DeepSeek Harness.

## Highlights

- System-Prompt und Dokumentation auf Englisch; Codekommentare und Commit-Nachrichten sind standardmäßig auf Englisch.
- UI-Sprachen: 한국어, 中文, 日本語, English, Español, Français, Deutsch, Русский, Português.
- Sprachauswahl beim ersten Start: wird einmalig bei einer Neuinstallation oder beim Update vom rein koreanischen Fork angezeigt. Die Auswahl wird in `$DSH_HOME/dsh-purge-multilingual/language.json` gespeichert.
- Die Sprache kann jederzeit in den Plugin-Einstellungen geändert werden.
- CoT-Ablehnungs-Gate: überwacht den englischen Reasoning-Trace und versucht es erneut, wenn die finale CoT-Entscheidung eine Ablehnung ist. Eine spätere Zustimmungsentscheidung bricht den Wiederholungsversuch ab.
- Sprachneutraler Kern: UI-Texte liegen in Locale-Wörterbüchern; sprachspezifische Ablehnungsmuster sind optionale Pakete.
- Unterstützte Hosts: DSH Desktop 0.4.0-alpha.3, 0.4.0-alpha.2, 0.4.0-alpha.1 und 0.3.0-rc.5.

## Sprache

[한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [English](README.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

## Installation

Über die Plugin-Oberfläche von DSH oder ein Release-Tarball installieren. Beim ersten Start einmalig eine Sprache wählen. Sie kann später in den Plugin-Einstellungen geändert werden.

## Danksagung und Lizenz

Basiert auf dsh-purge Community und den Upstream-Mitwirkenden. MIT-Lizenz; siehe [LICENSE](LICENSE) und [NOTICE.md](NOTICE.md).
