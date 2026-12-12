import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    conditions: ["require", "node", "default"],
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: [],
  },
});
