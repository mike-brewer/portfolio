import { Github, Linkedin, Mail, FileText } from 'lucide-react';
import styles from './SocialLinks.module.scss';

interface SocialLink {
  icon: React.ReactNode;
  label: string;
  url: string;
  ariaLabel: string;
}

interface SocialLinksProps {
  links: SocialLink[];
  variant?: 'inline' | 'stacked';
}

export function SocialLinks({ links, variant = 'inline' }: SocialLinksProps) {
  return (
    <div className={`${styles.links} ${styles[`links--${variant}`]}`}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
          aria-label={link.ariaLabel}
          title={link.ariaLabel}
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
}

export function buildSocialLinks(profile: {
  github?: string;
  linkedin?: string;
  email?: string;
  resumePath?: string;
}): SocialLink[] {
  const links: SocialLink[] = [];

  if (profile.github) {
    links.push({
      icon: <Github size={20} />,
      label: 'GitHub',
      url: profile.github,
      ariaLabel: 'Visit GitHub profile',
    });
  }

  if (profile.linkedin) {
    links.push({
      icon: <Linkedin size={20} />,
      label: 'LinkedIn',
      url: profile.linkedin,
      ariaLabel: 'Visit LinkedIn profile',
    });
  }

  if (profile.email) {
    links.push({
      icon: <Mail size={20} />,
      label: 'Email',
      url: `mailto:${profile.email}`,
      ariaLabel: `Send email to ${profile.email}`,
    });
  }

  if (profile.resumePath) {
    links.push({
      icon: <FileText size={20} />,
      label: 'Resume',
      url: profile.resumePath,
      ariaLabel: 'Download resume',
    });
  }

  return links;
}
