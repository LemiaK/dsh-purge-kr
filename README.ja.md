[English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

> [!NOTE]
> このリポジトリは **dsh-purge Community**（[kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)）の多言語翻訳フォークです。README の翻訳と 9 言語の UI を備えたグローバル多言語版 **dsh-purge Global** を公開しています。

<div align="center">

# dsh-purge Global

**AI アシスタントがあなたの学習や実践作業に集中し続けられるように支援します。**

DeepSeek Harness 向けのセルフホスト型アドオン：プロンプトおよび設定管理 · 73 個のホストパッチ · 階層的なステータスチェック

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-global?label=release)](https://github.com/wnduddld0513/dsh-purge-global/releases)
[![GitHub Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-global/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-global/forks)

現在のバージョン **1.9.8** · 対応バージョン **DSH Desktop 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5** · [互換性](docs/compatibility.md)

## 大規模アップデート · Purge Community が dsh-go に対応しました

**Android スマートフォンで DSH エンジンを使うことも、SSH 経由で DSH Web を実行しているコンピュータに接続することもできます。**

[dsh-go をセットアップ](#dsh-go) · [検証済みバージョンと制限事項](docs/compatibility.md#dsh-go)

**1.9.8 の新機能** · dsh-purge Global に 9 言語の UI、初回起動時の言語セレクター、言語に依存しない拒否応答からのリカバリー、および v138 デフォルトプロンプトが追加されました。[リリースノート](docs/releases/1.9.8.md) · [ダウンロード](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)

**元のプロジェクトと作者:** [dsh-purge by 小杨 / YuJunZhiXue](https://github.com/YuJunZhiXue/dsh-purge) から独立してメンテナンスされています。元のリポジトリは再び利用可能になっています。元のクレジット表記、著作権、および MIT ライセンスは保持されています。このコミュニティ配布版はアップストリームの公式リリースではありません。

[エージェントまたは手動でインストール](#installation)

[HTTP パネル認証と互換性](docs/http-owner-admission.md)

</div>

---

## 概要

dsh-purge Community はすべてご自身のマシン上で動作し、日々の利用で最も注意力を奪う部分をひとつにまとめます。

- **状態を可視化** — インストール、パッチ、プロンプト注入が実際に準備できているかを確認できます。
- **やり取りを削減** — 繰り返される確認や中断をひとつの設定に集約します。
- **いつでも元に戻せる** — 適用、ロールバック、切り替え操作は記録され、実行前にスナップショットが取得されます。
- **手軽に実験できる** — プロンプト、ルール、プリセットを 1 か所にまとめ、すべて取り消し可能です。

目的はシンプルです。ステップごとに確認のために止まることなく、アシスタントが一貫してあなたの学習や実践的な実験をサポートできるようにすることです。

エージェントが作業を続けられるよう操作上の摩擦を減らすものであり、モデル自体やあなたが達成しようとしていることを変更するものではありません。

## 原則

| 原則 | 意味 |
| --- | --- |
| ローカルファースト | すべてがローカルで動作し、クラウドアカウントの変更やプロンプト・設定のアップロードは行いません |
| 観測可能 | すべての操作がステータスと根拠を報告し、「適用されているはず」といった曖昧な表現はしません |
| 可逆性 | 適用・インストール・ロールバックの前にマニフェスト付きのスナップショットを作成します |
| 利用者に代わって決定しない | 摩擦を取り除くだけであり、何を変更し何を有効にするかはあなたが選びます |

## 対象範囲

ローカルでの学習、個人プロジェクト、自動化の実験、および保守作業。ご自身が所有しているか作業権限を持つマシンで使用し、他人のシステムに触れる前には許可を得てください。

## インストール

### 方法 1：最新リリースの TGZ から直接インストール（推奨）

DSH Desktop で **Plugins → Add plugin → Package name or address** を開き、以下を入力します。

```text
https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

DSH CLI を使う場合は、同じ URL を `add` に渡します。

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/latest/download/dsh-purge-community.tgz
```

`<profile>` はデスクトップアプリの場合は `desktop`、CLI/Web の場合は `web` に置き換えてください（Desktop UI からインストールすると、現在アクティブなプロファイルに直接インストールされます）。

この URL は GitHub リポジトリのソースではなく、フォークの最新リリースアセットを指します。リリースパッケージには Windows 用 `official-installer.exe` と SHA-256 マニフェストが含まれているため、必要なヘルパーが欠落しません。インストール後、DSH を完全に再起動し、Purge パネルを開いて **Apply** を押してから、もう一度 DSH を再起動してください。

> **注:** 特定のバージョンに固定したい場合は、下記の方法 3 を使用してください。通常のインストールでは Git リポジトリ URL（`https://github.com/wnduddld0513/dsh-purge-global.git` または `github:wnduddld0513/dsh-purge-global`）を直接インストールしないでください。ヘルパーやソースマーカーが欠落し、公式アップデートの引き継ぎや `app.asar` の置き換えが失敗する可能性があります。

> **注:** 古い `dsh-purge` やスタンドアロンパネルがすでにインストールされている場合は、先に削除しないでください。設定を保持するために、必要に応じて後でコミュニティインストーラーを使ってその場で移行してください（docs/INSTALLATION.md を参照）。

### 方法 2：DSH 公式 UI（初回インストール）

1. DSH を一度起動して初期化します。
2. **Plugins → Experimental plugins → More** を開き、**Custom plugin market** を有効にします。
3. **Browse → Add index source** に移動し、以下を追加します。
   `https://wnduddld0513.github.io/dsh-purge-kr/index.json`
4. `dsh-purge-community`（ソース：`wnduddld0513/dsh-purge-global`）を選択してインストールします。

> **注:** npm レジストリはデフォルト設定のままにしてください。もし `GET https://github.com/.../yaml` が 404 エラーを返す場合は、**Plugins → Add plugin → Install source** で公式 npm レジストリまたはプライベートレジストリを選択して再試行してください。詳細は [インストールアドレスの例](docs/INSTALLATION.md#install-addresses) を参照してください。

### 方法 3：特定バージョンの TGZ に固定（DSH 公式 CLI）

DSH CLI で特定のリリースバージョン（例：`v1.9.8`）に固定するには、バージョン固定のリリース URL を指定して `dsh plugin --profile <profile> add` を実行します。

```sh
dsh plugin --profile <profile> add https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.8/dsh-purge-community-1.9.8.tgz
```

`<profile>` は使用するプロファイルに合わせて設定してください（デスクトップアプリの場合は `desktop`、CLI/Web の場合は `web`）。このプロジェクトは GitHub リリースとして配布されているため、`dsh-purge` や `dsh-purge-community` のようなパッケージ名単体ではなく TGZ URL を使用してください。SHA256 検証、自動バックアップ、および移行を行う場合は、コミュニティインストーラーを使用してください（docs/INSTALLATION.md を参照）。

## パネル

サイドバーまたはプラグイン設定から Purge を開きます。Status ページには現在のホスト、インストール済みバージョンと読み込み済みバージョン、およびプリセットの範囲が表示されます。操作がタイムアウトした場合は、再試行する前に更新してください。復元やアンインストールは **Advanced actions**、アップデート設定やリカバリーは **Updates and backups** を確認してください。

1.8.11 以降では次の操作が利用できます。使用する前に編集内容を保存してください。

- **Restore** はホストパッチをロールバックし、プラグインは有効なままにします。
- **Fully disable** はホストパッチを復元し、現在のプロファイルで Purge を一時停止します。設定ページ、プロンプト、環境設定、ルール、プリセット、スキル、ドリルデータは再利用できる状態で保持されます。ホストインストールを共有しているプロファイルは、パッチ適用済みファイルを共有します。
- 一時停止中のパネルで **Apply** を押すと、保存された設定で Purge が有効になります。以前無効にしていたオプションはオフのままになります。

各操作の後は、影響を受ける DSH プロセスを再起動してください。部分的な復元になった場合は失敗したファイルが報告されます。エラーを解消して再試行してください。一時停止が中断された場合、自動パッチ適用はオフのまま維持されます。

<a id="dsh-go"></a>

### Android で dsh-go を使用する

- **この端末で使用する場合。** ローカルエンジンが Running になるまで待ちます。[Releases](https://github.com/wnduddld0513/dsh-purge-global/releases/latest) からバージョン付きの `dsh-purge-community-*.tgz` ファイルをダウンロードします。**Chats → All features → Plugins → Import from local file** を選択してインストールを確認し、次に **All features → Purge** を開きます。適用、更新、またはロールバックの後は作業を保存し、操作の完了を待ってから **Chats → Local engine → Restart** を選択します。Purge を再度開き、読み込まれたバージョンを確認してください。
- **SSH で使用する場合。** リモートの DSH Web サービスが使用しているプロファイルに [Purge をインストール](#installation) します。接続後、**Chats → All features → Web**（旧称 **Switch to Web**）を選択し、**Chats and workspaces → Global panels → Purge** を開きます。必要に応じてリモートの DSH サービスを再起動してください。各ホストには独自の設定が保持されます。
- **更新する場合。** **Status → Updates and backups → Check for community updates** を使用します。古いバージョンではメンテナンス操作がページの下部に表示されます。[dsh-go 2.3.3 のローカルインポート](https://github.com/ccch1mneyyy/dsh-Go/blob/v2.3.3/app/lib/state/plugins/plugin_install_queue.dart#L317-L336) は重複したコピーを拒否します。データを保持するため Uninstall は避けてください。更新またはロールバック中にパネルが Chats に戻った場合は、処理が完了するのを待ち、正しいエンジンを再起動してからバージョンを確認してください。操作を繰り返さないでください。

この連携機能は Purge Community がメンテナンスしています。検証は Android 15 ARM64 エミュレーター上の [dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/releases/tag/v2.3.3)、バンドルされた DSH 0.3.0-rc.2、および SSH 経由の別個の DSH Web 0.3.0-rc.5 で実施されました。実機スマートフォンおよび他のエンジンは未検証です。

## コマンド

`selfcheck`, `status`, `host-status`, `diagnose`, `reanchor`, `probe`, `audit`, `boost`, `preset`, `retry`, `usage` / `prune`, `backup` / `rollback`。詳細は `purge-community --help` を参照してください。

## アップデート

開発ブランチでは、Purge のコンポーザー Undo ボタン、設定、およびスラッシュコマンドは廃止されています。従来の HTTP 呼び出し、下書きの復元、既存の会話履歴は引き続きサポートされています。利用可能な場合は、ホストまたは別のプラグインが提供する Undo エントリーを使用してください。

プラグインのバージョンが変わってもホストファイルがすでに最新の場合は、Apply を一度実行してバージョン記録を更新してください。再起動待ちの状態はホストが再起動されるまで表示されたままになります。[リリースノート](docs/releases/1.9.8.md)。

チェックとインストールの 2 つの設定が分かれており、デフォルトは 6 時間ごとのチェックのみです。インストール時にアプリが自動的に再起動することはなく、いつ開き直すかは利用者が決めます。

## 互換性

0.2.2-rc.2 での過去の macOS テストではパッチのドリフトは見つかりませんでした。同バージョンの Windows 検証範囲はプリセットカードと起動時診断に限られていました。組み込みの巻き戻しボタンは廃止されています。

プラグイン `dsh-purge-community` 1.9.8 · 検証済み DSH Desktop [0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](docs/compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 · Node ≥ 18。

## トラブルシューティング

```sh
purge-community selfcheck --json
purge-community diagnose
purge-community audit --limit 20
```

新しいリリースでは先頭ゼロなしの 0〜99 のパッチ番号を使用します。既存のリリースは元の番号を維持します。[リリース番号付けポリシー](docs/MAINTENANCE.md#发行版本号) を参照してください。

パネルが開かない場合は、両側が同じバージョンを実行していることを確認したうえで [MAINTENANCE.md](docs/MAINTENANCE.md) に従ってください。`Resources/app` を直接上書きしないでください。

## 開発

`npm test`, `npm run check:docs`, `npm run check:client`, `npm run test:electron`, `npm run smoke`.

エージェント向けの指示は [AGENTS.md](AGENTS.md) に記載されています。内容が食い違う場合は AGENTS.md が優先されます。

**キーワード**: DSH プラグイン · プロンプト設定 · ステータス自己診断 · バックアップとロールバック · タスクの継続性

## 1.6.39

分かりにくかったスタンドアロンインストーラーのダウンロード失敗を、ステージ固有の診断情報、上限付きリトライ、およびシステム curl へのフォールバックで修正しました。公式 HTTPS ソース、証明書、SHA256 検証は引き続き必須です。ダウンロードに失敗しても既存のインストールは変更されません。プロキシの変更や自動再起動は行いません。[リリースノート](docs/releases/1.6.39.md) および [メンテナンス詳細](docs/maintenance-issue-52.md) を参照してください。

## 貢献者

元のプロジェクトの貢献者については、[アップストリーム dsh-purge の貢献者](https://github.com/kingcharleslzy-ai/dsh-purge#%E8%B4%A1%E7%8C%AE%E8%80%85) を参照してください。このフォークでは貢献者プロフィールの自動更新を実行しません。サードパーティ通知は [NOTICE.md](NOTICE.md) に記載されています。

### ダウンロードのトラブルシューティング (#52)

スタンドアロンインストーラーは、失敗したステージ、公式ホスト、トランスポート、試行回数、およびエラーコードを報告するようになりました。一時的な失敗では fetch を 1 回リトライした後にシステム curl を使用し、時間と試行回数に上限を設けています。どちらの経路でも HTTPS ソース、TLS、サイズ、SHA256 チェックが維持されます。インストーラーを再ダウンロードし、まず dry-run を実行してください。それでも失敗する場合は、機密情報を伏せた診断行のみを共有してください。プロキシ設定や自動再起動は行われません。[メンテナンス詳細](docs/maintenance-issue-52.md) を参照してください。

## エージェントプリセットの範囲

Purge → 预设 → 白名单 を開き、プリセットを選択して 保存并生效 をクリックします。Purge はアクティブな DSH レジストリを読み取り、正確な ID を記憶します。新規・未選択・未識別のプリセットには Purge のセッション機能が適用されません。許可リストが空の場合は何も有効になりません。既存のインストールでは以前の範囲と注入スイッチが保持されます。

保存すると既存のデスクトップシェル修正は維持され、検証済みの共有編集が復元されます。指示が表示されたら DSH を完全に終了して開き直してください。選択内容の変更だけであれば再起動は不要です。選択されたエージェントではセッション機能が維持されます。分離できない共有動作（未選択リクエストでのログ設定を含む）は DSH のデフォルトに従います。中国語の [項目別スコープレビュー](docs/preset-isolation.md) を参照してください。既存の会話履歴、個人ルール、DSH スキル、他のプラグインはそのまま保持されます。Rules ページにはデフォルトプロンプトとは別に個人ルールが一覧表示されます。専用の練習ファイルは個人スキルとは別にカウントされます。

### 従来のプリセット別プロンプト除外 (1.6.40)

現在のプロファイルにある既存の `dsh-purge` エントリーの設定に `excludePresets: [roleplay, minimal]` をマージします。デフォルトの `[]` では既存の動作が保持されます。有効なプリセット ID は大文字・小文字と前後の空白を無視して完全一致で判定されます。すべてのプロンプトセクション、アセンブリ書き換え、およびホストフォールバックは同じセッション単位の判定を使用します。サブエージェントは自身に有効なプリセットを使用します。除外設定がありコンテキストが不明な場合は、注入が漏れないよう抑制されます。コマンド、UI、ツールは引き続き登録されたままになります。

この設定によってグローバルなホストパッチ、デプロイ設定、過去のチャットメッセージが元に戻ることはありません。インストール時にパッチ適用や DSH の再起動は行われません。古いホストフォールバック呼び出しでセッションコンテキストを渡すには、利用者による適用と手動再起動が必要です。[設定、移行、テスト境界](docs/maintenance-issue-53.md) を参照してください。
