/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				primary: {
					50: '#f0f9ff',
					100: '#e0f2fe',
					200: '#bae6fd',
					300: '#7dd3fc',
					400: '#38bdf8',
					500: '#0ea5e9', // Base GovTech Blue
					600: '#0284c7',
					700: '#0369a1',
					800: '#075985',
					900: '#0c4a6e',
				},
                accent: {
                    500: '#f59e0b', // Gold/Yellow for Khmer styling
                    600: '#d97706',
                }
			},
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                khmer: ['"Kantumruy Pro"', '"Battambang"', 'sans-serif'],
            },
            container: {
                center: true,
                padding: '1.5rem',
                screens: {
                    '2xl': '1280px',
                }
            }
		},
	},
	plugins: [],
}
