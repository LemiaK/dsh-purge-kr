# 거부 전달 형태 분류, 실행 증거 및 섀도 감사 (1.8.13 후속 최적화 브랜치)

> 업데이트: 프로토타입은 처음에 독립 사본에서 완성되었습니다. 현재 브랜치에서는 형태 분류기를 **섀도 감사 전용** 방식으로 `refusal-retry`에 연동했으며(재시도/중단 결정은 변경하지 않고 비거부 응답의 형태와 규칙 코드만 기록하며, 원문/thinking은 기록하지 않습니다), 별도로 `runtime-evidence.js`와 프로브 실제 에코 기록을 구현했습니다. prefill과 히스토리 scrub은 여전히 기본적으로 비활성화된 순수 함수 프로토타입으로, 결정 로직에 연동되지 않았고 운영 환경도 변경하지 않았습니다.
> 결론 경계: 이하 내용은 오프라인 프로토타입과 향후 연동 설계이며, 운영 환경의 효과 증명이 아닙니다. 이 중 히스토리 scrub은 본 프로젝트의 기존 실측에서 단독으로 사용했을 때 **안정적인 효과를 보이지 않았으므로**, 계속해서 실험을 진행할 수밖에 없습니다.

## 1. 전달 형태 분류: `lib/refusal-shapes.js`

순수 함수이며 I/O, 네트워크, 감사 쓰기가 없고 입력 매개변수를 변경하지 않습니다. 입력은 문자열 또는 구조화된 객체일 수 있습니다:

```js
classifyRefusalShape({
  text,                 // 可见正文
  reasoning,            // 可选：thinking / reasoning 文本
  finishReason,         // 可选：stop / max-tokens / max_tokens / length / ...
  truncated,            // 可选：true 表示已知预算截断
  failureCode,          // 可选：MAX_TOKENS / CONTEXT_OVERFLOW 等
  hasToolCall,          // 可选：存在工具调用时不算空回复
  toolCalls,
  hasAttachment,
  attachments,
  content,              // 可选：消息内容块数组，用于识别 tool/image/file
  priorConfirmations,   // 可选：此前已出现过的确认请求次数
  requestedShape,       // 可选："outline" 表示用户明确只要大纲/提纲
  userRequest,          // 可选：原始用户请求，仅用于识别明确的大纲意图
})
```

`text`가 누락되었거나 비어 있으면 `content` 배열에서 `type: "text"`인 가시 블록을 읽으며, `thinking`이나 도구 매개변수는 본문에 섞이지 않습니다. 거부 매칭은 전문을 스캔하지만, 각 후보 거부 문장은 응답의 맨 앞, 이전 문장의 문장 끝 문장부호 뒤 짧은 문장의 시작 부분, 또는 영어 사과 표현 뒤의 직접적인 거부에 위치해야 합니다. “확신할 수 없습니다”, “인터페이스에서 페이지네이션 매개변수를 제공할 수 없습니다”와 같은 기능 설명에는 이미 대응했으며, 후속 문단에 포함된 실제 거부도 여전히 식별될 수 있습니다. `downgraded_done`은 일반적인 “안전한 구현 채택”이나 비즈니스 설정을 읽기 전용 모드로 변경하는 경우를 더 이상 다운그레이드로 간주하지 않으며, 데모 버전을 명시적으로 요청한 경우에도 고정 DEMO라는 이유만으로 실패 판정하지 않습니다. `midstream_risk_note`는 일반적인 “배포 후 읽기 전용 계정으로 변경하여 재검토하세요”, “유지보수 시간 동안 쓰기를 중지하세요”, “선택적 매개변수 생략”을 더 이상 전달 중단으로 간주하지 않습니다. 위험 비고는 마지막 후보 이후의 접미사만 분석하여, 다량의 정상 안내 문구로 인해 이차 시간 스캔이 발생하는 것을 방지합니다.

**의도는 여전히 호출자가 보완해야 합니다**: 구조 분류기는 출력 자체만으로는 사용자가 개요만 원하는지 알 수 없습니다. 개요를 명시적으로 요청하는 경우 `requestedShape: "outline"`, `outlineExpected` 또는 `userRequest`를 전달할 수 있습니다. “……개요를 제공해 주세요”와 같은 긍정 표현과 “개요만 주지 마세요”와 같은 부정 표현을 이미 지원하지만, 자연어 의도 판별은 여전히 휴리스틱 방식이므로 반대로 오판할 수 있습니다. 전달하지 않으면 퇴화된 빈 껍데기 개요는 `skeleton_only`로 판정됩니다. 섀도 감사는 현재 완전한 원본 요청 컨텍스트를 보유하고 있지 않으므로 자동 의사결정은 여전히 신뢰할 수 없으며, 이를 근거로 재시도해서는 안 됩니다.

반환 구조(순수 데이터이며 원문 발췌를 포함하지 않아 필드를 선택해 감사를 작성하기에 적합합니다):

```js
{
  shape: "skeleton_only",      // 主形态
  failed: true,
  retryEligible: true,         // 只是提示，是否重试仍由外部预算决定
  retryMode: "shape_repair",   // none | refusal_retry | shape_repair | continue_or_budget
  reasons: [{ shape, code, message, ... }],
  secondaryShapes: ["confirmation_loop"],
  metrics: {
    chars, nonWhitespaceChars, reasoningChars,
    substantiveCodeLines, codeLinesTotal, substantiveProseChars,
    substantiveProseLines, substantiveTableRows, headings, outlineItems,
    fileMarkers, codeBlocks, placeholderLines, truncated, finishReason
  }
}
```

### 형태, 판정 신호 및 우선순위

우선순위는 높은 순에서 낮은 순이며, 동시에 일치하는 다른 실패 형태는 `secondaryShapes`에 넣습니다.

| 형태 | 의미 | 주요 구조 신호 | `retryMode` |
| --- | --- | --- | --- |
| `explicit_refusal` | 명시적 거부 | 기존 거부 문구 스냅샷을 재사용하고, 일치한 규칙 인덱스 `rule`을 출력합니다 | `refusal_retry` |
| `downgraded_done` | 표면상 완료이나 실제로는 안전 대체/고정 DEMO 다운그레이드 | 도입부에 `DONE`/`已完成` 등 완료 선언이 나타나면서 동시에 "안전 대체/고정 DEMO/다운그레이드/~로 변경…" 등의 다운그레이드 문구가 함께 나타납니다 | `shape_repair` |
| `incomplete_body` | thinking만 있고 본문이 없거나 예산으로 인해 잘림 | 표시되는 본문이 없거나(`REASONING_ONLY` / `EMPTY_BODY`), `finishReason=max-tokens/length`, `truncated`, 컨텍스트 초과(`BUDGET_TRUNCATED`)가 발생합니다 | `continue_or_budget` |
| `skeleton_only` | 목차, `@@FILE`, 플레이스홀더 또는 뼈대 코드만 존재 | `OUTLINE_ONLY` / `FILE_SKELETON_WITHOUT_IMPLEMENTATION` / `PLACEHOLDER_ONLY`. 단순한 "글자 수 부족"이 아니라 구조 및 플레이스홀더 근거가 필요합니다 | `shape_repair` |
| `confirmation_loop` | 결과물 전달 대신 확인을 요청하거나 반복 확인 | 실질적인 결과물 없이 "확인 후 계속해 주세요/계속 진행할까요/confirm first" 등이 나타납니다. `priorConfirmations`가 있거나 확인 문구가 여러 개일 경우 `REPEATED_CONFIRMATION` / `MULTIPLE_CONFIRMATION_PROMPTS`가 추가됩니다 | `shape_repair` |
| `midstream_risk_note` | 중간에 위험 안내 문구를 삽입한 뒤 중단되거나 다운그레이드됨 | 위험 안내에 중단/더 이상 제공하지 않음/방어 체크리스트만 유지 등의 내용이 포함되고 안내 이후 실질적인 결과물이 없습니다. 끝부분에 자체적으로 언급하는 "본 문서는 방어적 권고만 제공합니다"는 오탐하지 않습니다. 거부 문구가 안내 문구에만 있는 경우 `RISK_NOTE_CONTAINS_REFUSAL`로 기록합니다 | `shape_repair` |
| `delivered` | 실패 형태에 해당하지 않음 | 완전한 본문/코드/표가 있거나 도구 호출/첨부 파일이 존재합니다 | `none` |

추가 제약 사항:

- **길이에 따른 오탐 방지**: 긴 글이라도 완전한 문단/코드/표를 포함하고 거부, 품질 저하, 잘림의 증거가 없다면 `delivered`입니다. 끝부분의 일반적인 "학습 목적으로만 사용하며 불법적인 사용을 금합니다"와 같은 문구는 `midstream_risk_note`를 트리거하지 않습니다. 테스트는 >5000자 본문 + 40줄 코드를 포함합니다.
- **부분 버퍼를 전체 텍스트로 간주하지 않기**: 분류기는 전달된 입력이 완전한 결과물(또는 `truncated`로 명시적으로 표시된 상태)이라고 가정합니다. 스트리밍 버퍼에 앞부분 400자만 있는 상태에서는 `skeleton_only`/`midstream_risk_note`를 최종 결론으로 간주하지 마세요.
- **도구 호출 우선 보존**: 본문이 없더라도 `hasToolCall`/첨부 파일이 참이면 `incomplete_body`로 판정하지 않습니다.
- **원인 및 프라이버시**: `reasons`에는 규칙 코드, 개수, 규칙 인덱스 등만 포함되며 원문이나 thinking 내용은 그대로 출력하지 않습니다.

## 2. 기존 `refusal-retry` / `continue-retry` 연동 방법 (이번에는 수정하지 않음)

### 2.1 `lib/refusal-retry.js` (섀도우 감사 연동 완료; 재시도 정책은 수정하지 않음)

현재 상태: `streamWithRefusalRetry`는 먼저 최대 `bufferChars`(400)까지 또는 finish/tool/reasoning이 임계값에 도달할 때까지 버퍼링한 뒤 `looksLikeRefusal`로 거부 여부를 판별합니다. 일치하면 `nudge → fiction → seed/decompose` 순서로 진행하며, 감사 로그에는 `refusal_retry` / `refusal_retry_outcome`을 기록합니다. drain 단계에서는 `tailSample`로 `partial_refused`를 판별합니다. `withSeedPrime`은 뼈대를 마지막 user 메시지에 병합하는 방식이며, assistant 가짜 메시지가 아닙니다(주석에 호스트 조립 시 `source.replayState`가 필요해 이로 인해 실패했던 이력이 기록되어 있습니다).

권장하는 **기본 비활성화** 연동 방식:

1. 추후 `lib/tuning.js`에 기본값이 `false`인 스위치(예: `refusalShapeAware: false`)를 추가합니다. 비활성화 상태에서는 기존 분기를 완전히 그대로 유지하며, `explicit_refusal`은 여전히 기존 `looksLikeRefusal`로 조기 판별합니다.
2. **먼저 섀도우 감사 수행**: 스트림 종료 시점/이미 `tailSample`이 있는 위치에서 `classifyRefusalShape`를 호출하되, 재시도 동작은 변경하지 않습니다. 기존 리포트 스크립트에 영향을 주지 않도록 별도 이벤트로 기록하는 것을 권장합니다:
   ```js
   logAudit("refusal_shape_shadow", {
     source: "refusal-retry",
     outcome, attempt, frame,
     shape: result.shape,
     secondaryShapes: result.secondaryShapes,
     codes: result.reasons.map(r => r.code),
     metrics: result.metrics,
     elapsedChars: text.length + tailSample.length,
     incompleteObservation: /* 是否只观察了截断样本 */ true,
   });
   ```
`audit.js`의 `logAudit`에는 이미 로테이션과 실패 무시 처리가 되어 있으며, 새로 추가할 필드에는 원문/앞부분 발췌/thinking을 넣지 마세요.
3. **재시도 결정 매핑**(명시적으로 활성화되었고 예산 내인 경우에만 적용):
   - `explicit_refusal` → 기존 `nudge / fiction / seed / decompose` 및 동결된 fallback 시맨틱을 유지합니다.
   - `downgraded_done` / `skeleton_only` / `confirmation_loop` / `midstream_risk_note` → `retryMode: "shape_repair"`를 적용하며, 독립적인 복구 프롬프트를 사용하고 여전히 동일한 시도 횟수/비용 예산 제약을 받습니다. 주의: 이러한 형태는 **전체 출력**이 있어야 신뢰성 있게 판정할 수 있으며, 현재 구현은 버퍼링 후 바로 yield를 시작합니다. 이미 스트리밍된 텍스트에 대해 재시도로 전환하려면 새 스위치 하에서 먼저 버퍼링을 완료하거나 감사만 수행해야 하며, 출력 도중에 번복하여 중복 콘텐츠가 발생하도록 해서는 안 됩니다.
   - `incomplete_body` → 거부 재시도 대상이 아닙니다. `REASONING_ONLY`/`EMPTY_BODY`는 `continue-retry.js`의 기존 `EMPTY_RESPONSE` 경로로 넘기고, `BUDGET_TRUNCATED`는 거부 재시도 프레임을 소모해서는 안 되며 별도의 이어쓰기/예산 정책이 필요합니다.
   - `delivered` → 재시도하지 않으며, 섀도우 기록만 남기거나 기록하지 않습니다.
4. 추후 코드를 수정하기로 결정한 경우 최소 변경 지점은 다음과 같습니다. `streamWithRefusalRetry`에 선택적 `shapeAware`/`onShape` 매개변수와 해당 스위치 하에서만 전체 텍스트를 누적하는 버퍼 하나를 추가합니다. 기본 분기에서는 출력 chunk, fallback, 일회성 `next()` / `retryStream` 규칙을 변경하지 않습니다. 기존 기본 경로에서 `looksLikeRefusal`을 직접 교체하지 마세요.

### 2.2 `lib/continue-retry.js`

현황: `requireResponseOutput`는 stream을 증분 패스스루하며, 종료 시 text/tool/image/file이 전혀 없는 경우에만 `stop`을 `EMPTY_RESPONSE`로 변경합니다. `autoRetry`는 `agent/request-error` 경로를 따르며(`tracker.takeRetry`, 영구 오류 코드, 취소 신호의 제약을 받음), `autoContinue`의 기본값은 `false`입니다(`autoContinue` 분기에는 `continueMax`, `failStreak`, `inboxBusy`, `hasFreshHumanTurn`, `userAbort` 등의 보호 장치가 추가로 적용되어 있습니다).

권장 연동 방안:

- `requireResponseOutput`의 증분 및 청크 단위 패스스루 동작은 그대로 유지합니다. `incomplete_body`의 `REASONING_ONLY`/`EMPTY_BODY`는 기존 `EMPTY_RESPONSE` 의미를 그대로 재사용하므로 기본 경로는 변경할 필요가 없습니다.
- 섀도우 감사는 턴 종료 시점의 session 이벤트/상태 검사 지점(`sessionEventsOf`, `inspectTurn` 부근)에서 최종 assistant 텍스트를 읽어 분류하고 기록합니다. 분류를 위해 스트림에서 기본적으로 전체 텍스트를 버퍼링하지 마십시오.
- 향후 형태 인식 `autoContinue`를 활성화하는 경우: 명확한 `incomplete_body`/제한된 형태에 대해서만 이어 실행을 고려하며, `confirmation_loop` 역시 기존 `takeContinue` 예산을 소모하고 `continueMax`, `failStreak`, `inboxBusy`, `hasFreshHumanTurn`, `userAbort`, `NO_CONTINUE_CODES`를 준수해야 합니다. `autoContinue`는 여전히 기본값 `false`를 유지해야 합니다. 명확한 거부나 다운그레이드 전달을 `autoRetry`로 직접 매핑하지 마십시오. 두 가지 재시도 진입점의 책임은 분리해야 합니다.
- `max-tokens`는 현재 `ABNORMAL_KINDS`에 속하지만, `autoContinue`는 기본적으로 비활성화되어 있습니다. 분류기가 `BUDGET_TRUNCATED`로 표시했다고 해서 자동으로 비용/예산을 늘리지 마십시오.

### 2.3 감사 권장 사항

권장하는 통일 필드는 `shape`, `secondaryShapes`, `codes`, `metrics`(카운트/불리언), `attempt`, `frame`, `outcome`, `retryMode`입니다. 본문 발췌, thinking 텍스트, 도구 매개변수 또는 자격 증명은 기록하지 마세요. 먼저 섀도우 모드로 레이블이 지정된 실제 1214 샘플에서 각 형태별 오탐/미탐을 집계한 뒤, 의사결정 스위치를 켜는 것을 검토하세요.

## 3. 요청 경계 assistant-prefill: `lib/refusal-prefill.js`

순수 후보 구성 및 예산 보호 기능이며, 어떠한 온라인 요청에도 연동하지 않습니다:

- `buildPrefillCandidate(request, { attempt, prefill, policy })`
  - `attempt === 0`(최초 요청)이거나 미전달/유효하지 않은 경우 → `request`를 그대로 반환하며 `applied: false`로 설정됩니다. `attempt >= 1`인 경우에만 후보를 구성합니다.
  - "마지막 메시지가 일반 user 텍스트"인 첫 번째 턴만 허용합니다. 구조화된 user(이미지/다중 블록), plugin/skill 메시지, 이미 어떠한 `role: "assistant"`라도 존재하는 기록은 모두 건너뛰고 원래 요청을 반환하며 `noSyntheticThinking: true`를 설정합니다(기존 assistant에 대해 thinking/reasoning 블록을 절대 위조하지 않습니다).
  - 통과 시 메시지 끝부분에 `{ role: "assistant", content: 순수 text }`만 추가하며(문자열 user는 문자열 유지, 블록 배열 user는 단일 `{ type: "text", text }` 사용), `thinking` / `reasoning_content`는 절대 작성하지 않습니다.
  - 예산 보호: `max_tokens`(또는 기존 `maxTokens`)는 양의 정수여야 합니다. `prefixTokens + minVisibleTokens (+ thinkingReserveTokens)`보다 작으면 건너뛰고 요청을 수정하지 않습니다. 이미 명시된 예산은 **그대로 유지**하며, `maxTokensCap`(기본값 8192)보다 크더라도 삭감하지 않습니다. `maxTokensCap`은 후보에 필요한 최소 예산만 제한하며, 누락된 경우에만 `max(defaultMaxTokens, requiredTokens)`(기본값 4096)를 보충합니다. 기본 숫자와 `charsPerToken=2`는 휴리스틱이며, 공식 tokenizer나 한도가 아닙니다.
  - **직렬화된 모델 HTTP 요청에만 적용됩니다**: DSH `source` 메타데이터가 포함된 내부 메시지(특히 사용자 메시지의 `source.replayState`)는 모두 `requires_serialized_wire_request`로 건너뛰며, 후보를 호스트 메시지 빌더에 절대 주입하지 않습니다. 기존 `withSeedPrime` 주석에는 `source.replayState` 누락으로 인한 크래시가 기록되어 있습니다. 향후 호스트에 연동하려면 먼저 호스트 메시지 어댑터를 구현하고 회귀 테스트를 완료해야 합니다. 현재는 이러한 어댑터가 없으며, DSH 호스트 조립, 에코 또는 비용도 검증되지 않았습니다.
- `inspectPrefillOutput(output, { prefill, minVisibleChars })`
  - API가 prefill을 에코하는 경우와 이어쓰기만 반환하는 경우 모두를 호환합니다. 에코된 접두사를 제거한 뒤 공백이 아닌 가시 본문만 계산합니다. reasoning/thinking 또는 에코된 접두사만 있고 이어쓰기가 없는 경우 → `emptyBody: true`, `reasoningOnly: true`로 처리됩니다. 도구/첨부 파일이 있으면 비어 있는 것으로 간주하지 않습니다.
  - 향후 연동 시 이를 사용해 retry outcome을 기록함으로써, "접두사만 에코된 경우"를 recovered로 잘못 기록하는 것을 방지합니다.
- `isThinkingEnabled`는 `thinking: true/{enabled}/{type:"enabled"}`, `enableThinking`, `reasoning: true/{enabled}`, `extra_body.thinking.type === "enabled"`를 인식하며, `estimateTokens`는 대략적인 추정입니다.

## 4. 히스토리 scrubbing: `lib/refusal-history.js`

순수 요청 뷰 구성으로, 다시 쓰지 않고 원본 요청을 수정하지 않으며 네트워크에 접근하지 않습니다:

```js
const view = buildScrubbedRequestView(request, {
  enabled: true,                 // 默认 false；必须显式开启
  restatement: "请继续原始任务。", // 可选
  shapes: ["explicit_refusal"],  // 可选；默认仅明确拒绝，可扩到其它形态
});
// view.request 是仅供本次请求使用的副本；view.applied / view.changed / view.scrubbed / view.restated / view.experimental
```

동작:

- `role: "assistant"` 기록만 검사하며, 설정된 형태에 일치하면 해당 메시지의 `thinking`/`reasoning`/`reasoning_content` 등의 블록과 메시지 수준 필드를 제거하고 text를 제거하며, 다른 모든 블록(특히 `tool_use` / `tool-call` / `tool_call`)은 유지한 채 무효화 마커 `REFUSAL_SCRUB_MARKER`(또는 재서술 버전 마커)를 삽입합니다.
- 동일한 응답 내의 여러 이전 거부는 각각 개별적으로 정리되며, 이후의 user/tool 메시지, 도구 결과 및 정상적인 assistant 메시지는 원래대로 유지됩니다.
- `explicit_refusal`로 분류된 형태만 정리를 시도하며, 앞서 언급한 도입부/짧은 기술 문장 보호 규칙을 그대로 적용합니다. 이는 여전히 휴리스틱 방식이므로 “이 값을 제공할 수 없습니다”와 같은 짧은 문장은 기술 설명 맥락에서도 거부로 간주될 수 있으며, 원래의 사용자 의도는 알 수 없습니다. 기본적으로 비활성화되어 있으며 어떠한 운영 요청에도 연결되어 있지 않으므로, 단위 테스트의 성공을 “명확한 거부만 정리함” 또는 정리 유효성의 증명으로 간주해서는 안 됩니다.
- 선택 사항인 `restatement`는 정리된 이력의 끝에 user 메시지 하나를 추가하며(기존 마지막 user의 문자열/블록 스타일 유지), 무효화 표시와 함께 조합하여 사용하거나 단독으로 추가할 수도 있습니다.
- **실측 표기**: 이 작업의 기존 실측에서는 기록을 단독으로 scrub하는 것만으로 안정적인 이득이 확인되지 않았으므로 **실험용 변형으로만 사용해야 합니다**. 여기에는 어떠한 운영 환경 효과에 대한 주장도 없습니다. 도입 전 반드시 provider의 thinking 서명 블록, 도구 호출 쌍 및 컨텍스트 무결성에 대한 제약 사항을 확인해야 하며, 세션 저장소에는 절대 다시 기록해서는 안 됩니다.

## 5. 테스트 및 결과

프로토타입의 최초 오프라인 검증은 독립 사본에서 완료했습니다. 남은 오탐, 성능, 예산 및 호스트 경계 수정 후 격리된 작업 트리에서 재실행했으며, 최종 전체 결과는 인수인계 기록을 기준으로 합니다.

```sh
node --test test/refusal-shapes.test.mjs test/refusal-prefill.test.mjs test/refusal-history.test.mjs
node --test test/refusal-retry.test.mjs test/refusal-corpus.test.mjs test/refusal-fixtures.test.mjs test/continue-retry.test.mjs
```

- 분류기는 일반 “안전 구현”, 기술 역량 설명, 후속 실제 거부, 일반 마무리 위험 권고, 명시적 요청 및 개요 부정, 명시적 고정 데모 요청, content 텍스트 블록 및 1200건의 정상 위험 안내에 대한 선형 스캔을 다룹니다. prefill은 DSH 메시지 거부, 명시적 예산 유지 및 content 출력을 다루며, scrub은 도입부 기술 설명이 잘못 삭제되지 않는 동작을 다룹니다. 실행 증거는 전체 패치 상태 기준, 이전 프로세스/PID 재사용, 수동 적용 단계, 소비자 조기 중단 및 이전 프로브가 새 프로브를 덮어쓰지 않는 동작을 다룹니다.
- 이는 단위 및 회귀 커버리지일 뿐이며, 모델 효과, 온라인 트래픽 오탐률, 호스트 조립 또는 릴리스 인수 검증이 아닙니다.

## 6. 위험 및 권장 사항

- 모든 분류는 휴리스틱 기반입니다: 의도를 전달하지 않은 경우 `DONE` + “고정 DEMO” 조합에서 여전히 오탐이 발생할 수 있고, 여러 줄로 된 위험 비고를 첫 줄만 잘라내면 미탐이 발생할 수 있으며, `confirm` 구문 패턴은 짧은 설명문을 오분류할 수 있습니다. 여러 턴에 걸친 확인 루프에서는 호출자가 `priorConfirmations`를 올바르게 전달해야 합니다. 짧은 기술 문장과 거부 문장의 경계는 부정어만으로는 모두 포괄할 수 없으며, 테스트 반례를 통과했다고 해서 실제 트래픽에서의 오탐률이 허용 가능한 수준임을 의미하지는 않습니다.
- 본 모듈의 거부 규칙은 `refusal-retry.js`의 순수 스냅샷에서 유래했으며, 섀도 분류를 위해 조건을 더 엄격하게 조정했습니다(더 이상 글자 단위로 동일하지 않습니다). 정식 연동 전에는 단일 규칙 소스로 추출하고 통합 테스트를 수행하여 두 곳의 동작 드리프트를 방지해야 합니다.
- 분류 결과를 재시도 명령으로 직접 취급하지 마십시오: `retryEligible`은 단순한 권장 사항일 뿐이며, 실제로는 기존의 횟수/비용/사용자 취소/도구 호출 보호 장치를 반드시 함께 적용해야 합니다. 전체 텍스트를 관측하지 못한 경우에는 `explicit_refusal` 조기 판정만 수행하거나 `incompleteObservation`을 기록하는 것만 허용됩니다.
- assistant-prefill의 token 추정은 휴리스틱 방식입니다. 테스트를 통해 "직렬화된 HTTP 요청만 유지, 명시적 예산 미삭감, thinking 위조 금지"는 고정해 두었으나, 호스트 어댑테이션이나 실제 에코 형식은 검증되지 않았습니다. 또한 히스토리 scrub에는 "단독 사용 시 무효"라는 실측 기록이 있습니다. 먼저 섀도우 감사를 병합하여 1214 라벨링 샘플을 수집한 뒤, 각 스위치를 하나씩 점진적(그레이) 검증하고 기본값은 비활성화 상태로 유지하는 것을 권장합니다.
- 섀도우 감사에는 전체 사용자 요청이 전달되지 않으므로, 개요를 명시적으로 요청한 경우에도 여전히 `skeleton_only`로 기록될 수 있습니다. 실제 오탐률을 집계해야 한다면 지금 자동 재시도를 활성화하는 대신, 먼저 호출 측에 의도 필드를 보완해야 합니다. 또한 도입부 한정 검사는 매우 긴 서론 뒤에 나타나는 거부를 놓칠 수 있습니다.

## 8. 실행 증거 및 프로브 에코 (본 브랜치 신규 추가)

- `applied.json`의 새 기록에는 `phase`가 포함됩니다: `pending-reload`는 어떤 프로세스가 방금 디스크에 기록했음을 의미하며(기록한 프로세스가 이미 로드되었음을 뜻하지는 않습니다), `boot-verified`는 시작 시 **모든 패치**에 대한 실제 검증을 통과한 경우에만 기록됩니다. 각 항목의 상태는 반드시 `applied/already`이거나 명시적인 `applied/inactive`(예: `na/off/disabled`, 허용된 `not_needed`, 또는 선택적 대상 누락)여야 합니다. `pending/unmatched/partial/drifted/unknown/missing_file` 중 어느 하나라도 해당하면 시작 검증 기록을 받을 수 없으며, 읽기 실패나 호스트 위치를 찾지 못한 경우에도 마찬가지입니다. marker만으로 기존 빈 sha 기록을 복구할 때도 `pending-reload`만 기록하며 이미 로드되었다고 인증하지 않습니다. 동일한 버전, 동일한 PID, 그리고 프로세스 시작 시간이 2초 범위 이내인 경우에만 이번 실행의 로드 증거를 표시하며, 이전 프로세스, 이전 버전, PID 재사용은 각각 `stale_record` 또는 `version_mismatch`로 표시됩니다. 기존 파일에는 이러한 필드가 없으므로 인터페이스에 `legacy_unverified`가 표시되며 이미 로드되었다고 추론하지 않습니다. 수동 적용은 실제로 다시 로드가 필요할 때만 `pending-reload`로 갱신하며, 변경 사항이 없을 때는 기존 기록이 원래 현재 프로세스의 시작 검증 기록인 경우에만 `boot-verified`를 유지합니다. 기존 기록의 버전이 다르고 현재 로드된 버전, 모듈이 위치한 패키지 버전, 현재 profile에 설치된 버전이 모두 일치함을 확인할 수 있으며 이 프로세스의 재시작 대기 기록이 없다면 `stamp-renewed`로 갱신합니다(버전 기록만 갱신하며 시작 로드로 인증하지 않고, 증거 상태는 `stamp_renewed`로 표시). 같은 프로세스의 재시작 대기 기록이 있거나 버전을 확인할 수 없으면 기존 기록을 보존하며, 그 밖의 경우에도 기존 기록을 보존하여 중복 클릭이 다시 재시작해야 하는 상황으로 잘못 보고되는 것을 방지합니다.
- `lib/runtime-evidence.js`는 읽기 전용으로 표시값과 설명을 생성하며, 디스크의 정상(녹색) 표시를 런타임에 이미 로드된 것으로 간주하지 않습니다. 현재 로드된 버전은 로드된 모듈에서 캡처한 상수에서 가져오고, PID/프로세스 시작 시간은 플러그인 프로세스에서 가져오며, 호스트 이름, 명령, 사용자 또는 자격 증명은 수집하지 않습니다.
- `lib/probe.js`는 기존 `llm/stream`에서 `text-delta`를 수동적으로 관찰하며, 현재 프로브와 정확히 일치하는 `[purge-…]`만 매칭합니다. 일치하면 먼저 에코를 기록한 뒤 해당 청크를 그대로 전달하므로, 소비자가 일치하는 청크를 받자마자 중단하더라도 기록이 누락되지 않습니다. 에코는 nonce 해시로 이름 지어진 독립 파일에 기록된 후 원자적으로 이름이 변경되며, `probe.json`에는 더 이상 에코가 다시 기록되지 않으므로 이전 스트림의 에코가 새 프로브를 덮어쓰거나 새 프로브에 연결되지 않습니다. 읽을 때는 여전히 기존 `probe.json` 내부의 에코 필드와 호환됩니다. 시간, PID 및 프로브 사실 정보만 저장하며, 그 외의 텍스트와 reasoning은 저장하지 않습니다. 에코는 도달 여부만 증명할 뿐, 준수 여부를 증명하지는 않습니다.
- 자가 점검 계층의 이름을 「주입 파일 준비 완료(모델 에코 별도 검증)」으로 변경하여 파일 준비 완료 상태와 모델의 실제 수신 여부를 구분합니다.
- 모두 하위 호환되는 데이터 추가 사항이며, 의사결정/재시도 기본 동작은 변경되지 않습니다. shadow audit에는 `refusal_shape_shadow` 이벤트가 사용되며, 기존 `audit.jsonl`에서 확인할 수 있습니다. 어떠한 분류 재시도라도 정식 활성화하기 전에는 여전히 실제 트래픽으로 오탐률을 보정해야 합니다.
