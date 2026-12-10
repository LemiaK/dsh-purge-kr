# Purge 독립 사이드바 UI (`dsh-purge-panel`)

`native-panel` 브랜치와 `packages/purge-panel` 디렉터리에서 독립된 `dsh-purge-panel` UI 플러그인을 관리합니다. 원작자는 YuJunZhiXue/dsh-purge이며, 저작권과 MIT 라이선스는 루트와 UI 패키지의 `LICENSE`에 보존되어 있습니다.

## 설치 및 업데이트

공식 `dsh-purge`와 `dsh-purge-panel`은 별도의 패키지입니다. 공식 `dsh-purge`가 백엔드 기능과 API를 제공하고, `dsh-purge-panel`이 사이드바 탭과 네이티브 스타일 설정 화면을 담당합니다. 두 패키지는 독립적으로 업데이트됩니다.

```sh
cd packages/purge-panel
npm ci --ignore-scripts --legacy-peer-deps
npm run build
npm test
npm pack --ignore-scripts
# 현재 DSH 설치본의 CLI로 추가:
dsh plugin --profile desktop add ./dsh-purge-panel-1.1.2.tgz
```

공식 `dsh-purge`를 먼저 활성화한 뒤 UI 패키지를 설치하고, 사이드바의 **+ → Purge**에서 열 수 있습니다. UI 패키지를 비활성화하면 기존 설정은 유지된 채 원래 진입점으로 돌아갑니다.

## 업스트림 동기화

```sh
git fetch upstream
git switch native-panel
git merge upstream/master
cd packages/purge-panel
npm ci --ignore-scripts --legacy-peer-deps
npm run build
npm test
```

병합 후 `/dsh-purge/*` API와 `.dshp-launch`, `.dshp-hero-chip`, `.dshp-tab-chip` 선택자 변경 여부를 확인하고 테스트를 통과한 뒤 다시 빌드하세요.

현재 호환 기준 버전은 공식 Purge 1.1.71이며, UI는 `dshpp-` 접두사와 독립 로케일을 사용해 호스트 스타일과 충돌하지 않습니다.

## 검증 및 구조

`npm test`는 탭 등록, 탭 전환 시 미저장 초안 보존, 새로고침 시 초안 유지, 구 진입점 숨김, 버전 불일치 및 서비스 오류 안내를 검증합니다.

소스 구조와 모듈 설명은 [UI 패키지 README](packages/purge-panel/README.md#110-모듈화)를 참고하세요. `client.js`는 `npm run build`로 생성되므로 소스 수정 후 반드시 다시 빌드해야 합니다.
