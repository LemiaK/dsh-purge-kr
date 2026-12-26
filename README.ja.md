# dsh-purge-global

DeepSeek Harness 向けの dsh-purge グローバル多言語版です。

## 主な特徴

- 英語のシステムプロンプトとドキュメントを採用し、コードコメントとコミットメッセージはデフォルトで英語です。
- UI 言語: 한국어, 中文, 日本語, English, Español, Français, Deutsch, Русский, Português.
- 初回起動時の言語選択: 新規インストール時、または韓国語専用フォークからの更新時に一度だけ表示されます。選択内容は `$DSH_HOME/dsh-purge-multilingual/language.json` に保存されます。
- 言語はプラグイン設定からいつでも変更できます。
- CoT 拒否ゲート: 英語の推論トレースを監視し、CoT の最終判断が拒否の場合に再試行します。その後に応諾の判断が出た場合は再試行をキャンセルします。
- 言語非依存のコア: UI 文字列はロケール辞書に格納され、言語固有の拒否パターンはオプションのパックとして提供されます。
- 対応ホスト: DSH Desktop 0.4.0-alpha.3、0.4.0-alpha.2、0.4.0-alpha.1、0.3.0-rc.5。

## 言語

[한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [English](README.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

## インストール

DSH のプラグインインターフェースまたはリリースの tarball からインストールします。初回起動時に言語を一度選択してください。後からプラグイン設定で変更できます。

## クレジットとライセンス

dsh-purge Community とそのアップストリーム貢献者に基づいています。MIT ライセンスです。詳細は [LICENSE](LICENSE) および [NOTICE.md](NOTICE.md) を参照してください。
