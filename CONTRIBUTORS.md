# 기여자 / Contributors

코드 기여, 문제 재현, 분석, 검증에 참여해 주신 모든 분께 감사드립니다. 아래 표는 기여 유형별로 기록하며, 문제 보고자를 코드 작성자로 오기하지 않습니다.

| 기여자 | 기여 내용 |
| --- | --- |
| [小杨 / YuJunZhiXue](https://github.com/YuJunZhiXue) | 원본 `dsh-purge` 프로젝트 원작자. 원본 Git 이력, MIT 라이선스 및 저작자 표기를 보존합니다. |
| [kingcharleslzy-ai](https://github.com/kingcharleslzy-ai) | `dsh-purge` 커뮤니티 업스트림(`kingcharleslzy-ai/dsh-purge`) 유지보수, 릴리스 및 통합. |
| [luowang-ui](https://github.com/luowang-ui) | [PR #1](https://github.com/kingcharleslzy-ai/dsh-purge/pull/1): 데스크톱 CLI 복구 과정에서 비동기 복사를 잘못 사용하던 문제를 동기 원자적 복사로 수정. |
| [heigit](https://github.com/heigit) | [issue #3](https://github.com/kingcharleslzy-ai/dsh-purge/issues/3): Web/Headless 백업·업데이트 문제 재현, 소스 분석, 환경 변수 우회 방법 및 검증 피드백 제공, 현재 인스턴스 자체 점검 요구 사항 보완([PR #4](https://github.com/kingcharleslzy-ai/dsh-purge/pull/4)). |
| [OGHong](https://github.com/OGHong) | [issue #5](https://github.com/kingcharleslzy-ai/dsh-purge/issues/5): Electron ASAR 파일 시스템으로 인한 자체 점검 양방향 오판 원인 규명, 최소 수정 및 실행 근거 제공. [#12](https://github.com/kingcharleslzy-ai/dsh-purge/issues/12) 명령 충돌 및 [#15](https://github.com/kingcharleslzy-ai/dsh-purge/issues/15) 권한 자체 점검 오탐 재현·분석·교정. |
| [Wangxiaolu0716](https://github.com/Wangxiaolu0716) | [PR #11](https://github.com/kingcharleslzy-ai/dsh-purge/pull/11): Windows 아카이브 교체 실패 후 대기 복구 방안 및 재현. |
| [wtfsb19](https://github.com/wtfsb19) | [issue #10](https://github.com/kingcharleslzy-ai/dsh-purge/issues/10): Windows 수명 주기 오류 분석, 대조 실측 및 검증 경계 정리. |
| [MingShi350](https://github.com/MingShi350) | [issue #9](https://github.com/kingcharleslzy-ai/dsh-purge/issues/9): 신규 설정 인터페이스와 레거시 shim 충돌 원인 규명 및 검증. |
| [loLollipop / Lollipopdamn](https://github.com/loLollipop) | [PR #27](https://github.com/kingcharleslzy-ai/dsh-purge/pull/27): 진단 오탐, 버전 비교, 상태 타임스탬프, 파일 잠금 및 롤백 경로 수정과 회귀 테스트. |
| [youki258 / youki](https://github.com/youki258) | [PR #33](https://github.com/kingcharleslzy-ai/dsh-purge/pull/33): npm 중첩 호스트 자체 점검 오탐 재현, 디렉터리 정규화 방안 및 집계 테스트 제공. |
| [SimonQvQ / Simon](https://github.com/SimonQvQ) | [PR #42](https://github.com/kingcharleslzy-ai/dsh-purge/pull/42): Linux CLI/Web 설치, 사용자 호스트 사본 지원 및 CachyOS 실기 검증. |
| [alexopenfan-xiaxin / alex.xin](https://github.com/alexopenfan-xiaxin) | [#44](https://github.com/kingcharleslzy-ai/dsh-purge/issues/44) 저속 네트워크 업데이트 실측 및 분석. [PR #45](https://github.com/kingcharleslzy-ai/dsh-purge/pull/45) 중복 설정 정리, [PR #46](https://github.com/kingcharleslzy-ai/dsh-purge/pull/46) 감사 소유자 수정 제안, [PR #47](https://github.com/kingcharleslzy-ai/dsh-purge/pull/47) 선택형 미러 다운로드 제안(통합 시 무결성·권한·설치 롤백 검수 보완). |
| [Minervaowl7](https://github.com/Minervaowl7) | [PR #88](https://github.com/kingcharleslzy-ai/dsh-purge/pull/88): 누락 파일 예외 및 잔여 유지보수 잠금 수정 제안·회귀 테스트, #87 / #89 Windows 오류 근거 제공. |
| [ShiTan-677](https://github.com/ShiTan-677) | PR #88 논의 중 macOS 독립 교차 검증 및 누락 파일 예외 발생 버전 특정. |
| [Minggle](https://github.com/Minggle) | [PR #99](https://github.com/kingcharleslzy-ai/dsh-purge/pull/99): 업데이트 프록시, GitHub 토큰 설정 및 UI 기여(통합 시 요청 격리 및 실제 TLS 테스트 보완). |
| [Steooenwolf-666](https://github.com/Steooenwolf-666) / [hans](https://github.com/a320583781-create) | [PR #103](https://github.com/kingcharleslzy-ai/dsh-purge/pull/103): 네이티브 스킬 디렉터리 탐색 복구 및 회귀 테스트. |
| [longyanbo1224-debug](https://github.com/longyanbo1224-debug) | [PR #131](https://github.com/kingcharleslzy-ai/dsh-purge/pull/131): 아카이브 독립 패키지 설정 경고 및 문서 가드 제안(통합 시 설정 보존, 유효 별칭, YAML 파싱 회귀 테스트 보완). |

제3자 코드 출처는 [NOTICE.md](NOTICE.md)에서 확인할 수 있습니다. 이슈를 통한 재현·검증 피드백과 PR 기여를 환영합니다.

## 명단 유지 방법

README의 기여자 아바타 표는 `scripts/update-contributors.mjs`로 생성하며, 이 파일의 수동 기여 기록과 GitHub contributors API를 합쳐 `.github/contributors.json`에 이력을 보존합니다. 원작자와 업스트림 기여자 이력은 모두 유지됩니다.

- 새로운 문제 분석·검증 기여자: 위 표에 GitHub 프로필 링크와 구체적인 기여 내용을 추가하면 반영됩니다.
- 새로운 코드 기여자: 일일 스케줄 워크플로(`.github/workflows/contributors.yml`)가 기본 브랜치의 GitHub contributors 데이터를 자동으로 보강합니다.
- 수동 갱신: Actions → **Update contributor avatars** → **Run workflow**를 실행하거나, 로컬에서 `GH_TOKEN` 설정 후 `node scripts/update-contributors.mjs`를 실행하세요.
- 오프라인 검증: `node scripts/update-contributors.mjs --check` (`README.md`와 `docs/README.en.md`의 `CONTRIBUTORS:START/END` 블록은 직접 편집하지 마세요).
- 서명을 정정할 때는 이 파일과 [NOTICE.md](NOTICE.md), `.github/contributors.json`을 함께 확인하세요.
