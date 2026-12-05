import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkValidateMath from './src/lib/remark-validate-math.mjs';

import { subjects, sidebarFor } from './src/config/subjects.mjs';

export default defineConfig({
  output: 'static',
  integrations: [
    starlight({
      title: 'MathAtlas',
      description: 'Navigate the world of mathematics',
      customCss: ['katex/dist/katex.min.css', './src/styles/custom.css'],
      logo: { src: './src/assets/logo.svg', alt: 'MathAtlas' },
      favicon: '/favicon.svg',
      routeMiddleware: './src/routeData.ts',
      sidebar: [
        { label: 'All subjects', link: '/' },
        ...subjects.map(sidebarFor),
        { label: 'Mathematics rendering test', slug: 'math-test' },
      ],
    }),
    react(),
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath, remarkValidateMath],
      rehypePlugins: [[rehypeKatex, { throwOnError: true, strict: 'warn' }]],
    }),
  },
});
