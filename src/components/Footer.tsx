import { Instagram, Mail, MessageCircle } from 'lucide-react';
import vandanLogo from '../assets/vandan-holidays.webp';
import { CONTACT_CONFIG } from '../config/contact';
import {
  DESTINATIONS,
  ICONIC_ESCAPES,
  NAV_ITEMS,
  type DestinationCategory,
  type DestinationValue,
} from '../data/content';
import { buildWhatsAppUrl } from '../utils/planner';

interface FooterProps {
  onSelectFooterDestination: (
    dest: DestinationValue,
    category: DestinationCategory,
    anchorId: string
  ) => void;
}

export function Footer({ onSelectFooterDestination }: FooterProps) {
  const year = new Date().getFullYear();

  const internationalLinks = DESTINATIONS.filter(
    (d) => d.category === 'international'
  ).map((d) => ({
    label: d.name as DestinationValue,
    anchorId: `dest-${d.id}`,
    category: 'international' as const,
  }));

  const domesticLinks: {
    label: DestinationValue;
    anchorId: string;
    category: DestinationCategory;
  }[] = [
    ...DESTINATIONS.filter((d) => d.category === 'domestic').map((d) => ({
      label: d.name as DestinationValue,
      anchorId: `dest-${d.id}`,
      category: 'domestic' as const,
    })),
    ...ICONIC_ESCAPES.map((e) => ({
      label: e.plannerValue,
      anchorId: `dest-${e.id}`,
      category: 'domestic' as const,
    })),
  ];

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
            <p className="site-footer__owner">{CONTACT_CONFIG.ownerLine}</p>
          </div>

          <div className="site-footer__destinations-groups">
            <div className="site-footer__dest-col">
              <p className="site-footer__contact-label">International Holidays</p>
              <ul className="footer-dest-list">
                {internationalLinks.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      className="footer-dest-pill"
                      onClick={() =>
                        onSelectFooterDestination(
                          item.label,
                          item.category,
                          item.anchorId
                        )
                      }
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="site-footer__dest-col">
              <p className="site-footer__contact-label">Domestic Holidays</p>
              <ul className="footer-dest-list">
                {domesticLinks.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      className="footer-dest-pill"
                      onClick={() =>
                        onSelectFooterDestination(
                          item.label,
                          item.category,
                          item.anchorId
                        )
                      }
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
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
            <p className="site-footer__owner-contact">{CONTACT_CONFIG.ownerLine}</p>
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
