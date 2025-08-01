/** @type {import('tailwindcss').Config} */
import type { Config } from 'tailwindcss';

export default <Partial<Config>>{
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './nuxt.config.{js,ts}',
    './node_modules/flowbite/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#002E24',
        primaryHover: '#00231B',
      },
    },
    screens: {
      sm: '320px',
      md: '766px',
      lg: '1072px',
      xl: '1240px',
      '2xl': '1640px',
    },
    container: {
      padding: {
        sm: '0.625rem',
        md: '1rem',
        lg: '1rem',
        xl: '1.25rem',
        '2xl': '1.25rem',
      },
    },
  },
  plugins: [require('flowbite/plugin'), 'prettier-plugin-tailwindcss'],
};
