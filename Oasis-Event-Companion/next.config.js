const path = require("path");

/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "standalone",
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  experimental: {
    outputFileTracingRoot: path.join(__dirname, "./"),
  },
};

module.exports = nextConfig;