import { fixupPluginRules } from "@eslint/compat";
import reactNative from "eslint-plugin-react-native";

import reactConfig from "./react.js";

export default [
  ...reactConfig,
  {
    ignores: [
      "**/ios/build/**",
      "**/android/build/**",
      "**/android/app/build/**",
      "**/.expo/**",
      "**/.expo-shared/**",
    ],
  },
  {
    plugins: {
      // eslint-plugin-react-native는 ESLint 10에서 제거된 API를 쓰므로 compat 레이어로 감싼다
      "react-native": fixupPluginRules(reactNative),
    },
    languageOptions: {
      globals: reactNative.environments["react-native"].globals,
    },
    rules: {
      ...reactNative.configs.all.rules,
      "react-native/no-unused-styles": "warn",
      "react-native/split-platform-components": "off",
      "react-native/no-inline-styles": "off",
      "react-native/no-color-literals": "off",
      "react-native/no-raw-text": "off",
      "react-native/sort-styles": "off",
      "react-native/no-single-element-style-arrays": "off",
    },
  },
];
