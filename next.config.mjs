/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keeps the résumé PDF out of search results, so the home page is what people find.
  async headers() {
    return [
      {
        source: "/resume/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ]
  },
  // Only the old production address. Preview deployments have their own hosts and must still open.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "vikaspritam\\.vercel\\.app" }],
        destination: "https://www.vikaspritam.dev/:path*",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
