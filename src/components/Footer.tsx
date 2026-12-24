import { Instagram, Mail, MessageCircle } from 'lucide-react';
import vandanLogo from '../assets/vandan-holidays.webp';
import { CONTACT_CONFIG } from '../config/contact';
import { NAV_ITEMS, type DestinationValue } from '../data/content';
import { buildWhatsAppUrl } from '../utils/planner';

interface FooterProps {
  onSelectDestination: (dest: DestinationValue) => void;
}

const FOOTER_DESTINATIONS: DestinationValue[] = [
  'Thailand',
  'Vietnam',
  'Gujarat',
  'Himachal Pradesh',
  'Kashmir Valley',
  'Kerala Backwaters',
  'Royal Rajasthan',
  'Goa Coast & Heritage',
];

export function Footer({ onSelectDestination }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__lead">
          <p className="display-heading site-footer__headline">
            Let’s keep the journey going
          </p>
        </div>

        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a href="#home" className="site-logo site-logo--footer">
              <img
                src={vandanLogo}
                alt="Vandan Holidays"
                width={373}
                height={218}
                className="site-logo__img"
                loading="lazy"
              />
            </a>
            <p className="site-footer__tagline">{CONTACT_CONFIG.tagline}</p>
            <p className="site-footer__location">{CONTACT_CONFIG.officeLocation}</p>
          </div>

          <div className="site-footer__destinations">
            <p className="site-footer__contact-label">Popular destinations</p>
            <div className="footer-dest-pills">
              {FOOTER_DESTINATIONS.map((name) => (
                <button
                  key={name}
                  type="button"
                  className="footer-dest-pill"
                  onClick={() => onSelectDestination(name)}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <nav className="site-footer__nav" aria-label="Footer">
            <p className="site-footer__contact-label">Explore</p>
            <ul className="site-footer__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="site-footer__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__contact">
            <p className="site-footer__contact-label">Sales &amp; enquiries</p>
            {CONTACT_CONFIG.salesPhones.map((phone) => (
              <a key={phone.id} href={phone.href} className="site-footer__phone">
                {phone.display}
              </a>
            ))}
            {CONTACT_CONFIG.verifiedSalesEmail && (
              <a
                href={`mailto:${CONTACT_CONFIG.verifiedSalesEmail}`}
                className="site-footer__whatsapp"
              >
                <Mail size={16} strokeWidth={2.1} aria-hidden="true" />
                <span>{CONTACT_CONFIG.verifiedSalesEmail}</span>
              </a>
            )}
            {CONTACT_CONFIG.whatsapp.enabled && (
              <a
                href={buildWhatsAppUrl(
                  CONTACT_CONFIG.whatsapp.numberDigits,
                  'Hello Vandan Holidays, I’d like to plan a holiday.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__whatsapp"
              >
                <MessageCircle size={16} strokeWidth={2.1} aria-hidden="true" />
                <span>WhatsApp enquiries</span>
              </a>
            )}
            <a
              href={CONTACT_CONFIG.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__whatsapp"
            >
              <Instagram size={16} strokeWidth={2.1} aria-hidden="true" />
              <span>{CONTACT_CONFIG.instagram.handle}</span>
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © {year} {CONTACT_CONFIG.brandName}.
          </p>
          <p className="site-footer__credit">
            Developed by{' '}
            <a
              href="https://prathamsrivastav.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__credit-link"
            >
              Pratham Srivastav
            </a>
            {' · '}
            <a
              href="https://craftyourstack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__credit-link"
            >
              CraftYourStack
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
