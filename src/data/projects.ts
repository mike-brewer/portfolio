import type { Project, Product } from '../types/index';

export const projects: Project[] = [
  {
    id: 'gateway-forge',
    name: 'Gateway Forge',
    category: 'Open-Source Software',
    description:
      'An independent open-source software project demonstrating application development, software architecture, automated builds, cross-platform distribution, and release management.',
    keyContributions: [
      'Application architecture and development.',
      'Cross-platform software distribution.',
      'Automated build and release pipelines.',
      'Semantic versioning and release management.',
      'GitHub Actions integration.',
      'Community and development infrastructure.',
    ],
    technologies: [
      'Application Development',
      'Software Architecture',
      'Cross-Platform Distribution',
      'CI/CD',
      'GitHub Actions',
      'Release Management',
      'Open-Source Development',
    ],
    links: [
      {
        label: 'Website',
        url: 'https://gatewayforge.com',
      },
      {
        label: 'Source Code',
        url: 'https://github.com/mike-brewer/gateway-forge',
      },
    ],
  },
  {
    id: 'oneshot-software',
    name: 'OneShot Software',
    category: 'Independent Software Development',
    description:
      'An independent software development initiative focused on building specialized desktop applications, audio plugins, reusable software libraries, and development infrastructure. Combines modular software architecture, centralized monorepo development, reusable component libraries, digital signal processing, and automated software distribution.',
    keyContributions: [
      'Monorepo architecture supporting multiple independent software products.',
      'Reusable UI component libraries, utility libraries, and digital signal processing tools.',
      'Standardized application templates to streamline development.',
      'Specialized desktop applications and audio plugins.',
      'Automated build, publishing, and deployment workflows.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Rust',
      'C++',
      'Tauri',
      'JUCE',
      'Three.js',
      'Monorepo Architecture',
      'GitHub Actions',
      'Automated Distribution',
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
    description: 'Color management, palette creation, and color manipulation.',
    category: 'Desktop Application',
  },
  {
    id: 'icon-generator',
    name: 'Icon Generator',
    description: 'Application icon generation, resizing, and export.',
    category: 'Desktop Application',
  },
  {
    id: 'oneshot-saturator',
    name: 'OneShot Saturator',
    description: 'Digital audio saturation and signal processing.',
    category: 'Audio Plugin',
  },
  {
    id: 'dice-roller',
    name: 'Dice Roller',
    description: 'Physics-based 3D dice simulation.',
    category: 'Desktop Application',
  },
  {
    id: 'watermark-studio',
    name: 'Watermark Studio',
    description: 'Batch image watermarking and export.',
    category: 'Desktop Application',
  },
];
