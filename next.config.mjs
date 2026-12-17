/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // La tienda de una página es ahora la portada; los enlaces antiguos a /tienda siguen funcionando.
  async redirects() { return [{ source: "/tienda", destination: "/", permanent: true }]; },
};

export default nextConfig;
