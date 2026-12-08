import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { SocialLinks, buildSocialLinks } from '../components/SocialLinks';
import type { Profile } from '../types/index';
import styles from './Hero.module.scss';

interface HeroProps {
  profile: Profile;
  onScrollToSection: (sectionId: string) => void;
}

export function Hero({ profile, onScrollToSection }: HeroProps) {
  const socialLinks = buildSocialLinks(profile);

  const handleExploreClick = () => {
    onScrollToSection('projects');
  };

  return (
    <Section id="hero" variant="light" className={styles.section}>
      <Container>
        <div className={styles.wrapper}>
          <div className={styles.content}>
            <div className={styles.intro}>
              <span className={styles.label}>HELLO, I'M</span>
              <h1 className={styles.name}>{profile.name}</h1>
              <h2 className={styles.headline}>{profile.headline}</h2>
            </div>

            <p className={styles.description}>{profile.introduction}</p>

            <div className={styles.actions}>
              <Button onClick={handleExploreClick} variant="primary" size="lg">
                Explore My Work
              </Button>
              {profile.resumePath && (
                <Button asLink href={profile.resumePath} variant="secondary" size="lg">
                  View Resume
                </Button>
              )}
            </div>

            {socialLinks.length > 0 && <SocialLinks links={socialLinks} variant="inline" />}
          </div>

          {profile.headshotPath && (
            <div className={styles.headshot}>
              <img
                src={profile.headshotPath}
                alt={`${profile.name} headshot`}
                loading="eager"
              />
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
