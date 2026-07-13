import { useState } from 'react'

export default function Navigation({ darkMode, toggleDarkMode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = ['Home', 'About', 'Skills', 'Projects', 'Journey', 'Resume', 'Hobbies', 'Contact']

  return (
    <nav className={`sticky top-0 z-50 ${darkMode ? 'bg-slate-950/90 backdrop-blur-xl' : 'bg-white/80 backdrop-blur-xl'} border-b ${darkMode ? 'border-slate-800' : 'border-slate-200/80'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-xl font-black tracking-tight bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400 bg-clip-text text-transparent">
          WA
        </div>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex gap-6 xl:gap-8 items-center">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item === 'Journey' ? 'journey' : item.toLowerCase()}`}
              className={`text-sm font-medium transition-colors hover:text-violet-500 ${darkMode ? 'text-slate-300 hover:text-violet-300' : 'text-slate-600'}`}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Dark Mode Toggle & Mobile Menu */}
        <div className="flex gap-4 items-center">
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle colour theme"
            data-tooltip="Change theme"
            className={`p-2 rounded-md border transition-colors ${darkMode ? 'bg-slate-900 border-slate-800 text-amber-300' : 'bg-white border-slate-200 text-slate-700 shadow-sm'}`}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            data-tooltip={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="xl:hidden p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={`xl:hidden border-t ${darkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-gray-50'}`}>
          <div className="px-6 py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item === 'Journey' ? 'journey' : item.toLowerCase()}`}
                className={`block py-2 transition-colors hover:text-blue-500 ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700'}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
