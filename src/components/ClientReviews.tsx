import { ArrowRight, Star } from 'lucide-react';
import { FEATURED_STORIES, type DestinationValue } from '../data/content';
import destSingapore from '../assets/photos/dest-singapore.webp';
import heroKrabi from '../assets/photos/hero-krabi.webp';
import heroHoian from '../assets/photos/hero-hoian.webp';

const STORY_PHOTOS: Record<'singapore' | 'thailand' | 'vietnam', string> = {
  singapore: destSingapore,
  thailand: heroKrabi,
  vietnam: heroHoian,
};

interface ClientReviewsProps {
  onSelectDestination: (dest: DestinationValue) => void;
}

export function ClientReviews({ onSelectDestination }: ClientReviewsProps) {
  const allApproved = FEATURED_STORIES.every(
    (item) => item.publicationStatus === 'approved'
  );

  return (
    <section
      id="reviews"
      className="reviews-section scroll-stage"
      aria-labelledby="reviews-heading"
    >
      <div className="container">
        <div className="reviews-header">
          <p className="reviews-eyebrow">
            {allApproved ? 'CLIENT REVIEWS' : 'INTERNATIONAL JOURNEYS'}
          </p>
          <h2 id="reviews-heading" className="display-heading section-heading">
            {allApproved ? (
              <>
                What our <span className="heading-accent">travellers say</span>
              </>
            ) : (
              <>
                International <span className="heading-accent">journeys</span>
              </>
            )}
          </h2>
          <p className="reviews-lead">
            {allApproved
              ? 'Verified client stories from our Singapore, Thailand and Vietnam departures.'
              : 'Tailored routes across Singapore, Thailand (Pattaya, Bangkok, Phuket & Krabi) and Vietnam — curated from Ahmedabad.'}
          </p>
        </div>

        <div className="reviews-grid">
          {FEATURED_STORIES.map((slot) => {
            const isApprovedReview =
              slot.publicationStatus === 'approved' && Boolean(slot.approvedQuote);
            const photoSrc = STORY_PHOTOS[slot.photoKey];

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
                    <>
                      <p className="story-card__summary">{slot.itinerarySummary}</p>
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
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
