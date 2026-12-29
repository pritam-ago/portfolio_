/** @type {import('next').NextConfig} */
const nextConfig = {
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
