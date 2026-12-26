# DSH Store 등록 정보 및 호환성 선언

이 문서는 [DSH Store #1650](https://github.com/AI-Scarlett/DSH-Store/issues/1650)에 대응하는 패키지 경로와 호환성 선언 기준을 정리한 안내입니다.

## 설치 대상 패키지

- 저장소: `https://github.com/wnduddld0513/dsh-purge-global`
- **Plugin path (optional): `.`**
- 매니페스트: `package.json`
- 패키지명: `dsh-purge-community`
- 번들 설정: `cordis.patch.yml`

[메인 플러그인 경로가 입력된 신청서 열기](https://github.com/AI-Scarlett/DSH-Store/issues/new?template=plugin-submission.yml&repository=https%3A%2F%2Fgithub.com%2Fwnduddld0513%2Fdsh-purge-global&plugin-path=.)

제출 전 경로 입력란에 `.`이 들어가 있는지 확인해 주세요. 이 저장소에는 독립 패널 패키지(`packages/purge-panel`)도 함께 포함되어 있어 경로를 비워 두면 자동 탐색에서 `SUBMISSION_PACKAGE_AMBIGUOUS` 오류가 발생합니다. 루트 디렉터리를 가리키려면 명시적으로 `.`을 입력해야 합니다.

## 호환성 선언

`package.json`의 `dsh.compatibility.dsh`, `profiles`, `dshReleases` 필드를 기준으로 호환 범위를 선언합니다. Node.js 요구 버전은 `engines.node >=18`입니다.

| DSH 버전 | 상태 | 비고 |
| --- | --- | --- |
| 0.2.2-rc.1 / rc.2 / rc.3 | `compatible` | 격리 호스트 및 로더 검증 완료 |
| 0.2.1-rc.1 / rc.2 / rc.3 | `compatible` | 격리 호스트 검증 완료 |
| 0.2.1-rc.4 | `unknown` | 미검증 |
| 0.2.1-rc.5 | `compatible` | [1.6.62 호스트 소스 검증](maintenance-1.6.62.md) · [1.6.63 실기 진단](maintenance-1.6.63.md) |
| 0.2.2-alpha.2 | `unknown` | 미검증 |

`dsh.compatibility.dsh`는 대상 호스트 API 릴리스 범위를 나타내며, `dshReleases`에는 실제 검증을 마친 버전만 `compatible`로 기재합니다.

## 심사 및 사전 점검 참고 사항

- 소스나 메타데이터가 변경되면 해당 커밋 기준으로 다시 점검합니다.
- 사전 점검 시 경로를 `.`으로 지정하면 루트 `package.json`과 `cordis.patch.yml`만 읽어 디렉터리 모호성이 해소되며, `inferredCompatibility()`가 정확한 버전 선언을 인식합니다.
- 현재 번들(`cordis.patch.yml`)에는 `inject: [systemPrompt, tools]`, 구 플러그인 `disabled` 마이그레이션 항목, `!!js` 경로 표현식이 포함되어 있어 마켓 자동 심사에서 `SUBMISSION_PATCH_AMBIGUOUS` 수동 검토 단계로 넘어갑니다. 기능 축소나 설정 생략 없이 원형 그대로 심사를 받습니다.
