import { useState } from 'react'
import { FallingLeaves } from 'falling-leaves/react'
import { formatReadableDate } from '../../utils/formatDate'
import './FallContactPage.css'

const OUTDOOR_ACTIVITIES = [
  'Forest Hike',
  'Kayak & Creek',
  'Campfire Cookout',
  'Trail Cycling',
  'Hammock & Coffee',
]

const OUTING_TIMES = [
  'Morning Trailhead',
  'Midday Picnic',
  'Golden Hour Hike',
  'Bonfire Dusk',
]

const LEAF_SHAPES = ['maple', 'oak', 'ginkgo']

const LEAF_COLORS = ['#c45b2c', '#d97a2b', '#a63e22', '#d49a35', '#8c3b20']

const INITIAL_FORM = {
  name: '',
  email: '',
  date: '',
  outingTime: OUTING_TIMES[0],
  activity: OUTDOOR_ACTIVITIES[0],
  note: '',
}

export default function FallContactPage() {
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
      setError('Please enter your name and email so your buddy can write back.')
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
    <main className="fall-page">
      <FallingLeaves
        fullScreen
        count={45}
        wind={[-0.2, 0.7]}
        shapes={LEAF_SHAPES}
        colors={LEAF_COLORS}
        zIndex={10}
      />

      <section
        className="fall-shell"
        aria-label="Autumn outdoor fun and buddy outing contact"
      >
        <aside className="fall-aside">
          <div>
            <p className="fall-eyebrow">Autumn Trails · Buddy Outings</p>
            <h1 className="fall-title">
              Crisp air, <em>open trails &amp; campfires.</em>
            </h1>
            <p className="fall-lead">
              Lace up your boots and leave the screens behind. Pick a weekend
              trail, a riverside paddle, or an evening around the fire pit and
              drop a note for your buddy.
            </p>

            <div className="fall-divider" aria-hidden="true">
              <svg
                className="fall-leaf-mark"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 21V11" />
                <path d="M12 3c3.5 2.4 6.2 5.4 6.2 9.2 0 3.3-2.6 5.8-6.2 5.8s-6.2-2.5-6.2-5.8C5.8 8.4 8.5 5.4 12 3Z" />
                <path d="M12 12.5 15.2 9.8" />
                <path d="M12 14.5 8.8 11.8" />
              </svg>
            </div>

            <ul className="fall-details">
              <li className="fall-detail-row">
                <span className="fall-detail-label">Best Hours</span>
                <span className="fall-detail-value">
                  Crisp weekend mornings &amp; golden-hour trails
                </span>
              </li>
              <li className="fall-detail-row">
                <span className="fall-detail-label">Meetup Spots</span>
                <span className="fall-detail-value">
                  Cedar Ridge Loop or Pine Creek Launch
                </span>
              </li>
              <li className="fall-detail-row">
                <span className="fall-detail-label">Buddy Email</span>
                <a
                  className="fall-detail-value fall-detail-link"
                  href="mailto:trails@autumnbuddies.club"
                >
                  trails@autumnbuddies.club
                </a>
              </li>
              <li className="fall-detail-row">
                <span className="fall-detail-label">Text or Radio</span>
                <a
                  className="fall-detail-value fall-detail-link"
                  href="tel:+15556127490"
                >
                  +1 (555) 612-7490
                </a>
              </li>
            </ul>
          </div>

          <p className="fall-aside-foot">
            &ldquo;Good company, crunchy leaves, and warm cider at the summit.&rdquo;
          </p>
        </aside>

        <div className="fall-form-panel">
          {submitted ? (
            <div className="fall-confirmation" role="status" aria-live="polite">
              <p className="fall-eyebrow">Outing Planned</p>
              <h2 className="fall-confirmation-title">
                Pack your flannel, {submitted.name}.
              </h2>
              <p className="fall-confirmation-text">
                Your outdoor note is on the trail board. I&apos;ll reply to{' '}
                {submitted.email} to confirm gear and meetup time.
              </p>

              <div className="fall-summary">
                <div className="fall-summary-item">
                  <span>Outing Date</span>
                  <span>{formatReadableDate(submitted.date)}</span>
                </div>
                <div className="fall-summary-item">
                  <span>Time of Day</span>
                  <span>{submitted.outingTime}</span>
                </div>
                <div className="fall-summary-item">
                  <span>Nature Play</span>
                  <span>{submitted.activity}</span>
                </div>
                {submitted.note && (
                  <p className="fall-summary-note">
                    &ldquo;{submitted.note}&rdquo;
                  </p>
                )}
              </div>

              <button
                type="button"
                className="fall-reset"
                onClick={handleReset}
              >
                Edit or Send Another Note
              </button>
            </div>
          ) : (
            <>
              <h2 className="fall-form-heading">Plan an Outdoor Day</h2>
              <p className="fall-form-sub">
                Pick a trail day, activity, and what snacks or gear to bring.
              </p>

              <form className="fall-form" onSubmit={handleSubmit} noValidate>
                <div className="fall-row">
                  <div className="fall-field">
                    <label className="fall-label" htmlFor="fall-name">
                      Your Name
                    </label>
                    <input
                      id="fall-name"
                      name="name"
                      type="text"
                      className="fall-input"
                      placeholder="Sam"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="fall-field">
                    <label className="fall-label" htmlFor="fall-email">
                      Email Address
                    </label>
                    <input
                      id="fall-email"
                      name="email"
                      type="email"
                      className="fall-input"
                      placeholder="sam@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="fall-row">
                  <div className="fall-field">
                    <label className="fall-label" htmlFor="fall-date">
                      Outing Date
                    </label>
                    <input
                      id="fall-date"
                      name="date"
                      type="date"
                      className="fall-input"
                      value={form.date}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="fall-field">
                    <label className="fall-label" htmlFor="fall-time">
                      Time of Day
                    </label>
                    <select
                      id="fall-time"
                      name="outingTime"
                      className="fall-select"
                      value={form.outingTime}
                      onChange={handleChange}
                    >
                      {OUTING_TIMES.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="fall-field">
                  <span className="fall-label" id="fall-activity-label">
                    Outdoor Fun &amp; Nature Play
                  </span>
                  <div
                    className="fall-chips"
                    role="radiogroup"
                    aria-labelledby="fall-activity-label"
                  >
                    {OUTDOOR_ACTIVITIES.map((activity) => {
                      const active = form.activity === activity
                      return (
                        <button
                          key={activity}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          className={`fall-chip${active ? ' is-active' : ''}`}
                          onClick={() =>
                            setForm((prev) => ({ ...prev, activity }))
                          }
                        >
                          {activity}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="fall-field">
                  <label className="fall-label" htmlFor="fall-note">
                    Trail Idea or Buddy Note
                  </label>
                  <textarea
                    id="fall-note"
                    name="note"
                    className="fall-textarea"
                    placeholder="Suggest a park, bring extra thermoses, or share what you want to explore..."
                    value={form.note}
                    onChange={handleChange}
                  />
                </div>

                {error && (
                  <p className="fall-error" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="fall-submit">
                  Send Outing Note
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  )
}
