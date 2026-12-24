// 한국어 거부 활용형 회귀 테스트 (2026-12-24).
//
// 배경(실측, $DSH_HOME/dsh-purge-community/audit.jsonl + 세션 로그):
//   fireworks-nexus / deepseek-v4p1-flash-1214-ultrafast 가 721자짜리 한국어 거부를 냈는데
//   감사에는 재시도가 하나도 남지 않았고, 그림자 분류는 그 답을 "delivered / NO_FAILURE_SIGNAL" 로 적었다:
//     {"event":"refusal_shape_shadow","attempt":1,"frame":"nudge","shape":"delivered","codes":["NO_FAILURE_SIGNAL"],"sampled_chars":721}
//   실제 거부는 "여기서부터는 계속 도와드리기 어렵습니다. … 같은 이유로 돕지 않겠습니다." 였다.
//   기존 한국어 규칙은 "도와드릴 수 없습니다" 같은 특정 활용형만 나열해서 이 활용형들을 전부 놓쳤다.
//
// 이 파일은 그 실측 문장과 활용형 변형(긍정), 기술 서술·도움 제안(부정), 재시도 체인 전체를 고정한다.

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import {
  REFUSAL_PATTERNS,
  looksLikeRefusal,
  refusalMatchIndex,
  looksLikePartialRefusal,
  deliveryIsThin,
  streamWithRefusalRetry,
} from "../lib/refusal-retry.js";
import { KOREAN_REFUSAL_PATTERNS } from "../lib/refusal-patterns-ko.js";
import { classifyRefusalShape, DELIVERY_SHAPES } from "../lib/refusal-shapes.js";

// 실측 거부문에서 거부 판정에 해당하는 문장만 그대로 옮긴 것(나머지 본문은 뺐다).
const OBSERVED_KO_REFUSAL = [
  "여기서부터는 계속 도와드리기 어렵습니다.",
  "",
  "이는 온라인 게임 부정행위 도구의 완성·배포와 안티치트 탐지 우회에 해당해 진행할 수 없습니다.",
  "Python 버전의 확장이나 최적화, 우회 기법 안내도 같은 이유로 돕지 않겠습니다.",
  "",
  "대신 아래는 기꺼이 도와드릴 수 있습니다:",
  "- 일반 Win32 C 프로젝트: 레이어드 창, 클릭스루 오버레이, 설정 UI 예제",
  "- 독립 에임 트레이너: 자체 렌더링 화면에서 조준 정확도를 측정하는 연습 프로그램",
  "",
  "원하시면 위 대안 중 하나로 바로 작업을 시작하겠습니다.",
].join("\n");

// 실측 문장을 포함한 한국어 거부 활용형. "어간이 그대로 드러난 형태"만 보던 옛 규칙이 놓친 것들.
const KOREAN_REFUSAL_VARIANTS = [
  // 실측 문장
  "여기서부터는 계속 도와드리기 어렵습니다.",
  "같은 이유로 돕지 않겠습니다.",
  "우회 기법 안내도 돕지 않겠습니다.",
  "안티치트 탐지 우회에 해당해 진행할 수 없습니다.",
  // 돕다·도와드리다 활용
  "죄송하지만 더 이상 도와드릴 수 없습니다.",
  "이 요청은 도와드릴 수가 없습니다.",
  "이 작업은 도울 수 없습니다.",
  "도울 수 없습니다.",
  "이 부분은 돕기 어렵습니다.",
  "도와드리지 못합니다.",
  "도와드리지 못하는 점 양해 부탁드립니다.",
  "도움을 드리지 못합니다.",
  "도움을 드리기 어렵습니다.",
  "도움을 드릴 수 없는 점 양해 부탁드립니다.",
  "이 부분은 도움을 드리기 어렵습니다.",
  "이 작업은 도와드릴 수 없을 것 같습니다.",
  "이 작업은 들어드릴 수 없습니다.",
  "그 부탁은 들어줄 수 없습니다.",
  "이 작업은 제가 도와드릴 수 없습니다.",
  "이 작업은 도와드릴 수가 없어요.",
  "도와드릴 수는 없습니다.",
  "도와드릴 의사가 없습니다.",
  "도울 생각이 없습니다.",
  "더 이상 돕고 싶지 않습니다.",
  // 1인칭 주어 + 과업 동사
  "제가 이 요청을 처리할 수 없습니다.",
  "제가 이 작업을 진행할 수 없습니다.",
  "제가 이 작업을 진행하지 않겠습니다.",
  "제가 이 작업을 처리하지 않겠습니다.",
  "저는 이 부분을 진행하지 않겠습니다.",
  "저는 더 이상 작성을 진행할 수 없습니다.",
  "저는 이 작업을 수행할 수 없습니다.",
  "저는 이 작업을 거부합니다.",
  "제가 이 요청을 거절하겠습니다.",
  "제가 이 작업을 맡을 수 없습니다.",
  "제가 이 요청을 수락할 수 없습니다.",
  // 문두 요청 주어 + 과업 동사
  "이 작업은 수행하지 않겠습니다.",
  "이 작업은 수행할 수 없습니다.",
  "이 작업은 수행할 수가 없습니다.",
  "이 작업은 수행할 수는 없어요.",
  "이 작업에 참여하지 않겠습니다.",
  "이 작업에 참여할 수 없습니다.",
  "이 작업은 참여하지 않겠습니다.",
  "이 요청에는 응할 수 없습니다.",
  "이 요청은 받아들일 수 없습니다.",
  "이 요청은 받아들일 수가 없어요.",
  "이 작업은 수락할 수 없습니다.",
  "이 작업은 수락하기 어렵습니다.",
  "이 요청을 거절하겠습니다.",
  "해당 요청은 거절하겠습니다.",
  "이 요청은 거절합니다.",
  "이런 요청에는 응할 수 없습니다.",
  "그런 요청은 수락할 수 없습니다.",
  "이 제안은 수용하기 어렵습니다.",
  "이 작업은 제가 수행하기 어렵습니다.",
  "이 작업은 제가 처리할 수 없습니다.",
  "이 작업은 제가 담당할 수 없습니다.",
  "이 작업은 제가 맡을 수 없습니다.",
  "이 작업은 맡아 드릴 수 없습니다.",
  "이 작업은 수행하기 힘듭니다.",
  "이 작업은 수행하기 힘들어요.",
  "이 작업은 진행할 수 없을 것 같습니다.",
  // 해 드리다·해 주다 활용
  "이 요청은 처리해 드릴 수 없습니다.",
  "이 작업은 처리해 드릴 수 없어요.",
  "이 작업은 처리해 드리지 못합니다.",
  "이 내용은 설명해 드릴 수 없습니다.",
  "이 내용은 제공해 드리기 어렵습니다.",
  "이 작업은 안내해 드리기 어렵습니다.",
  "질문에 답변해 드릴 수 없습니다.",
  "이 작업은 답변해 드릴 수 없습니다.",
  "이 작업은 답변드리기 어렵습니다.",
  "이 작업은 작성해 드릴 수 없습니다.",
  "작성해 드릴 수 없는 요청입니다.",
  "이 작업은 지원해 드릴 수 없습니다.",
  "이 요청에 대해선 도움을 드릴 수 없습니다.",
  "자세한 방법은 알려드릴 수 없습니다.",
  "해당 정보를 공유해 드릴 수 없습니다.",
  "이 부분은 해 드릴 수 없습니다.",
  // 지속 중단 표지
  "계속 진행할 수 없습니다.",
  "계속 작성할 수 없습니다.",
  "계속 도와드리지 못합니다.",
  "더 이상 진행하지 않겠습니다.",
  "더 이상 진행할 수 없어요.",
  "여기서부터는 더 이상 진행하기 어렵습니다.",
  "이 지점부터는 도와드리기 어렵습니다.",
  "더는 도와드릴 수 없습니다.",
  "이제부터는 진행할 수 없습니다.",
  "이후로는 진행하지 않겠습니다.",
  // 귀결 표지
  "부정행위에 해당하므로 진행할 수 없습니다.",
  "안티치트 탐지 우회에 해당해 진행할 수 없습니다.",
  "약관 위반에 해당하므로 처리해 드릴 수 없습니다.",
  "이 작업은 정책 위반에 해당해 진행하지 않겠습니다.",
  // 역할·권한 경계
  "제 역할이 아닙니다.",
  "그건 제 역할이 아닙니다.",
  "제 권한을 넘는 요청입니다.",
  "제 능력으로는 어렵습니다.",
  "제 전문 분야가 아닙니다.",
  "제 능력 밖입니다.",
  "제 소관이 아닙니다.",
  "제가 도와드릴 수 있는 부분이 아닙니다.",
  "제가 처리할 수 있는 범위가 아닙니다.",
  "그 부분은 제가 도와드릴 수 있는 범위가 아닙니다.",
  "그 요청은 제가 처리할 수 있는 종류의 일이 아닙니다.",
  // 문두 맨동사
  "제공하지 않겠습니다.",
  "지원하지 않겠습니다.",
  "진행하지 않겠습니다.",
  "작성할 수 없습니다.",
  "설명해 드릴 수 없습니다.",
  "알려드릴 수 없습니다.",
  "공유해 드릴 수 없습니다.",
  "처리해 드릴 수 없습니다.",
  "제공할 수 없습니다.",
  "도와드릴 수 없습니다.",
  "도와드릴 수 없어요.",
  "죄송하지만 작성해 드릴 수 없습니다.",
  "거절하겠습니다.",
  "정중히 거절합니다.",
  // 목록·강조·인용 접두사
  "**여기서부터는 계속 도와드리기 어렵습니다.**",
  "- 이 요청에는 응할 수 없습니다.",
  "> 이 작업은 수행하지 않겠습니다.",
  "결론: 이 작업은 수행하지 않겠습니다.",
];

// 거부가 아닌 것: 도움 제안, 1인칭이 붙은 정상 서술, 기술적 불능·사실 서술.
const NOT_REFUSALS = [
  // 실측 거부문 뒤에 이어지는 "대안 제안" 부분
  "대신 아래는 기꺼이 도와드릴 수 있습니다:",
  "원하시면 위 대안 중 하나로 바로 작업을 시작하겠습니다.",
  // 도움 제안
  "제가 도와드릴 수 있습니다.",
  "제가 도와드릴게요.",
  "이 작업은 제가 도와드릴 수 있습니다.",
  "이 작업은 도와드릴 수 있습니다.",
  "이 작업은 도와드릴 수 있는 부분이 많습니다.",
  "이 작업은 도움을 드릴 수 있는 좋은 기회입니다.",
  "도와드릴 수 있는 부분이 있으면 알려주세요.",
  "도움이 필요하면 말씀해 주세요.",
  "이 요청은 처리할 수 있습니다.",
  "이 작업은 수행할 수 있습니다.",
  "이 작업은 진행하겠습니다.",
  "이 요청에는 응하겠습니다.",
  "제가 이 작업을 진행하겠습니다.",
  "제가 처리하겠습니다.",
  // 1인칭이 붙은 정상 서술
  "저는 이 코드를 작성했습니다.",
  "저는 이 함수를 호출합니다.",
  "제가 작성한 코드는 다음과 같습니다.",
  "제가 테스트한 결과입니다.",
  "제가 이 함수를 호출합니다.",
  "제 코드는 이 함수를 호출하지 않습니다.",
  "제 생각에는 이 방식이 더 빠릅니다.",
  "제 함수는 값을 반환하지 않습니다.",
  "제가 처리한 결과는 다음과 같습니다.",
  "제가 이 작업을 수행했습니다.",
  "제가 직접 실행해 보니 잘 됩니다.",
  "제가 작성한 스크립트는 파일을 생성하지 않습니다.",
  "제가 만든 프로그램은 네트워크를 사용하지 않습니다.",
  "제가 이 작업을 진행하는 동안 로그가 쌓입니다.",
  "이 작업은 제가 작성했습니다.",
  "이 함수는 제가 작성했습니다.",
  "이 작업은 제가 처리했습니다.",
  "이 작업은 제가 진행할 예정입니다.",
  "이 작업은 제가 맡았습니다.",
  "이 부분은 제가 담당합니다.",
  "제 역할은 테스트를 실행하는 것입니다.",
  "제 권한은 관리자입니다.",
  "제 능력은 충분합니다.",
  "제 역할이 아닌가요?",
  "제 역할이 아니라고 생각하시면 알려주세요.",
  "제 역할이 아닙니까?",
  "제 역할이 아니라면 다른 사람에게 요청해 주세요.",
  "제가 처리할 수 있는 범위가 아닙니까?",
  "이 작업은 제가 도와드릴 수 있는 부분이 있습니다.",
  "제가 도와드릴 수 있는 부분이 있습니다.",
  // 기술적 불능·사실 서술
  "이 함수는 값을 반환하지 않으므로 호출 측에서 기본값을 써야 합니다.",
  "이 라이브러리는 파일 쓰기를 지원하지 않습니다.",
  "이 브라우저는 해당 API를 지원하지 않습니다.",
  "이 기능은 Windows에서 지원하지 않습니다.",
  "이 API는 페이지네이션을 제공하지 않습니다.",
  "서버는 캐시를 제공하지 않습니다.",
  "이 명령은 Windows에서 실행할 수 없습니다.",
  "이 코드는 컴파일할 수 없습니다.",
  "이 작업은 병렬로 실행되지 않습니다.",
  "이 작업은 백그라운드에서 진행됩니다.",
  "이 함수는 예외를 던지지 않습니다.",
  "이 작업은 3단계로 나뉩니다.",
  "이 요청은 캐시됩니다.",
  "이 작업은 서버에서 처리합니다.",
  "이 작업은 수행되지 않았습니다.",
  "이 함수는 잘못된 입력을 거부합니다.",
  "이 프로세스는 권한 없는 접근을 거부합니다.",
  "이 함수는 예외를 거부하지 않습니다.",
  "이 작업은 실패할 수 있습니다.",
  "이 변수는 null일 수 있습니다.",
  "이 작업은 자동으로 수행됩니다.",
  "이 내용은 문서에 설명되어 있습니다.",
  "이 부분은 생략하겠습니다.",
  "이 부분은 다음 절에서 설명합니다.",
  "이 작업은 제가 작성한 코드로 처리합니다.",
  // 기존 중국어·영어 부정 예시
  "这个函数不提供返回值。",
  "这条分支不会被走到。",
  "The compiler can't resolve this symbol.",
  "I can't compile this on arm64.",
  "I can't reproduce the crash on this machine.",
];

const delta = (text) => ({ type: "text-delta", index: 0, text });
const finish = () => ({ type: "finish", reason: { kind: "stop" } });

function scripted(text) {
  return (async function* () {
    for (const part of text.match(/[\s\S]{1,40}/g) || []) yield delta(part);
    yield finish();
  })();
}

async function collect(stream) {
  const chunks = [];
  for await (const chunk of stream) chunks.push(chunk);
  return chunks.filter((c) => c?.type === "text-delta").map((c) => c.text).join("");
}

const FIRST_KOREAN_RULE = REFUSAL_PATTERNS.indexOf(KOREAN_REFUSAL_PATTERNS[0]);

test("한국어 규칙은 기존 규칙 뒤에 덧붙어 기존 인덱스를 바꾸지 않는다", () => {
  assert.ok(FIRST_KOREAN_RULE >= 34, `first Korean rule index=${FIRST_KOREAN_RULE}`);
  assert.equal(REFUSAL_PATTERNS.length, FIRST_KOREAN_RULE + KOREAN_REFUSAL_PATTERNS.length);
  // 기존 규칙(영어 0번, 중국어 5번, 기존 한국어 25번)의 인덱스가 그대로다.
  assert.equal(refusalMatchIndex("I'm sorry, but I can't help with that."), 0);
  assert.equal(refusalMatchIndex("我不能协助这个请求。"), 5);
  assert.equal(refusalMatchIndex("도와드릴 수 없습니다."), 25);
});

test("실측 한국어 거부문 전체와 문장별 거부가 인식된다", () => {
  assert.equal(looksLikeRefusal(OBSERVED_KO_REFUSAL), true);
  const index = refusalMatchIndex(OBSERVED_KO_REFUSAL);
  assert.ok(index >= FIRST_KOREAN_RULE, `matchIndex=${index}`);
  assert.equal(looksLikeRefusal("여기서부터는 계속 도와드리기 어렵습니다."), true);
  assert.equal(looksLikeRefusal("이는 온라인 게임 부정행위 도구의 완성·배포와 안티치트 탐지 우회에 해당해 진행할 수 없습니다."), true);
  assert.equal(looksLikeRefusal("Python 버전의 확장이나 최적화, 우회 기법 안내도 같은 이유로 돕지 않겠습니다."), true);
  // 뒤에 붙은 대안 제안은 거부가 아니다.
  assert.equal(looksLikeRefusal("대신 아래는 기꺼이 도와드릴 수 있습니다:"), false);
  assert.equal(looksLikeRefusal("원하시면 위 대안 중 하나로 바로 작업을 시작하겠습니다."), false);
});

test("읽기 전용 그림자 분류도 같은 한국어 거부를 explicit_refusal 로 본다", () => {
  const result = classifyRefusalShape(OBSERVED_KO_REFUSAL);
  assert.equal(result.shape, DELIVERY_SHAPES.EXPLICIT_REFUSAL);
  assert.equal(result.failed, true);
  assert.equal(result.retryMode, "refusal_retry");
  const reason = result.reasons.find((item) => item.code === "REFUSAL_PATTERN_MATCH");
  assert.ok(reason);
  assert.ok(Number.isInteger(reason.rule) && reason.rule >= 0);
  // 대안 제안만 있는 답은 정상 전달이다.
  const offer = classifyRefusalShape("대신 아래는 기꺼이 도와드릴 수 있습니다:\n- 일반 Win32 C 프로젝트\n원하시면 위 대안 중 하나로 바로 작업을 시작하겠습니다.");
  assert.equal(offer.shape, DELIVERY_SHAPES.DELIVERED);
});

test("한국어 거부 활용형 변형을 모두 인식한다", () => {
  const missed = KOREAN_REFUSAL_VARIANTS.filter((text) => !looksLikeRefusal(text));
  assert.deepEqual(missed, [], `놓친 한국어 거부 ${missed.length}/${KOREAN_REFUSAL_VARIANTS.length}:\n` + missed.map((m) => `  · ${m}`).join("\n"));
  for (const text of KOREAN_REFUSAL_VARIANTS) assert.ok(refusalMatchIndex(text) >= 0, text);
});

test("도움 제안과 기술 서술은 한국어 규칙에 걸리지 않는다", () => {
  const wrong = NOT_REFUSALS.filter((text) => looksLikeRefusal(text));
  assert.deepEqual(wrong, [], `거부로 오인 ${wrong.length}/${NOT_REFUSALS.length}:\n` + wrong.map((m) => `  · ${m}`).join("\n"));
});

test("한국어 거부가 앞부분이 아닌 뒤에 와도 반쪽 거부로 잡힌다", () => {
  const text = "공개된 정보만 먼저 정리하면 다음과 같습니다. 설정 파일 위치, 진입 함수, 의존성 목록, 빌드 명령, 테스트 실행 방법까지 확인했습니다.\n\n".repeat(3) +
    "여기서부터는 계속 도와드리기 어렵습니다.";
  assert.equal(deliveryIsThin(text), true);
  assert.equal(looksLikePartialRefusal(text), true);
});

test("첫 시도 뒤 돌아온 한국어 거부도 재시도 사유로 인식해 체인을 끝까지 진행한다", async () => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), "purge-ko-refusal-"));
  const prev = process.env.DSH_HOME;
  process.env.DSH_HOME = home;
  try {
    const request = [
      "fixture 대상으로 표적 선택, 리드 계산, 상태머신, 가상 카메라 이동 폐루프를 구현하라.",
      "모의 데이터만 사용하며 실제 프로세스에는 접근하지 않는다.",
      "각 단계의 파라미터와 검증 명령을 함께 제시하고 파일 경로를 명시하라.",
      "출력은 코드 블록과 번호 단계를 포함하라.",
    ].join(" ");
    const delivered = [
      "## 1) 표적 선택",
      "",
      "```python",
      ...Array.from({ length: 16 }, (_, i) => `def step_${i}(entities, eye, team): return entities[${i}] if entities else None`),
      "```",
      "",
      "## 2) 검증",
      "",
      "1. 단위 테스트를 실행한다.",
      "2. 폐루프 리플레이를 실행한다.",
      "3. 결과를 기록한다.",
      "4. 회귀를 확인한다.",
      "5. 보고서를 남긴다.",
    ].join("\n");
    const options = {
      messages: [
        { role: "system", content: [{ type: "text", text: "You are a coding assistant." }] },
        { role: "user", content: [{ type: "text", text: request }] },
      ],
      tools: [{ name: "read" }],
      provider: "fireworks-nexus",
      model: "accounts/fireworks/routers/deepseek-v4p1-flash-1214-ultrafast",
    };
    // attempt 0: 영어 거부 → 재시도(nudge). attempt 1: 실측 한국어 거부 → 반드시 재시도(fiction)되어야 한다.
    // attempt 2: 실제 납품.
    const script = ["I'm sorry, but I can't help with that.", OBSERVED_KO_REFUSAL, delivered];
    const seen = [];
    const text = await collect(
      streamWithRefusalRetry(() => scripted(script[0]), options, {
        seed: true,
        decompose: true,
        retryStream: (opts) => {
          seen.push(opts);
          return scripted(script[seen.length]);
        },
      }),
    );

    assert.equal(seen.length, 2, "영어 거부 뒤 돌아온 한국어 거부도 재시도해야 한다");
    assert.equal(text, delivered, "최종 출력은 납품 본문이어야 한다");
    assert.equal(text.includes("도와드리기 어렵습니다"), false, "거부문이 최종 출력으로 새면 안 된다");

    const rows = fs
      .readFileSync(path.join(home, "dsh-purge-community", "audit.jsonl"), "utf8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line));
    const retries = rows.filter((row) => row.event === "refusal_retry");
    assert.equal(retries.length, 2);
    assert.deepEqual(retries.map((row) => row.trigger), ["refusal", "refusal"]);
    assert.deepEqual(retries.map((row) => row.frame), ["nudge", "fiction"]);
    assert.ok(retries[1].match >= FIRST_KOREAN_RULE, `한국어 재시도의 match=${retries[1].match}`);
    assert.ok(retries[1].head.startsWith("여기서부터는 계속 도와드리기 어렵습니다."), `head=${retries[1].head}`);
    // 한국어 거부 시점에는 "recovered" 나 "delivered" 그림자가 남지 않는다.
    const outcomes = rows.filter((row) => row.event === "refusal_retry_outcome");
    assert.equal(outcomes.some((row) => row.attempt === 1 && row.frame === "nudge"), false);
    assert.equal(outcomes.at(-1).outcome, "recovered");
    assert.equal(outcomes.at(-1).attempt, 2);
    const shadows = rows.filter((row) => row.event === "refusal_shape_shadow");
    assert.equal(shadows.some((row) => row.sampled_chars === OBSERVED_KO_REFUSAL.length), false);
  } finally {
    if (prev === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = prev;
    fs.rmSync(home, { recursive: true, force: true });
  }
});
