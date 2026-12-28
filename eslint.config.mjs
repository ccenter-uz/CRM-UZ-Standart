import coreWebVitals from "eslint-config-next/core-web-vitals";

const config = [
  ...coreWebVitals,
  {
    rules: {
      "no-useless-return": "error",
      "react/display-name": "off",
      "@next/next/no-img-element": "off",
      "react/no-unescaped-entities": "off",
      "import/no-anonymous-default-export": "off",
      // add new line above return
      "newline-before-return": "error",
      // add new line below import
      "import/newline-after-import": ["error", { count: 1 }],
      // React Compiler rules new in Next 16; existing code predates them
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/immutability": "warn",
    },
  },
];

export default config;
