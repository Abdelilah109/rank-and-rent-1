/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "onedrive.live.com" },
      { protocol: "https", hostname: "1drv.ms" },
      { protocol: "https", hostname: "sharepoint.com" },
      { protocol: "https", hostname: "www.sharepoint.com" }
    ]
  }
};

module.exports = nextConfig;
