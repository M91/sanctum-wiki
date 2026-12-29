import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://wiki.sanctumcraft.com',
  integrations: [
    starlight({
      title: 'Wiki',
      logo: {
        src: './src/assets/sanctum-cube2.png',
        alt: 'SanctumCraft',
      },
      favicon: '/favicon.ico',
      description: 'Guides, systems, and lore for the SanctumCraft network.',
      customCss: ['./src/styles/custom.css'],
      tableOfContents: false,
      sidebar: [
        { slug: 'index', label: '🏠 Home' },
        {
          label: '📖 Information',
          items: ['information/server-information', 'information/applications', 'information/polls',
            'information/ranks-and-kits'],
        },
        {
          label: '🎮 Crossplay',
          items: ['crossplay/java', 'crossplay/bedrock'],
        },
        {
          label: '🧭 Basics',
          items: ['guides/getting-started', 'guides/account-linking', 'basics/worlds-and-rtp',
            'basics/land-claims', 'basics/commands'],
        },
        {
          label: '✨ Features',
          items: ['guides/voting', 'features/vote-crates', 'features/harvesting', 'features/daily-rewards',
            'features/ious-and-bank', 'features/enchanter', 'features/angler',
            'features/spawner-broker',
            'features/mob-balls', 'features/sanctumtokens', 'features/titles'],
        },
        {
          label: '🖥️ Core Nexus',
          items: [
            'features/cores/overview',
            'features/cores/nexus',
            { label: '🧩 Upgrades', items: [
              'features/cores/farming', 'features/cores/animal', 'features/cores/smelting',
              'features/cores/apiary', 'features/cores/forestry', 'features/cores/collection',
              'features/cores/angler', 'features/cores/sanctuary', 'features/cores/alchemy',
            ] },
          ],
        },
        {
          label: '🛟 Help',
          items: ['guides/common-problems', 'guides/getting-help'],
        },
      ],
    }),
  ],
});
