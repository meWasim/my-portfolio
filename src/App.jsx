import { useState, useEffect } from 'react'
import './App.css'
import Navigation from './components/Navigation'
import HeroSection from './components/HeroSection'
import AboutMe from './components/AboutMe'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Hobbies from './components/Hobbies'
// import Resume from './components/Resume'
import ProjectsPage from './components/ProjectsPage'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    // Initialize from localStorage
    if (typeof window !== 'undefined') {
      return localStorage.getItem('darkMode') === 'true'
    }
    return false
  })

  useEffect(() => {
    // Sync dark mode with localStorage and DOM
    localStorage.setItem('darkMode', darkMode)
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev)
  }

  if (window.location.pathname === '/projects') {
    return <ProjectsPage darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
  }

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'dark bg-gray-950 text-white' : 'bg-white text-gray-900'} bg-texture`}>
      <Navigation darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <HeroSection />
      <AboutMe />
      <Skills />
      <Projects />
      <Education />
      {/* <Resume /> */}
      <Hobbies />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
