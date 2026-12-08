import type { Project, Product } from '../types/index';

export const projects: Project[] = [
  {
    id: 'gateway-forge',
    name: 'Gateway Forge',
    category: 'Open-Source Software',
    description:
      'An independent open-source software project encompassing application development, software architecture, automated distribution, and community infrastructure.',
    keyContributions: [
      'Designed and developed an independent software application.',
      'Established automated build and release workflows using GitHub Actions.',
      'Implemented cross-platform build and packaging infrastructure.',
      'Integrated development and release notifications with Discord.',
      'Established open-source repository and community infrastructure.',
    ],
    technologies: [
      'Software Development',
      'Project Planning',
      'Software Distribution',
      'CI/CD',
      'Release Management',
      'Open-Source Development',
    ],
    links: [
      {
        label: 'Website',
        url: 'https://gatewayforge.com',
      },
      {
        label: 'GitHub Repository',
        url: 'https://github.com/mike-brewer/gateway-forge',
      },
    ],
  },
  {
    id: 'oneshot-software',
    name: 'OneShot Software',
    category: 'Independent Software Development',
    description:
      'An independent software development initiative focused on creating specialized desktop applications, digital tools, audio plugins, and reusable development infrastructure.',
    keyContributions: [
      'Established a monorepo architecture supporting multiple independent software products.',
      'Developed reusable UI component libraries, utility libraries, and digital signal processing tools.',
      'Created standardized application templates to streamline development.',
      'Designed and developed specialized desktop applications and audio plugins.',
      'Managed product ideation, requirements, architecture, user experience, and technical implementation.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Rust',
      'C++',
      'Tauri',
      'JUCE',
      'Vite',
      'pnpm',
      'Git',
    ],
    links: [
      {
        label: 'Website',
        url: 'https://oneshot.software',
      },
    ],
  },
];

export const oneShotProducts: Product[] = [
  {
    id: 'color-studio',
    name: 'Color Studio',
    description: 'A color management application for creating, organizing, and managing color palettes.',
    category: 'Desktop Application',
  },
  {
    id: 'icon-generator',
    name: 'Icon Generator',
    description: 'A desktop utility for generating and exporting application icons in multiple sizes.',
    category: 'Desktop Application',
  },
  {
    id: 'oneshot-saturator',
    name: 'OneShot Saturator',
    description: 'An audio plugin focused on digital saturation, nonlinear signal processing, and sound shaping.',
    category: 'Audio Plugin',
  },
  {
    id: 'dice-roller',
    name: 'Dice Roller',
    description: 'A customizable three-dimensional dice roller using realistic physics simulation.',
    category: 'Desktop Application',
  },
  {
    id: 'shared-libraries',
    name: 'Shared Development Libraries',
    description:
      'Reusable software components, utility libraries, application templates, and digital signal processing infrastructure.',
    category: 'Development Infrastructure',
  },
];
