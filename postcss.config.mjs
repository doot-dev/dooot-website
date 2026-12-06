// Tailwind for webpack builds (`next build --webpack`). `next dev` uses the Turbopack loader in next.config.mjs.
const config = {
  plugins: { "@tailwindcss/postcss": {} },
};

export default config;
