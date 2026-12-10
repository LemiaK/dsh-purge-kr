# Purge UI (`dsh-purge-panel`)

DeepSeek Harness용 독립 UI 플러그인입니다. 백엔드(`dsh-purge`)가 기능과 API를 제공하고, `dsh-purge-panel`이 사이드바 진입점과 네이티브 스타일 설정 화면을 제공합니다.

## 사용 방법

1. `dsh-purge`를 먼저 설치하고 활성화합니다.
2. `dsh-purge-panel`을 설치한 뒤 오른쪽 사이드바의 **+ → Purge** 또는 플러그인 설정에서 패널을 엽니다.

두 플러그인은 따로 업데이트되며, UI 패키지를 비활성화하면 기존 설정과 데이터는 그대로 남고 원래 진입점으로 돌아갑니다. 이전 내장 UI 버전(`dsh-purge@1.1.71-local.*`)을 사용 중이었다면 중복 탭을 막기 위해 먼저 공식 버전으로 되돌린 뒤 설치하세요.

## 호환 및 스타일 격리

- `/dsh-purge/*`와 모의해킹 콘솔 `/redteam/api` 인터페이스를 사용합니다. 서비스 연결이 끊기거나 버전이 다르면 화면 상단에 안내를 표시합니다.
- 구 진입점 숨김은 `.dshp-launch`, `.dshp-hero-chip`, `.dshp-tab-chip`, `.dshp-dock` 선택자만 사용하며, 플러그인을 비활성화하면 삽입한 스타일 노드를 자동으로 정리합니다.
- `dshpp-` 클래스 접두사와 독립 로케일을 사용해 호스트 CSS·언어팩과 충돌하지 않습니다.
- 탭을 전환하거나 상태를 새로고침해도 저장하지 않은 입력 초안이 유지됩니다.

## 출처 및 구조

UI 코드는 YuJunZhiXue/dsh-purge 1.1.71(MIT)을 기반으로 독립 유지보수하고 있습니다. 현재 버전은 `1.1.2`이며, 소스는 `src/`에 있고 `client.js`는 빌드 산출물입니다.

### 1.1.0 모듈화

- `src/entry.js`: DSH 슬롯 등록 및 생명주기 관리
- `src/api/`: API 요청, 타임아웃, 오류 처리, 구 라우트 폴백
- `src/state/`: 사이드바 상태, 사용 동의 상태, 워크스페이스 구독
- `src/components/`: 설정 페이지, 규칙, 스킬, 상태, 대화상자
- `src/shared/`: 한국어/영어 로케일, 버전 판별, React 공용 모듈
- `src/styles/`: UI 스타일시트
- `src/vendor/drill.js`: 모의해킹 콘솔 모듈

### 1.1.2 변경 사항

구 진입점 숨김 스타일이 `shell.overlay` 마운트 여부에 의존하지 않도록 개선해, 페이지를 닫거나 전환해도 구 플로팅 버튼이 나타나지 않고 플러그인 중지 시 깔끔하게 복원됩니다.

### 개발 명령

```sh
npm ci --ignore-scripts --legacy-peer-deps
npm run build
npm test
```
