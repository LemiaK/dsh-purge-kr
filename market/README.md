# DSH 사용자 지정 마켓 인덱스

DSH의 **플러그인 → 실험적 플러그인 → 더 보기**에서 **사용자 지정 플러그인 마켓**을 켠 뒤, **탐색 → 인덱스 소스 추가**에 아래 주소를 등록하세요.

```
https://wnduddld0513.github.io/dsh-purge-global/index.json
```

> **참고**: `설치 소스(npm registry)`는 npm 의존성을 다운로드하는 별도의 항목이므로 기본값을 그대로 두면 됩니다. 사용자 지정 마켓을 지원하지 않는 구버전 호스트에서는 GitHub Releases에서 직접 설치할 수 있습니다.

## 인덱스 구성

- DSH 공식 format 1 규격을 따르며 Purge(1.6.5+), Qwen Studio, Breeze Voice, H3 비디오 워크벤치의 정식 릴리스를 수록합니다.
- 소스 설치 주소는 가변 브랜치가 아닌 전체 Git 커밋 SHA로 고정됩니다.
- 릴리스 워크플로가 완료되면 인덱스가 자동 생성되어 GitHub Pages에 배포됩니다.
- 각 항목은 `dsh.compatibility` 필드에 검증된 호스트 버전 범위를 명시합니다.

공식 규격: https://deepseek-harness.github.io/deepseek-harness/en/guide/plugin-market
