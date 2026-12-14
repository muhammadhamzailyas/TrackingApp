import './HomePage.css'

const sections = [
  {
    href: '/reading-goal',
    title: 'Reading goals',
    description:
      'Set an annual target and keep track of the titles you complete.',
    status: 'Available',
  },
  {
    href: '/settings/preferences',
    title: 'Reading preferences',
    description:
      'Choose preferred formats, a default reading status, and a rating scale.',
    status: 'Available',
  },
  {
    href: '/demos/animated-action-button',
    title: 'Motion demo',
    description:
      'Explore accessible loading, success, and error button states.',
    status: 'Assignment demo',
  },
]

function HomePage() {
  return (
    <main className="home-page">
      <section className="home-intro" aria-labelledby="home-heading">
        <p className="home-eyebrow">YOUR READING JOURNEY</p>
        <h1 id="home-heading">A little more focus for every page.</h1>
        <p>
          TrackingApp is a personal reading tracker for manga, manhwa, manhua,
          comics, novels, web novels, and books.
        </p>
        <p className="home-current-scope">
          Start with an annual completed-title goal and reading preferences.
          Library organization and reading history are planned, not yet
          available.
        </p>
      </section>

      <section className="home-sections" aria-labelledby="sections-heading">
        <div className="home-section-heading">
          <div>
            <p className="home-eyebrow">EXPLORE TRACKINGAPP</p>
            <h2 id="sections-heading">Your workspace</h2>
          </div>
        </div>
        <div className="home-card-grid">
          {sections.map(({ href, title, description, status }) => (
            <a className="home-card" href={href} key={href}>
              <span className="home-card-status">{status}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="home-card-link">Open section <span aria-hidden="true">→</span></span>
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}

export default HomePage
