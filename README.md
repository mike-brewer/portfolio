# Mike Brewer — Professional Portfolio Website

A modern, professional portfolio website built with React, TypeScript, Vite, and SCSS. Showcasing professional experience in leadership, business operations, program management, and software development.

**Live Site:** [https://mikebrewer.me](https://mikebrewer.me)

## Overview

This portfolio website presents Mike Brewer as a multidisciplinary professional with experience spanning:

- Program & project management
- Business operations and analysis
- Organizational leadership
- Technical analytics and data visualization
- Software development and architecture

The website is built as a single-page application with smooth scrolling navigation and is fully responsive across mobile, tablet, and desktop devices.

## Technology Stack

- **Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** SCSS (Sass)
- **Icons:** Lucide React
- **Package Manager:** pnpm
- **Deployment:** GitHub Pages
- **CI/CD:** GitHub Actions

## Project Structure

```
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml                 # GitHub Pages deployment workflow
├── public/
│   ├── headshot.jpg                   # Professional headshot
│   ├── favicon.svg                    # Website favicon
│   ├── robots.txt                     # SEO robots configuration
│   ├── sitemap.xml                    # XML sitemap
│   └── images/
│       ├── companies/                 # Employer/organization logos
│       ├── education/                 # Educational institution logos
│       └── projects/                  # Project screenshots and logos
├── src/
│   ├── components/                    # Reusable UI components
│   │   ├── Navbar.tsx                # Navigation component
│   │   ├── Footer.tsx                # Footer component
│   │   ├── Container.tsx             # Layout container
│   │   ├── Section.tsx               # Section wrapper
│   │   ├── SectionHeading.tsx        # Section header component
│   │   ├── Button.tsx                # Reusable button component
│   │   ├── SocialLinks.tsx           # Social media links
│   │   ├── ExperienceCard.tsx        # Experience entry card
│   │   ├── ProjectCard.tsx           # Project showcase card
│   │   ├── ProductCard.tsx           # Product/application card
│   │   ├── SkillGroup.tsx            # Skill category group
│   │   └── EducationCard.tsx         # Education entry card
│   ├── sections/                      # Page sections
│   │   ├── Hero.tsx                  # Hero/introduction section
│   │   ├── About.tsx                 # About section
│   │   ├── Experience.tsx            # Professional experience
│   │   ├── Projects.tsx              # Featured projects
│   │   ├── Skills.tsx                # Skills & expertise
│   │   ├── Education.tsx             # Education history
│   │   └── Contact.tsx               # Contact section
│   ├── data/                          # Content and configuration
│   │   ├── profile.ts                # Profile information
│   │   ├── navigation.ts             # Navigation structure
│   │   ├── experience.ts             # Professional experience
│   │   ├── projects.ts               # Project definitions
│   │   ├── skills.ts                 # Skills by category
│   │   └── education.ts              # Education entries
│   ├── hooks/                         # Custom React hooks
│   │   └── useActiveSection.ts       # Section tracking hook
│   ├── styles/                        # SCSS stylesheets
│   │   ├── _variables.scss           # Design tokens
│   │   ├── _mixins.scss              # SCSS mixins
│   │   ├── _reset.scss               # CSS reset
│   │   ├── _typography.scss          # Typography styles
│   │   ├── _layout.scss              # Layout utilities
│   │   └── global.scss               # Global styles
│   ├── types/                         # TypeScript interfaces
│   │   └── index.ts                  # Type definitions
│   ├── App.tsx                        # Main App component
│   ├── App.module.scss                # App styles
│   └── main.tsx                       # Entry point
├── index.html                         # HTML template
├── package.json                       # Dependencies and scripts
├── tsconfig.json                      # TypeScript configuration
├── vite.config.ts                     # Vite configuration
└── README.md                          # This file
```

## Getting Started

### Prerequisites

- Node.js 18 or higher
- pnpm 8 or higher

### Installation

1. Clone the repository:
```bash
git clone https://github.com/mike-brewer/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
pnpm install
```

### Development

Start the development server:

```bash
pnpm dev
```

The website will be available at `http://localhost:5173`.

**Features:**
- Hot Module Replacement (HMR) for instant feedback
- TypeScript type checking
- Fully responsive design
- Mobile navigation

### Production Build

Build the production-ready application:

```bash
pnpm build
```

The optimized build will be generated in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
pnpm preview
```

### Type Checking

Run TypeScript type validation:

```bash
pnpm type-check
```

## Configuration

### Profile Information

Edit `src/data/profile.ts` to update:

- Full name
- Professional headline
- Introduction/biography
- Contact information (email, GitHub, LinkedIn)
- Headshot path
- Resume PDF path
- Website URL

**Note:** Leave fields as `undefined` if information is not yet available. Undefined fields will not be displayed.

### Navigation

Edit `src/data/navigation.ts` to modify navigation links and their order.

### Professional Experience

Edit `src/data/experience.ts` to:

- Add or remove experience entries
- Update position titles, organizations, and dates
- Modify responsibilities and key contributions
- Add or update skills tags
- Add organization logos (optional)

**Important:** Do not enter placeholder or unknown information. Leave fields empty or undefined if not confirmed.

### Featured Projects

Edit `src/data/projects.ts` to:

- Configure project details (name, category, description)
- Add key contributions and technologies
- Add project repository or website links
- Add project screenshots (optional)

The OneShot Software products can be configured here as well.

### Skills & Expertise

Edit `src/data/skills.ts` to:

- Modify skill categories
- Add or remove individual skills
- Reorder skill groups (management skills appear first)

### Education

Edit `src/data/education.ts` to:

- Add or update education entries
- Include institution logos (optional)
- Add graduation dates and honors (optional)

## Adding Images and Assets

### Professional Headshot

The existing headshot is located at `public/headshot.jpg`. Do not replace this file unless you have a confirmed updated image.

### Project Screenshots

Add project screenshots to `public/images/projects/` and reference them in `src/data/projects.ts`:

```typescript
screenshotPath: '/images/projects/project-name.png'
```

### Company/Organization Logos

Add logos to `public/images/companies/` and reference them in `src/data/experience.ts`:

```typescript
logoPath: '/images/companies/company-name.svg'
```

### Education Institution Logos

Add logos to `public/images/education/` and reference them in `src/data/education.ts`:

```typescript
logoPath: '/images/education/university-name.svg'
```

### Resume PDF

Place a public-facing resume PDF at `public/resume.pdf`. The resume link will automatically appear in the navigation and hero section when this file exists.

**Configure availability:**
- In `src/data/profile.ts`, set `resumePath: '/resume.pdf'` to enable the resume button.
- Set `resumePath: undefined` to hide the resume button.

## Customization

### Design Colors

Edit `src/styles/_variables.scss` to modify colors. The design uses:

```scss
$color-bg: #ffffff;              // Background
$color-bg-secondary: #f8fafc;   // Secondary background
$color-text-primary: #0f172a;   // Primary text
$color-text-secondary: #475569; // Secondary text
$color-accent: #2563eb;         // Accent color
$color-dark-bg: #0f172a;        // Dark sections
```

### Typography

The website uses a system font stack with fallbacks. To use a custom font:

1. Add the font to `src/styles/_variables.scss`
2. Import from a font service (Google Fonts, etc.) in `index.html`

### Layout & Spacing

Adjust responsive breakpoints and spacing in `src/styles/_variables.scss`:

```scss
$breakpoint-md: 768px;    // Tablet
$breakpoint-lg: 1024px;   // Desktop
$space-4: 1rem;           // Base spacing unit
```

## Deployment

### GitHub Pages Setup

1. Ensure the repository is on GitHub
2. Go to repository **Settings** → **Pages**
3. Set source to "GitHub Actions"
4. Configure custom domain (optional):
   - Add custom domain in GitHub Pages settings
   - Point your domain's DNS to GitHub Pages

### Automated Deployment

The included GitHub Actions workflow (`\.github/workflows/deploy.yml`) automatically:

1. Checks out the repository
2. Installs dependencies
3. Runs TypeScript validation
4. Builds the production application
5. Deploys to GitHub Pages

**Deployment triggers:**
- Automatically on push to `main` branch
- Manually via GitHub Actions "Run workflow" button

**View deployment status:**
- Go to repository **Actions** tab
- Select "Deploy to GitHub Pages" workflow
- Monitor build and deployment progress

## Accessibility

The website meets WCAG 2.2 AA accessibility standards:

- Semantic HTML structure
- Proper heading hierarchy (single H1)
- Descriptive image alt text
- Keyboard-accessible navigation
- Visible focus states
- Sufficient color contrast
- Mobile-friendly touch targets
- Skip-to-content link
- Support for `prefers-reduced-motion`

## Performance

- Lightweight with minimal dependencies
- Optimized image handling
- Lazy-loading for below-the-fold images
- Production build minification
- Fast initial page load
- Target Lighthouse scores: 90+ for all metrics

## Content Best Practices

### Professional Information

- **Do** enter confirmed dates, organizations, and positions
- **Do** write clear, concise descriptions
- **Do** include quantifiable accomplishments
- **Do not** enter placeholder information
- **Do not** invent dates, employers, or achievements
- **Do not** include personal information not meant for public disclosure

### Project Information

- **Do** link to public repositories or websites
- **Do** describe actual contributions and technologies
- **Do** include project screenshots when available
- **Do not** exaggerate project scope or impact
- **Do not** claim commercial success unless verified
- **Do not** include proprietary or confidential details

### Skills & Experience

- **Do** list skills actually possessed
- **Do** prioritize management and business skills
- **Do** organize skills logically by category
- **Do not** claim proficiency levels not earned
- **Do not** list obscure technologies just to extend the list

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## SEO

The website includes:

- Meta tags (title, description, OpenGraph)
- Canonical URL configuration
- Robots.txt for crawlers
- XML sitemap (place in `public/sitemap.xml`)
- Person structured data (JSON-LD ready)
- Semantic HTML markup

## Troubleshooting

### Dependencies not installing

```bash
# Clear pnpm cache
pnpm store prune

# Reinstall dependencies
pnpm install
```

### Build errors

```bash
# Clean build artifacts
rm -rf dist node_modules

# Reinstall and rebuild
pnpm install
pnpm build
```

### Type checking fails

```bash
# Run type checker to see errors
pnpm type-check

# Fix issues reported
```

### Development server not starting

```bash
# Check if port 5173 is in use
# Kill process or use a different port:
pnpm dev -- --port 3000
```

## License

This portfolio website is a personal project. Use it as a reference or template for building your own portfolio, but respect intellectual property rights for professional content and credentials.

## Contributing

This is a personal portfolio website. External contributions are not accepted. If you're using this as a template, feel free to fork and customize for your own use.

## Support

For questions about this portfolio template or structure, please refer to the documentation in this README or examine the component and configuration files.

---

**Built with React, TypeScript, and Vite**

Deployed to [GitHub Pages](https://pages.github.com/)
