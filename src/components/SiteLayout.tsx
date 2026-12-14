import type { ReactNode } from 'react'
import './SiteLayout.css'

interface SiteLayoutProps {
  children: ReactNode
}

const navigationItems = [
  { href: '/', label: 'Home' },
  { href: '/reading-goal', label: 'Reading goals' },
  { href: '/settings/preferences', label: 'Preferences' },
  { href: '/demos/animated-action-button', label: 'Motion demo' },
]

function SiteLayout({ children }: SiteLayoutProps) {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'

  return (
    <div className="site-layout">
      <header className="site-header">
        <a className="site-brand" href="/">
          TrackingApp
        </a>
        <nav className="site-navigation" aria-label="Main navigation">
          {navigationItems.map(({ href, label }) => (
            <a
              href={href}
              key={href}
              aria-current={currentPath === href ? 'page' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      {children}
    </div>
  )
}

export default SiteLayout
