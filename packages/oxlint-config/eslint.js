import oxlint from "eslint-plugin-oxlint";

/**
 * eslint-plugin-oxlint가 끄는 react 규칙 → @eslint-react 규칙 이름 매핑.
 * eslint-plugin-oxlint는 eslint-plugin-react / react-hooks 이름만 끄므로,
 * @conychoi/eslint-config가 쓰는 @eslint-react 쪽 같은 규칙도 함께 끈다.
 * (react-hooks/* 는 @eslint-react/* 와 규칙 이름이 같아 아래에서 접두사만 바꿔 처리한다)
 */
const ESLINT_REACT_EQUIVALENTS = {
  "react/jsx-key": "@eslint-react/no-missing-key",
  "react/no-did-mount-set-state": "@eslint-react/no-set-state-in-component-did-mount",
  "react/no-did-update-set-state": "@eslint-react/no-set-state-in-component-did-update",
  "react/no-will-update-set-state": "@eslint-react/no-set-state-in-component-will-update",
  "react/no-direct-mutation-state": "@eslint-react/no-direct-mutation-state",
  "react/no-children-prop": "@eslint-react/jsx-no-children-prop",
  "react/jsx-no-comment-textnodes": "@eslint-react/jsx-no-comment-textnodes",
  "react/no-array-index-key": "@eslint-react/no-array-index-key",
  "react/no-find-dom-node": "@eslint-react/dom-no-find-dom-node",
  "react/no-render-return-value": "@eslint-react/dom-no-render-return-value",
  "react/no-danger-with-children": "@eslint-react/dom-no-dangerously-set-innerhtml-with-children",
  "react/void-dom-elements-no-children": "@eslint-react/dom-no-void-elements-with-children",
  "react/jsx-no-script-url": "@eslint-react/dom-no-script-url",
  "react/iframe-missing-sandbox": "@eslint-react/dom-no-unsafe-iframe-sandbox",
};

/**
 * Oxlint가 이미 검사하는 규칙을 ESLint에서 끈다.
 * ESLint 설정 배열의 마지막에 spread해서 사용한다.
 *
 * @param {string} [oxlintConfigPath] 프로젝트의 Oxlint 설정 파일 경로 (ESLint 실행 위치 기준)
 */
export default function oxlintCompat(oxlintConfigPath = "./.oxlintrc.json") {
  return oxlint.buildFromOxlintConfigFile(oxlintConfigPath).map((config) => {
    if (!config.rules) return config;

    const extra = {};
    for (const [rule, value] of Object.entries(config.rules)) {
      if (value !== "off") continue;
      const equivalent =
        ESLINT_REACT_EQUIVALENTS[rule] ??
        (rule.startsWith("react-hooks/") ? rule.replace("react-hooks/", "@eslint-react/") : null);
      if (equivalent) extra[equivalent] = "off";
    }
    return { ...config, rules: { ...config.rules, ...extra } };
  });
}
