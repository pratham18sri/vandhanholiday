import { ArrowRight, Plane } from 'lucide-react';
import destThailand from '../assets/photos/dest-thailand.webp';
import destVietnam from '../assets/photos/dest-vietnam.webp';
import destDubai from '../assets/photos/dest-dubai.webp';
import destGujarat from '../assets/photos/dest-gujarat.webp';

interface JourneyCollageProps {
  onPlanClick: () => void;
}

export function JourneyCollage({ onPlanClick }: JourneyCollageProps) {
  return (
    <section className="collage-section" aria-labelledby="collage-heading">
      <div className="container">
        <div className="collage-stage">
          <div className="collage-print collage-print--tl" aria-hidden="true">
            <img
              src={destThailand}
              alt=""
              width={1200}
              height={850}
              loading="lazy"
            />
          </div>

          <div className="collage-print collage-print--tr" aria-hidden="true">
            <img
              src={destVietnam}
              alt=""
              width={1200}
              height={850}
              loading="lazy"
            />
          </div>

          <div className="collage-plane collage-plane--left" aria-hidden="true">
            <Plane size={28} strokeWidth={1.6} />
          </div>
          <div className="collage-plane collage-plane--right" aria-hidden="true">
            <Plane size={28} strokeWidth={1.6} />
          </div>

          <div className="collage-center">
            <h2 id="collage-heading" className="display-heading collage-title">
              Your Next Holiday <span className="heading-accent">Starts Here</span>
            </h2>
            <p className="collage-subtitle">
              Choose your destination, share your preferred month and talk directly with our Ahmedabad travel team.
            </p>
            <button
              type="button"
              onClick={onPlanClick}
              className="btn-primary interactive-action"
            >
              <span>Plan my trip</span>
              <span className="btn-icon-badge btn-icon-badge--light" aria-hidden="true">
                <span className="action-arrow">
                  <ArrowRight size={15} strokeWidth={2.3} />
                </span>
              </span>
            </button>
          </div>

          <div className="collage-print collage-print--bl" aria-hidden="true">
            <img
              src={destDubai}
              alt=""
              width={960}
              height={768}
              loading="lazy"
            />
          </div>

          <div className="collage-print collage-print--br" aria-hidden="true">
            <img
              src={destGujarat}
              alt=""
              width={1200}
              height={900}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
