import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import { resolve } from 'path';
import dts from 'vite-plugin-dts';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/components/index.ts'),
      formats: ['es'],
      fileName: (format) => `beansBaseActions.${format}.js`,
    },
    rollupOptions: {
      external: ['vue'],
    },
  },
  plugins: [
    vue({
      script: {
        defineModel: true,
        propsDestructure: true,
      }
    }),
    dts({
      tsconfigPath: './tsconfig.app.json',
      include: ['src/components/**/*.vue', 'src/components/**/*.ts'],
      exclude: ['src/**/*.spec.ts', 'src/**/*.test.ts'],
      copyDtsFiles: true,
      staticImport: true,
      compilerOptions: {
        skipLibCheck: true,
      },
      bundleTypes: true,
      entryRoot: 'src/components',
      beforeWriteFile: (filePath, content) => {
        return { filePath, content };
      },
    }),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
});
