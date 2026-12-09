import type { Profile } from '../types/index';
import { resolveAssetPath } from '../utils/assetPath';

export const profile: Profile = {
  name: 'Mike Brewer',
  headline: 'Leadership | Business | Technology',
  introduction:
    'I combine an MBA and a B.S. in Computer Science with experience in program management, business operations, data analytics, and software development. I use organizational leadership, analytical problem-solving, and technical expertise to manage complex initiatives, improve processes, and turn ideas into practical solutions. Outside of work, I enjoy building reusable systems and exploring new technologies through independent and open-source projects.',
  headshotPath: resolveAssetPath('/headshot.jpg'),
  websiteUrl: 'https://mikebrewer.me',
  email: 'mike@mikebrewer.me',
  github: 'https://github.com/mike-brewer',
  linkedin: 'https://www.linkedin.com/in/mike-w-brewer/',
  resumePath: resolveAssetPath('/resume.pdf'), // Set to undefined if resume is not available
};
