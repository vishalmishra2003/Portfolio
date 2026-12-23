import { Header } from './components/Header'
import { useTheme } from './hooks/useTheme'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <Header theme={theme} onToggle={toggleTheme} />
      <main className="wrap">
        <Hero theme={theme} />
        <Projects />
        <Experience />
        <About />
      </main>
      <Contact />
    </>
  )
}
