import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { rnw } from 'vite-plugin-rnw';
import svgr from 'vite-plugin-svgr';
import tailwindcss from '@tailwindcss/vite';
import { uniwind } from 'uniwind/vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => ({
  define: {
    __DEV__: JSON.stringify(mode !== 'production'),
  },

  plugins: [
    rnw(),

    tailwindcss(),

    uniwind({
      cssEntryFile: './src/global.css',
      extraThemes: ['ocean'],
    }),

    svgr({
      include: '**/*.svg',
      svgrOptions: {
        native: true,
      },
    }),
  ],

  resolve: {
    alias: [
      {
        find: /^@env$/,
        replacement: path.resolve(rootDir, 'src/env.web.ts'),
      },
      {
        find: /^react-native-linear-gradient$/,
        replacement: path.resolve(rootDir, 'src/shims/LinearGradient.web.tsx'),
      },
      {
        find: /^react-native-system-navigation-bar$/,
        replacement: path.resolve(
          rootDir,
          'src/shims/systemNavigationBar.web.ts',
        ),
      },
      {
        find: /^react-native-razorpay$/,
        replacement: path.resolve(rootDir, 'src/shims/razorpay.web.ts'),
      },
      {
        find: /^@\/ReactotronConfig$/,
        replacement: path.resolve(rootDir, 'src/ReactotronConfig.web.ts'),
      },
      {
        find: /^@\//,
        replacement: `${rootDir}/src/`,
      },
    ],

    extensions: [
      '.web.tsx',
      '.web.ts',
      '.web.jsx',
      '.web.js',
      '.tsx',
      '.ts',
      '.jsx',
      '.js',
      '.json',
    ],
  },

  server: {
    port: 5173,
    host: '0.0.0.0',
  },
}));
