import AnimatedActionButtonDemo from './demos/animated-action-button/AnimatedActionButtonDemo'
import HomePage from './home/HomePage'
import SettingsPage from './preferences/SettingsPage'
import ReadingGoalPage from './reading-goals/ReadingGoalPage'
import SiteLayout from './components/SiteLayout'
import './App.css'

function getPage(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/'

  switch (path) {
    case '/reading-goal':
      return <ReadingGoalPage />
    case '/settings/preferences':
      return <SettingsPage />
    case '/demos/animated-action-button':
      return <AnimatedActionButtonDemo />
    case '/':
    default:
      return <HomePage />
  }
}

function App() {
  return <SiteLayout>{getPage(window.location.pathname)}</SiteLayout>
}

export default App
