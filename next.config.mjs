import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default (phase) => ({
  ...nextConfig,
  ...(phase === PHASE_DEVELOPMENT_SERVER ? { distDir: ".next-dev" } : {}),
});