import { ArrowUpRight } from 'lucide-react';
import siteContent from '../content/site-content';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand" href="#top" aria-label="Вернуться к началу страницы">
              <span className="brand-mark" aria-hidden="true">
                <span>D</span>
                <span>G</span>
              </span>
              <span className="brand-copy">
                <span className="brand-name">Давид Гаспарян</span>
                <span className="brand-role">Онколог · онколог-дерматолог · хирург</span>
              </span>
            </a>
          </div>

          <nav className="footer-nav" aria-label="Навигация в подвале">
            {siteContent.nav.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="footer-social" aria-label="Официальные страницы">
            {siteContent.contacts.socials.map((social) => (
              <a
                href={social.href}
                key={social.id}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.ariaLabel}
              >
                {social.label}
                <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom" id="privacy-notice">
          <p>
            {siteContent.medicalDisclaimer} Сайт не отправляет и не сохраняет данные формы:
            после проверки полей пользователь переходит в выбранный официальный канал записи.
          </p>
          <span>Данные формы не сохраняются</span>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Давид Суренович Гаспарян. {siteContent.contacts.socialNotice}
          </p>
        </div>
      </div>
    </footer>
  );
}
