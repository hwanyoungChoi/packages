# @conychoi/eslint-config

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

## 1.0.1

### Patch Changes

- e52cae5: README 수정
  
  - 잘못된 패키지명 정정 — npm에 배포된 README가 `@superbin/eslint-config`로 표기돼 있고,
    설치 안내가 다른 패키지(`@conychoi/prettier-config`)를 가리키고 있었습니다.
  - 설치 안내를 pnpm 기준으로 변경
  - peerDependency 표기를 실제 값에 맞게 정정 (`eslint >=9.0.0` → `>=9.7.0 <10`)
  - ESLint 10 / TypeScript 6+ 미지원 안내 추가
  - 배포 절차를 모노레포 changesets 기준으로 변경
  
  `package.json`에 `repository` · `homepage` · `bugs` 필드를 추가해 npm 페이지에서
  저장소로 연결되도록 했습니다. 설정 자체의 동작 변경은 없습니다.
