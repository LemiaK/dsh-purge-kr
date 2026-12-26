[English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

> [!NOTE]
> Dieses Repository ist ein mehrsprachiger Übersetzungs-Fork von **dsh-purge Community** ([kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)). Es veröffentlicht die globale, mehrsprachige Edition **dsh-purge Global** mit README-Übersetzungen und einer Benutzeroberfläche in neun Sprachen.

<div align="center">

# dsh-purge Global

**Hilft deinem KI-Assistenten, auf dein Lernen und deine praktische Arbeit fokussiert zu bleiben.**

Ein selbst gehostetes Add-on für DeepSeek Harness: Prompt- und Konfigurationsverwaltung · 73 Host-Patches · mehrstufige Statusprüfungen

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-global?label=release)](https://github.com/wnduddld0513/dsh-purge-global/releases)
[![GitHub Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-global/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-global/forks)

Aktuelle Version **1.9.8** · unterstützt **DSH Desktop 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5** · [Kompatibilität](docs/compatibility.md)

## Großes Update · Purge Community unterstützt jetzt dsh-go

**Nutze die DSH-Engine auf deinem Android-Smartphone oder verbinde dich per SSH mit einem Computer, auf dem DSH Web läuft.**

[dsh-go einrichten](#dsh-go) · [Getestete Versionen und Einschränkungen](docs/compatibility.md#dsh-go)

**Neu in 1.9.8** · dsh-purge Global fügt neun UI-Sprachen, eine Sprachauswahl beim ersten Start, sprachneutrale Ablehnungswiederherstellung und den Standard-Prompt v138 hinzu. [Versionshinweise](docs/releases/1.9.8.md) · [Downloads](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)

**Ursprüngliches Projekt und Autor:** unabhängig gepflegt auf Basis von [dsh-purge von 小杨 / YuJunZhiXue](https://github.com/YuJunZhiXue/dsh-purge). Das ursprüngliche Repository ist wieder verfügbar. Ursprüngliche Namensnennung, Urheberrecht und MIT-Lizenz bleiben erhalten; diese Community-Distribution ist kein offizielles Upstream-Release.

[Mit einem Agenten oder manuell installieren](#install)

[HTTP-Panel-Authentifizierung und Kompatibilität](docs/http-owner-admission.md)

</div>

---

## Was es ist

dsh-purge Community läuft vollständig auf deinem eigenen Rechner und bündelt die Teile der täglichen Nutzung, die die meiste Aufmerksamkeit kosten:

- **Den Zustand sehen** — ob Installation, Patches und Prompt-Injektion tatsächlich bereit sind;
- **Weniger Rückfragen** — wiederholte Bestätigungen und Unterbrechungen werden in einer Einstellung zusammengefasst;
- **Immer umkehrbar** — Anwenden, Zurückrollen und Umschalten werden protokolliert und vorab per Snapshot gesichert;
- **Einfach ausprobieren** — Prompts, Regeln und Presets an einem Ort, alles rückgängig machbar.

Das Ziel ist einfach: Der Assistent soll dein Lernen und deine praktischen Experimente zusammenhängend unterstützen, statt vor jedem Schritt anzuhalten und nachzufragen.

Es senkt die Interaktionsreibung, damit der Agent weiterarbeiten kann. Es verändert weder das Modell selbst noch das, was du erreichen möchtest.

## Grundsätze

| Grundsatz | Bedeutung |
| --- | --- |
| Lokal zuerst | Alles läuft lokal; keine Änderungen an Cloud-Konten, keine Uploads von Prompts oder Konfigurationen |
| Beobachtbar | Jede Aktion meldet Status und Nachweise, niemals „sollte angewendet sein“ |
| Umkehrbar | Snapshots mit Manifesten vor dem Anwenden, Installieren und Zurückrollen |
| Entscheidet nie für dich | Es beseitigt nur Reibung; du wählst aus, was geändert und aktiviert wird |

## Anwendungsbereich

Lokales Lernen, persönliche Projekte, Automatisierungsexperimente und Wartungsarbeiten. Nutze es auf Rechnern, die dir gehören oder für die du eine Berechtigung hast; hole vor dem Zugriff auf fremde Systeme eine Erlaubnis ein.

## Installation

**Bitte deinen Agenten**, indem du diese Anfrage kopierst:

> Install the latest stable release of https://github.com/wnduddld0513/dsh-purge-global into the DSH instance I use. Read the installation section in AGENTS.md first. If an older Purge is installed, migrate it in place and keep my settings. Report the installed version and profile. Leave the restart to me.

**Manuelle Installation in DSH Desktop**

1. Öffne Plugins → Entdecken → Indexquelle hinzufügen. Falls Entdecken fehlt, aktiviere Benutzerdefinierter Plugin-Marktplatz unter Plugins → Experimentelle Plugins → Mehr.
2. Füge `https://wnduddld0513.github.io/dsh-purge-global/index.json` ein, speichere und wähle **dsh-purge Global** aus.
3. Prüfe, ob das Repository `wnduddld0513/dsh-purge-global` lautet, klicke auf Installieren und überprüfe anschließend die Version in der Liste der installierten Plugins.

Katalogbetreuer können versionierte Installationsziele aus dem [dsh-purge Global Index](https://wnduddld0513.github.io/dsh-purge-global/index.json) synchronisieren. Gleiche Paketname und Repository ab und behalte Version und Commit aus demselben Eintrag bei.

Lass die npm-Registry auf ihrem funktionierenden Wert. Wenn pnpm `github.com/…/yaml` anfordert und einen 404 erhält, öffne Plugin hinzufügen, füge den versionierten TGZ-Link aus dem [neuesten stabilen Release](https://github.com/wnduddld0513/dsh-purge-global/releases/latest) in das Paketfeld ein, wähle die offizielle npm-Registry (oder deine funktionierende private Registry) und versuche es erneut.

- Bestehende ältere Purge- oder eigenständige Panel-Installationen: Nutze den untenstehenden Community-Installer für eine Migration an Ort und Stelle, bei der die Einstellungen erhalten bleiben.
- CLI-/Web-Nutzer, die `dsh` bereits im PATH haben und das Profil `web` verwenden, können den untenstehenden offiziellen Befehl nutzen. Desktop-Nutzer sollten keinen weiteren npx-Host herunterladen, um in ihr bestehendes Desktop-Profil zu installieren.

```sh
dsh plugin --profile web add "https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.8/dsh-purge-community-1.9.8.tgz"
```

Verwende das Profil und `DSH_HOME` der tatsächlichen Instanz. Dieses Projekt wird über GitHub verteilt; ersetze dies nicht durch bloße npm-Paketnamen. Der offizielle Befehl führt weder unsere zusätzliche Release-SHA256-Prüfung noch den Migrations-Snapshot oder den Rollback-Wrapper aus.

[Kopierbare Installer-Befehle für macOS, Windows und Linux](docs/INSTALLATION.md) beginnen mit dem Herunterladen des Skripts; ein Quellcode-Checkout wird nicht vorausgesetzt. macOS verwendet standardmäßig `/Applications/DeepSeek Harness.app`; Windows erfordert eine eindeutig identifizierte exe-Datei (andernfalls `-DshExe` übergeben). Öffne DSH zunächst einmal, um sein Profil zu initialisieren. Pfade, benutzerdefinierte Home-Verzeichnisse/Profile und Wiederherstellungsbefehle werden in der [Installationsanleitung](docs/INSTALLATION.md) erklärt.

Der Dry-Run prüft Voraussetzungen, Download und SHA256, **nicht** jedoch die Installation von Abhängigkeiten oder den Programmstart. Skripte/Bootstrap stammen aus dem master-Branch dieses Repositories; die Archiv-Prüfsumme ist keine unabhängige Signatur für diese Skripte. Eine echte Installation erstellt einen Snapshot und ruft die ausgewählte offizielle CLI auf. Bei entpackten Desktop-Installationen kann sie `app/runtime` reparieren; auf schreibgeschützten Linux-Hosts kann sie eine nutzereigene Host-Kopie vorbereiten und nach Erfolg einen Nutzer-Launcher umschalten. Sie wendet niemals automatisch Host-Patches an, startet DSH niemals automatisch neu und ändert weder den Proxy noch die globale npm-Registry.

Notiere den Exit-Code, die installierte Version und die Backup-ID. Die laufende App kann die alte Version beibehalten, bis du sie manuell neu öffnest. `purge-community` ist ein profillokaler Befehl und nicht zwangsläufig im globalen PATH; siehe [CLI-Wiederherstellung](docs/INSTALLATION.md#cli-rollback). Offizielle Referenzen: [Bundle-Installation](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/develop/basic/publish.md) und [Plugin-Marktplätze](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/plugin-market.md).

## Panel

Öffne Purge in der Seitenleiste oder in den Plugin-Einstellungen. Die Statusseite zeigt den aktuellen Host, die installierten und geladenen Versionen sowie den Preset-Geltungsbereich. Wenn eine Aktion eine Zeitüberschreitung meldet, aktualisiere die Ansicht, bevor du es erneut versuchst. Prüfe **Erweiterte Aktionen** für Wiederherstellen und Deinstallieren oder **Updates und Backups** für Update-Einstellungen und Wiederherstellung.

Die folgenden Steuerelemente sind ab 1.8.11 verfügbar. Speichere Änderungen, bevor du sie verwendest.

- **Wiederherstellen** rollt Host-Patches zurück und lässt das Plugin aktiv.
- **Vollständig deaktivieren** stellt Host-Patches wieder her und pausiert Purge im aktuellen Profil. Einstellungsseite, Prompts, Präferenzen, Regeln, Presets, Skills und Übungsdaten bleiben zur späteren Wiederverwendung erhalten. Profile, die sich eine Host-Installation teilen, teilen sich auch deren gepatchte Dateien.
- **Anwenden** im pausierten Panel aktiviert Purge mit den gespeicherten Einstellungen. Zuvor deaktivierte Optionen bleiben ausgeschaltet.

Starte den betroffenen DSH-Prozess nach jeder Aktion neu. Eine teilweise Wiederherstellung meldet die fehlgeschlagenen Dateien. Behebe den Fehler und versuche es erneut. Ein unterbrochenes Pausieren hält das automatische Patchen deaktiviert.

<a id="dsh-go"></a>

### dsh-go unter Android verwenden

- **Dieses Smartphone.** Warte, bis die lokale Engine als Läuft angezeigt wird. Lade die versionierte Datei `dsh-purge-community-*.tgz` aus den [Releases](https://github.com/wnduddld0513/dsh-purge-global/releases/latest) herunter. Wähle **Chats → Alle Funktionen → Plugins → Aus lokaler Datei importieren**, bestätige die Installation und öffne anschließend **Alle Funktionen → Purge**. Speichere nach dem Anwenden, Aktualisieren oder Zurückrollen deine Arbeit, warte, bis der Vorgang abgeschlossen ist, und wähle **Chats → Lokale Engine → Neu starten**. Öffne Purge erneut und prüfe die geladene Version.
- **SSH.** [Installiere Purge](#install) in dem Profil, das vom entfernten DSH-Web-Dienst verwendet wird. Verbinde dich, wähle **Chats → Alle Funktionen → Web** (früher **Zu Web wechseln**) und öffne **Chats und Arbeitsbereiche → Globale Panels → Purge**. Starte den entfernten DSH-Dienst bei Bedarf neu. Jeder Host hat seine eigenen Einstellungen.
- **Aktualisieren.** Nutze **Status → Updates und Backups → Nach Community-Updates suchen**. Ältere Versionen zeigen die Wartungssteuerung weiter unten auf der Seite. Der [lokale Import in dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/blob/v2.3.3/app/lib/state/plugins/plugin_install_queue.dart#L317-L336) lehnt eine zweite Kopie ab. Schütze deine Daten, indem du Deinstallieren vermeidest. Wenn das Panel während eines Updates oder Rollbacks zu Chats zurückkehrt, warte, bis der Vorgang abgeschlossen ist, und starte die richtige Engine neu, bevor du die Version prüfst. Wiederhole den Vorgang nicht.

Purge Community pflegt diese Integration. Getestet wurde mit [dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/releases/tag/v2.3.3) auf Android-15-ARM64-Emulatoren, dem gebündelten DSH 0.3.0-rc.2 und einem separaten DSH Web 0.3.0-rc.5 über SSH. Physische Smartphones und andere Engines sind noch nicht verifiziert.

## Befehle

`selfcheck`, `status`, `host-status`, `diagnose`, `reanchor`, `probe`, `audit`, `boost`, `preset`, `retry`, `usage` / `prune`, `backup` / `rollback`. Siehe `purge-community --help`.

## Updates

Im Entwicklungs-Branch sind die Purge-Schaltfläche zum Rückgängigmachen im Eingabefeld, die entsprechende Einstellung und der Slash-Befehl eingestellt worden. Legacy-HTTP-Aufrufe, Entwurfswiederherstellung und bestehende Gesprächsverläufe werden weiterhin unterstützt. Nutze den Rückgängig-Eintrag deines Hosts oder ein separates Plugin, sofern verfügbar.

Wenn sich die Plugin-Version geändert hat, die Host-Dateien aber bereits aktuell sind, führe einmal Anwenden aus, um den Versionsdatensatz zu aktualisieren. Ein ausstehender Neustart bleibt sichtbar, bis der Host neu gestartet wurde. [Versionshinweise](docs/releases/1.9.8.md).

Zwei getrennte Einstellungen (Prüfen / Installieren), standardmäßig nur Prüfung alle sechs Stunden. Eine Installation startet die App niemals neu — du entscheidest, wann du sie neu öffnest.

## Kompatibilität

Historische macOS-Tests mit 0.2.2-rc.2 zeigten keine Patch-Abweichungen. Die Windows-Abdeckung für diese Version beschränkte sich auf Preset-Karten und Startdiagnosen. Die integrierte Rückspul-Schaltfläche wurde eingestellt.

Plugin `dsh-purge-community` 1.9.8 · verifiziert auf DSH Desktop [0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](docs/compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 · Node ≥ 18.

## Fehlerbehebung

```sh
purge-community selfcheck --json
purge-community diagnose
purge-community audit --limit 20
```

Neue Releases verwenden Patch-Nummern von 0–99 ohne führende Nullen. Bestehende Releases behalten ihre ursprünglichen Nummern. Siehe die [Richtlinie zur Versionsnummerierung](docs/MAINTENANCE.md#发行版本号).

Wenn sich das Panel nicht öffnet, bestätige, dass beide Seiten dieselbe Version ausführen, und folge dann [MAINTENANCE.md](docs/MAINTENANCE.md); überschreibe `Resources/app` nicht direkt.

## Entwicklung

`npm test`, `npm run check:docs`, `npm run check:client`, `npm run test:electron`, `npm run smoke`.

Anweisungen für Agenten befinden sich in [AGENTS.md](AGENTS.md); bei Abweichungen hat AGENTS.md Vorrang.

**Schlüsselwörter**: DSH-Plugin · Prompt-Konfiguration · Status-Selbstprüfung · Backup und Rollback · Aufgabenkontinuität

## 1.6.39

Behebt undurchsichtige Download-Fehler des eigenständigen Installers durch phasenspezifische Diagnosen, begrenzte Wiederholungsversuche und einen Fallback auf das System-curl. Die offizielle HTTPS-Quelle, Zertifikatsprüfung und SHA256-Prüfung bleiben verpflichtend. Fehlgeschlagene Downloads verändern die bestehende Installation nicht. Keine Proxy-Änderungen oder automatischen Neustarts. Siehe [Versionshinweise](docs/releases/1.6.39.md) und [Wartungsdetails](docs/maintenance-issue-52.md).

## Mitwirkende

Siehe die [Upstream-Mitwirkenden von dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge#%E8%B4%A1%E7%8C%AE%E8%80%85) für die Mitwirkenden des ursprünglichen Projekts. Dieser Fork führt keine automatische Aktualisierung von Mitwirkendenprofilen durch; Hinweise zu Drittanbietern befinden sich in [NOTICE.md](NOTICE.md).

### Download-Fehlerbehebung (#52)

Der eigenständige Installer meldet nun die fehlgeschlagene Phase, den offiziellen Host, den Transportweg, den Versuch und den Fehlercode. Bei vorübergehenden Fehlern erfolgt ein erneuter Fetch-Versuch, gefolgt vom System-curl mit begrenzter Zeit und Anzahl an Versuchen. Beide Pfade behalten HTTPS-Quellen-, TLS-, Größen- und SHA256-Prüfungen bei. Lade den Installer erneut herunter und führe zuerst den Dry-Run aus; teile bei weiterem Fehlschlagen nur geschwärzte Diagnosezeilen. Es werden weder Proxy-Konfigurationen noch automatische Neustarts vorgenommen. Siehe [Wartungsdetails](docs/maintenance-issue-52.md).

## Geltungsbereich von Agent-Presets

Öffne Purge → 预设 → 白名单, wähle Presets aus und klicke auf 保存并生效. Purge liest die aktive DSH-Registry und merkt sich die exakten IDs. Neue, nicht ausgewählte oder nicht identifizierte Presets erhalten keine Purge-Sitzungsfunktionen. Eine leere Positivliste aktiviert keines. Bestehende Installationen behalten ihren bisherigen Geltungsbereich und ihren Injektionsschalter.

Beim Speichern bleiben bestehende Desktop-Shell-Korrekturen erhalten und verifizierte gemeinsame Änderungen werden wiederhergestellt. Beende DSH vollständig und öffne es erneut, wenn du dazu aufgefordert wirst. Allein das Ändern der Auswahl erfordert keinen Neustart. Ausgewählte Agenten behalten die Sitzungsfunktionen. Gemeinsames Verhalten, das sich nicht isolieren lässt, folgt den DSH-Standardwerten, einschließlich der Protokolleinstellungen bei nicht ausgewählten Anfragen. Siehe die [Einzelprüfung des Geltungsbereichs](docs/preset-isolation.md) auf Chinesisch. Bestehende Gesprächsverläufe, persönliche Regeln, DSH-Skills und andere Plugins bleiben unberührt. Die Regelseite listet persönliche Regeln getrennt vom Standard-Prompt auf. Spezielle Übungsdateien werden getrennt von persönlichen Skills gezählt.

### Ältere Prompt-Ausschlüsse pro Preset (1.6.40)

Füge `excludePresets: [roleplay, minimal]` in die bestehende Konfiguration des `dsh-purge`-Eintrags im aktuellen Profil ein. Der Standardwert `[]` behält das bisherige Verhalten bei. Effektive Preset-IDs werden exakt abgeglichen, ohne Beachtung von Groß-/Kleinschreibung und umgebenden Leerzeichen. Alle Prompt-Abschnitte, Assembly-Umschreibungen und der Host-Fallback nutzen dieselbe sitzungsbezogene Entscheidung; Subagenten verwenden ihr eigenes effektives Preset. Konfigurierte Ausschlüsse mit unbekanntem Kontext unterdrücken die Injektion, anstatt sie durchsickern zu lassen. Befehle, UI und Werkzeuge bleiben registriert.

Dies macht weder globale Host-Patches noch Deployment-Konfigurationen oder vergangene Chatnachrichten rückgängig. Die Installation wendet keine Patches an und startet DSH nicht neu; alte Host-Fallback-Aufrufe erfordern ein vom Nutzer geplantes Anwenden und einen manuellen Neustart, um den Sitzungskontext zu übergeben. Siehe [Konfiguration, Migration und Testgrenzen](docs/maintenance-issue-53.md).
