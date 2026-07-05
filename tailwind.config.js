export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'on-secondary-fixed-variant': '#454747',
        'surface-tint': '#5e5e5e',
        'surface-dim': '#dadadd',
        'outline': '#7e7576',
        'tertiary-fixed-dim': '#c6c7c6',
        'on-secondary': '#ffffff',
        'on-error-container': '#93000a',
        'secondary-fixed': '#e2e2e2',
        'on-tertiary-fixed': '#1a1c1c',
        'outline-variant': '#cfc4c5',
        'surface-container-high': '#e8e8eb',
        'tertiary-container': '#1a1c1c',
        'surface-container-lowest': '#ffffff',
        'on-tertiary-container': '#838483',
        'background': '#f9f9fc',
        'secondary-fixed-dim': '#c6c6c7',
        'on-tertiary': '#ffffff',
        'on-surface-variant': '#4c4546',
        'on-background': '#1a1c1e',
        'surface-container-highest': '#e2e2e5',
        'surface-variant': '#e2e2e5',
        'on-tertiary-fixed-variant': '#454747',
        'on-primary-container': '#848484',
        'on-secondary-container': '#616363',
        'inverse-surface': '#2f3033',
        'on-primary-fixed': '#1b1b1b',
        'tertiary-fixed': '#e2e2e2',
        'surface': '#f9f9fc',
        'surface-container-low': '#f3f3f6',
        'surface-bright': '#f9f9fc',
        'primary-container': '#1b1b1b',
        'on-surface': '#1a1c1e',
        'primary': '#000000',
        'error': '#ba1a1a',
        'primary-fixed': '#e2e2e2',
        'on-primary-fixed-variant': '#474747',
        'inverse-primary': '#c6c6c6',
        'tertiary': '#000000',
        'surface-container': '#eeedf0',
        'secondary': '#5d5f5f',
        'on-secondary-fixed': '#1a1c1c',
        'on-primary': '#ffffff'
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        '2xl': '1rem',
        full: '9999px'
      },
      spacing: {
        gutter: '24px',
        'margin-desktop': '64px',
        'margin-mobile': '20px',
        unit: '4px',
        'container-max': '1440px'
      },
      fontFamily: {
        'label-caps': ['Cormorant Garamond', 'serif'],
        'display-xl': ['Cormorant Garamond', 'serif'],
        'body-md': ['Cormorant Garamond', 'serif'],
        'body-lg': ['Cormorant Garamond', 'serif'],
        'headline-md': ['Cormorant Garamond', 'serif'],
        'headline-lg': ['Cormorant Garamond', 'serif']
      },
      fontSize: {
        'label-caps': ['0.75rem', { lineHeight: '1', letterSpacing: '0.1em', fontWeight: '700' }],
        'display-xl': ['clamp(3.5rem, 10vw, 8rem)', { lineHeight: '0.79', letterSpacing: '-0.04em', fontWeight: '800' }],
        'body-md': ['1rem', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6', letterSpacing: '0', fontWeight: '400' }],
        'headline-md': ['2rem', { lineHeight: '1.05', letterSpacing: '-0.01em', fontWeight: '700' }],
        'headline-lg': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '0.95', letterSpacing: '-0.02em', fontWeight: '700' }]
      }
    }
  },
  plugins: []
}
