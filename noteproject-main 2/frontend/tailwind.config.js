import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  // DİKKAT: Bu satırı güncelleyin
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Bu satır src klasöründeki tüm ilgili dosyaları tarar
  ],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  daisyui:{
    // DİKKAT: Buradaki yazım hatasını düzeltin ("thems" -> "themes")
    themes:["forest"] 
  }
}