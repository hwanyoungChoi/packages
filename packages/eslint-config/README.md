# @conychoi/eslint-config

ESLint 설정 (flat config)

## 설치

```bash
pnpm add -D @conychoi/eslint-config eslint typescript
```

### TypeScript 7을 쓰는 경우

`typescript-eslint`는 아직 TypeScript 7을 지원하지 않습니다(TS 7.0에는 프로그래밍 API가 없음).
[TypeScript 공식 가이드](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/#running-side-by-side-with-typescript-6.0)대로
`typescript` 이름에는 TS 6 API를 alias로 두고, TS 7은 별도 이름으로 설치합니다.

```json
{
  "devDependencies": {
    "@typescript/native": "npm:typescript@^7.0.2",
    "typescript": "npm:@typescript/typescript6@^6.0.2"
  }
}
```

이렇게 하면 `npx tsc`는 TS 7로 돌고, ESLint는 TS 6 API로 타입 정보를 읽습니다.

## 사용법

프로젝트 루트에 `eslint.config.mjs` 파일을 만들고 (또는 `eslint.config.js` + `"type": "module"`):

### Next.js 프로젝트

```js
import nextConfig from "@conychoi/eslint-config/next";

export default nextConfig;
```

### React 프로젝트

```js
import reactConfig from "@conychoi/eslint-config/react";

export default reactConfig;
```

### React Native 프로젝트

```js
import rnConfig from "@conychoi/eslint-config/react-native";

export default rnConfig;
```

### TypeScript만 (React 없이)

```js
import baseConfig from "@conychoi/eslint-config";

export default baseConfig;
```

## 설정 구조

```
index.js          — TypeScript + import 정렬 + prettier 충돌 방지
  ↑
react.js          — + React / Hooks 규칙
  ↑               ↑
next.js           react-native.js
(+ Next.js 규칙)   (+ React Native 규칙, 느슨한 프리셋)
```

상위 설정을 자동으로 포함하므로, `next`나 `react-native`를 쓰면 `react`와 `index` 규칙도 적용됩니다.

## 포함된 주요 규칙

### import 정렬 (자동 fix)

```
1. builtin    — Node.js 내장 모듈 (fs, path)
2. external   — 외부 모듈 (react, axios)
3. internal   — 절대 경로 모듈 (@/lib, @/components)
4. relative   — 상대 경로 모듈 (../utils, ./hooks)
5. type       — 타입 임포트
```

그룹 사이에 빈 줄이 삽입되며, 각 그룹 내에서 알파벳 순으로 정렬됩니다.

### TypeScript

- `no-explicit-any` — any 사용 시 경고
- `no-unused-vars` — 미사용 변수 경고 (`_` 접두사 허용)
- `consistent-type-imports` — `import type` 권장

### React (react, next, react-native 설정에 포함)

- `rules-of-hooks` — Hooks 규칙 위반 시 에러
- `exhaustive-deps` — useEffect 의존성 누락 경고

## 확장하고 싶다면

flat config는 배열을 spread해서 항목을 덧붙이는 형태로 확장합니다.

```js
import nextConfig from "@conychoi/eslint-config/next";

export default [
  ...nextConfig,
  {
    rules: {
      "no-console": "off",
    },
  },
];
```

## 기술스택

- peerDependency: eslint (^10), typescript (>=5.0.0 <6.1.0 — TS 7은 위의 alias 방식으로)
- Node.js: ^20.19.0 || ^22.13.0 || >=24 (ESLint 10 요구사항)
- 포함: typescript-eslint, eslint-plugin-import-x, @eslint-react/eslint-plugin, eslint-plugin-react-hooks, eslint-plugin-react-native(+ @eslint/compat), @next/eslint-plugin-next, eslint-config-prettier

> `eslint-plugin-react-native`는 더 이상 관리되지 않아 peer가 ESLint 9까지로 선언돼 있습니다.
> `@eslint/compat`으로 감싸 ESLint 10에서도 동작하지만, 설치 시 peer 경고가 한 줄 나올 수 있습니다(무시해도 됩니다).

## 1.x → 2.0 마이그레이션

ESLint 10에서 동작하지 않는 플러그인을 교체하면서 규칙 이름이 바뀌었습니다.
프로젝트에서 규칙을 직접 덮어쓰고 있다면 이름을 바꿔 주세요.

| 1.x                             | 2.0                                  |
| ------------------------------- | ------------------------------------ |
| `import/*`                      | `import-x/*`                         |
| `react/*` (eslint-plugin-react) | `@eslint-react/*` (규칙 구성이 다름) |
| `react-hooks/*`                 | 그대로                               |
| `react-native/*`                | 그대로                               |

`// eslint-disable-next-line import/order` 같은 주석도 `import-x/order`로 바꿔야 합니다.

## 배포

이 패키지는 [conychoi/packages](https://github.com/hwanyoungChoi/packages) 모노레포에서
changesets로 관리합니다. 배포 절차는
[루트 README](https://github.com/hwanyoungChoi/packages#배포)를 참고하세요.
