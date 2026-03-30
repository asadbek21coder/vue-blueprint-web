/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary:                    '#00288e',
        'primary-container':        '#dde1ff',
        'on-primary':               '#ffffff',
        'on-primary-container':     '#00105f',
        secondary:                  '#5a5d72',
        'secondary-container':      '#dfe1f9',
        surface:                    '#faf8ff',
        'surface-variant':          '#e3e1ec',
        'on-surface':               '#1b1b22',
        'on-surface-variant':       '#46464f',
        'surface-container-lowest': '#ffffff',
        'surface-container-low':    '#f4f3fa',
        'surface-container':        '#eeedf4',
        'surface-container-high':   '#e8e7ef',
        outline:                    '#777680',
        'outline-variant':          '#c7c5d0',
        error:                      '#ba1a1a',
        'error-container':          '#ffdad6',
        'sidebar-bg':               '#1a2744',
        'sidebar-active':           '#1e40af',
        'sidebar-active-indicator': '#dde1ff',
      },
    },
  },
  plugins: [],
}
