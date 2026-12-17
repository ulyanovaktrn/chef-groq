import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import fs from 'node:fs';

if (fs.existsSync('./config.env')) {
  process.loadEnvFile('./config.env');
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_HF_ACCESS_TOKEN': JSON.stringify(process.env.VITE_GROQ_ACCESS_TOKEN),
  },
})
