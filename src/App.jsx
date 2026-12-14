import { useEffect, useState } from 'react'
import SakuraRainContactPage from './components/sakuraRain/SakuraRainContactPage'
import FallContactPage from './components/fallContact/FallContactPage'
import WinterContactPage from './components/winterContact/WinterContactPage'
import './App.css'

const SEASONS = [
  {
    id: 'sakura',
    label: 'Sakura Date',
    title: 'Sakura Rain — Love Date & Contact',
    Component: SakuraRainContactPage,
  },
  {
    id: 'fall',
    label: 'Fall Outing',
    title: 'Autumn Trails — Outdoor Fun & Buddy Contact',
    Component: FallContactPage,
  },
  {
    id: 'winter',
    label: 'Winter Arc',
    title: 'Winter Is Coming — Buddy Check-In',
    Component: WinterContactPage,
  },
]

function App() {
  const [page, setPage] = useState('fall')
  const activeSeason =
    SEASONS.find((season) => season.id === page) ?? SEASONS[1]

  useEffect(() => {
    document.title = activeSeason.title
  }, [activeSeason.title])

  const ActiveComponent = activeSeason.Component

  return (
    <>
      <nav
        className={`season-switcher season-switcher--${activeSeason.id}`}
        aria-label="Switch contact page theme"
      >
        {SEASONS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={`season-tab${activeSeason.id === id ? ' is-active' : ''}`}
            aria-pressed={activeSeason.id === id}
            onClick={() => setPage(id)}
          >
            {label}
          </button>
        ))}
      </nav>

      <ActiveComponent />
    </>
  )
}

export default App
