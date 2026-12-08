import type { EducationEntry } from '../types/index';
import { resolveAssetPath } from '../utils/assetPath';

export const education: EducationEntry[] = [
  {
    id: 'mba',
    degree: 'Master of Business Administration',
    institution: 'Santa Clara University',
    logoPath: resolveAssetPath('/logos/scu_logo.png'),
    graduationDate: '2026',
  },
  {
    id: 'bs-cs',
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    institution: 'Santa Clara University',
    logoPath: resolveAssetPath('/logos/scu_logo.png'),
    graduationDate: '2017',
  },
];
