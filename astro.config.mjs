import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://wiki.sanctumcraft.com',
  integrations: [
    starlight({
      title: 'SanctumCraft Wiki',
      description: 'Guides, systems, and lore for the SanctumCraft network.',
      customCss: ['./src/styles/custom.css'],
      tableOfContents: false,
      sidebar: [
        { slug: 'index', label: '🏠 Home' },
        {
          label: '📖 Information',
          items: ['information/server-information', 'information/community-participation'],
        },
        {
          label: '🎮 Crossplay',
          items: ['crossplay/joining'],
        },
        {
          label: '🧭 Basics',
          items: ['guides/getting-started', 'basics/worlds-and-rtp', 'basics/commands'],
        },
        {
          label: '✨ Features',
          items: ['guides/voting', 'features/vote-crates', 'features/daily-rewards',
            'features/ious-and-bank', 'features/enchanter', 'features/angler',
            'features/spawner-broker',
            'features/mob-balls', 'features/titles'],
        },
        {
          label: '🛟 Help',
          items: ['guides/getting-help'],
        },
      ],
    }),
  ],
});
