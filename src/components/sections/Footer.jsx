function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-secondary-fixed-dim" id="footer">
      <div className="flex flex-col md:flex-row justify-between items-center px-margin-desktop py-12 max-w-container-max mx-auto">
        <div className="flex flex-col mb-8 md:mb-0">
          <span className="font-headline-md text-headline-md text-primary font-bold">DENTAL</span>
          <span className="font-headline-md text-headline-md text-primary font-bold">PRECISION</span>
        </div>
        <div className="flex flex-col items-center md:items-end gap-6">
          <nav className="flex gap-8">
            {['Privacy Policy', 'Terms of Service', 'Accessibility'].map((label) => (
              <a key={label} className="font-label-caps text-label-caps text-on-secondary-fixed-variant hover:text-primary transition-colors" href="#">
                {label}
              </a>
            ))}
          </nav>
          <p className="font-label-caps text-label-caps text-on-secondary-fixed-variant uppercase opacity-60">
            © 2024 DENTAL PRECISION. ARCHITECTURAL ORAL CARE.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
