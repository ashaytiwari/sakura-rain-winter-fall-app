import { useState } from 'react'
import { SakuraRain } from 'sakura-rain/react'
import { formatReadableDate } from '../../utils/formatDate'
import './SakuraRainContactPage.css'

const DATE_IDEAS = [
  'Sakura Walk',
  'Coffee & Pastry',
  'Picnic Blanket',
  'Candlelit Dinner',
  'Evening Stargazing',
]

const TIME_SLOTS = [
  'Morning Coffee',
  'Afternoon Stroll',
  'Golden Hour',
  'Evening Dinner',
]

const INITIAL_FORM = {
  name: '',
  email: '',
  date: '',
  timeSlot: TIME_SLOTS[2],
  idea: DATE_IDEAS[0],
  note: '',
}

export default function SakuraRainContactPage() {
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
      setError('Please add your name and email so I know who to write back to.')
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
    <main className="sakura-page">
      <SakuraRain count={100} wind={0.25} />

      <section className="sakura-shell" aria-label="Love date invitation and contact">
        <aside className="sakura-aside">
          <div>
            <p className="sakura-eyebrow">Love Date &amp; Contact</p>
            <h1 className="sakura-title">
              A quiet date, <em>under falling blossoms.</em>
            </h1>
            <p className="sakura-lead">
              Pick a day that feels unhurried, choose the kind of evening you would
              enjoy most, and leave a short note. Everything else can wait.
            </p>

            <div className="sakura-divider" aria-hidden="true">
              <svg
                className="sakura-blossom-mark"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 12c-1.8-2.6-2-6.2 0-8.5 2 2.3 1.8 5.9 0 8.5Z" />
                <path d="M12 12c2.8-1 6.2-.1 7.8 2.4-2.8 1.2-6 .4-7.8-2.4Z" />
                <path d="M12 12c2 2.5 2.1 6.1.1 8.5-2-2.4-2.1-6-.1-8.5Z" />
                <path d="M12 12c-2.8 1-6.2.1-7.8-2.4 2.8-1.2 6-.4 7.8 2.4Z" />
                <path d="M12 12c-2.6-1.8-5.1-4.3-4.9-7.3 2.7 1.3 4.4 4.1 4.9 7.3Z" />
              </svg>
            </div>

            <ul className="sakura-details">
              <li className="sakura-detail-row">
                <span className="sakura-detail-label">Best Moments</span>
                <span className="sakura-detail-value">
                  Late afternoons &amp; unhurried weekends
                </span>
              </li>
              <li className="sakura-detail-row">
                <span className="sakura-detail-label">Meeting Place</span>
                <span className="sakura-detail-value">
                  Botanical Garden Gate or your favorite café
                </span>
              </li>
              <li className="sakura-detail-row">
                <span className="sakura-detail-label">Direct Email</span>
                <a
                  className="sakura-detail-value sakura-detail-link"
                  href="mailto:hello@sakuralove.date"
                >
                  hello@sakuralove.date
                </a>
              </li>
              <li className="sakura-detail-row">
                <span className="sakura-detail-label">Text or Call</span>
                <a
                  className="sakura-detail-value sakura-detail-link"
                  href="tel:+15552348910"
                >
                  +1 (555) 234-8910
                </a>
              </li>
            </ul>
          </div>

          <p className="sakura-aside-foot">
            &ldquo;Some days are meant for lingering a little longer.&rdquo;
          </p>
        </aside>

        <div className="sakura-form-panel">
          {submitted ? (
            <div className="sakura-confirmation" role="status" aria-live="polite">
              <p className="sakura-eyebrow">Note Received</p>
              <h2 className="sakura-confirmation-title">
                Thank you, {submitted.name}.
              </h2>
              <p className="sakura-confirmation-text">
                Your date note is ready. I&apos;ll reply to {submitted.email} soon
                to confirm the details.
              </p>

              <div className="sakura-summary">
                <div className="sakura-summary-item">
                  <span>Preferred Date</span>
                  <span>{formatReadableDate(submitted.date)}</span>
                </div>
                <div className="sakura-summary-item">
                  <span>Time of Day</span>
                  <span>{submitted.timeSlot}</span>
                </div>
                <div className="sakura-summary-item">
                  <span>Date Idea</span>
                  <span>{submitted.idea}</span>
                </div>
                {submitted.note && (
                  <p className="sakura-summary-note">&ldquo;{submitted.note}&rdquo;</p>
                )}
              </div>

              <button
                type="button"
                className="sakura-reset"
                onClick={handleReset}
              >
                Edit or Send Another Note
              </button>
            </div>
          ) : (
            <>
              <h2 className="sakura-form-heading">Plan Our Date</h2>
              <p className="sakura-form-sub">
                Tell me when you&apos;re free and what sounds nicest.
              </p>

              <form className="sakura-form" onSubmit={handleSubmit} noValidate>
                <div className="sakura-row">
                  <div className="sakura-field">
                    <label className="sakura-label" htmlFor="love-name">
                      Your Name
                    </label>
                    <input
                      id="love-name"
                      name="name"
                      type="text"
                      className="sakura-input"
                      placeholder="Hana"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="sakura-field">
                    <label className="sakura-label" htmlFor="love-email">
                      Email Address
                    </label>
                    <input
                      id="love-email"
                      name="email"
                      type="email"
                      className="sakura-input"
                      placeholder="hana@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="sakura-row">
                  <div className="sakura-field">
                    <label className="sakura-label" htmlFor="love-date">
                      Preferred Date
                    </label>
                    <input
                      id="love-date"
                      name="date"
                      type="date"
                      className="sakura-input"
                      value={form.date}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="sakura-field">
                    <label className="sakura-label" htmlFor="love-time">
                      Time of Day
                    </label>
                    <select
                      id="love-time"
                      name="timeSlot"
                      className="sakura-select"
                      value={form.timeSlot}
                      onChange={handleChange}
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="sakura-field">
                  <span className="sakura-label" id="date-idea-label">
                    Date Mood
                  </span>
                  <div
                    className="sakura-chips"
                    role="radiogroup"
                    aria-labelledby="date-idea-label"
                  >
                    {DATE_IDEAS.map((idea) => {
                      const active = form.idea === idea
                      return (
                        <button
                          key={idea}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          className={`sakura-chip${active ? ' is-active' : ''}`}
                          onClick={() =>
                            setForm((prev) => ({ ...prev, idea }))
                          }
                        >
                          {idea}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="sakura-field">
                  <label className="sakura-label" htmlFor="love-note">
                    Love Note or Place Suggestion
                  </label>
                  <textarea
                    id="love-note"
                    name="note"
                    className="sakura-textarea"
                    placeholder="Write a short note, a favorite café, or anything you'd like to share..."
                    value={form.note}
                    onChange={handleChange}
                  />
                </div>

                {error && (
                  <p className="sakura-error" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="sakura-submit">
                  Send Date Note
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  )
}
