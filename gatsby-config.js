const siteUrl = process.env.SITE_URL || 'http://localhost:8001';

module.exports = {
  siteMetadata: {
    title: 'Blog Writer ULTRA',
    siteUrl,
    description: 'AI Content Generator with multi-language pools',
    author: 'Blog Writer ULTRA'
  },
  plugins: [
    'gatsby-plugin-image',
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'Blog Writer ULTRA',
        short_name: 'Writer',
        start_url: '/',
        background_color: '#FFFFFF',
        theme_color: '#6366F1',
        display: 'standalone',
        icon: 'icon-192.png'
      }
    },
    {
      resolve: 'gatsby-plugin-robots-txt',
      options: {
        policy: [{ userAgent: '*', allow: '/' }],
        sitemap: [`${siteUrl}/sitemap-index.xml`]
      }
    },
    'gatsby-plugin-sitemap'
  ]
};
