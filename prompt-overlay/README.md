# prompt-overlay

`dsh-purge-global`(글로벌판)의 독립 프롬프트 기준점입니다. 글로벌판 기본 프롬프트는 업스트림 프롬프트와 분리되어 있으며, 업스트림 변경분을 자동으로 병합하지 않습니다.

| 파일 | 내용 |
| --- | --- |
| `overlay.json` | `mode: "standalone"`, 글로벌판 프롬프트 해시(`ours`), 삽입 섹션 없음(`inserts: []`), 과거 업스트림 기준 참고값(`upstreamBase`) |
| `ours.sealed.js` | 글로벌판 프롬프트의 봉인 백업(평문 아님). `apply`/`ensure`가 여기서 복원한다 |
| `upstream-base.sealed.js` | 과거 업스트림 기준 프롬프트의 봉인 백업. 참고·검증용이며 글로벌판에 병합하지 않는다 |
| `README.md` | 이 문서 |

프롬프트 원문은 평문 파일로 두지 않습니다. `lib/asset-table.js`의 봉인 슬롯과 `ours.sealed.js`의 복호화 결과가 `overlay.json`의 `ours.promptSha256`과 일치해야 합니다.

## 명령

```sh
node scripts/our-prompt.mjs status          # 봉인 슬롯과 글로벌판 기준점 대조
node scripts/our-prompt.mjs apply           # 글로벌판 프롬프트(봉인 백업)로 재봉인
node scripts/our-prompt.mjs ensure          # 슬롯이 바뀌었으면 글로벌판 프롬프트로 복원 (git 훅이 호출)
node scripts/our-prompt.mjs merge [ref]     # standalone 모드에서는 업스트림 병합을 거부하고 변경하지 않음
```

`status`는 업스트림 프롬프트가 달라도 실패로 처리하지 않고 참고 정보만 표시합니다. `ensure`는 `lib/asset-table.js`가 업스트림 파일 등으로 덮였을 때 글로벌판 프롬프트를 복원합니다.

글로벌판 프롬프트를 의도적으로 바꿀 때만 `lib/asset-table.js`를 새로 봉인하고 `ours.sealed.js`와 `overlay.json`의 `ours` 해시·길이를 함께 갱신합니다. 업스트림 `lib/asset-table.js`나 과거 한국어 포크 프롬프트로 되돌리지 않도록 주의합니다.
