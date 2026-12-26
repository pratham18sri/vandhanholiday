import { useEffect, useState } from 'react';
import { ArrowRight, Check, MessageSquarePlus, Star } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contact';
import { FEATURED_STORIES, type DestinationValue } from '../data/content';
import { buildWhatsAppUrl } from '../utils/planner';
import reviewSingapore from '../assets/photos/review-singapore.webp';
import heroKrabi from '../assets/photos/hero-krabi.webp';
import reviewVietnam from '../assets/photos/review-vietnam.webp';

const STORY_PHOTOS: Record<'singapore' | 'thailand' | 'vietnam', string> = {
  singapore: reviewSingapore,
  thailand: heroKrabi,
  vietnam: reviewVietnam,
};

interface GuestFeedbackEntry {
  id: string;
  name: string;
  city: string;
  destination: string;
  rating: number;
  quote: string;
}

const STORAGE_KEY = 'vandan_holidays_guest_feedbacks_v1';

interface ClientReviewsProps {
  onSelectDestination: (dest: DestinationValue) => void;
}

export function ClientReviews({ onSelectDestination }: ClientReviewsProps) {
  const [guestFeedbacks, setGuestFeedbacks] = useState<GuestFeedbackEntry[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [destination, setDestination] = useState('Thailand · Pattaya & Bangkok');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setGuestFeedbacks(parsed);
        }
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanQuote = quote.trim();
    if (!cleanName || !cleanQuote) return;

    const entry: GuestFeedbackEntry = {
      id: `guest-${Date.now()}`,
      name: cleanName,
      city: city.trim() || 'India',
      destination,
      rating: Math.min(5, Math.max(1, rating)),
      quote: cleanQuote,
    };

    const next = [entry, ...guestFeedbacks];
    setGuestFeedbacks(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage access restrictions
    }

    setName('');
    setCity('');
    setQuote('');
    setRating(5);
    setSubmittedNotice(true);
    setFormOpen(false);
  };

  return (
    <section
      id="reviews"
      className="reviews-section scroll-stage"
      aria-labelledby="reviews-heading"
    >
      <div className="container">
        <div className="reviews-header">
          <p className="reviews-eyebrow">CUSTOMER FEEDBACKS</p>
          <h2 id="reviews-heading" className="display-heading section-heading">
            What our <span className="heading-accent">travellers say</span>
          </h2>
          <p className="reviews-lead">
            Stories and trip feedback from guests who travelled to Singapore, Thailand and Vietnam with Vandan Holidays, Ahmedabad.
          </p>
        </div>

        <div className="reviews-grid">
          {FEATURED_STORIES.map((slot) => {
            const photoSrc = STORY_PHOTOS[slot.photoKey];
            const isApprovedReview =
              slot.publicationStatus === 'approved' && Boolean(slot.approvedQuote);

            return (
              <article
                key={slot.id}
                className={`story-card interactive-card${
                  slot.wideGroupSlot ? ' story-card--wide-group' : ''
                }`}
              >
                <div className="story-card__media">
                  <img
                    src={photoSrc}
                    alt={slot.photoAlt}
                    width={960}
                    height={640}
                    loading="lazy"
                  />
                </div>

                <div className="story-card__body">
                  <p className="story-card__destination">{slot.destinationHeading}</p>
                  <p className="story-card__route">{slot.route}</p>

                  {isApprovedReview ? (
                    <>
                      {typeof slot.rating === 'number' && slot.rating > 0 && (
                        <div
                          className="review-card__stars"
                          aria-label={`Rated ${slot.rating} out of 5`}
                        >
                          {Array.from({ length: slot.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              size={15}
                              strokeWidth={1.8}
                              fill="currentColor"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      )}
                      <blockquote className="review-card__quote">
                        “{slot.approvedQuote}”
                      </blockquote>
                      <div className="review-card__footer">
                        {slot.reviewerName && (
                          <p className="review-card__name">{slot.reviewerName}</p>
                        )}
                        {slot.reviewerOrigin && (
                          <p className="review-card__meta">{slot.reviewerOrigin}</p>
                        )}
                      </div>
                    </>
                  ) : (
                    <p className="story-card__summary">{slot.itinerarySummary}</p>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectDestination(slot.plannerValue)}
                    className="dest-action-link interactive-action"
                  >
                    <span>Plan a similar trip</span>
                    <span className="action-arrow" aria-hidden="true">
                      <ArrowRight size={16} strokeWidth={2.1} />
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* User-submitted feedbacks (persisted locally in browser + shareable on WhatsApp) */}
        {guestFeedbacks.length > 0 && (
          <div className="guest-feedbacks-grid" aria-label="Submitted traveller feedbacks">
            {guestFeedbacks.map((fb) => (
              <article key={fb.id} className="review-card">
                <div
                  className="review-card__stars"
                  aria-label={`Rated ${fb.rating} out of 5`}
                >
                  {Array.from({ length: fb.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={15}
                      strokeWidth={1.8}
                      fill="currentColor"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="review-card__quote">“{fb.quote}”</blockquote>
                <div className="review-card__footer">
                  <p className="review-card__name">{fb.name}</p>
                  <p className="review-card__meta">
                    {fb.city} · {fb.destination}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="feedback-cta-bar">
          <button
            type="button"
            className="btn-secondary interactive-action"
            aria-expanded={formOpen}
            onClick={() => {
              setFormOpen((prev) => !prev);
              setSubmittedNotice(false);
            }}
          >
            <MessageSquarePlus size={17} strokeWidth={2} aria-hidden="true" />
            <span>{formOpen ? 'Close feedback form' : 'Share your holiday feedback'}</span>
          </button>

          {submittedNotice && (
            <span className="feedback-saved-pill" role="status">
              <Check size={15} strokeWidth={2.4} aria-hidden="true" />
              <span>Thank you! Your feedback has been added above.</span>
            </span>
          )}
        </div>

        {formOpen && (
          <form className="feedback-form" onSubmit={handleSubmit}>
            <div className="feedback-form__grid">
              <div className="summary-field">
                <label htmlFor="fb-name" className="summary-field__label">
                  Your name
                </label>
                <input
                  id="fb-name"
                  type="text"
                  required
                  className="summary-field__input"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="summary-field">
                <label htmlFor="fb-city" className="summary-field__label">
                  City
                </label>
                <input
                  id="fb-city"
                  type="text"
                  className="summary-field__input"
                  placeholder="e.g. Ahmedabad"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>

              <div className="summary-field">
                <label htmlFor="fb-destination" className="summary-field__label">
                  Trip destination
                </label>
                <select
                  id="fb-destination"
                  className="summary-field__input"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                >
                  <option value="Singapore">Singapore</option>
                  <option value="Thailand · Pattaya & Bangkok">Thailand · Pattaya &amp; Bangkok</option>
                  <option value="Thailand · Phuket & Krabi">Thailand · Phuket &amp; Krabi</option>
                  <option value="Vietnam">Vietnam</option>
                  <option value="Dubai">Dubai</option>
                  <option value="Malaysia">Malaysia</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Domestic India">Domestic India</option>
                </select>
              </div>

              <div className="summary-field">
                <label htmlFor="fb-rating" className="summary-field__label">
                  Rating
                </label>
                <select
                  id="fb-rating"
                  className="summary-field__input"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                >
                  <option value={5}>5 Stars — Excellent</option>
                  <option value={4}>4 Stars — Very Good</option>
                  <option value={3}>3 Stars — Good</option>
                  <option value={2}>2 Stars — Fair</option>
                  <option value={1}>1 Star</option>
                </select>
              </div>

              <div className="summary-field summary-field--full">
                <label htmlFor="fb-quote" className="summary-field__label">
                  Your feedback
                </label>
                <textarea
                  id="fb-quote"
                  required
                  rows={3}
                  className="summary-card__textarea"
                  placeholder="Share what stood out from your trip with Vandan Holidays..."
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                />
              </div>
            </div>

            <div className="summary-card__actions">
              <button type="submit" className="btn-primary interactive-action">
                <span>Post feedback</span>
                <span className="btn-icon-badge btn-icon-badge--light" aria-hidden="true">
                  <span className="action-arrow">
                    <ArrowRight size={14} strokeWidth={2.3} />
                  </span>
                </span>
              </button>

              {CONTACT_CONFIG.whatsapp.enabled && quote.trim() && (
                <a
                  href={buildWhatsAppUrl(
                    CONTACT_CONFIG.whatsapp.numberDigits,
                    `Holiday Feedback from ${name.trim() || 'Guest'} (${destination}, ${rating}/5): ${quote.trim()}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary interactive-action"
                >
                  <span>Also send on WhatsApp</span>
                </a>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
