# 세션별 주입 제외 + 계층별 끄기

> **완전히 선택 사항인** 설정 두 개를 더했습니다: `excludeSessions`(세션 id 로 제외)와 `layers`(계층별 끄기).
> **설정하지 않으면 동작은 1.7.20 과 글자 하나 다르지 않습니다.** 기본값은 바뀌지 않았습니다.

## 1. 왜 필요한가

1.7.20 까지의 상태:

- 프롬프트 주입, 꼬리 강화 섹션, 능력 프로토콜 섹션이 **같은** `enabled` 스위치 하나를 씁니다. 전부 켜거나 전부 끄는 두 가지뿐입니다.
- 제외 단위가 `excludePresets` 뿐이라 **프리셋** 단위로만 뺄 수 있고 **특정 세션**은 뺄 수 없습니다.

실제로 쓰다 보면 두 가지 요구가 나옵니다.

1. 어떤 세션은 민감한 내용을 다루니 주입의 영향을 받지 않게 하고, 다른 세션은 그대로 두고 싶다.
2. 꼬리 강화 섹션(문구가 강합니다)만 끄고 주 주입과 능력 프로토콜은 남기고 싶다.

## 2. 새 설정

```yaml
- id: dsh-purge
  config:
    enabled: true          # 기존 의미 그대로: 전체 스위치, false 가 모든 것을 누른다
    excludePresets: []     # 기존 필드, 의미 변화 없음
    # ---- 아래는 모두 선택 사항. 쓰지 않으면 동작이 완전히 같다 ----
    excludeSessions: []    # 세션 id 를 정확히 일치시켜 제외
    layers:                # 계층별 끄기. 쓰지 않은 계층은 켜진 채로 남는다
      main: true           # 주 주입(prompt-inject.md)
      boost: true          # 꼬리 강화 섹션
      protocol: true       # 능력 프로토콜 설명
```

### `excludeSessions`

세션 id 를 정확히 일치시킵니다(대소문자 구분, 부분 문자열 일치 없음). 적중하면 그 세션은 **세 계층 모두 주입하지 않습니다**.

- 세션 id 를 얻을 수 없을 때(예: `context` 누락)는 제외를 **걸지 않습니다.** 잘못 빼는 쪽이 더 나쁘기 때문입니다.
- 서브에이전트는 자기 세션 id 로 판정합니다. `excludePresets` 의 기존 약속과 같습니다.

### `layers`

| 키 | 대응 섹션 | 끄면 |
| --- | --- | --- |
| `main` | `prompt-inject.md` 주입 | 사용자 주입 본문이 시스템 프롬프트에 들어가지 않습니다 |
| `boost` | 꼬리 강화 섹션 | `dsh-purge-boost` 섹션을 더 붙이지 않습니다 |
| `protocol` | 능력 프로토콜 설명 | capability 섹션을 더 붙이지 않습니다 |

쓰지 않은 계층은 `true` 로 봅니다. 신경 쓰이는 계층만 끄고 나머지는 그대로 두세요.

## 3. 기본 동작과의 동등성

이번 변경의 단단한 제약이며, `test/preset-injection-granular.test.mjs` 가 고정합니다.

- 구현 안에 **1.7.20 원래 판정의 참조 구현(oracle)** 을 남겼습니다.
- `config` 9가지 × `preset` 5가지 × 계층 3가지의 모든 조합에서 `injectionPolicy(...).allowed` 가 oracle 결과와 **하나씩 같음**을 단언합니다.
- `context === undefined` 인 경로도 따로 덮습니다.

즉 **`excludeSessions` / `layers` 를 쓰지 않으면 설치 후 동작이 이전과 다르지 않습니다.**

`enabled: false` 는 여전히 모든 것을 누르며, 기존 전체 스위치 의미를 유지합니다(전용 사례가 있습니다).

## 4. `excludePresets` 와의 관계

둘은 독립이고 겹쳐 쓸 수 있습니다. 판정 순서:

```
enabled === false                  → 주입하지 않음(전체 스위치)
excludeSessions 적중                → 주입하지 않음
layers[layer] === false            → 그 계층만 주입하지 않음
excludePresets 적중                 → 주입하지 않음
프리셋 정보가 없고 제외 목록이 비어 있지 않음 → 주입하지 않음(기존 누출 방지 약속)
```

## 5. 경계

- 이번 변경은 호스트 패치, 권한, 샌드박스, 승인을 **건드리지 않습니다.**
- 어떤 기본값도 바꾸지 않습니다. `enabled`, `excludePresets`, `boost`, `refusalRetry` 의 기본값은 모두 그대로입니다.
- 제외된 세션은 조립 서비스가 주는 페르소나, 워크스페이스 규칙, 도구, 변수를 그대로 유지하고 Purge 자신의 섹션만 걷어냅니다(`withoutPurgeInjection` 의 기존 로직).

## 6. 패널 UI

주입 계층은 지금까지 패널에 **화면이 아예 없었습니다.** `excludePresets` 조차 profile 을 손으로 고쳐야 했습니다.

이번 변경으로 「프롬프트」 페이지에 「주입과 계층」 구역이 생겼고, 다음을 고칠 수 있습니다.

| 컨트롤 | 쓰는 필드 |
| --- | --- |
| 주입 사용 | `enabled` |
| 주 주입 / 꼬리 강화 섹션 / 능력 프로토콜 설명 | `layers.main` / `layers.boost` / `layers.protocol` |
| 프리셋별 제외 | `excludePresets` |
| 세션별 제외 | `excludeSessions` |

### 저장 경로

패널이 `POST /dsh-purge/inject-config` 를 보내면 host 쪽이 **호스트 공식 서비스** `ctx.get("configEditor").edit(entry, change)` 를 호출합니다.

- 검증, 저장, Loader 조정을 모두 호스트에 맡깁니다. profile 파일을 직접 쓰지 않습니다.
- `configEditor` 를 얻지 못하거나 entry 를 찾지 못하면 `503` 을 돌려주고 화면에 알립니다. **파일 직접 쓰기 대체 경로는 두지 않습니다.**
- 허용 목록 필드(`excludePresets` / `excludeSessions` / `layers` / `enabled`)만 씁니다. 나머지 설정은 그대로 남겨, UI 가 사용자가 손으로 쓴 다른 항목을 덮지 않게 합니다.

### 다시 로드할 때의 안전성

`configEditor.edit` 는 Loader 가 해당 entry 를 다시 조정하게 만듭니다. 호스트 계약에서 `systemPrompt.section(section)` 은 disposer(`() => void`)를 돌려주고, `addPromptSection` 은 이미 `ctx.effect` 로 정리를 등록해 두었습니다. 그래서 다시 로드할 때 옛 section 이 제대로 철회되고 두 번 등록되지 않습니다.

### 빌드 산출물

`client.js` 는 저장소의 스크립트로 다시 만들고, 상류의 검증 모드로 일치를 확인합니다.

```sh
node packages/purge-panel/scripts/build.mjs --community --check
# PASS: checked-in bundle matches source
```

## 7. 회귀

```sh
node --test test/preset-injection-granular.test.mjs test/inject-config.test.mjs
```

23개(판정 동등성 11개 + 설정 읽기·쓰기 12개)를 추가했고 모두 통과합니다.
