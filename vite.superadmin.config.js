import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  publicDir: false,
  resolve: {
    alias: {
      'react/jsx-runtime': path.resolve(__dirname, 'src/superadmin/jsxRuntimeShim.js'),
      'react/jsx-dev-runtime': path.resolve(__dirname, 'src/superadmin/jsxRuntimeShim.js'),
      react: path.resolve(__dirname, 'src/superadmin/reactShim.js')
    }
  },
  build: {
    outDir: 'portal/assets',
    emptyOutDir: false,
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(__dirname, 'src/superadmin/portal-entry.jsx'),
      name: 'DigitalsNovaEnterpriseUI',
      formats: ['es'],
      fileName: () => 'enterprise-superadmin.js'
    },
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'enterprise-superadmin.css';
          }
          return 'enterprise-[name][extname]';
        }
      }
    }
  }
});
