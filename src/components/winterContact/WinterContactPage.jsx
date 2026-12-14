import { useState } from 'react'
import Snowfall from 'react-snowfall'
import { formatReadableDate } from '../../utils/formatDate'
import './WinterContactPage.css'

const ARC_FOCUS_OPTIONS = [
  'Strength & Conditioning',
  '5 AM Discipline',
  'Deep Work Sprint',
  'Cold Exposure',
  'Weekend Trail',
]

const SESSION_WINDOWS = [
  '5:30 AM Dawn',
  'Midday Lift',
  'Evening Run',
  'Late Coffee',
]

const INITIAL_FORM = {
  name: '',
  email: '',
  date: '',
  sessionWindow: SESSION_WINDOWS[0],
  focus: ARC_FOCUS_OPTIONS[0],
  note: '',
}

const SNOWFALL_STYLE = {
  position: 'fixed',
  width: '100vw',
  height: '100vh',
  pointerEvents: 'none',
  zIndex: 10,
}

export default function WinterContactPage() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim()) {
      setError('Please enter your name and email so your buddy can reply.')
      return
    }
    setSubmitted({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      note: form.note.trim(),
    })
  }

  function handleReset() {
    setSubmitted(null)
    setError('')
  }

  return (
    <main className="winter-page">
      <Snowfall
        snowflakeCount={120}
        color="#e1edf8"
        wind={[-0.3, 0.8]}
        speed={[0.6, 1.8]}
        radius={[1, 3.2]}
        style={SNOWFALL_STYLE}
      />

      <section
        className="winter-shell"
        aria-label="Winter arc buddy check-in and contact"
      >
        <aside className="winter-aside">
          <div>
            <p className="winter-eyebrow">Winter Arc · Buddy Check-In</p>
            <h1 className="winter-title">
              Winter is coming.
              <em>Lock in the season.</em>
            </h1>
            <p className="winter-lead">
              Cold mornings, quiet focus, and steady reps. Pick a check-in day,
              choose the pillar you want to push this week, and send a note
              before the frost settles.
            </p>

            <div className="winter-divider" aria-hidden="true">
              <svg
                className="winter-flake-mark"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="2.5" x2="12" y2="21.5" />
                <line x1="3.8" y1="7.25" x2="20.2" y2="16.75" />
                <line x1="20.2" y1="7.25" x2="3.8" y2="16.75" />
                <polyline points="9.5 5 12 7.5 14.5 5" />
                <polyline points="9.5 19 12 16.5 14.5 19" />
              </svg>
            </div>

            <ul className="winter-details">
              <li className="winter-detail-row">
                <span className="winter-detail-label">Season Window</span>
                <span className="winter-detail-value">
                  December – February · Dawn &amp; Late Evenings
                </span>
              </li>
              <li className="winter-detail-row">
                <span className="winter-detail-label">Base Camp</span>
                <span className="winter-detail-value">
                  North Barbell Club or Corner Roasters
                </span>
              </li>
              <li className="winter-detail-row">
                <span className="winter-detail-label">Buddy Email</span>
                <a
                  className="winter-detail-value winter-detail-link"
                  href="mailto:buddy@winterarc.club"
                >
                  buddy@winterarc.club
                </a>
              </li>
              <li className="winter-detail-row">
                <span className="winter-detail-label">Direct Signal</span>
                <a
                  className="winter-detail-value winter-detail-link"
                  href="tel:+15558904120"
                >
                  +1 (555) 890-4120
                </a>
              </li>
            </ul>
          </div>

          <p className="winter-aside-foot">
            &ldquo;The cold reveals who stays steady.&rdquo;
          </p>
        </aside>

        <div className="winter-form-panel">
          {submitted ? (
            <div
              className="winter-confirmation"
              role="status"
              aria-live="polite"
            >
              <p className="winter-eyebrow">Check-In Logged</p>
              <h2 className="winter-confirmation-title">
                See you out there, {submitted.name}.
              </h2>
              <p className="winter-confirmation-text">
                Your winter arc note is set. I&apos;ll reach back at{' '}
                {submitted.email} to confirm the session.
              </p>

              <div className="winter-summary">
                <div className="winter-summary-item">
                  <span>Check-In Date</span>
                  <span>{formatReadableDate(submitted.date)}</span>
                </div>
                <div className="winter-summary-item">
                  <span>Session Window</span>
                  <span>{submitted.sessionWindow}</span>
                </div>
                <div className="winter-summary-item">
                  <span>Arc Focus</span>
                  <span>{submitted.focus}</span>
                </div>
                {submitted.note && (
                  <p className="winter-summary-note">
                    &ldquo;{submitted.note}&rdquo;
                  </p>
                )}
              </div>

              <button
                type="button"
                className="winter-reset"
                onClick={handleReset}
              >
                Edit or Send Another Note
              </button>
            </div>
          ) : (
            <>
              <h2 className="winter-form-heading">Buddy Check-In</h2>
              <p className="winter-form-sub">
                Drop your target day, session window, and weekly pact.
              </p>

              <form className="winter-form" onSubmit={handleSubmit} noValidate>
                <div className="winter-row">
                  <div className="winter-field">
                    <label className="winter-label" htmlFor="winter-name">
                      Your Name
                    </label>
                    <input
                      id="winter-name"
                      name="name"
                      type="text"
                      className="winter-input"
                      placeholder="Jon"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="winter-field">
                    <label className="winter-label" htmlFor="winter-email">
                      Email Address
                    </label>
                    <input
                      id="winter-email"
                      name="email"
                      type="email"
                      className="winter-input"
                      placeholder="jon@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="winter-row">
                  <div className="winter-field">
                    <label className="winter-label" htmlFor="winter-date">
                      Check-In Date
                    </label>
                    <input
                      id="winter-date"
                      name="date"
                      type="date"
                      className="winter-input"
                      value={form.date}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="winter-field">
                    <label className="winter-label" htmlFor="winter-window">
                      Session Window
                    </label>
                    <select
                      id="winter-window"
                      name="sessionWindow"
                      className="winter-select"
                      value={form.sessionWindow}
                      onChange={handleChange}
                    >
                      {SESSION_WINDOWS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="winter-field">
                  <span className="winter-label" id="winter-focus-label">
                    Winter Arc Focus
                  </span>
                  <div
                    className="winter-chips"
                    role="radiogroup"
                    aria-labelledby="winter-focus-label"
                  >
                    {ARC_FOCUS_OPTIONS.map((focus) => {
                      const active = form.focus === focus
                      return (
                        <button
                          key={focus}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          className={`winter-chip${active ? ' is-active' : ''}`}
                          onClick={() =>
                            setForm((prev) => ({ ...prev, focus }))
                          }
                        >
                          {focus}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="winter-field">
                  <label className="winter-label" htmlFor="winter-note">
                    Note for Your Buddy
                  </label>
                  <textarea
                    id="winter-note"
                    name="note"
                    className="winter-textarea"
                    placeholder="Share your weekly goal, training split, or where we should meet for coffee..."
                    value={form.note}
                    onChange={handleChange}
                  />
                </div>

                {error && (
                  <p className="winter-error" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="winter-submit">
                  Send Winter Note
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  )
}
