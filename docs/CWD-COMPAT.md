# `cwd` 템플릿 호환성 수정

Purge Community `1.2.0`부터 포함된 프롬프트 렌더링 호환성 수정(업스트림 issue #114 / PR #115)입니다.

DSH 0.2.1-rc.1 등 일부 환경에서는 `provider`/`model` 변수만 등록되어 있어, `Your working directory is {{cwd}}.`를 그대로 주입하면 요청 전송 전에 템플릿 변수 누락 오류가 발생합니다.

## 동작 방식

- 설정 템플릿의 `personaSuffix`를 비워 두어 없는 변수를 강제 요구하지 않도록 합니다.
- 런타임에서 `assembled.variables.cwd`가 정의되어 있으면 동적 경로 접미사를 사용하고, 없으면 정적 폴백으로 전환합니다.
- 사용자 프롬프트 파일과 사용자 지정 접미사는 그대로 보존하며, 반복 실행해도 동일하게 동작(멱등)합니다.

## 회귀 테스트

대상 DSH의 `dsh-system-prompt` 모듈을 지정해 12개 시나리오(누락·`undefined`·유효 경로·빈 문자열 × 접미사 유형)를 검증할 수 있습니다.

```sh
node test/cwd-compat.mjs /absolute/path/to/dsh-system-prompt/lib/index.js
```
