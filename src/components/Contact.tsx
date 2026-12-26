import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Edit3,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  ShieldAlert,
  X,
} from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contact';
import {
  DESTINATION_GROUPS,
  TOUR_TYPES,
  type DestinationValue,
  type SightseeingItem,
  type TourTypeLabel,
} from '../data/content';
import {
  buildWhatsAppUrl,
  getIndianTimeMonths,
  getTodayIndianIsoDate,
  monthLabelFromIsoDate,
  type PlannerState,
} from '../utils/planner';

interface ContactProps {
  plannerState: PlannerState;
  selectedSightseeings: SightseeingItem[];
  isEnquiryPrepared: boolean;
  preparedText: string;
  onChangeDestination: (dest: DestinationValue) => void;
  onChangeMonth: (month: string) => void;
  onChangeDate: (isoDate: string, syncedMonth?: string) => void;
  onChangeTravellers: (count: number) => void;
  onChangeTourType: (tourType: TourTypeLabel) => void;
  onChangeTravellerName: (name: string) => void;
  onRemoveSightseeing: (id: string) => void;
  onClearHotelStay: () => void;
  onUpdatePreparedText: (text: string) => void;
  onEditTrip: () => void;
  contactHeadingRef: React.RefObject<HTMLHeadingElement | null>;
}

export function Contact({
  plannerState,
  selectedSightseeings,
  isEnquiryPrepared,
  preparedText,
  onChangeDestination,
  onChangeMonth,
  onChangeDate,
  onChangeTravellers,
  onChangeTourType,
  onChangeTravellerName,
  onRemoveSightseeing,
  onClearHotelStay,
  onUpdatePreparedText,
  onEditTrip,
  contactHeadingRef,
}: ContactProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const months = getIndianTimeMonths();
  const minDate = getTodayIndianIsoDate();

  useEffect(() => {
    setCopyStatus('idle');
  }, [preparedText, isEnquiryPrepared]);

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(preparedText);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('fallback');
      textareaRef.current?.focus();
      textareaRef.current?.select();
    }
  };

  const handleDateChange = (isoDate: string) => {
    const derivedMonth = isoDate ? monthLabelFromIsoDate(isoDate) : null;
    if (derivedMonth && months.includes(derivedMonth)) {
      onChangeDate(isoDate, derivedMonth);
    } else {
      onChangeDate(isoDate);
    }
  };

  const verifiedEmail = CONTACT_CONFIG.verifiedSalesEmail;
  const emailSubject = encodeURIComponent('Holiday Enquiry — Vandan Holidays');
  const emailBody = encodeURIComponent(preparedText);

  const defaultWhatsAppMessage =
    'Hello Vandan Holidays, I’d like to enquire about planning a holiday.';
  const whatsappPreparedUrl = buildWhatsAppUrl(
    CONTACT_CONFIG.whatsapp.numberDigits,
    preparedText || defaultWhatsAppMessage
  );
  const whatsappGeneralUrl = buildWhatsAppUrl(
    CONTACT_CONFIG.whatsapp.numberDigits,
    defaultWhatsAppMessage
  );

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-header contact-header--centered">
          <h2
            id="contact-heading"
            ref={contactHeadingRef}
            tabIndex={-1}
            className="display-heading section-heading"
          >
            Let’s plan <span className="heading-accent">your holiday</span>
          </h2>
          <p className="contact-lead">
            Fill in your trip details below to prepare a WhatsApp or email draft, or call our Ahmedabad sales team directly to check itineraries and availability.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-details">
            <div className="contact-block">
              <p className="contact-block__eyebrow">{CONTACT_CONFIG.brandName}</p>
              <p className="contact-block__value">{CONTACT_CONFIG.officeLocation}</p>
              <div className="contact-owner">
                <p className="contact-owner__name">{CONTACT_CONFIG.ownerName}</p>
                <p className="contact-owner__role">{CONTACT_CONFIG.ownerRole}</p>
              </div>
            </div>

            <div className="contact-block">
              <p className="contact-block__eyebrow">Indian sales lines</p>
              <ul className="sales-list">
                {CONTACT_CONFIG.salesPhones.map((phone) => (
                  <li key={phone.id} className="sales-list__item">
                    <span className="sales-list__label">{phone.label}</span>
                    <a
                      href={phone.href}
                      className="sales-list__link interactive-action"
                    >
                      <Phone size={18} strokeWidth={2} aria-hidden="true" />
                      <span>{phone.display}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {CONTACT_CONFIG.whatsapp.enabled && (
              <div className="contact-block">
                <p className="contact-block__eyebrow">Direct WhatsApp enquiry</p>
                <a
                  href={whatsappGeneralUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp interactive-action"
                >
                  <MessageCircle size={18} strokeWidth={2.1} aria-hidden="true" />
                  <span>Chat on WhatsApp ({CONTACT_CONFIG.whatsapp.display})</span>
                  <span className="action-arrow" aria-hidden="true">
                    <ArrowUpRight size={16} strokeWidth={2.1} />
                  </span>
                </a>
              </div>
            )}

            {verifiedEmail && (
              <div className="contact-block">
                <p className="contact-block__eyebrow">Email us</p>
                <a
                  href={`mailto:${verifiedEmail}`}
                  className="sales-list__link interactive-action"
                >
                  <Mail size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{verifiedEmail}</span>
                </a>
              </div>
            )}

            <div className="contact-block">
              <p className="contact-block__eyebrow">Instagram</p>
              <a
                href={CONTACT_CONFIG.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="sales-list__link interactive-action"
              >
                <Instagram size={18} strokeWidth={2} aria-hidden="true" />
                <span>{CONTACT_CONFIG.instagram.handle}</span>
              </a>
            </div>

            <div className="emergency-box" role="region" aria-label="Thailand traveller assistance">
              <div className="emergency-box__header">
                <ShieldAlert size={18} strokeWidth={2} aria-hidden="true" />
                <span className="emergency-box__title">
                  {CONTACT_CONFIG.thailandEmergency.label}
                </span>
              </div>
              <a
                href={CONTACT_CONFIG.thailandEmergency.href}
                className="emergency-box__number"
              >
                {CONTACT_CONFIG.thailandEmergency.display}
              </a>
              <p className="emergency-box__note">
                {CONTACT_CONFIG.thailandEmergency.note}
              </p>
            </div>
          </div>

          <div className="contact-summary-column">
            <div className="summary-card" aria-live="polite">
              <div className="summary-card__top">
                <h3 className="summary-card__heading">
                  {isEnquiryPrepared ? 'Your prepared trip enquiry' : 'Prepare your holiday enquiry'}
                </h3>
                <button
                  type="button"
                  onClick={onEditTrip}
                  className="summary-edit-btn"
                >
                  <Edit3 size={15} strokeWidth={2} aria-hidden="true" />
                  <span>Edit trip</span>
                </button>
              </div>

              <div className="summary-form-grid">
                <div className="summary-field">
                  <label htmlFor="enquiry-traveller-name" className="summary-field__label">
                    Your name
                  </label>
                  <input
                    id="enquiry-traveller-name"
                    type="text"
                    className="summary-field__input"
                    placeholder="Enter your name"
                    value={plannerState.travellerName ?? ''}
                    onChange={(e) => onChangeTravellerName(e.target.value)}
                  />
                </div>

                <div className="summary-field">
                  <label htmlFor="enquiry-tour-type" className="summary-field__label">
                    Travel style
                  </label>
                  <select
                    id="enquiry-tour-type"
                    className="summary-field__input"
                    value={plannerState.tourType}
                    onChange={(e) => onChangeTourType(e.target.value as TourTypeLabel)}
                  >
                    {TOUR_TYPES.map((t) => (
                      <option key={t.id} value={t.title}>
                        {t.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="summary-field">
                  <label htmlFor="enquiry-destination" className="summary-field__label">
                    Destination
                  </label>
                  <select
                    id="enquiry-destination"
                    className="summary-field__input"
                    value={plannerState.destination}
                    onChange={(e) =>
                      onChangeDestination(e.target.value as DestinationValue)
                    }
                  >
                    <option value="Help me choose">Help me choose</option>
                    {DESTINATION_GROUPS.map((group) => (
                      <optgroup key={group.label} label={group.label}>
                        {group.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <div className="summary-field">
                  <label htmlFor="enquiry-month" className="summary-field__label">
                    Travel month
                  </label>
                  <select
                    id="enquiry-month"
                    className="summary-field__input"
                    value={plannerState.travelMonth}
                    onChange={(e) => onChangeMonth(e.target.value)}
                  >
                    <option value="Flexible">Flexible</option>
                    {months.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="summary-field">
                  <label htmlFor="enquiry-date" className="summary-field__label">
                    Travel date (optional)
                  </label>
                  <input
                    id="enquiry-date"
                    type="date"
                    min={minDate}
                    className="summary-field__input"
                    value={plannerState.travelDate}
                    onChange={(e) => handleDateChange(e.target.value)}
                  />
                </div>

                <div className="summary-field">
                  <label htmlFor="enquiry-travellers" className="summary-field__label">
                    Travellers
                  </label>
                  <input
                    id="enquiry-travellers"
                    type="number"
                    min={1}
                    step={1}
                    inputMode="numeric"
                    className="summary-field__input"
                    value={plannerState.travellers}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (!Number.isNaN(val) && val >= 1) {
                        onChangeTravellers(val);
                      }
                    }}
                  />
                </div>
              </div>

              {(selectedSightseeings.length > 0 || plannerState.hotelStay) && (
                <div className="summary-selections">
                  <p className="summary-field__label">Selected experiences &amp; stays</p>
                  <div className="summary-selections__chips">
                    {selectedSightseeings.map((item) => (
                      <span key={item.id} className="selected-sight-chip">
                        <span>{item.displayTitle}</span>
                        <button
                          type="button"
                          className="selected-sight-chip__remove"
                          aria-label={`Remove ${item.displayTitle}`}
                          onClick={() => onRemoveSightseeing(item.id)}
                        >
                          <X size={13} strokeWidth={2.4} />
                        </button>
                      </span>
                    ))}
                    {plannerState.hotelStay && (
                      <span className="selected-sight-chip selected-sight-chip--hotel">
                        <span>{plannerState.hotelStay}</span>
                        <button
                          type="button"
                          className="selected-sight-chip__remove"
                          aria-label={`Remove ${plannerState.hotelStay}`}
                          onClick={onClearHotelStay}
                        >
                          <X size={13} strokeWidth={2.4} />
                        </button>
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="summary-field">
                <label htmlFor="prepared-summary-text" className="summary-field__label">
                  Enquiry message
                </label>
                <textarea
                  ref={textareaRef}
                  id="prepared-summary-text"
                  className="summary-card__textarea"
                  rows={4}
                  value={preparedText}
                  onChange={(e) => onUpdatePreparedText(e.target.value)}
                />
              </div>

              <p className="summary-card__hint">
                Review your message above and send via WhatsApp or email, or copy it when calling our sales team.
              </p>

              <div className="summary-card__actions">
                {CONTACT_CONFIG.whatsapp.enabled && (
                  <a
                    href={whatsappPreparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary interactive-action"
                  >
                    <MessageCircle size={17} strokeWidth={2.1} aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                    <span className="btn-icon-badge btn-icon-badge--light" aria-hidden="true">
                      <span className="action-arrow">
                        <ArrowRight size={14} strokeWidth={2.3} />
                      </span>
                    </span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn-secondary interactive-action"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check size={17} strokeWidth={2.2} aria-hidden="true" />
                      <span>Copied trip details</span>
                    </>
                  ) : (
                    <>
                      <Copy size={17} strokeWidth={2} aria-hidden="true" />
                      <span>Copy trip details</span>
                    </>
                  )}
                </button>

                {verifiedEmail && (
                  <a
                    href={`mailto:${verifiedEmail}?subject=${emailSubject}&body=${emailBody}`}
                    className="btn-secondary interactive-action"
                  >
                    <span>Open email draft</span>
                    <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                  </a>
                )}
              </div>

              {copyStatus === 'fallback' && (
                <p className="summary-card__fallback" role="status">
                  Automatic clipboard access is unavailable here. Your summary is selected above — press Ctrl+C (or Cmd+C) to copy it.
                </p>
              )}

              <div className="summary-card__dial">
                <span className="summary-card__dial-label">Call sales directly:</span>
                <div className="summary-card__dial-links">
                  {CONTACT_CONFIG.salesPhones.map((phone) => (
                    <a key={phone.id} href={phone.href} className="summary-dial-link">
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
