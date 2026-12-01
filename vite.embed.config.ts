import { defineConfig } from "vite";
import { resolve } from "node:path";
export default defineConfig({
  // The reusable bundle takes its public browser key from its host at runtime.
  define: { "import.meta.env.VITE_GOOGLE_CALENDAR_API_KEY": JSON.stringify("") },
  build: { outDir: "dist-embed", emptyOutDir: true, lib: { entry: resolve("src/embed.ts"), name: "ChurchCalendar", formats: ["iife"], fileName: () => "church-calendar.js" } },
});
