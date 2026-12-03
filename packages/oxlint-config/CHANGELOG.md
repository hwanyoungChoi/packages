# @conychoi/oxlint-config

## 2.0.0

### Major Changes

- 2c16cc0: ESLint 10 지원 (ESLint 9 지원 중단)
  
  **@conychoi/eslint-config**
  
  - peer: `eslint ^10`, `typescript >=5.0.0 <6.1.0` (TS 7은 README의 alias 방식으로 사용)
  - ESLint 10에서 동작하지 않는 플러그인 교체
    - `eslint-plugin-import` → `eslint-plugin-import-x` (규칙 이름 `import/*` → `import-x/*`)
    - `eslint-plugin-react` → `@eslint-react/eslint-plugin` (`recommended-typescript`)
  - `eslint-plugin-react-native`는 `@eslint/compat`으로 감싸 ESLint 10에서 동작하게 함 (`@eslint/eslintrc` 의존성 제거)
  - 의존성 최신화: `@eslint/js` 10, `eslint-config-prettier` 10, `eslint-plugin-react-hooks` 7, `@next/eslint-plugin-next` 16
  
  **@conychoi/oxlint-config**
  
  - peer: `eslint ^10`, `oxlint ^1.96.0`
  - `oxlintCompat()`이 Oxlint가 검사하는 React 규칙을 `@eslint-react/*` 쪽에서도 끄도록 개선

## 1.0.0

### Major Changes

- 57d15f2: `@conychoi/oxlint-config` 첫 배포
  
  `@conychoi/eslint-config`와 함께 쓰는 Oxlint 설정입니다.
  
  - `base.json` / `react.json` / `next.json` 프리셋 — `eslint-config`의 `index` / `react` / `next`와 같은 규칙
  - `@conychoi/oxlint-config/eslint` — Oxlint가 검사하는 규칙을 ESLint에서 끄는 헬퍼
