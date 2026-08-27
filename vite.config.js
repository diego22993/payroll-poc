import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "node",
    reporters: ["default", "allure-vitest/reporter"],
    setupFiles: ["allure-vitest/setup", "./src/testSetup.ts"],
  },
});
