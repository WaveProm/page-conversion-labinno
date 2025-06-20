/** @type {import('tailwindcss').Config} */
export const content = ["./src/**/*.{js,ts,jsx,tsx}"];
export const safelist = [
  {
    pattern: /^opacity-(0|5|10|20|25|30|40|50|60|70|75|80|90|95|100)$/,
  },
  {
    pattern: /^lg:opacity-(0|5|10|20|25|30|40|50|60|70|75|80|90|95|100)$/,
  },
];
export const theme = {
  extend: {},
};
export const plugins = [];
