import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { ExperienceCard } from '../components/ExperienceCard';
import type { ExperienceEntry } from '../types/index';
import styles from './Experience.module.scss';

interface ExperienceProps {
  entries: ExperienceEntry[];
}

export function Experience({ entries }: ExperienceProps) {
  return (
    <Section id="experience" variant="light">
      <Container>
        <SectionHeading
          title="Professional Experience"
          subtitle="Experience spanning program management, organizational leadership, technical analytics, and strategic research."
        />

        <div className={styles.timeline}>
          {entries.map((entry, index) => (
            <div key={entry.id} className={styles.item}>
              <div className={styles.marker} />
              {index < entries.length - 1 && <div className={styles.line} />}
              <ExperienceCard experience={entry} />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
