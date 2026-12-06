/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // lets a build run without clashing with a running `next dev` (which also uses .next)
  distDir: process.env.NEXT_DIST_DIR || '.next',
};
export default nextConfig;
