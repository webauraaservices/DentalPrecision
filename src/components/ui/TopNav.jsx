import { useState } from 'react'

function TopNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navItems = ['Gallery', 'Services', 'Implantology', 'Tech', 'Reviews', 'Contact']

  return (
    <header
      className="fixed top-0 w-full z-50 glass-panel border-b border-secondary-fixed-dim transition-all duration-500 ease-in-out"
      id="top-nav"
    >
      <div className="flex justify-between items-center px-margin-desktop py-4 max-w-container-max mx-auto">
        <a href="#top" className="flex flex-col" onClick={() => setIsMenuOpen(false)}>
          <span className="font-headline-md text-headline-md leading-[0.9] font-bold text-primary">DENTAL</span>
          <span className="font-headline-md text-headline-md leading-[0.9] font-bold text-primary">PRECISION</span>
        </a>

        <nav className="hidden lg:flex gap-12">
          {navItems.map((label) => (
            <a
              key={label}
              className="font-label-caps text-label-caps uppercase tracking-widest text-secondary hover:text-primary hover:scale-105 transition-all"
              href={`#${label.toLowerCase()}`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+1(800)4545878"
            className="hidden md:inline-flex bg-primary text-on-primary px-8 py-3 rounded-full font-label-caps text-label-caps uppercase tracking-widest hover:scale-105 transition-transform duration-300"
          >
            BOOK APPOINTMENT
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 bg-white/70 text-primary lg:hidden"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div className={`overflow-hidden transition-all duration-300 lg:hidden ${isMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
        <nav className="flex flex-col gap-4 px-margin-desktop pb-5">
          {navItems.map((label) => (
            <a
              key={label}
              className="font-label-caps text-label-caps uppercase tracking-widest text-secondary hover:text-primary transition-all"
              href={`#${label.toLowerCase()}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href="tel:+1(800)4545878"
            className="inline-flex w-fit bg-primary text-on-primary px-6 py-3 rounded-full font-label-caps text-label-caps uppercase tracking-widest hover:scale-105 transition-transform duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            Book Appointment
          </a>
        </nav>
      </div>
    </header>
  )
}

export default TopNav
