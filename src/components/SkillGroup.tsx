import type { SkillGroup } from '../types/index';
import styles from './SkillGroup.module.scss';

interface SkillGroupProps {
  group: SkillGroup;
}

export function SkillGroupComponent({ group }: SkillGroupProps) {
  return (
    <div className={styles.group}>
      <h3 className={styles.title}>{group.category}</h3>
      <ul className={styles.list}>
        {group.skills.map((skill) => (
          <li key={skill} className={styles.item}>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
