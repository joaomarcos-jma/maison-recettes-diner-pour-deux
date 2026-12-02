import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Formatação é do Prettier; precisa vir depois das configs do Next.
  prettier,
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts']),
]);

export default eslintConfig;
