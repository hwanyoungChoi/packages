import eslintReact from "@eslint-react/eslint-plugin";
import reactHooks from "eslint-plugin-react-hooks";

import baseConfig from "./index.js";

export default [
  ...baseConfig,
  eslintReact.configs["recommended-typescript"],
  {
    plugins: {
      "react-hooks": reactHooks,
    },
    rules: {
      // Hooks 규칙은 React 팀 공식 플러그인(react-hooks)으로 검사한다
      "@eslint-react/rules-of-hooks": "off",
      "@eslint-react/exhaustive-deps": "off",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },
];
