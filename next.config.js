/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow access from any host (important for remote access)
  experimental: {
    serverActions: {
      allowedOrigins: ['*']
    }
  }
}

module.exports = nextConfig
