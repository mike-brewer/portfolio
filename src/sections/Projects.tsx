import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { ProductCard } from '../components/ProductCard';
import type { Project, Product } from '../types/index';
import styles from './Projects.module.scss';

interface ProjectsProps {
  projects: Project[];
  oneShotProducts: Product[];
}

export function Projects({ projects, oneShotProducts }: ProjectsProps) {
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

        {oneShotProducts.length > 0 && oneShotProject && (
          <div className={styles.productsSection}>
            <h3 className={styles.productsTitle}>OneShot Applications & Tools</h3>
            <p className={styles.productsSubtitle}>
              A collection of specialized applications, digital tools, and plugins developed as part
              of the OneShot Software initiative.
            </p>

            <div className={styles.products}>
              {oneShotProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
