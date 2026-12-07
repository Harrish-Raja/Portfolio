import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The site is served from https://harrish-raja.github.io/Portfolio/ in production.
export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/Portfolio/" : "/",
  plugins: [react()],
  server: { host: "127.0.0.1", port: 5173, open: true },
  build: {
    rollupOptions: {
      output: {
        manualChunks: { motion: ["framer-motion"], react: ["react", "react-dom"] },
      },
    },
  },
}));
