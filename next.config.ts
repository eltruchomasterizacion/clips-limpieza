import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
    serverMinification: false,
  },

  cacheComponents: true,
  partialPrefetching: true,

  // El binario de ffmpeg-static solo se referencia con una ruta construida
  // en runtime (process.cwd()), así que el trazado de archivos de Next.js
  // no lo incluye en la lambda de Vercel y el render fallaba con
  // "spawn ffmpeg ENOENT". Esto lo mete en cada ruta /api/*.
  outputFileTracingIncludes: {
    "/api/*": ["./node_modules/ffmpeg-static/ffmpeg"],
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;