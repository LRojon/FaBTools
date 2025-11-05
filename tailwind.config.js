module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs Flesh and Blood
        fab: {
          red: '#B91C1C',      // Rouge principal
          darkred: '#7F1D1D',  // Rouge foncé
          gold: '#F59E0B',     // Or/Jaune
          silver: '#9CA3AF',   // Argent
          blue: '#1E40AF',     // Bleu
          green: '#059669',    // Vert
          purple: '#7C3AED',   // Violet
          dark: '#111827',     // Fond sombre
          darker: '#0F172A',   // Fond très sombre
        }
      },
      fontFamily: {
        'fab': ['Cinzel', 'serif'], // Police thématique
        'sans': ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'fab-gradient': 'linear-gradient(135deg, #B91C1C 0%, #7F1D1D 50%, #1E40AF 100%)',
        'card-gradient': 'linear-gradient(145deg, #1F2937 0%, #111827 100%)',
      },
      boxShadow: {
        'fab': '0 10px 25px -5px rgba(185, 28, 28, 0.3), 0 4px 6px -2px rgba(185, 28, 28, 0.1)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)',
      }
    },
  },
  plugins: [],
}