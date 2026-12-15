// CA Mitra public website. Every URL ends with a slash (the content plan's canonical form).
import { fileURLToPath } from 'node:url'

// This folder is the project root, not the CA Firm OS app around it (which has its own lockfile).
const root = fileURLToPath(new URL('.', import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root },
  outputFileTracingRoot: root,
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'] },
  // Links the content plan uses for pages that are not built yet point to the closest page that is.
  // Temporary (307) so the real pages can take these addresses later.
  async redirects() {
    return [
      { source: '/find-a-ca/', destination: '/ca-network/firms/', permanent: false },
      { source: '/partner-with-us/', destination: '/contact/?topic=partnership', permanent: false },
      { source: '/request-a-demo/', destination: '/contact/?topic=demo', permanent: false },
      { source: '/report-profile/', destination: '/contact/?topic=profile', permanent: false },
    ]
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }]
  },
}
export default nextConfig
