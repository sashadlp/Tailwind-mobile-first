/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [],
  theme: {
    extend: {
      letterSpacing: {
        logo: '0.1em',
      },
     fontFamily: {
        
        default: ['Inter', 'sans-serif'],
        titre:['Public Sans','sans-serif']
      },
      fontSize:{
        sidebar:'40px'

      },
colors: {
    primary: '#463ADD',
    header:'#FCFDFF',
    sidebar:'#EEF1FF',
    degrad1:'#463ADD',
    degra2:'#FF00FB',
    detail:'#81828C',
    nbprod:'#1E1F24',
    fondet:'#F9F9FB',
    contour:'#E7E8EC',
  },
  width: {
        btnheader: '155px',
        card: '321px',
        sidebar:'318px',
        btncat: '301px',

      },
      height: {
        card: '170px',
        btn:'40px'
      },
      padding: {
        card: '10px',
      },
    },
     
  },
 
  plugins: [],
}

