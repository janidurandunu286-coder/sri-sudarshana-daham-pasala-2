const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // 🌟 Turbopack එකට Absolute Path එකක් දීමෙන් lockfile warning එක ස්ථිරවම නැති වේ!
  turbopack: {
    root: path.resolve(__dirname),
  },
};

module.exports = nextConfig;