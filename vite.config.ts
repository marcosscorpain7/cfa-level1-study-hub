import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/cfa-level1-study-hub/',
  plugins: [react()],
});
