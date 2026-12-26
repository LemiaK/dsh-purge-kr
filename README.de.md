[English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

> [!NOTE]
> Dieses Repository ist ein mehrsprachiger Übersetzungs-Fork von **dsh-purge Community** ([kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)). Es veröffentlicht die globale, mehrsprachige Ausgabe **dsh-purge Global** mit README-Übersetzungen und einer neunsprachigen Benutzeroberfläche.

<div align="center">

# dsh-purge Global

**Hilft Ihrem KI-Assistenten, sich auf Ihr Lernen und Ihre praktische Arbeit zu konzentrieren.**

Ein selbst gehostetes Add-on für DeepSeek Harness: Prompt- und Konfigurationsverwaltung · 73 Host-Patches · mehrstufige Statusprüfungen

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-global?label=release)](https://github.com/wnduddld0513/dsh-purge-global/releases)
[![GitHub Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-global/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-global/forks)

Aktuelle Version **1.9.8** · unterstützt **DSH Desktop 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5** · [Kompatibilität](docs/compatibility.md)

## Großes Update · Purge Community unterstützt jetzt dsh-go

**Nutzen Sie die DSH-Engine auf Ihrem Android-Telefon oder verbinden Sie sich per SSH mit einem Computer, auf dem DSH Web läuft.**

[dsh-go einrichten](#dsh-go) · [Getestete Versionen und Einschränkungen](docs/compatibility.md#dsh-go)

**Neu in 1.9.8** · dsh-purge Global fügt neun UI-Sprachen, eine Sprachauswahl beim ersten Start, eine sprachneutrale Wiederherstellung nach Ablehnungen sowie den Standard-Prompt v138 hinzu. [Versionshinweise](docs/releases/1.9.8.md) · [Downloads](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)

**Ursprüngliches Projekt und Autor:** unabhängig gepflegt auf Basis von [dsh-purge von 小杨 / YuJunZhiXue](https://github.com/YuJunZhiXue/dsh-purge). Das ursprüngliche Repository ist wieder verfügbar. Die ursprüngliche Namensnennung, das Urheberrecht und die MIT-Lizenz bleiben erhalten; diese Community-Distribution ist kein offizielles Upstream-Release.

[Mit einem Agenten oder manuell installieren](#installation)

[HTTP-Panel-Authentifizierung und Kompatibilität](docs/http-owner-admission.md)

</div>

---

## Was es ist

dsh-purge Community läuft vollständig auf Ihrem eigenen Rechner und bündelt die Teile der täglichen Nutzung, die die meiste Aufmerksamkeit kosten:

- **Den Zustand sehen** — ob Installation, Patches und Prompt-Injektion tatsächlich bereit sind;
- **Weniger Rückfragen** — wiederholte Bestätigungen und Unterbrechungen werden in einer Einstellung zusammengefasst;
- **Immer umkehrbar** — Anwenden, Zurücksetzen und Umschalter werden protokolliert und zuvor als Snapshot gesichert;
- **Einfach experimentieren** — Prompts, Regeln und Voreinstellungen an einem Ort, alles rückgängig machbar.

Das Ziel ist einfach: Der Assistent soll Ihr Lernen und Ihre praktischen Experimente zusammenhängend unterstützen, statt vor jedem Schritt anzuhalten und nachzufragen.

Es verringert die Reibung in der Interaktion, damit der Agent weiterarbeiten kann. Es verändert weder das Modell selbst noch das, was Sie erreichen möchten.

## Prinzipien

| Prinzip | Bedeutung |
| --- | --- |
| Lokal zuerst | Alles läuft lokal; keine Änderungen an Cloud-Konten, kein Hochladen von Prompts oder Konfigurationen |
| Nachvollziehbar | Jede Aktion meldet Status und Nachweise, niemals „sollte angewendet sein“ |
| Umkehrbar | Snapshots mit Manifesten vor Anwenden, Installieren und Zurücksetzen |
| Entscheidet nie für Sie | Es beseitigt nur Reibung; Sie wählen, was geändert und aktiviert wird |

## Anwendungsbereich

Lokales Lernen, persönliche Projekte, Automatisierungsexperimente und Wartungsarbeiten. Verwenden Sie es auf Geräten, die Ihnen gehören oder für die Sie autorisiert sind; holen Sie eine Erlaubnis ein, bevor Sie fremde Systeme anfassen.

## Installation

### Methode 1: Direkt aus dem neuesten Release-TGZ installieren (empfohlen)

Öffnen Sie in DSH Desktop **Plugins → Plugin hinzufügen → Paketname oder Adresse** und geben Sie ein:

```text
https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

Übergeben Sie in der DSH-CLI dieselbe URL an `add`:

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

Ersetzen Sie `<profile>` durch `desktop` für die Desktop-App oder durch `web` für CLI/Web (bei der Installation über die Desktop-UI wird direkt in Ihr aktives Profil installiert).

Diese URL verweist auf das neueste Release-Asset des Forks und nicht auf den Quellcode des GitHub-Repositorys. Das Release-Paket enthält Windows `official-installer.exe` und ein SHA-256-Manifest, sodass keine erforderlichen Hilfsprogramme fehlen. Starten Sie DSH nach der Installation vollständig neu, öffnen Sie das Purge-Panel, drücken Sie **Anwenden** und starten Sie DSH anschließend noch einmal neu.

> **Hinweis:** Um eine bestimmte Version festzulegen, verwenden Sie Methode 3 unten. Installieren Sie die Git-Repository-URL (`https://github.com/wnduddld0513/dsh-purge-global.git` oder `github:wnduddld0513/dsh-purge-global`) bei normalen Installationen nicht direkt, da Hilfsprogramme und Quellmarkierungen fehlen können und die offizielle Update-Übergabe oder das Ersetzen von `app.asar` fehlschlagen kann.

> **Hinweis:** Wenn bereits ein altes `dsh-purge` oder ein eigenständiges Panel installiert ist, entfernen Sie es nicht zuerst. Migrieren Sie bei Bedarf später direkt mit dem Community-Installer (siehe docs/INSTALLATION.md), um Ihre Einstellungen zu erhalten.

### Methode 2: Offizielle DSH-UI (Erstinstallation)

1. Starten Sie DSH einmal, um es zu initialisieren.
2. Öffnen Sie **Plugins → Experimentelle Plugins → Mehr** und aktivieren Sie **Benutzerdefinierter Plugin-Markt**.
3. Gehen Sie zu **Durchsuchen → Indexquelle hinzufügen** und fügen Sie hinzu:
   `https://wnduddld0513.github.io/dsh-purge-kr/index.json`
4. Wählen Sie `dsh-purge-community` (Quelle: `wnduddld0513/dsh-purge-global`) aus und installieren Sie es.

> **Hinweis:** Belassen Sie die npm-Registry auf ihrer Standardeinstellung. Wenn `GET https://github.com/.../yaml` einen 404-Fehler zurückgibt, wählen Sie unter **Plugins → Plugin hinzufügen → Installationsquelle** die offizielle npm-Registry oder Ihre private Registry aus und versuchen Sie es erneut. Weitere Informationen finden Sie in den [Beispielen für Installationsadressen](docs/INSTALLATION.md#install-addresses).

### Methode 3: Eine bestimmte TGZ-Version festlegen (offizielle DSH-CLI)

Um mit der DSH-CLI eine bestimmte Release-Version festzulegen (zum Beispiel `v1.9.8`), führen Sie `dsh plugin --profile <profile> add` mit der versionsgebundenen Release-URL aus:

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.8/dsh-purge-community-1.9.8.tgz
```

Setzen Sie `<profile>` passend zu dem von Ihnen verwendeten Profil (`desktop` für die Desktop-App oder `web` für CLI/Web). Da dieses Projekt als GitHub-Release verteilt wird, verwenden Sie die TGZ-URL statt bloßer Paketnamen wie `dsh-purge` oder `dsh-purge-community`. Für SHA256-Überprüfung, automatische Sicherung und Migration verwenden Sie den Community-Installer (siehe docs/INSTALLATION.md).

## Panel

Öffnen Sie Purge in der Seitenleiste oder in den Plugin-Einstellungen. Die Statusseite zeigt den aktuellen Host, die installierten und geladenen Versionen sowie den Geltungsbereich der Voreinstellungen an. Wenn bei einer Aktion eine Zeitüberschreitung auftritt, aktualisieren Sie die Ansicht, bevor Sie es erneut versuchen. Unter **Erweiterte Aktionen** finden Sie Wiederherstellen und Deinstallieren, unter **Updates und Backups** die Update-Einstellungen und die Wiederherstellung.

Die folgenden Steuerelemente sind ab 1.8.11 verfügbar. Speichern Sie Änderungen, bevor Sie sie verwenden.

- **Wiederherstellen** setzt Host-Patches zurück und lässt das Plugin aktiv.
- **Vollständig deaktivieren** stellt Host-Patches wieder her und pausiert Purge im aktuellen Profil. Die Einstellungsseite, Prompts, Präferenzen, Regeln, Voreinstellungen, Skills und Übungsdaten bleiben zur späteren Wiederverwendung erhalten. Profile, die dieselbe Host-Installation nutzen, teilen sich deren gepatchte Dateien.
- **Anwenden** im pausierten Panel aktiviert Purge wieder mit den gespeicherten Einstellungen. Zuvor deaktivierte Optionen bleiben ausgeschaltet.

Starten Sie den betroffenen DSH-Prozess nach jeder Aktion neu. Eine unvollständige Wiederherstellung meldet die Dateien, die fehlgeschlagen sind. Beheben Sie den Fehler und versuchen Sie es erneut. Ein unterbrochenes Pausieren lässt das automatische Patchen ausgeschaltet.

<a id="dsh-go"></a>

### Verwendung von dsh-go unter Android

- **Dieses Telefon.** Warten Sie, bis die lokale Engine den Status „Läuft“ anzeigt. Laden Sie die versionierte Datei `dsh-purge-community-*.tgz` von [Releases](https://github.com/wnduddld0513/dsh-purge-global/releases/latest) herunter. Wählen Sie **Chats → Alle Funktionen → Plugins → Aus lokaler Datei importieren**, bestätigen Sie die Installation und öffnen Sie dann **Alle Funktionen → Purge**. Nach dem Anwenden, Aktualisieren oder Zurücksetzen speichern Sie Ihre Arbeit, warten auf den Abschluss des Vorgangs und wählen **Chats → Lokale Engine → Neu starten**. Öffnen Sie Purge erneut und prüfen Sie die geladene Version.
- **SSH.** [Installieren Sie Purge](#installation) in dem Profil, das vom entfernten DSH-Web-Dienst verwendet wird. Verbinden Sie sich, wählen Sie **Chats → Alle Funktionen → Web** (ehemals **Zu Web wechseln**) und öffnen Sie **Chats und Arbeitsbereiche → Globale Panels → Purge**. Starten Sie den entfernten DSH-Dienst bei Bedarf neu. Jeder Host hat seine eigenen Einstellungen.
- **Aktualisieren.** Verwenden Sie **Status → Updates und Backups → Nach Community-Updates suchen**. Ältere Versionen zeigen die Wartungssteuerungen weiter unten auf der Seite an. Der [lokale Import in dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/blob/v2.3.3/app/lib/state/plugins/plugin_install_queue.dart#L317-L336) lehnt eine zweite Kopie ab. Behalten Sie Ihre Daten, indem Sie Deinstallieren vermeiden. Wenn das Panel während eines Updates oder Zurücksetzens zu Chats zurückkehrt, warten Sie, bis der Vorgang abgeschlossen ist, und starten Sie die richtige Engine neu, bevor Sie die Version prüfen. Wiederholen Sie den Vorgang nicht.

Purge Community pflegt diese Integration. Die Tests wurden mit [dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/releases/tag/v2.3.3) auf Android 15 ARM64-Emulatoren, dem gebündelten DSH 0.3.0-rc.2 und einem separaten DSH Web 0.3.0-rc.5 über SSH durchgeführt. Physische Telefone und andere Engines sind noch nicht verifiziert.

## Befehle

`selfcheck`, `status`, `host-status`, `diagnose`, `reanchor`, `probe`, `audit`, `boost`, `preset`, `retry`, `usage` / `prune`, `backup` / `rollback`. Siehe `purge-community --help`.

## Updates

Im Entwicklungszweig wurden die Schaltfläche zum Rückgängigmachen im Purge-Composer, die zugehörige Einstellung und der Slash-Befehl eingestellt. Ältere HTTP-Aufrufe, das Wiederherstellen von Entwürfen und der bestehende Gesprächsverlauf werden weiterhin unterstützt. Verwenden Sie, sofern verfügbar, die Rückgängig-Funktion Ihres Hosts oder eines separaten Plugins.

Wenn sich die Plugin-Version geändert hat, die Host-Dateien aber bereits aktuell sind, verwenden Sie einmal **Anwenden**, um den Versionseintrag zu aktualisieren. Ein ausstehender Neustart bleibt sichtbar, bis der Host neu gestartet wurde. [Versionshinweise](docs/releases/1.9.8.md).

Zwei getrennte Einstellungen (prüfen / installieren), standardmäßig alle sechs Stunden nur prüfen. Eine Installation startet die App niemals neu — Sie entscheiden, wann Sie sie wieder öffnen.

## Kompatibilität

Historische macOS-Tests mit 0.2.2-rc.2 zeigten keine Patch-Abweichungen. Die Windows-Abdeckung für diese Version beschränkte sich auf Voreinstellungskarten und Startdiagnosen. Die integrierte Rückspul-Schaltfläche wurde eingestellt.

Plugin `dsh-purge-community` 1.9.8 · verifiziert mit DSH Desktop [0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](docs/compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 · Node ≥ 18.

## Fehlerbehebung

```sh
purge-community selfcheck --json
purge-community diagnose
purge-community audit --limit 20
```

Neue Releases verwenden Patch-Nummern von 0–99 ohne führende Nullen. Bestehende Releases behalten ihre ursprünglichen Nummern. Siehe die [Richtlinie zur Release-Nummerierung](docs/MAINTENANCE.md#发行版本号).

Wenn sich das Panel nicht öffnen lässt, stellen Sie sicher, dass beide Seiten dieselbe Version ausführen, und folgen Sie dann [MAINTENANCE.md](docs/MAINTENANCE.md); überschreiben Sie `Resources/app` nicht direkt.

## Entwicklung

`npm test`, `npm run check:docs`, `npm run check:client`, `npm run test:electron`, `npm run smoke`.

Anweisungen für Agenten befinden sich in [AGENTS.md](AGENTS.md); bei Abweichungen gilt AGENTS.md.

**Schlüsselwörter**: DSH-Plugin · Prompt-Konfiguration · Status-Selbstprüfung · Backup und Rollback · Aufgabenkontinuität

## 1.6.39

Behebt undurchsichtige Download-Fehler des eigenständigen Installers durch phasenspezifische Diagnosen, begrenzte Wiederholungsversuche und einen Fallback auf das System-`curl`. Die offizielle HTTPS-Quelle sowie Zertifikats- und SHA256-Prüfungen bleiben verpflichtend. Fehlgeschlagene Downloads verändern die bestehende Installation nicht. Keine Proxy-Änderungen und kein automatischer Neustart. Siehe [Versionshinweise](docs/releases/1.6.39.md) und [Wartungsdetails](docs/maintenance-issue-52.md).

## Mitwirkende

Die Mitwirkenden des ursprünglichen Projekts finden Sie bei den [Upstream-Mitwirkenden von dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge#%E8%B4%A1%E7%8C%AE%E8%80%85). Dieser Fork führt keine automatische Aktualisierung der Mitwirkendenprofile durch; Hinweise zu Drittanbietern befinden sich in [NOTICE.md](NOTICE.md).

### Fehlerbehebung beim Download (#52)

Der eigenständige Installer meldet nun die fehlgeschlagene Phase, den offiziellen Host, den Transportweg, die Versuchsnummer und den Fehlercode. Bei vorübergehenden Fehlern erfolgt ein erneuter `fetch`-Versuch, gefolgt vom System-`curl`, jeweils mit begrenzter Zeit und Anzahl an Versuchen. Beide Wege behalten die HTTPS-Quell-, TLS-, Größen- und SHA256-Prüfungen bei. Laden Sie den Installer erneut herunter und führen Sie zuerst einen Trockenlauf (`dry-run`) aus; teilen Sie bei anhaltenden Fehlern nur geschwärzte Diagnosezeilen. Es werden keine Proxy-Konfigurationen und kein automatischer Neustart vorgenommen. Siehe [Wartungsdetails](docs/maintenance-issue-52.md).

## Geltungsbereich für Agenten-Voreinstellungen

Öffnen Sie Purge → 预设 → 白名单 (Voreinstellungen → Allowlist), wählen Sie die Voreinstellungen aus und klicken Sie auf 保存并生效 (Speichern und anwenden). Purge liest die aktive DSH-Registry und merkt sich die genauen IDs. Neue, nicht ausgewählte oder nicht identifizierte Voreinstellungen erhalten keine Purge-Sitzungsfunktionen. Eine leere Allowlist aktiviert keine. Bestehende Installationen behalten ihren bisherigen Geltungsbereich und den Injektionsschalter bei.

Beim Speichern bleiben bestehende Desktop-Shell-Korrekturen erhalten und verifizierte gemeinsame Änderungen werden wiederhergestellt. Beenden Sie DSH vollständig und öffnen Sie es erneut, wenn Sie dazu aufgefordert werden. Das alleinige Ändern der Auswahl erfordert keinen Neustart. Ausgewählte Agenten behalten die Sitzungsfunktionen. Gemeinsames Verhalten, das sich nicht isolieren lässt, folgt den DSH-Standardwerten, einschließlich der Protokolleinstellungen für nicht ausgewählte Anfragen. Siehe die [Prüfung des Geltungsbereichs pro Element](docs/preset-isolation.md) auf Chinesisch. Bestehender Gesprächsverlauf, persönliche Regeln, DSH-Skills und andere Plugins bleiben unberührt. Die Seite „Regeln“ listet persönliche Regeln getrennt vom Standard-Prompt auf. Spezielle Übungsdateien werden getrennt von persönlichen Skills gezählt.

### Veraltete Prompt-Ausschlüsse pro Voreinstellung (1.6.40)

Fügen Sie `excludePresets: [roleplay, minimal]` in die Konfiguration des bestehenden `dsh-purge`-Eintrags im aktuellen Profil ein. Der Standardwert `[]` behält das bestehende Verhalten bei. Effektive Voreinstellungs-IDs werden exakt abgeglichen, wobei Groß-/Kleinschreibung und umgebende Leerzeichen ignoriert werden. Alle Prompt-Abschnitte, Zusammensetzungs-Umschreibungen und der Host-Fallback nutzen dieselbe Entscheidung pro Sitzung; Subagenten verwenden ihre eigene effektive Voreinstellung. Konfigurierte Ausschlüsse mit unbekanntem Kontext unterdrücken die Injektion, anstatt sie durchzulassen. Befehle, UI und Werkzeuge bleiben registriert.

Dies setzt keine globalen Host-Patches, keine Bereitstellungskonfiguration und keine vergangenen Chat-Nachrichten zurück. Die Installation wendet keine Patches an und startet DSH nicht neu; alte Host-Fallback-Aufrufe erfordern ein vom Benutzer geplantes Anwenden und einen manuellen Neustart, um den Sitzungskontext zu übergeben. Siehe [Konfiguration, Migration und Testgrenzen](docs/maintenance-issue-53.md).
