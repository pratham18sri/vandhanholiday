import { Star } from 'lucide-react';
import { CLIENT_REVIEWS } from '../data/content';

export function ClientReviews() {
  return (
    <section
      id="reviews"
      className="reviews-section scroll-stage"
      aria-labelledby="reviews-heading"
    >
      <div className="container">
        <div className="reviews-header">
          <p className="reviews-eyebrow">CLIENT REVIEWS</p>
          <h2 id="reviews-heading" className="display-heading section-heading">
            What our <span className="heading-accent">travellers say</span>
          </h2>
          <p className="reviews-lead">
            Stories from families and couples who planned their Thailand, Vietnam and Indian holidays with our Ahmedabad team.
          </p>
        </div>

        <div className="reviews-grid">
          {CLIENT_REVIEWS.map((review) => (
            <article key={review.id} className="review-card">
              <div className="review-card__stars" aria-label="Rated 5 out of 5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    size={16}
                    strokeWidth={1.8}
                    fill="currentColor"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="review-card__quote">
                “{review.quote}”
              </blockquote>
              <div className="review-card__footer">
                <p className="review-card__name">{review.name}</p>
                <p className="review-card__meta">
                  {review.origin} · {review.trip}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
