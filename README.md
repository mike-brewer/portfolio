# Mike Brewer — Professional Portfolio

**Leadership | Business | Technology**

MBA · B.S. Computer Science

Professional portfolio website showcasing my professional experience, technical capabilities, independent software projects, and published software libraries.

**Live Portfolio:** [mikebrewer.me](https://mikebrewer.me)

---

## About Me

I am a multidisciplinary professional with a background in program management, business operations, data analytics, and software development.

My professional experience spans collegiate athletics, technical account analytics, and executive search. I bring together organizational leadership, analytical problem-solving, and technical expertise to manage complex initiatives, improve processes, and develop practical solutions.

Outside of my professional career, I enjoy designing and developing software, building reusable systems, and exploring new technologies through independent and open-source projects.

## Professional Capabilities

| Area | Capabilities |
| --- | --- |
| Leadership & Management | Team development, organizational leadership, performance management, and stakeholder coordination |
| Program Management | Strategic planning, operational execution, scheduling, logistics, and regulatory compliance |
| Business & Strategy | Business analysis, market research, requirements analysis, and process improvement |
| Data & Analytics | Data analysis, business intelligence, root cause analysis, reporting, and automation |
| Software Development | Application development, modular architecture, reusable libraries, and technical problem-solving |
| DevOps & Distribution | Automated builds, CI/CD, package publishing, and cross-platform software distribution |

---

## Featured Projects

### Gateway Forge

An independent open-source software project demonstrating application development, software architecture, automated builds, cross-platform distribution, and release management.

**Technical capabilities demonstrated:**

- Application architecture and development.
- Cross-platform software distribution.
- Automated build and release pipelines.
- Semantic versioning and release management.
- GitHub Actions integration.
- Community and development infrastructure.

[Website](https://gatewayforge.com) · [Source Code](https://github.com/mike-brewer/gateway-forge)

### OneShot Software

An independent software development initiative focused on building specialized desktop applications, audio plugins, reusable software libraries, and development infrastructure.

OneShot Software combines modular software architecture, centralized monorepo development, reusable component libraries, digital signal processing, and automated software distribution.

#### Applications

| Application | Description |
| --- | --- |
| Color Studio | Color management, palette creation, and color manipulation |
| Icon Generator | Application icon generation, resizing, and export |
| OneShot Saturator | Digital audio saturation and signal processing |
| Dice Roller | Physics-based 3D dice simulation |
| Watermark Studio | Batch image watermarking and export |

#### Development Infrastructure

- Reusable React and TypeScript component libraries.
- Shared utility libraries.
- Audio interface components.
- Digital signal processing libraries.
- Desktop application templates.
- Audio plugin development templates.
- Centralized monorepo and dependency management.
- Automated build, publishing, and deployment workflows.

[OneShot Software Website](https://oneshot.software/)

---

## Published Software Libraries

Independently developed software libraries distributed through public package registries, with dedicated source repositories and interactive demonstrations.

### OneShot UI

`@oneshot-software/ui`

[![npm version](https://img.shields.io/npm/v/@oneshot-software/ui)](https://www.npmjs.com/package/@oneshot-software/ui)
[![npm downloads](https://img.shields.io/npm/dm/@oneshot-software/ui)](https://www.npmjs.com/package/@oneshot-software/ui)
[![GitHub Packages](https://img.shields.io/badge/GitHub-Packages-181717?logo=github)](https://github.com/mike-brewer?tab=packages)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/mike-brewer/oneshot-software-ui/blob/main/LICENSE)

An open-source React and TypeScript component library designed for building consistent, reusable, and customizable application interfaces.

#### Features

- Reusable interface components, including buttons, inputs, sliders, dialogs, menus, tabs, toolbars, and notifications.
- Centralized SCSS design tokens, styling utilities, and reusable mixins.
- Keyboard navigation and accessible interaction patterns.
- Centralized overlay management and floating interface primitives.
- Reusable React hooks and utility functions.
- TypeScript declarations and modular component exports.
- Interactive component development playground.

#### Engineering & Distribution

- Centralized monorepo development.
- Independently versioned package distribution.
- Standalone public source repository.
- Automated GitHub Packages publishing.
- Public npm registry distribution.
- Automated GitHub Pages deployment.
- MIT-licensed source code.

#### Installation

Using npm: `npm install @oneshot-software/ui`

Using pnpm: `pnpm add @oneshot-software/ui`

#### Resources

| Resource | Link |
| --- | --- |
| Source Code | [GitHub Repository](https://github.com/mike-brewer/oneshot-software-ui) |
| Live Demonstration | [Interactive Component Showcase](https://mike-brewer.github.io/oneshot-software-ui/) |
| npm Package | [@oneshot-software/ui](https://www.npmjs.com/package/@oneshot-software/ui) |
| GitHub Package | [@mike-brewer/oneshot-software-ui](https://github.com/mike-brewer?tab=packages) |
| License | [MIT](https://github.com/mike-brewer/oneshot-software-ui/blob/main/LICENSE) |

---

## Technical Skills

| Category | Technologies & Capabilities |
| --- | --- |
| Programming Languages | Python, SQL, JavaScript, TypeScript, C++, Rust |
| Frontend Development | React, HTML, CSS, SCSS, Three.js |
| Application Development | Tauri, Node.js, JUCE |
| Data & Analytics | Tableau, Snowflake, Excel |
| Software Architecture | Modular Architecture, Component Libraries, Design Systems, Monorepos |
| Developer Tools | Git, GitHub, VS Code, Vite, npm, pnpm, CMake |
| DevOps & CI/CD | GitHub Actions, GitHub Pages, Automated Builds, Release Management |
| Package Distribution | npm Registry, GitHub Packages, Semantic Versioning |
| Business & Operations | Strategic Planning, Process Improvement, Business Intelligence, Program Management |

---

## Education

### Master of Business Administration (MBA)

Santa Clara University · 2026

### Bachelor of Science in Computer Science

Santa Clara University · 2017

---

## Contact & Professional Links

| Platform | Link |
| --- | --- |
| Personal Portfolio | [mikebrewer.me](https://mikebrewer.me) |
| Email | [mike@mikebrewer.me](mailto:mike@mikebrewer.me) |
| LinkedIn | [Mike Brewer](https://www.linkedin.com/in/mike-w-brewer/) |
| GitHub | [mike-brewer](https://github.com/mike-brewer) |
| GitHub Packages | [Published Packages](https://github.com/mike-brewer?tab=packages) |
| npm Organization | [oneshot-software](https://www.npmjs.com/org/oneshot-software) |
| OneShot Software | [oneshot.software](https://oneshot.software/) |

---

## About This Repository

This repository contains the source code for my personal portfolio website.

The website serves as a centralized presentation of my professional experience, education, technical skills, independent software projects, and published software libraries.

Portfolio content is maintained separately from presentation logic, allowing professional information and project entries to be updated independently of the website's interface.

### Content Structure

| File | Purpose |
| --- | --- |
| `src/data/profile.ts` | Personal information and professional summary |
| `src/data/experience.ts` | Professional experience and employment history |
| `src/data/projects.ts` | Featured software and portfolio projects |
| `src/data/skills.ts` | Technical and professional capabilities |
| `src/data/education.ts` | Educational background and qualifications |

### Public Assets

| Directory | Purpose |
| --- | --- |
| `public/logos/` | Project, organization, and technology logos |
| `public/` | Publicly accessible website assets |

### Deployment

The portfolio website is hosted on GitHub Pages and deployed through GitHub Actions.

Deployment workflow:

`.github/workflows/deploy.yml`

Updates to the portfolio are built and deployed through the repository's configured deployment pipeline.

**Production Website:** [https://mikebrewer.me](https://mikebrewer.me)

---

Maintained by **Mike Brewer**.
