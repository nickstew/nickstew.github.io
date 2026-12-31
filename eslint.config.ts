import globals from "globals";
import js from "@eslint/js";
import eslintReact from "@eslint-react/eslint-plugin";
import { defineConfig } from "eslint/config";
export default defineConfig(
    {
        files: ["**/*.js", "**/*.jsx"],
        // Extend recommended rule sets from:
        // 1. ESLint JS's recommended rules
        // 2. ESLint React's recommended rules
        extends: [
            js.configs.recommended,
            eslintReact.configs.recommended
        ],
        // Configure language options
        languageOptions: {
            // Include browser global variables (window, document, etc.)
            globals: {
                ...globals.browser,
            },
        },
        // Custom rule overrides (modify rule levels or disable rules)
        rules: {
            "@eslint-react/no-missing-key": "warn",
        },
    },
);