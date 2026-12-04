import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const { CHATBOT_PROXY_TARGET = 'http://127.0.0.1:10000' } = loadEnv(mode, process.cwd(), 'CHATBOT_');
  const backend = { target: CHATBOT_PROXY_TARGET, changeOrigin: true };

  return {
    plugins: [react()],
    build: {
      rollupOptions: {
        output: {
          manualChunks: undefined,
        },
      },
    },
    server: {
      port: 8080,
      proxy: {
        '/api': backend,
        '/health': backend,
      },
    },
  };
});
