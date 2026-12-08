import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { SkillGroupComponent } from '../components/SkillGroup';
import type { SkillGroup } from '../types/index';
import styles from './Skills.module.scss';

interface SkillsProps {
  skillGroups: SkillGroup[];
}

export function Skills({ skillGroups }: SkillsProps) {
  return (
    <Section id="skills" variant="light">
      <Container>
        <SectionHeading
          title="Skills & Expertise"
          subtitle="A combination of management experience, business knowledge, analytical capabilities, and technical expertise."
        />

        <div className={styles.grid}>
          {skillGroups.map((group) => (
            <SkillGroupComponent key={group.category} group={group} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
