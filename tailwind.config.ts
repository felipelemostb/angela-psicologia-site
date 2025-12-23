import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/sections/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#fbfaf7',
          100: '#f6f1e7',
          200: '#ece3cf',
          300: '#dfcfb2',
          400: '#c0b194',
          500: '#a5967b',
          600: '#8b7d66',
          700: '#6f6454',
          800: '#594f45',
          900: '#4a423b',
        },
        olive: {
          50: '#f6f8f4',
          100: '#e9efe1',
          200: '#d3dfc1',
          300: '#b3c398',
          400: '#8ea872',
          500: '#6f8e58',
          600: '#5b7447',
          700: '#4b5f3c',
          800: '#3f4f33',
          900: '#38452e',
        },
        mist: {
          50: '#f6f8fa',
          100: '#e9eef4',
          200: '#d6e0ea',
          300: '#c0cfdb',
          400: '#a3b6c7',
          500: '#889daf',
          600: '#738797',
          700: '#606f7d',
          800: '#515d68',
          900: '#465058',
        },
        lilac: {
          50: '#fbf9fe',
          100: '#f4effc',
          200: '#e8dffc',
          300: '#d7c6f6',
          400: '#b9a4e1',
          500: '#9a86c8',
          600: '#816ca9',
          700: '#6b588b',
          800: '#594a73',
          900: '#4c4061',
        },
        ink: {
          50: '#f7f7f7',
          100: '#efefef',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#333333',
          900: '#262626'
        }
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)']
      },
      boxShadow: {
        soft: '0 4px 20px rgba(0,0,0,0.06)'
      }
    },
  },
  plugins: [],
}
export default config
