import styles from './Footer.module.scss';
import { Container } from './Container';

interface FooterProps {
  name: string;
  github?: string;
  linkedin?: string;
  email?: string;
}

export function Footer({ name, github, email, linkedin }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.content}>
          <div className={styles.left}>
            <p className={styles.name}>{name}</p>
            <p className={styles.copyright}>© {currentYear} Mike Brewer. All rights reserved.</p>
          </div>

          <div className={styles.links}>
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer" className={styles.link}>
                GitHub
              </a>
            )}
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className={styles.link}>
                LinkedIn
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className={styles.link}>
                Email
              </a>
            )}
          </div>
        </div>

        <button
          className={styles['back-to-top']}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          Back to Top
        </button>
      </Container>
    </footer>
  );
}
