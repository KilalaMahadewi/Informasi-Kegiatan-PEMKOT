/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#B31317', // Primary Red
                    dark: '#8E0E12',    // Dark Red
                    light: '#F8D7DA',   // Light pink tint
                    header: '#C62828',  // Header Red
                },
                accent: {
                    DEFAULT: '#D4AF37', // Gold Accent
                    light: '#F5E6B8',   // Light gold
                    dark: '#B8960C',    // Dark gold
                },
                secondary: {
                    DEFAULT: '#1E293B', // Slate 800
                },
                surface: '#FFFFFF',
                background: '#F8F9FA', // Light Background
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                'glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.5s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
            },
        },
    },
    plugins: [],
}
