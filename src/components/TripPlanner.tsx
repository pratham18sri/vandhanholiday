import { useEffect, useState } from 'react';
import { ArrowRight, Calendar, CalendarDays, MapPin, Users } from 'lucide-react';
import {
  DESTINATION_GROUPS,
  type DestinationValue,
} from '../data/content';
import {
  getIndianTimeMonths,
  getTodayIndianIsoDate,
  monthLabelFromIsoDate,
  type PlannerState,
} from '../utils/planner';

interface TripPlannerProps {
  plannerState: PlannerState;
  onChangeDestination: (dest: DestinationValue) => void;
  onChangeMonth: (month: string) => void;
  onChangeDate: (isoDate: string, syncedMonth?: string) => void;
  onChangeTravellers: (count: number) => void;
  onPrepareEnquiry: () => void;
  destinationSelectRef: React.RefObject<HTMLSelectElement | null>;
}

export function TripPlanner({
  plannerState,
  onChangeDestination,
  onChangeMonth,
  onChangeDate,
  onChangeTravellers,
  onPrepareEnquiry,
  destinationSelectRef,
}: TripPlannerProps) {
  const months = getIndianTimeMonths();
  const minDate = getTodayIndianIsoDate();
  const [travellerInput, setTravellerInput] = useState(String(plannerState.travellers));
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setTravellerInput(String(plannerState.travellers));
  }, [plannerState.travellers]);

  const commitTravellers = (rawValue: string) => {
    const parsed = parseInt(rawValue, 10);
    if (Number.isNaN(parsed) || parsed < 1) {
      setValidationError('Please enter at least 1 traveller.');
      onChangeTravellers(1);
      setTravellerInput('1');
      return false;
    }
    setValidationError(null);
    onChangeTravellers(parsed);
    setTravellerInput(String(parsed));
    return true;
  };

  const handleStep = (delta: number) => {
    setValidationError(null);
    const next = Math.max(1, plannerState.travellers + delta);
    onChangeTravellers(next);
    setTravellerInput(String(next));
  };

  const handleDateChange = (isoDate: string) => {
    const derivedMonth = isoDate ? monthLabelFromIsoDate(isoDate) : null;
    if (derivedMonth && months.includes(derivedMonth)) {
      onChangeDate(isoDate, derivedMonth);
    } else {
      onChangeDate(isoDate);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(travellerInput, 10);
    if (Number.isNaN(parsed) || parsed < 1) {
      setValidationError('Please enter a whole number of 1 or more travellers.');
      return;
    }
    setValidationError(null);
    onChangeTravellers(parsed);
    onPrepareEnquiry();
  };

  return (
    <section id="plan" className="planner-section" aria-label="Quick trip planner">
      <div className="container">
        <form className="planner-panel" onSubmit={handleSubmit} noValidate>
          <div className="planner-fields">
            <div className="planner-field">
              <label htmlFor="planner-destination" className="planner-field__label">
                <span className="planner-field__icon" aria-hidden="true">
                  <MapPin size={14} strokeWidth={2.2} />
                </span>
                <span>Destination</span>
              </label>
              <select
                ref={destinationSelectRef}
                id="planner-destination"
                className="planner-field__select"
                value={plannerState.destination}
                onChange={(e) =>
                  onChangeDestination(e.target.value as DestinationValue)
                }
              >
                <option value="Help me choose">Help me choose</option>
                {DESTINATION_GROUPS.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div className="planner-divider" aria-hidden="true" />

            <div className="planner-field">
              <label htmlFor="planner-month" className="planner-field__label">
                <span className="planner-field__icon" aria-hidden="true">
                  <Calendar size={14} strokeWidth={2.2} />
                </span>
                <span>Travel month</span>
              </label>
              <select
                id="planner-month"
                className="planner-field__select"
                value={plannerState.travelMonth}
                onChange={(e) => onChangeMonth(e.target.value)}
              >
                <option value="Flexible">Flexible</option>
                {months.map((month) => (
                  <option key={month} value={month}>
                    {month}
                  </option>
                ))}
              </select>
            </div>

            <div className="planner-divider" aria-hidden="true" />

            <div className="planner-field">
              <label htmlFor="planner-date" className="planner-field__label">
                <span className="planner-field__icon" aria-hidden="true">
                  <CalendarDays size={14} strokeWidth={2.2} />
                </span>
                <span>Travel date (optional)</span>
              </label>
              <input
                id="planner-date"
                type="date"
                min={minDate}
                className="planner-field__date"
                value={plannerState.travelDate}
                onChange={(e) => handleDateChange(e.target.value)}
              />
            </div>

            <div className="planner-divider" aria-hidden="true" />

            <div className="planner-field planner-field--travellers">
              <label htmlFor="planner-travellers" className="planner-field__label">
                <span className="planner-field__icon" aria-hidden="true">
                  <Users size={14} strokeWidth={2.2} />
                </span>
                <span>Travellers</span>
              </label>
              <div className="stepper">
                <button
                  type="button"
                  className="stepper__btn"
                  aria-label="Decrease travellers"
                  onClick={() => handleStep(-1)}
                  disabled={plannerState.travellers <= 1}
                >
                  <span aria-hidden="true">−</span>
                </button>
                <input
                  id="planner-travellers"
                  type="number"
                  min={1}
                  step={1}
                  inputMode="numeric"
                  className="stepper__input"
                  value={travellerInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    setTravellerInput(val);
                    const n = parseInt(val, 10);
                    if (!Number.isNaN(n) && n >= 1 && String(n) === val.trim()) {
                      setValidationError(null);
                      onChangeTravellers(n);
                    }
                  }}
                  onBlur={() => commitTravellers(travellerInput)}
                />
                <button
                  type="button"
                  className="stepper__btn"
                  aria-label="Increase travellers"
                  onClick={() => handleStep(1)}
                >
                  <span aria-hidden="true">+</span>
                </button>
              </div>
            </div>
          </div>

          <div className="planner-submit-wrap">
            <button
              type="submit"
              className="btn-primary planner-submit interactive-action"
            >
              <span>Prepare enquiry</span>
              <span className="btn-icon-badge btn-icon-badge--light" aria-hidden="true">
                <span className="action-arrow">
                  <ArrowRight size={15} strokeWidth={2.3} />
                </span>
              </span>
            </button>
          </div>

          {validationError && (
            <p className="planner-error" role="alert">
              {validationError}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
