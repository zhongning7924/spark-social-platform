import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		colors: {
  			spark: {
  				primary: '#FF006E',
  				secondary: '#FB5607',
  				accent: '#8338EC',
  				success: '#06FFA5',
  				warning: '#FFBE0B',
  				info: '#3A86FF',
  				dark: '#0A0A0F',
  				light: '#FAFAFA'
  			},
  			gradient: {
  				hot: 'linear-gradient(135deg, #FF006E 0%, #FB5607 100%)',
  				cool: 'linear-gradient(135deg, #8338EC 0%, #3A86FF 100%)',
  				neon: 'linear-gradient(135deg, #06FFA5 0%, #3A86FF 100%)',
  				sunset: 'linear-gradient(135deg, #FF006E 0%, #FFBE0B 100%)'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		fontFamily: {
  			sans: [
  				'Inter',
  				'system-ui',
  				'sans-serif'
  			],
  			display: [
  				'Inter',
  				'system-ui',
  				'sans-serif'
  			]
  		},
  		fontSize: {
  			'display-1': [
  				'3.5rem',
  				{
  					lineHeight: '1.1',
  					fontWeight: '800'
  				}
  			],
  			'display-2': [
  				'2.5rem',
  				{
  					lineHeight: '1.2',
  					fontWeight: '700'
  				}
  			],
  			'heading-1': [
  				'2rem',
  				{
  					lineHeight: '1.3',
  					fontWeight: '700'
  				}
  			],
  			'heading-2': [
  				'1.5rem',
  				{
  					lineHeight: '1.4',
  					fontWeight: '600'
  				}
  			],
  			'heading-3': [
  				'1.25rem',
  				{
  					lineHeight: '1.5',
  					fontWeight: '600'
  				}
  			],
  			'body-large': [
  				'1.125rem',
  				{
  					lineHeight: '1.6'
  				}
  			],
  			'body-default': [
  				'1rem',
  				{
  					lineHeight: '1.6'
  				}
  			],
  			'body-small': [
  				'0.875rem',
  				{
  					lineHeight: '1.5'
  				}
  			],
  			'caption': [
  				'0.75rem',
  				{
  					lineHeight: '1.4'
  				}
  			]
  		},
  		spacing: {
  			'18': '4.5rem',
  			'88': '22rem',
  			'128': '32rem'
  		},
  		animation: {
  			'fade-in': 'fadeIn 0.5s ease-out',
  			'slide-up': 'slideUp 0.5s ease-out',
  			'slide-down': 'slideDown 0.3s ease-out',
  			'scale-in': 'scaleIn 0.3s ease-out',
  			'bounce-soft': 'bounceSoft 2s infinite',
  			'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
  			'float': 'float 3s ease-in-out infinite'
  		},
  		keyframes: {
  			fadeIn: {
  				'0%': {
  					opacity: '0'
  				},
  				'100%': {
  					opacity: '1'
  				}
  			},
  			slideUp: {
  				'0%': {
  					opacity: '0',
  					transform: 'translateY(20px)'
  				},
  				'100%': {
  					opacity: '1',
  					transform: 'translateY(0)'
  				}
  			},
  			slideDown: {
  				'0%': {
  					opacity: '0',
  					transform: 'translateY(-10px)'
  				},
  				'100%': {
  					opacity: '1',
  					transform: 'translateY(0)'
  				}
  			},
  			scaleIn: {
  				'0%': {
  					opacity: '0',
  					transform: 'scale(0.95)'
  				},
  				'100%': {
  					opacity: '1',
  					transform: 'scale(1)'
  				}
  			},
  			bounceSoft: {
  				'0%, 100%': {
  					transform: 'translateY(0)'
  				},
  				'50%': {
  					transform: 'translateY(-5px)'
  				}
  			},
  			pulseGlow: {
  				'0%, 100%': {
  					boxShadow: '0 0 20px rgba(255, 0, 110, 0.3)'
  				},
  				'50%': {
  					boxShadow: '0 0 40px rgba(255, 0, 110, 0.6)'
  				}
  			},
  			float: {
  				'0%, 100%': {
  					transform: 'translateY(0)'
  				},
  				'50%': {
  					transform: 'translateY(-10px)'
  				}
  			}
  		},
  		boxShadow: {
  			'spark': '0 4px 20px rgba(255, 0, 110, 0.15)',
  			'spark-lg': '0 8px 40px rgba(255, 0, 110, 0.2)',
  			'glow-pink': '0 0 30px rgba(255, 0, 110, 0.4)',
  			'glow-orange': '0 0 30px rgba(251, 86, 7, 0.4)',
  			'glow-purple': '0 0 30px rgba(131, 56, 236, 0.4)'
  		},
  		backgroundImage: {
  			'gradient-hot': 'linear-gradient(135deg, #FF006E 0%, #FB5607 100%)',
  			'gradient-cool': 'linear-gradient(135deg, #8338EC 0%, #3A86FF 100%)',
  			'gradient-neon': 'linear-gradient(135deg, #06FFA5 0%, #3A86FF 100%)',
  			'gradient-sunset': 'linear-gradient(135deg, #FF006E 0%, #FFBE0B 100%)',
  			'gradient-dark': 'linear-gradient(180deg, #0A0A0F 0%, #1a1a2e 100%)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
