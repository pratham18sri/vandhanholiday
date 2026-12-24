import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/content';

export function Faqs() {
  return (
    <section id="faqs" className="faqs-section scroll-stage" aria-labelledby="faqs-heading">
      <div className="container faqs-container faqs-container--centered">
        <div className="faqs-header faqs-header--centered">
          <h2 id="faqs-heading" className="display-heading section-heading">
            Before <span className="heading-accent">you plan</span>
          </h2>
        </div>

        <div className="faqs-list">
          {FAQS.map((faq) => (
            <details key={faq.id} className="faq-item">
              <summary className="faq-item__summary">
                <span className="faq-item__question">{faq.question}</span>
                <span className="faq-item__icon" aria-hidden="true">
                  <ChevronDown size={20} strokeWidth={2} />
                </span>
              </summary>
              <div className="faq-item__answer">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
