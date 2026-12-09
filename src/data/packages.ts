import type { Product } from '../types/index';

export interface Package extends Product {
  npmName: string;
  demoUrl?: string;
  registries: {
    npm: string;
    github?: string;
  };
  features: string[];
  installation?: {
    npm: string;
    pnpm: string;
  };
}

export const publishedPackages: Package[] = [
  {
    id: 'oneshot-ui',
    name: 'OneShot UI',
    npmName: '@oneshot-software/ui',
    demoUrl: 'https://mike-brewer.github.io/oneshot-software-ui/',
    description:
      'An open-source React and TypeScript component library designed for building consistent, reusable, and customizable application interfaces.',
    category: 'Component Library',
    features: [
      'Reusable interface components: buttons, inputs, sliders, dialogs, menus, tabs, toolbars, notifications',
      'Centralized SCSS design tokens, styling utilities, and reusable mixins',
      'Keyboard navigation and accessible interaction patterns',
      'Centralized overlay management and floating interface primitives',
      'Reusable React hooks and utility functions',
      'TypeScript declarations and modular component exports',
      'Interactive component development playground',
    ],
    installation: {
      npm: 'npm install @oneshot-software/ui',
      pnpm: 'pnpm add @oneshot-software/ui',
    },
    registries: {
      npm: 'https://www.npmjs.com/package/@oneshot-software/ui',
      github: 'https://github.com/mike-brewer?tab=packages',
    },
    linkUrl: 'https://www.npmjs.com/package/@oneshot-software/ui',
  },
];
