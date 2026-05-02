import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: "class",

    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.tsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['PP Mori', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                brand: {
                    DEFAULT: 'var(--brand-default)',
                    500: 'var(--brand-500)',
                },
                lime: {
                    DEFAULT: 'var(--lime-default)',
                },
                purple: {
                    DEFAULT: 'var(--purple-default)',
                },
                olive: {
                    DEFAULT: 'var(--olive-default)',
                },
                red: {
                    DEFAULT: 'var(--red-default)',
                    50: 'var(--red-50)',
                    100: 'var(--red-100)',
                    200: 'var(--red-200)',
                    300: 'var(--red-300)',
                    400: 'var(--red-400)',
                    500: 'var(--red-500)',
                    600: 'var(--red-600)',
                    700: 'var(--red-700)',
                    800: 'var(--red-800)',
                    900: 'var(--red-900)',
                },
            }
        },
    },

    plugins: [forms],
};
