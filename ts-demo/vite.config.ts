import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';
import {compression} from 'vite-plugin-compression2';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), compression()],
  base: './', //放服务器二级目录
  server: {
    host: '0.0.0.0',
    proxy: {
      '/api': {
        target: '',
        changeOrigin: true,
      },
    },
  },
  resolve: {
    alias: [
      {find: '@', replacement: '/src'},
      {find: '@cp', replacement: '/src/components'},
      {find: '@view', replacement: '/src/views'},
      {find: '@images', replacement: '/src/assets/images'},
    ],
  },
  css: {
    modules: {
      generateScopedName: '[name]__[local]__[hash:base64:5]',
      // 自定义hash
      hashPrefix: 'prefix',
    },
  },
  build: {
    target: 'es2015',
  },
});
