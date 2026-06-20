import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Inline small assets (< 4kb) as base64 to save round-trips
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
          router: ["react-router", "react-router-dom"],
          ui: ["lucide-react", "@heroicons/react"],
          // Keep heavy PDF/print libs out of the main bundle
          pdf: ["html2canvas", "jspdf", "pdfmake", "react-to-pdf"],
          query: ["@tanstack/react-query"],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        // Remove dead code
        passes: 2,
      },
    },
  },
  server: {
    hmr: true,
  },
  preview: {
    port: 4173,
  },
});
