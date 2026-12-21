import type { CodegenConfig } from '@graphql-codegen/cli';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
  path: path.resolve(process.cwd(), '.env'),
});

const BE_API_URL = process.env.BE_API_URL;

if (!BE_API_URL) {
  throw new Error('BE_API_URL is missing from .env');
}

const config: CodegenConfig = {
  schema: process.env.BE_API_URL,

  documents: [
    '!src/__generated__/**',
    'src/**/*.gql',
    '!src/graphql-communicator/subscription/**/*.gql',
  ],

  generates: {
    './src/__generated__/graphql.ts': {
      plugins: ['typescript-operations', 'typescript-rtk-query'],

      config: {
        importBaseApiFrom: '@/api/baseApi',
        exportHooks: true,

        documentMode: 'documentNode',

        useTypeImports: true,
        dedupeFragments: true,
        skipTypename: false,

        // Native TS enums
        enumType: 'native',

        exportApi: true,
      },
    },
  },

  ignoreNoDocuments: true,
};

export default config;
