import type { ExperienceEntry } from '../types/index';
import styles from './ExperienceCard.module.scss';

interface ExperienceCardProps {
  experience: ExperienceEntry;
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        {experience.logoPath && (
          <div className={styles.logo}>
            <img src={experience.logoPath} alt={experience.organization} />
          </div>
        )}
        <div>
          <h3 className={styles.title}>{experience.title}</h3>
          <p className={styles.organization}>{experience.organization}</p>
        </div>
      </div>

      <div className={styles.meta}>
        {experience.dates && <span className={styles.dates}>{experience.dates}</span>}
        {experience.location && <span className={styles.location}>{experience.location}</span>}
      </div>

      <p className={styles.overview}>{experience.overview}</p>

      {experience.responsibilities.length > 0 && (
        <div className={styles.section}>
          <h4 className={styles['section-title']}>Key Responsibilities</h4>
          <ul className={styles.list}>
            {experience.responsibilities.map((responsibility, index) => (
              <li key={index}>{responsibility}</li>
            ))}
          </ul>
        </div>
      )}

      {experience.skills.length > 0 && (
        <div className={styles.skills}>
          {experience.skills.map((skill) => (
            <span key={skill} className={styles.skill}>
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
