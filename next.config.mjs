/** Static export -> Cloudflare Pages (build command: npm run build, output dir: out) */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};
export default nextConfig;
