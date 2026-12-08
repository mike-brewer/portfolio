import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Container } from './Container';
import { Button } from './Button';
import type { NavigationItem } from '../types/index';
import { useActiveSection } from '../hooks/useActiveSection';
import styles from './Navbar.module.scss';

interface NavbarProps {
  name: string;
  navigationItems: NavigationItem[];
  resumePath?: string;
  onScrollToSection: (sectionId: string) => void;
}

export function Navbar({ name, navigationItems, resumePath, onScrollToSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeSection = useActiveSection(navigationItems.map((item) => item.href.substring(1)));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const sectionId = href.substring(1);
    onScrollToSection(sectionId);
  };

  const handleNameClick = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles['navbar--scrolled'] : ''}`}>
      <Container className={styles.container}>
        <button
          className={styles.logo}
          onClick={handleNameClick}
          aria-label="Go to top"
        >
          {name}
        </button>

        <button
          className={styles['menu-button']}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`${styles.nav} ${isOpen ? styles['nav--open'] : ''}`}>
          <div className={styles['nav-items']}>
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`${styles['nav-item']} ${
                  activeSection === item.href.substring(1) ? styles['nav-item--active'] : ''
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          {resumePath && (
            <Button
              asLink
              href={resumePath}
              variant="primary"
              size="sm"
              className={styles['resume-button']}
            >
              Resume
            </Button>
          )}
        </div>
      </Container>
    </nav>
  );
}
