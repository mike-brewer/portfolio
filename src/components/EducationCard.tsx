import type { EducationEntry } from '../types/index';
import styles from './EducationCard.module.scss';

interface EducationCardProps {
  education: EducationEntry;
}

export function EducationCard({ education }: EducationCardProps) {
  return (
    <div className={styles.card}>
      {education.logoPath && (
        <div className={styles.logo}>
          <img src={education.logoPath} alt={education.institution} />
        </div>
      )}

      <div className={styles.content}>
        <h3 className={styles.degree}>{education.degree}</h3>
        {education.field && <p className={styles.field}>{education.field}</p>}
        {education.websiteUrl ? (
          <a href={education.websiteUrl} target="_blank" rel="noopener noreferrer" className={styles.institution}>
            {education.institution}
          </a>
        ) : (
          <p className={styles.institution}>{education.institution}</p>
        )}

        {education.graduationDate && <p className={styles.date}>{education.graduationDate}</p>}
        {education.honors && <p className={styles.honors}>{education.honors}</p>}
      </div>
    </div>
  );
}
