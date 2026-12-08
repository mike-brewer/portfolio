import type { ExperienceEntry } from '../types/index';
import { resolveAssetPath } from '../utils/assetPath';

export const experience: ExperienceEntry[] = [
  {
    id: 'santa-clara-rowing',
    title: 'Associate Head Coach — Women\'s Rowing',
    organization: 'Santa Clara University',
    logoPath: resolveAssetPath('/logos/scu_logo.png'),
    dates: 'September 16, 2026 — Present',
    location: 'Santa Clara, CA',
    overview:
      'Manage the day-to-day operations, training strategy, competition logistics, and regulatory compliance of an NCAA Division I athletic program serving approximately 30 student-athletes.',
    responsibilities: [
      'Develop and execute comprehensive training plans, establishing performance objectives, schedules, and development priorities.',
      'Coordinate cross-functional planning with athletic trainers and strength and conditioning coaches.',
      'Manage daily training operations, competition logistics, and program scheduling.',
      'Independently manage the tracking and documentation of Countable Athletically Related Activities (CARA), maintaining compliance with applicable requirements.',
      'Balance operational priorities, resource requirements, and performance objectives.',
    ],
    skills: [
      'Program Management',
      'Strategic Planning',
      'Stakeholder Management',
      'Operational Leadership',
      'Regulatory Compliance',
      'Logistics Management',
    ],
  },
  {
    id: 'mens-rowing-coach',
    title: 'Assistant Coach — Men\'s Rowing',
    organization: 'Santa Clara University',
    logoPath: resolveAssetPath('/logos/scu_logo.png'),
    dates: 'October 1, 2021 — September 15, 2026',
    location: 'Santa Clara, CA',
    overview:
      'Supported the operations and competitive development of a collegiate men\'s rowing program serving approximately 40 student-athletes.',
    responsibilities: [
      'Managed competition operations, travel logistics, equipment coordination, and on-site execution.',
      'Independently managed CARA tracking and compliance documentation.',
      'Led assigned training sessions and coordinated practice operations.',
      'Supported the implementation of seasonal training plans and performance objectives.',
      'Managed competing operational priorities within established schedules and resource constraints.',
    ],
    skills: [
      'Operational Execution',
      'Logistics Management',
      'Compliance',
      'Scheduling',
      'Team Leadership',
      'Performance Development',
    ],
  },
  {
    id: 'account-analyst',
    title: 'Account Analyst',
    organization: 'System1',
    logoPath: resolveAssetPath('/logos/s1-logo.png'),
    dates: 'April 14, 2020 — March 13, 2022',
    location: 'Santa Monica, CA',
    overview:
      'Supported approximately 30 partner accounts, working at the intersection of data analytics, technology, and account management to investigate complex issues and develop actionable solutions.',
    responsibilities: [
      'Managed concurrent partner requests, coordinating across account management, data, and technical teams.',
      'Queried datasets containing millions to billions of event records to identify anomalies and investigate root causes.',
      'Developed Tableau dashboards and reporting solutions to communicate business and campaign performance.',
      'Developed Python tools and internal interfaces to automate recurring analytical, reporting, and diagnostic workflows.',
      'Translated complex technical findings into actionable recommendations for technical and nontechnical stakeholders.',
    ],
    skills: [
      'Data Analytics',
      'Business Analysis',
      'SQL',
      'Python',
      'Tableau',
      'Snowflake',
      'Process Automation',
      'Root Cause Analysis',
    ],
  },
  {
    id: 'spmb-analyst',
    title: 'Analyst',
    organization: 'SPMB Executive Search',
    logoPath: resolveAssetPath('/logos/spmb-logo.png'),
    dates: 'January 8, 2018 - June 30, 2019',
    location: 'San Francisco, CA',
    overview:
      'Supported executive search engagements for high-growth technology companies through strategic market research, competitive analysis, and candidate identification.',
    responsibilities: [
      'Translated client requirements and search criteria into structured research plans.',
      'Conducted market research and competitive analysis across technology industries and organizational structures.',
      'Developed a new candidate modeling and identification methodology to improve the prioritization of prospective executive talent.',
      'Synthesized research findings into actionable recommendations for internal teams and client discussions.',
    ],
    skills: [
      'Market Research',
      'Competitive Analysis',
      'Requirements Analysis',
      'Strategic Research',
      'Client Collaboration',
      'Process Improvement',
    ],
  },
];
