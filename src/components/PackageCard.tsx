import { ExternalLink } from 'lucide-react';
import type { Package } from '../data/packages';
import styles from './PackageCard.module.scss';

interface PackageCardProps {
  pkg: Package;
}

export function PackageCard({ pkg }: PackageCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.title}>
            <h3 className={styles.name}>{pkg.name}</h3>
            <span className={styles.npm}>{pkg.npmName}</span>
          </div>
          <span className={styles.category}>{pkg.category}</span>
        </div>

        <p className={styles.description}>{pkg.description}</p>

        {pkg.installation && (
          <div className={styles.section}>
            <h4 className={styles['section-title']}>Installation</h4>
            <div className={styles.installation}>
              <div className={styles['install-method']}>
                <code className={styles['install-code']}>{pkg.installation.npm}</code>
              </div>
              <div className={styles['install-method']}>
                <code className={styles['install-code']}>{pkg.installation.pnpm}</code>
              </div>
            </div>
          </div>
        )}

        {pkg.features.length > 0 && (
          <div className={styles.section}>
            <h4 className={styles['section-title']}>Features</h4>
            <ul className={styles.list}>
              {pkg.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        <div className={styles.links}>
          {pkg.demoUrl && (
            <a
              href={pkg.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              Live Demo
              <ExternalLink size={16} />
            </a>
          )}
          <a
            href={pkg.registries.npm}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            npm Package
            <ExternalLink size={16} />
          </a>
          {pkg.registries.github && (
            <a
              href={pkg.registries.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              GitHub Packages
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
