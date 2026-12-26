# 플러그인 마켓 설치 및 마이그레이션 안내

최초 설치 시 DSH의 **플러그인 → 탐색 → 인덱스 소스 추가**에 아래 주소를 등록하고 `dsh-purge-community`(작성자 `wnduddld0513`)를 검색해 설치하세요.

```
https://wnduddld0513.github.io/dsh-purge-global/index.json
```

서드파티 마켓에서 검색되지 않거나 버전이 오래된 경우 위 인덱스를 직접 추가하면 최신 안정 릴리스를 받을 수 있습니다. 설치 창 입력 예시는 [설치 주소 안내](INSTALLATION.md#install-addresses)를 참고하세요.

## 서드파티 마켓 연동 가이드

- **인덱스 동기화**: `index.json`의 `plugins` 목록에서 패키지명 `dsh-purge-community`와 `repository.url`이 일치하는 항목을 참조하세요. 같은 버전 레코드의 `source.url`, 전체 `source.commit`, `engines`를 함께 유지해야 합니다.
- **TGZ 설치 링크**: [GitHub 최신 릴리스](https://github.com/wnduddld0513/dsh-purge-global/releases/latest)에서 태그를 확인하고, 해당 태그의 고정 버전 TGZ URL을 전달하세요.
- **고정 버전 유지**: `releases/latest/download/…` 같은 유동 URL 대신 고정 버전 TGZ나 커밋 SHA를 프로필에 기록해야 오프라인 환경이나 다른 플러그인 설치 시 의존성 충돌을 막을 수 있습니다. 유동 주소가 남은 기존 프로필은 [설치 안내](INSTALLATION.md)에 따라 마이그레이션하세요.

## 기존 `dsh-purge`에서 마이그레이션하기

이미 기존 `dsh-purge`나 독립 패널이 설치되어 있다면 **먼저 제거하지 말고** [README의 커뮤니티 설치기](../README.md#방법-4-커뮤니티-설치기-백업--마이그레이션--복원-지원)로 바로 마이그레이션하세요. 기존 설정, 프롬프트, 규칙, 다른 플러그인 설정은 모두 유지됩니다.

1. 대상 DSH 경로, 데이터 디렉터리, 프로필을 확인한 뒤 `--dry-run`(Windows는 `-DryRun`)으로 대상을 점검합니다.
2. 확인이 끝나면 `dry-run` 옵션을 빼고 실행합니다. 설치기는 사전 백업을 만든 뒤 Purge 번들과 기존 패키지 참조만 교체합니다.
3. 완료 후 출력되는 `backup_id`를 기록해 두고, 편할 때 DSH를 재시작해 새 버전을 확인합니다.

### 운영 및 문제 해결 참고

- **표준 진입점 마이그레이션**: `dsh-purge`, `redteam`, `presets`, `store`, `ui` 표준 진입점을 자동으로 변환합니다. 수동 `insert`나 알 수 없는 진입점 충돌이 있으면 안전하게 중단하고 원인을 출력합니다.
- **`migrated_references` 값**: 실제로 재작성한 구 패키지 참조 수입니다. 별도 오버라이드가 없어 `0`이 나와도 정상입니다.
- **롤백**: 문제가 생기면 `purge-community rollback <backup_id>`로 이전 패키지 진입점을 복원할 수 있으며, 현재 프롬프트와 설정은 그대로 유지됩니다.
- **이슈 제보 시**: 마켓 이름·버전, DSH 버전, OS, 설치 출처, 오류 코드만 공유해 주세요. 프롬프트 본문·토큰·전체 백업은 첨부하지 마세요.

## 검증 스크립트

```sh
node scripts/check-market-migration-runtime.mjs <공식CLI> <옛버전tgz> <후보tgz>
```

격리된 임시 홈 디렉터리에서 설치, 설정 병합, 롤백, 재업그레이드, 실패 복구 흐름을 검증합니다.
