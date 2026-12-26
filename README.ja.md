[English](README.md) · [한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

> [!NOTE]
> このリポジトリは **dsh-purge Community**（[kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge)）の多言語翻訳フォークです。README の翻訳と 9 言語の UI を備えたグローバル多言語版 **dsh-purge Global** を公開しています。

<div align="center">

# dsh-purge Global

**AI アシスタントがあなたの学習と実践的な作業に集中できるよう支援します。**

DeepSeek Harness 向けのセルフホスト型アドオン：プロンプトと設定の管理 · 73 個のホストパッチ · 多層ステータスチェック

[![Release](https://img.shields.io/github/v/release/wnduddld0513/dsh-purge-global?label=release)](https://github.com/wnduddld0513/dsh-purge-global/releases)
[![GitHub Stars](https://img.shields.io/github/stars/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Stars)](https://github.com/wnduddld0513/dsh-purge-global/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/wnduddld0513/dsh-purge-global?style=flat&logo=github&label=Forks)](https://github.com/wnduddld0513/dsh-purge-global/forks)

現在のバージョン **1.9.8** · **DSH Desktop 0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5** に対応 · [互換性](docs/compatibility.md)

## 大型アップデート · Purge Community が dsh-go に対応しました

**Android スマートフォン上で DSH エンジンを使用したり、SSH 経由で DSH Web を実行しているコンピューターに接続したりできます。**

[dsh-go をセットアップ](#dsh-go) · [テスト済みバージョンと制限事項](docs/compatibility.md#dsh-go)

**1.9.8 の新機能** · dsh-purge Global では、9 種類の UI 言語、初回起動時の言語セレクター、言語中立の拒否リカバリー、および v138 デフォルトプロンプトが追加されました。[リリースノート](docs/releases/1.9.8.md) · [ダウンロード](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)

**元のプロジェクトと作者：** [小杨 / YuJunZhiXue による dsh-purge](https://github.com/YuJunZhiXue/dsh-purge) から独立して保守されています。元のリポジトリは再び公開されています。元のクレジット、著作権表示、および MIT ライセンスは保持されており、このコミュニティ配布版は公式の上流リリースではありません。

[エージェントまたは手動でインストール](#install)

[HTTP パネル認証と互換性](docs/http-owner-admission.md)

</div>

---

## 概要

dsh-purge Community は完全にあなたのローカルマシン上で動作し、日常の使用で最も手間のかかる部分をひとまとめにします。

- **状態を可視化** — インストール、パッチ、プロンプト注入が実際に準備できているかを確認できます。
- **往復のやり取りを削減** — 繰り返される確認や中断を 1 つの設定に集約します。
- **常に元に戻せる** — 適用、ロールバック、トグル変更は記録され、実行前にスナップショットが取得されます。
- **手軽に試行錯誤できる** — プロンプト、ルール、プリセットを 1 か所で管理し、すべて取り消せます。

目標はシンプルです。ステップごとに立ち止まって確認するのではなく、アシスタントがあなたの学習や実践的な実験を一貫して支援できるようにすることです。

エージェントが作業を続けられるよう、操作上の摩擦を減らします。モデル自体を変更するものではなく、あなたの目的を変えるものでもありません。

## 原則

| 原則 | 意味 |
| --- | --- |
| ローカルファースト | すべてローカルで動作します。クラウドアカウントの変更や、プロンプト・設定のアップロードは行いません |
| 観測可能 | すべての操作が状態と根拠を報告し、「適用されているはず」といった曖昧な表現はしません |
| 可逆的 | 適用、インストール、ロールバックの前にマニフェスト付きのスナップショットを取得します |
| 勝手に判断しない | 摩擦を減らすだけであり、何を変更して有効にするかはあなたが選択します |

## 適用範囲

ローカルでの学習、個人プロジェクト、自動化の実験、保守作業を対象としています。所有しているマシン、または作業が許可されているマシンで使用してください。他者のシステムに触れる前には許可を得てください。

## インストール

次の依頼文をコピーして、**エージェントに依頼**できます。

> Install the latest stable release of https://github.com/wnduddld0513/dsh-purge-global into the DSH instance I use. Read the installation section in AGENTS.md first. If an older Purge is installed, migrate it in place and keep my settings. Report the installed version and profile. Leave the restart to me.

**DSH Desktop で手動インストールする**

1. Plugins → Discover → Add index source を開きます。Discover が表示されない場合は、Plugins → Experimental plugins → More で Custom plugin market を有効にしてください。
2. `https://wnduddld0513.github.io/dsh-purge-global/index.json` を貼り付けて保存し、**dsh-purge Global** を選択します。
3. リポジトリが `wnduddld0513/dsh-purge-global` であることを確認して Install をクリックし、インストール済みプラグイン一覧でバージョンを確認します。

カタログ管理者は [dsh-purge Global インデックス](https://wnduddld0513.github.io/dsh-purge-global/index.json) からバージョン付きのインストール対象を同期できます。パッケージ名とリポジトリを一致させ、バージョンとコミットは同じエントリのものを保持してください。

npm レジストリは動作している設定のままにしてください。pnpm が `github.com/…/yaml` をリクエストして 404 を返す場合は、Add plugin を開き、[最新の安定版リリース](https://github.com/wnduddld0513/dsh-purge-global/releases/latest) のバージョン付き TGZ リンクをパッケージ欄に貼り付け、公式 npm レジストリ（または動作中のプライベートレジストリ）を選択して再試行してください。

- 既存の旧 Purge またはスタンドアロンパネルがインストールされている場合：設定を保持したままその場で移行するため、下記のコミュニティインストーラーを使用してください。
- すでに PATH に `dsh` があり、`web` プロファイルを使用している CLI/Web ユーザーは、下記の公式コマンドを使用できます。Desktop ユーザーは、既存のデスクトッププロファイルにインストールするために別の npx ホストをダウンロードしないでください。

```sh
dsh plugin --profile web add "https://github.com/wnduddld0513/dsh-purge-global/releases/download/v1.9.8/dsh-purge-community-1.9.8.tgz"
```

実際のインスタンスのプロファイルと `DSH_HOME` を使用してください。このプロジェクトは GitHub 経由で配布されるため、素の npm パッケージ名に置き換えないでください。公式コマンドは、当プロジェクト独自の Release SHA256 チェック、移行スナップショット、またはロールバックラッパーを実行しません。

[コピー可能な macOS、Windows、Linux 向けインストーラーコマンド](docs/INSTALLATION.md) はスクリプトのダウンロードから始まり、ソースのチェックアウトは前提としていません。macOS のデフォルトは `/Applications/DeepSeek Harness.app` です。Windows では一意に識別できる exe が必要です（そうでない場合は `-DshExe` を渡してください）。プロファイルを初期化するために、まず DSH を一度起動してください。パス、カスタムのホーム／プロファイル、リカバリーコマンドについては [インストールガイド](docs/INSTALLATION.md) で説明されています。

ドライランは前提条件、ダウンロード、SHA256 を検証しますが、依存関係のインストールやアプリケーションの起動は検証**しません**。スクリプト／ブートストラップはこのリポジトリの master ブランチから取得されるため、アーカイブのチェックサムはそれらのスクリプトに対する独立した署名ではありません。実際のインストールではスナップショットを取得し、選択された公式 CLI を呼び出します。展開済みのデスクトップ版では `app/runtime` を修復する場合があり、読み取り専用の Linux ホストではユーザー所有のホストコピーを準備し、成功後にユーザーランチャーを切り替える場合があります。ホストパッチの適用や DSH の再起動を自動で行うことはなく、プロキシやグローバル npm レジストリも変更しません。

終了コード、インストールされたバージョン、バックアップ ID を記録しておいてください。実行中のアプリは、ユーザーが手動で開き直すまで古いバージョンのままになることがあります。`purge-community` はプロファイルローカルのコマンドであり、必ずしもグローバル PATH にあるとは限りません。[CLI リカバリー](docs/INSTALLATION.md#cli-rollback) を参照してください。公式リファレンス：[バンドルインストール](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/develop/basic/publish.md) および [プラグインマーケット](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/plugin-market.md)。

## パネル

サイドバーまたはプラグイン設定から Purge を開きます。Status ページには現在のホスト、インストール済みバージョンと読み込み済みバージョン、およびプリセット範囲が表示されます。操作がタイムアウトした場合は、再試行する前に更新してください。Restore と Uninstall は **Advanced actions**、更新設定とリカバリーは **Updates and backups** を確認してください。

以下の操作は 1.8.11 から利用できます。使用する前に編集内容を保存してください。

- **Restore** はホストパッチをロールバックし、プラグインは有効なままにします。
- **Fully disable** はホストパッチを復元し、現在のプロファイルで Purge を一時停止します。設定ページ、プロンプト、環境設定、ルール、プリセット、スキル、およびドリルデータは再利用できるように残ります。同じホストインストールを共有するプロファイルは、パッチ適用済みのファイルも共有します。
- 一時停止中のパネルで **Apply** を実行すると、保存された設定で Purge が有効になります。以前に無効化していたオプションはオフのまま維持されます。

各操作の後は、影響を受ける DSH プロセスを再起動してください。部分的な復元では、失敗したファイルが報告されます。エラーを解決して再試行してください。中断された一時停止状態では、自動パッチ適用はオフのままになります。

<a id="dsh-go"></a>

### Android で dsh-go を使用する

- **この端末（This phone）。** ローカルエンジンが Running と表示されるまで待ちます。[Releases](https://github.com/wnduddld0513/dsh-purge-global/releases/latest) からバージョン付きの `dsh-purge-community-*.tgz` ファイルをダウンロードします。**Chats → All features → Plugins → Import from local file** を選択してインストールを確認し、次に **All features → Purge** を開きます。適用、更新、またはロールバックの後は作業を保存し、操作の完了を待ってから **Chats → Local engine → Restart** を選択してください。Purge を再度開き、読み込まれたバージョンを確認します。
- **SSH。** リモートの DSH Web サービスが使用するプロファイルに [Purge をインストール](#install) します。接続して **Chats → All features → Web**（旧 **Switch to Web**）を選択し、**Chats and workspaces → Global panels → Purge** を開きます。必要に応じてリモートの DSH サービスを再起動してください。設定はホストごとに独立しています。
- **更新。** **Status → Updates and backups → Check for community updates** を使用します。古いバージョンでは、メンテナンス操作がページの下部に表示されます。[dsh-go 2.3.3 のローカルインポート](https://github.com/ccch1mneyyy/dsh-Go/blob/v2.3.3/app/lib/state/plugins/plugin_install_queue.dart#L317-L336) は 2 つ目のコピーを拒否します。データを保持するため、Uninstall は避けてください。更新やロールバック中にパネルが Chats に戻った場合は、処理が完了するのを待ってから正しいエンジンを再起動し、バージョンを確認してください。操作を繰り返さないでください。

この統合は Purge Community が保守しています。テストには、Android 15 ARM64 エミュレーター上の [dsh-go 2.3.3](https://github.com/ccch1mneyyy/dsh-Go/releases/tag/v2.3.3)、バンドルされた DSH 0.3.0-rc.2、および SSH 経由の別個の DSH Web 0.3.0-rc.5 を使用しました。実機のスマートフォンおよびその他のエンジンは未検証です。

## コマンド

`selfcheck`, `status`, `host-status`, `diagnose`, `reanchor`, `probe`, `audit`, `boost`, `preset`, `retry`, `usage` / `prune`, `backup` / `rollback`。詳細は `purge-community --help` を参照してください。

## 更新

開発ブランチでは、Purge のコンポーザー Undo ボタン、設定、およびスラッシュコマンドは廃止されています。従来の HTTP 呼び出し、下書きの復元、既存の会話履歴は引き続きサポートされます。可能な場合は、ホストまたは別のプラグインが提供する Undo 機能を使用してください。

プラグインのバージョンが変わったにもかかわらずホストファイルがすでに最新の場合は、Apply を 1 回実行してバージョン記録を更新してください。再起動待ちの状態は、ホストが再起動されるまで表示されたままになります。[リリースノート](docs/releases/1.9.8.md)。

2 つの独立した設定（確認／インストール）があり、デフォルトでは 6 時間ごとの確認のみとなっています。インストールによってアプリが自動再起動することはなく、開き直すタイミングはあなたが決定します。

## 互換性

0.2.2-rc.2 での過去の macOS テストでは、パッチのドリフトは見つかりませんでした。そのバージョンにおける Windows の検証範囲は、プリセットカードと起動診断に限定されていました。組み込みの巻き戻しボタンは廃止されています。

プラグイン `dsh-purge-community` 1.9.8 · DSH Desktop [0.4.0-alpha.3 / 0.4.0-alpha.2 / 0.4.0-alpha.1 / 0.3.0-rc.5 / 0.3.0-rc.4 / 0.3.0-rc.3 / 0.3.0-rc.2 / 0.3.0-rc.1](docs/compatibility.md) / 0.2.2-rc.3 / 0.2.2-rc.2 / 0.2.2-rc.1 / 0.2.1-rc.1 / rc.2 / rc.3 / rc.5 で検証済み · Node ≥ 18。

## トラブルシューティング

```sh
purge-community selfcheck --json
purge-community diagnose
purge-community audit --limit 20
```

新しいリリースでは、先頭ゼロなしの 0〜99 のパッチ番号を使用します。既存のリリースは元の番号を維持します。[リリース番号付けポリシー](docs/MAINTENANCE.md#发行版本号) を参照してください。

パネルが開かない場合は、両側が同じバージョンで動作していることを確認してから [MAINTENANCE.md](docs/MAINTENANCE.md) に従ってください。`Resources/app` を直接上書きしないでください。

## 開発

`npm test`, `npm run check:docs`, `npm run check:client`, `npm run test:electron`, `npm run smoke`.

エージェント向けの指示は [AGENTS.md](AGENTS.md) に記載されています。両者の内容が異なる場合は、AGENTS.md が優先されます。

**キーワード**：DSH プラグイン · プロンプト設定 · 状態セルフチェック · バックアップとロールバック · タスクの継続性

## 1.6.39

段階別の診断、上限付きリトライ、およびシステム curl へのフォールバックにより、原因が分かりにくかったスタンドアロンインストーラーのダウンロード失敗を修正しました。公式 HTTPS ソース、証明書、および SHA256 の検証は引き続き必須です。ダウンロードに失敗しても既存のインストールは変更されません。プロキシの変更や自動再起動は行われません。[リリースノート](docs/releases/1.6.39.md) および [メンテナンス詳細](docs/maintenance-issue-52.md) を参照してください。

## 貢献者

元のプロジェクトの貢献者については、[上流の dsh-purge 貢献者](https://github.com/kingcharleslzy-ai/dsh-purge#%E8%B4%A1%E7%8C%AE%E8%80%85) を参照してください。このフォークでは貢献者プロフィールの自動更新は実行されません。サードパーティの通知は [NOTICE.md](NOTICE.md) に記載されています。

### ダウンロードのトラブルシューティング（#52）

スタンドアロンインストーラーは、失敗したステージ、公式ホスト、トランスポート、試行回数、およびエラーコードを報告するようになりました。一時的な失敗では fetch を 1 回リトライした後にシステム curl へ切り替わり、時間と試行回数に上限が設けられています。どちらの経路でも HTTPS ソース、TLS、サイズ、SHA256 の検証が維持されます。インストーラーを再ダウンロードし、まずドライランを実行してください。それでも失敗する場合は、機密情報をマスクした診断行のみを共有してください。プロキシ設定や自動再起動は行われません。[メンテナンス詳細](docs/maintenance-issue-52.md) を参照してください。

## エージェントプリセットの適用範囲

Purge → 预设 → 白名单 を開き、プリセットを選択して 保存并生效 をクリックします。Purge はアクティブな DSH レジストリを読み取り、正確な ID を記憶します。新規、未選択、または識別できないプリセットには Purge のセッション機能は適用されません。空の許可リストでは何も有効になりません。既存のインストールは、以前の範囲と注入スイッチを維持します。

保存しても既存のデスクトップシェル修正は保持され、検証済みの共有編集は復元されます。案内が表示されたら、DSH を完全に終了して開き直してください。選択内容の変更だけなら再起動は不要です。選択されたエージェントではセッション機能が維持されます。分離できない共有動作（未選択リクエストでのログ設定など）は DSH のデフォルトに従います。中国語の [項目別スコープ確認](docs/preset-isolation.md) を参照してください。既存の会話履歴、個人ルール、DSH スキル、およびその他のプラグインはそのまま保持されます。Rules ページには、デフォルトプロンプトとは別の個人ルールが一覧表示されます。専用の練習ファイルは個人スキルとは別にカウントされます。

### 従来のプリセット別プロンプト除外（1.6.40）

現在のプロファイルにある既存の `dsh-purge` エントリの設定に `excludePresets: [roleplay, minimal]` をマージします。デフォルトの `[]` は既存の動作を維持します。大文字と小文字および前後の空白を無視し、有効なプリセット ID と完全に一致させます。すべてのプロンプトセクション、アセンブリの書き換え、およびホストのフォールバックが同じセッション単位の判定を使用します。サブエージェントは自身に有効なプリセットを使用します。除外が設定されていてコンテキストが不明な場合は、漏洩を防ぐために注入を抑制します。コマンド、UI、ツールは引き続き登録されます。

これにより、グローバルなホストパッチ、デプロイ設定、または過去のチャットメッセージが元に戻ることはありません。インストール時にパッチの適用や DSH の再起動は行われません。古いホストのフォールバック呼び出しがセッションコンテキストを渡すには、ユーザーが予定して適用を実行し、手動で再起動する必要があります。[設定、移行、およびテスト境界](docs/maintenance-issue-53.md) を参照してください。
