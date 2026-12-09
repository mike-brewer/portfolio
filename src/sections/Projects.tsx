import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import type { Project } from '../types/index';
import styles from './Projects.module.scss';

interface ProjectsProps {
  projects: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  const oneShotProject = projects.find((p) => p.id === 'oneshot-software');
  const gatewayForgeProject = projects.find((p) => p.id === 'gateway-forge');

  return (
    <Section id="projects" variant="light">
      <Container>
        <SectionHeading
          title="Featured Projects"
          subtitle="Independent initiatives demonstrating product development, technical execution, and continuous learning."
        />

        <div className={styles.projects}>
          {gatewayForgeProject && (
            <div className={styles.projectCard}>
              <ProjectCard project={gatewayForgeProject} />
            </div>
          )}

          {oneShotProject && (
            <div className={styles.projectCard}>
              <ProjectCard project={oneShotProject} />
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
