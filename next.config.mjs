/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sflwiki-api.phatnef.me",
        pathname: "/storage/uploads/**",
      },
    ],
  },
};

export default nextConfig;
