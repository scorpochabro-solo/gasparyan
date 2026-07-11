import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import siteContent from '../content/site-content';

type HeaderProps = {
  onOpenBooking: () => void;
};

type BrandProps = {
  onClick?: () => void;
};

function Brand({ onClick }: BrandProps) {
  return (
    <a className="brand" href="#top" aria-label="На главную" onClick={onClick}>
      <span className="brand-mark" aria-hidden="true">
        <span>D</span>
        <span>G</span>
      </span>
      <span className="brand-copy">
        <span className="brand-name">{siteContent.doctor.shortName}</span>
        <span className="brand-role">Онколог-дерматолог · хирург</span>
      </span>
    </a>
  );
}

export function Header({ onOpenBooking }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      document.body.classList.remove('menu-open');
      return undefined;
    }

    document.body.classList.add('menu-open');
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        return;
      }

      if (event.key !== 'Tab' || !menuRef.current) {
        return;
      }

      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      ).filter((element) => element.getClientRects().length > 0);

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('menu-open');
      document.removeEventListener('keydown', handleKeyDown);
      menuButtonRef.current?.focus();
    };
  }, [isMenuOpen]);

  const handleBookingClick = () => {
    setIsMenuOpen(false);
    onOpenBooking();
  };

  return (
    <>
      <header className={`site-header${isScrolled ? ' site-header--scrolled' : ''}`}>
        <div className="site-container header-inner">
          <Brand />

          <nav className="desktop-nav" aria-label="Основная навигация">
            {siteContent.nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <button className="button button--primary header-cta" type="button" onClick={onOpenBooking}>
            <span>Записаться</span>
            <ArrowRight aria-hidden="true" />
          </button>

          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-label="Открыть меню"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </header>

      {isMenuOpen ? (
        <div
          className="mobile-nav-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setIsMenuOpen(false);
          }}
        >
          <aside
            ref={menuRef}
            className="mobile-nav"
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Мобильное меню"
          >
            <div className="mobile-nav__top">
              <Brand onClick={() => setIsMenuOpen(false)} />
              <button
                ref={closeButtonRef}
                className="mobile-nav__close"
                type="button"
                aria-label="Закрыть меню"
                onClick={() => setIsMenuOpen(false)}
              >
                <X aria-hidden="true" />
              </button>
            </div>

            <nav className="mobile-nav__links" aria-label="Мобильная навигация">
              {siteContent.nav.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)}>
                  <span>{item.label}</span>
                  <ArrowRight aria-hidden="true" />
                </a>
              ))}
            </nav>

            <button className="button button--primary" type="button" onClick={handleBookingClick}>
              <span>Записаться на консультацию</span>
              <ArrowRight aria-hidden="true" />
            </button>
            <div className="mobile-nav__footer">
              <strong>Приём в Нижнем Новгороде</strong>
              <span>Тактика определяется после очного осмотра</span>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
