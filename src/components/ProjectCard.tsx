import { ExternalLink } from 'lucide-react';
import type { Project } from '../types/index';
import styles from './ProjectCard.module.scss';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const primaryLink = project.links[0];

  return (
    <div className={styles.card}>
      {project.screenshotPath && (
        <div className={styles.image}>
          <img src={project.screenshotPath} alt={project.name} loading="lazy" />
        </div>
      )}

      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.title}>
            <h3 className={styles.name}>{project.name}</h3>
            {primaryLink && (
              <a
                href={primaryLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles['title-link']}
                aria-label={`Visit ${project.name}`}
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
          <span className={styles.category}>{project.category}</span>
        </div>

        <p className={styles.description}>{project.description}</p>

        {project.keyContributions.length > 0 && (
          <div className={styles.section}>
            <h4 className={styles['section-title']}>Key Contributions</h4>
            <ul className={styles.list}>
              {project.keyContributions.map((contribution, index) => (
                <li key={index}>{contribution}</li>
              ))}
            </ul>
          </div>
        )}

        {project.technologies.length > 0 && (
          <div className={styles.techs}>
            {project.technologies.map((tech) => (
              <span key={tech} className={styles.tech}>
                {tech}
              </span>
            ))}
          </div>
        )}

        {project.links.length > 0 && (
          <div className={styles.links}>
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                {link.label}
                <ExternalLink size={16} />
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
