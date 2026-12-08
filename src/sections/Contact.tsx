import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { SocialLinks, buildSocialLinks } from '../components/SocialLinks';
import type { Profile } from '../types/index';
import styles from './Contact.module.scss';

interface ContactProps {
  profile: Profile;
}

export function Contact({ profile }: ContactProps) {
  const socialLinks = buildSocialLinks(profile);

  return (
    <Section id="contact" variant="dark">
      <Container>
        <div className={styles.wrapper}>
          <div className={styles.content}>
            <h2 className={styles.title}>Let's Connect</h2>
            <p className={styles.description}>
              I'm always interested in connecting with professionals and exploring opportunities at
              the intersection of leadership, business, and technology.
            </p>
          </div>

          {socialLinks.length > 0 && (
            <div className={styles.links}>
              <SocialLinks links={socialLinks} variant="inline" />
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
