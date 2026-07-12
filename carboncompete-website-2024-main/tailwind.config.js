/** @type {import('tailwindcss').Config} */

const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "path-to-your-node_modules/@material-tailwind/react/components/**/*.{js,ts,jsx,tsx}",
    "path-to-your-node_modules/@material-tailwind/react/theme/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        marquee: 'marquee 30s linear infinite',
        marquee2: 'marquee2 30s linear infinite'
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-150%)' }
        },
        marquee2: {
          '0%': { transform: 'translateX(150%)' },
          '100%': { transform: 'translateX(0%)' }
        }
      },
      colors: {
        primary:"#149BA1",
        secondary:"#D3D3D3",
      },
      backgroundImage:{
      
        'custom-gradient': "linear-gradient(39deg, #149BA1 9.62%, #9AFBFF 118.89%)",
        'back-gradient' : 'linear-gradient(120deg, #E1FFFC 4.77%, rgba(252, 252, 252, 0.00) 115.82%)',
        'teal-gradient' : 'linear-gradient(0deg, #C8FBF7 4.77%, rgba(252, 252, 252, 0.00) 115.82%)',
        'full-gradient' : 'linear-gradient(110deg, #9FF8F050 30%, #fff 40%, #fff);',
        'whitepaper-gradient' : 'linear-gradient(20deg, #fff 40%, #c8fbf7 80%, #88f7fb );',
        'button-gradient' : 'linear-gradient(39deg, #149BA1 9.62%, #9AFBFF 130.89%);'
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      const newUtilities = {
        '.underline-thick': {
          textDecorationThickness: '4px',
        },
        '.underline-thicker': {
          textDecorationThickness: '6px',
        },
      }
      addUtilities(newUtilities, ['responsive', 'hover'])
    }
  ],
})

// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {
//       animation: {
//         marquee: 'marquee 30s linear infinite',
//         marquee2: 'marquee2 30s linear infinite'
//       },
//       keyframes: {
//         marquee: {
//           '0%': { transform: 'translateX(0%)' },
//           '100%': { transform: 'translateX(-150%)' }
//         },
//         marquee2: {
//           '0%': { transform: 'translateX(150%)' },
//           '100%': { transform: 'translateX(0%)' }
//         }
//       },
//       colors: {
//         primary:"#149BA1",
//         secondary:"#D3D3D3",
//       },
//       backgroundImage:{
//         'custom-gradient': "linear-gradient(39deg, #149BA1 9.62%, #9AFBFF 118.89%)",
//         'back-gradient' : 'linear-gradient(120deg, #E1FFFC 4.77%, rgba(252, 252, 252, 0.00) 115.82%)',
//         'teal-gradient' : 'linear-gradient(0deg, #C8FBF7 4.77%, rgba(252, 252, 252, 0.00) 115.82%)',
//         'full-gradient' : 'linear-gradient(70deg, #fff 40%, #c8fbf7 80%, #88f7fb );',
//       },
//     },
//   },
//   plugins: [],
// }

