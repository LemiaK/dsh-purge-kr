# 세션별 주입 제외 및 계층별 스위치

1.7.24부터 `excludeSessions`(세션 ID별 제외)와 `layers`(계층별 스위치) 옵션을 지원합니다. 두 옵션 모두 선택 사항이며, 별도로 설정하지 않으면 기존과 동일하게 동작합니다.

## 1. 배경

기존에는 프롬프트 주입, 하단 강화 섹션, 기능 프로토콜 안내가 하나의 `enabled` 스위치로 묶여 있고, 제외 단위도 프리셋(`excludePresets`)뿐이었습니다. 이제 아래처럼 세밀하게 제어할 수 있습니다.

- 특정 세션만 프롬프트 주입에서 제외
- 하단 강화 섹션만 끄고 기본 주입과 기능 프로토콜 안내는 유지

## 2. 설정 예시

```yaml
- id: dsh-purge
  config:
    enabled: true          # 전체 스위치 (false이면 모든 계층 비활성화)
    excludePresets: []     # 프리셋 ID별 제외
    # 아래 항목은 선택 사항 (미설정 시 기본값으로 동작)
    excludeSessions: []    # 세션 ID 완전 일치 제외
    layers:                # 계층별 스위치 (생략한 계층은 켜짐 유지)
      main: true           # 기본 주입 (prompt-inject.md)
      boost: true          # 하단 강화 섹션
      protocol: true       # 기능 프로토콜 안내
```

### `excludeSessions`

세션 ID를 대소문자까지 정확히 일치시켜 비교합니다. 일치하는 세션에는 세 계층 모두 주입되지 않습니다.

- `context` 누락 등으로 세션 ID를 확인할 수 없는 경우에는 제외를 적용하지 않습니다.
- 서브에이전트는 각자의 세션 ID 기준으로 판정합니다.

### `layers`

| 키 | 대상 섹션 | `false` 설정 시 |
| --- | --- | --- |
| `main` | `prompt-inject.md` | 기본 주입 본문을 시스템 프롬프트에 넣지 않습니다. |
| `boost` | 하단 강화 섹션 | `dsh-purge-boost` 섹션을 붙이지 않습니다. |
| `protocol` | 기능 프로토콜 안내 | capability 프로토콜 섹션을 붙이지 않습니다. |

명시하지 않은 계층은 기본값 `true`로 동작합니다.

## 3. 적용 우선순위

`excludePresets`, `excludeSessions`, `layers`는 서로 독립적으로 조합할 수 있습니다.

```
enabled === false                         → 주입 안 함 (전체 스위치)
excludeSessions 일치                      → 주입 안 함
layers[layer] === false                   → 해당 계층만 제외
excludePresets 일치                       → 주입 안 함
프리셋 정보 없음 & excludePresets 비어있지 않음 → 주입 안 함 (누출 방지)
```

제외된 세션에서는 페르소나, 워크스페이스 규칙, 도구, 변수가 그대로 유지되며 Purge 주입 섹션만 빠집니다.

## 4. 패널 UI에서 설정하기

패널의 **프롬프트 → 주입 및 계층 설정**에서 YAML을 직접 수정하지 않고 바로 변경할 수 있습니다.

| UI 항목 | 대응 필드 |
| --- | --- |
| 프롬프트 주입 사용 | `enabled` |
| 기본 주입 / 하단 강화 섹션 / 기능 프로토콜 안내 | `layers.main` / `layers.boost` / `layers.protocol` |
| 제외할 프리셋 | `excludePresets` |
| 제외할 세션 | `excludeSessions` |

**프롬프트 주입 사용**을 꺼도 Purge 패널과 저장된 계층·제외 설정은 그대로 유지되며 주입이 자동으로 다시 켜지지 않습니다. **상태** 탭에서 호스트 상태를 확인한 뒤 언제든 **프롬프트 → 주입 및 계층 설정**으로 돌아와 다시 켤 수 있습니다. DSH 플러그인 관리자의 플러그인 비활성화 동작은 기존대로 호스트가 처리합니다.

호스트가 인증을 확인하거나 스위치 상태를 일시적으로 읽지 못하면 패널에 구체적인 오류를 표시합니다. 이때 **주입 설정 다시 불러오기** 버튼은 현재 상태만 다시 읽어 오며 이전 저장 요청을 재전송하지 않습니다.

### 저장 방식

패널이 `POST /dsh-purge/inject-config`를 호출하면 백엔드가 DSH 공식 `configEditor` 서비스(`ctx.get("configEditor").edit(...)`)를 통해 설정을 검증·저장하고 Loader에 반영합니다. `configEditor`를 지원하지 않는 호스트에서는 `503` 오류와 안내 메시지를 표시합니다. 허용된 필드(`enabled`, `excludePresets`, `excludeSessions`, `layers`)만 수정하므로 사용자가 직접 추가한 다른 설정은 그대로 유지됩니다.

## 5. 번들 및 회귀 테스트

```sh
node packages/purge-panel/scripts/build.mjs --community --check
node --test test/preset-injection-granular.test.mjs test/inject-config.test.mjs
```
