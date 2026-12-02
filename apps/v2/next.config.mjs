import path from "node:path";
import { fileURLToPath } from "node:url";

const nextConfig = {
  output: "standalone",
  outputFileTracingRoot: path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    "../..",
  ),
  transpilePackages: [
    "@portfolio/sketch-components",
    "@portfolio/base-components",
  ],
};
export default nextConfig;
