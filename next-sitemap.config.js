/** @type {import("next-sitemap").Iconfig} */
module.exports = {
  siteUrl: "https://labinno-construction.ch", // ← adapte selon ton domaine
  generateRobotsTxt: true,
  sitemapSize: 5000,
  changefreq: "monthly",
  priority: 0.7,
  exclude: ["/admin", "/privacy-policy", "/merci", "/mlpc"], // ← à adapter si nécessaire
};
