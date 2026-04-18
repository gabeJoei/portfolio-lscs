const config = {
  plugins: {
    "@tailwindcss/postcss": {
      content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}"
      ],
      theme: {
        extend: {
          colors: {
            lightHover: "#fcf4ff",
            darkHover: "#2a004a",
            darkTheme: "#11001F",
          },
          fontFamily: {
            outfit: ["Outfit", "sans-serif"],
            ovo: ["Ovo", "serif"],
          },
          boxShadow: {
            'dark': '4px 4px 0 #000',
            'light': '4px 4px 0 #fff',
          },
          gridTemplateColumns: {
            'auto': 'repeat(auto-fit, minmax(200px, 1fr))',
          },
        },
      },
    },
  },
};

export default config;