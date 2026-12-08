import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { EducationCard } from '../components/EducationCard';
import type { EducationEntry } from '../types/index';
import styles from './Education.module.scss';

interface EducationProps {
  entries: EducationEntry[];
}

export function Education({ entries }: EducationProps) {
  return (
    <Section id="education" variant="light">
      <Container>
        <SectionHeading title="Education" />

        <div className={styles.grid}>
          {entries.map((entry) => (
            <EducationCard key={entry.id} education={entry} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
