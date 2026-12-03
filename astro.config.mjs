import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://m91.github.io',
  base: '/sanctum-wiki',
  integrations: [
    starlight({
      title: 'SanctumCraft Wiki',
      description: 'Guides, systems, and lore for the SanctumCraft network.',
      customCss: ['./src/styles/custom.css'],
      tableOfContents: false,
      sidebar: [
        { slug: 'index', label: 'Home' },
        {
          label: 'Player Guides',
          items: ['guides/getting-started', 'guides/voting', 'guides/getting-help'],
        },
      ],
    }),
  ],
});
