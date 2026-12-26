# prompt-overlay

dsh-purge-kr 포크 전용 프롬프트 오버레이 기준점입니다. 업스트림 기본 프롬프트 위에 우리 섹션 두 개를 얹어 `lib/asset-table.js` 봉인 슬롯을 만듭니다.

| 파일 | 내용 |
| --- | --- |
| `overlay.json` | 마지막 동기화 업스트림 커밋/해시(`upstreamBase`), 우리 프롬프트 해시(`ours`), 오버레이 앵커(`inserts`: 섹션 제목과 삽입 위치) |
| `ours.sealed.js` | 우리 프롬프트의 봉인 백업(평문 아님). 섹션 원문도 여기에만 들어 있다 |
| `upstream-base.sealed.js` | 업스트림 기준 프롬프트의 봉인 백업(평문 아님). GitHub Actions 얕은 클론처럼 기준 커밋 객체가 없을 때 기준점을 복호화하는 폴백 |
| `README.md` | 이 문서 |

섹션 원문은 평문 파일로 두지 않습니다. `scripts/our-prompt.mjs` 는 복원·병합할 때 봉인 백업을 복호화한 본문에서 섹션 블록을 꺼내 씁니다.
기준 커밋 객체가 없는 얕은 클론에서는 `merge` 와 회귀 테스트가 `upstream-base.sealed.js` 로 폴백하고, 업스트림 프롬프트 변경을 병합하면 이 백업도 새 기준점으로 함께 갱신합니다.

## 명령

```sh
node scripts/our-prompt.mjs status          # 기준점 대조 + 업스트림 프롬프트 변화 확인
node scripts/our-prompt.mjs apply           # 봉인 백업으로 재봉인 (우리 버전 복원)
node scripts/our-prompt.mjs merge [ref]     # 업스트림 프롬프트 변경분을 3-way 병합해 재봉인
node scripts/our-prompt.mjs ensure          # 오버레이가 사라졌으면 복원 (git 훅이 호출)
```

절차와 훅 설정은 `docs/UPSTREAM-SYNC.md` 의 "포크 프롬프트 오버레이 자동 유지"를 보세요.
