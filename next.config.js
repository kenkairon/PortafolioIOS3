
/** @type {import('next').NextConfig} */

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGitHubPages ? "/PortafolioIOS3" : "";

const nextConfig = {
  output: "export",

  images: {
    unoptimized: true,
  },

  basePath,

  assetPrefix: basePath ? `${basePath}/` : "",

  trailingSlash: true,

  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

module.exports = nextConfig;
