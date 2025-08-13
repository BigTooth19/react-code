import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig(({mode})=>({
  plugins: [react()],
  base: mode === 'production' ? "/static/res_allocation/parking_allocation" : './', //放服务器二级目录
  server: {
    port: 3000,
    host: '0.0.0.0',
    proxy: {
      "/api": {
        target: "http://beta-rms-pvg.chinaacdm.com/",
        // target: "http://local-rms-pvg.chinaacdm.com/",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    }
  },
  resolve: {
    alias: [ 
      {find: '@', replacement: '/src'},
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
}));
