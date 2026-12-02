import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["www/**", "node_modules/**", "src/migrations/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
);
