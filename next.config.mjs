/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath: "/ecom",
  assetPrefix: "/ecom",
  images: { unoptimized: true },
};
export default nextConfig;
