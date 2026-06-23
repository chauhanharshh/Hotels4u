export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/admin/'],
      }
    ],
    sitemap: 'https://www.hotels4u.in/sitemap.xml',
    host: 'https://www.hotels4u.in',
  }
}
