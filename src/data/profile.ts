import type { Profile } from '../types/index';
import { resolveAssetPath } from '../utils/assetPath';

export const profile: Profile = {
  name: 'Mike Brewer',
  headline: 'Leadership. Business. Technology.',
  introduction:
    'MBA and Computer Science graduate with professional experience in program management, business operations, data analytics, and organizational leadership. Passionate about solving complex problems, improving processes, and turning ideas into practical solutions.',
  headshotPath: resolveAssetPath('/headshot.jpg'),
  websiteUrl: 'https://mikebrewer.me',
  email: 'mike@mikebrewer.me',
  github: 'https://github.com/mike-brewer',
  linkedin: undefined, // Configure your LinkedIn URL
  resumePath: resolveAssetPath('/resume.pdf'), // Set to undefined if resume is not available
};
