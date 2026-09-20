import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { VitePWA } from "vite-plugin-pwa";
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["images/logo/favicon.svg"],
      manifest: {
        name: "TRIPL — Tripl Voyage",
        short_name: "TRIPL",
        description: "Curated and custom travel journeys through Sri Lanka.",
        theme_color: "#0b2a4a",
        background_color: "#0b2a4a",
        display: "standalone",
        icons: [
          {
            src: "/images/logo/favicon.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any maskable",
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ["import", "global-builtin", "mixed-decls"],
      },
    },
  },
});
