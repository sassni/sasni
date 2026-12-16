import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      // Keep old links (e.g. GitHub profile README) working after the resume rename
      { source: "/sasni-resume.pdf", destination: "/Sasni_SE_Resume.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
