/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [], // adaugă aici pattern-urile tale dacă ai imagini externe
  },

  // Mutat din experimental → turbopack (obligatoriu în v16+)
  turbopack: {
    rules: {
      // Suport SVG → React component cu @svgr/webpack
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },

  trailingSlash: false,
  reactStrictMode: true,

  // Dacă ai nevoie de alte opțiuni experimentale (de obicei NU în prod)
  // experimental: {
  //   // doar dacă chiar folosești ceva nou din v16 și știi riscurile
  // },
};

export default nextConfig;