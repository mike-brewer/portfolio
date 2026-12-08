import { Briefcase, TrendingUp, PieChart, Code } from 'lucide-react';
import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import styles from './About.module.scss';

const focusAreas = [
  {
    icon: <Briefcase size={24} />,
    title: 'Leadership',
    description:
      'Developing people, coordinating teams, and aligning individual performance with organizational objectives.',
  },
  {
    icon: <TrendingUp size={24} />,
    title: 'Business',
    description:
      'Understanding requirements, developing strategies, and improving operational processes.',
  },
  {
    icon: <PieChart size={24} />,
    title: 'Analytics',
    description:
      'Leveraging data to investigate problems, evaluate performance, and support informed decisions.',
  },
  {
    icon: <Code size={24} />,
    title: 'Technology',
    description:
      'Designing software, automating workflows, and developing practical technical solutions.',
  },
];

export function About() {
  return (
    <Section id="about" variant="light">
      <Container>
        <SectionHeading
          title="About Me"
          subtitle="A multidisciplinary approach to leadership, business, and technology."
        />

        <div className={styles.wrapper}>
          <div className={styles.intro}>
            <p className={styles.paragraph}>
              My professional background sits at the intersection of leadership, business, and
              technology.
            </p>
            <p className={styles.paragraph}>
              With a Master of Business Administration and a Bachelor of Science in Computer
              Science, I bring a multidisciplinary perspective to solving problems, managing
              programs, and developing practical solutions.
            </p>
            <p className={styles.paragraph}>
              My career has spanned executive search, technical account analytics, and collegiate
              athletics leadership. Through these experiences, I have developed expertise in
              strategic planning, program operations, stakeholder management, data analysis, and
              process improvement.
            </p>
            <p className={styles.paragraph}>
              Outside of my professional work, I enjoy designing and developing software, building
              reusable systems, and exploring new technologies through independent and open-source
              projects.
            </p>
            <p className={styles.paragraph}>
              I am particularly interested in opportunities that combine organizational leadership,
              analytical thinking, and technology to deliver meaningful results.
            </p>
          </div>

          <div className={styles.focusAreas}>
            {focusAreas.map((area) => (
              <div key={area.title} className={styles.focusArea}>
                <div className={styles.icon}>{area.icon}</div>
                <h3 className={styles.focusTitle}>{area.title}</h3>
                <p className={styles.focusDescription}>{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
