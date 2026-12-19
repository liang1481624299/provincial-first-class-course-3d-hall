import { defineConfig } from 'vite'
import { resolve } from 'node:path'

// base: './' 让打包产物可以挂在任意路径（根目录或二级子目录）下运行
export default defineConfig({
  base: './',
  build: {
    target: 'es2018',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        hall: resolve(__dirname, 'hall.html'),
        queue: resolve(__dirname, 'queue.html'),
        learn: resolve(__dirname, 'learn.html'),
        listen: resolve(__dirname, 'listen.html'),
        library: resolve(__dirname, 'library.html'),
      },
      output: {
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
})
