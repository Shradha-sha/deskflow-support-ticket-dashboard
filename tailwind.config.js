/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",

  theme: {
    extend: {
      colors: {
        SidebarBG: "#0F172A",
        ActiveColor : '#242b37',
        ActiveTextColor : '#ffffff',
        BgNavbarColor : '#151c2e',
        BorderColor: "#242b37",
        indexColor: "#2f3948",
        BorderColorIcon: "#232a36",

      },

      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },

      borderRadius: {
        card: "12px",
        control: "8px",
      },

    },
  },
};