import react from '@vitejs/plugin-react'
import path from 'path'
import { defineConfig } from 'vite'

function resolve(pathToResolve: string) {
  return path.resolve(import.meta.dirname, pathToResolve);
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  base: './',

  resolve: {
    alias: {
      "@styles": resolve("src/styles"),
      "@type": resolve("src/types"),
      "@components": resolve("src/components"),
      "@pages": resolve("src/pages"),
      "@fonts": resolve("src/fonts"),
      "@images": resolve("src/assets/images"),
      "@features": resolve("src/features")
    }
  },

  envPrefix: ["APP_"]
})
