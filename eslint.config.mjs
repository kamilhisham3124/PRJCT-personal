import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextCoreWebVitals,
  {
    ignores: [
      ".agents/**",
      ".next/**",
      "out/**",
      "build/**",
      "artifact/**",
      "artifacts/**",
      "next-env.d.ts",
    ],
  },
];

export default eslintConfig;
