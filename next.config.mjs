/** @type {import('next').NextConfig} */
const nextConfig = {
  // Standalone output only for the Docker build; Vercel and local builds are unchanged.
  output: process.env.BUILD_STANDALONE ? "standalone" : undefined,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "utfs.io" },
      { protocol: "https", hostname: "*.ufs.sh" },
    ],
  },
};

export default nextConfig;
