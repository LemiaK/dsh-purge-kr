# dsh-purge-global

DeepSeek Harness용 dsh-purge의 글로벌 다국어 에디션입니다.

## 주요 기능

- 영어 시스템 프롬프트 및 문서. 코드 주석과 커밋 메시지는 기본적으로 영어로 작성됩니다.
- UI 언어: 한국어, 中文, 日本語, English, Español, Français, Deutsch, Русский, Português.
- 첫 실행 언어 선택기: 새로 설치하거나 한국어 전용 포크에서 업데이트할 때 한 번 표시됩니다. 선택 내용은 `$DSH_HOME/dsh-purge-multilingual/language.json`에 저장됩니다.
- 언어는 플러그인 설정에서 언제든 변경할 수 있습니다.
- CoT 거부 게이트: 영어 추론 트레이스를 감시하고 최종 CoT 결정이 거부일 때 재시도합니다. 이후 수락 결정이 나오면 재시도를 취소합니다.
- 언어 중립적 코어: UI 문자열은 로캘 사전에 두며, 언어별 거부 패턴은 선택형 팩입니다.
- 지원 호스트: DSH Desktop 0.4.0-alpha.3, 0.4.0-alpha.2, 0.4.0-alpha.1, 0.3.0-rc.5.

## 언어

[한국어](README.ko.md) · [中文](README.zh.md) · [日本語](README.ja.md) · [English](README.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

## 설치

DSH의 플러그인 인터페이스나 릴리스 tarball을 통해 설치하세요. 처음 실행할 때 언어를 한 번 선택합니다. 나중에 플러그인 설정에서 변경할 수 있습니다.

## 크레딧 및 라이선스

dsh-purge Community와 상위 기여자들의 작업을 기반으로 합니다. MIT 라이선스가 적용되며, [LICENSE](LICENSE)와 [NOTICE.md](NOTICE.md)를 참고하세요.
