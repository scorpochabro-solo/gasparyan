import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

export default defineConfig({
  base: '/gasparyan/',
  plugins: [react()],
  build: {
    target: 'es2022',
    outDir: 'build',
  },
  server: {
    port: 3000,
    open: true,
  },
});
