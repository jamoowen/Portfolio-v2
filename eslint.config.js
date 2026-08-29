import js from "@eslint/js"

export default [
  {
    ignores: ["node_modules", "public"],
  },
  {
    files: ["**/*.js"],
    ...js.configs.recommended,
  },
]
