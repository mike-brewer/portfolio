import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { PackageCard } from '../components/PackageCard';
import type { Package } from '../data/packages';
import styles from './Packages.module.scss';

interface PackagesProps {
  packages: Package[];
}

export function Packages({ packages }: PackagesProps) {
  return (
    <Section id="packages" variant="light">
      <Container>
        <SectionHeading
          title="Published Software Libraries"
          subtitle="Independently developed software libraries distributed through public package registries, with dedicated source repositories and interactive demonstrations."
        />

        <div className={styles.packages}>
          {packages.map((pkg) => (
            <div key={pkg.id} className={styles.packageCard}>
              <PackageCard pkg={pkg} />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
