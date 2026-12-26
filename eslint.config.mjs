import js from "@eslint/js";
import globals from "globals";

// TypeScript, React, Next.js, and jsx-a11y rules for .ts/.tsx are enforced by
// oxlint (see .oxlintrc.json) while TypeScript 7 support lands in typescript-eslint.
export default [
  { ignores: [".next/", "out/", "node_modules/", "**/*.ts", "**/*.tsx"] },
  js.configs.recommended,
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser, ...globals.es2024 },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    files: ["**/*.{js,cjs}"],
    languageOptions: { sourceType: "commonjs", globals: globals.node },
  },
];
