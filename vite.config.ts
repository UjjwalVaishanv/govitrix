import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: '/',
  server: {
    host: "::",
    port: 8080,
    // Add historyApiFallback for development
    historyApiFallback: true,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
    // Ensure proper SPA build
    outDir: 'dist',
    assetsDir: 'assets',
  },
  // Add preview server config for testing production builds
  preview: {
    port: 4173,
    host: true,
    // Fallback to index.html for SPA routing
    historyApiFallback: true,
  },
}));
