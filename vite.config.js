import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        entryFileNames: '[name]',
        chunkFileNames: '[name]',
        assetFileNames: '[name]'
      }
    }
  }
});
