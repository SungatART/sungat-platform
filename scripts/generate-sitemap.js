
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables manually since we might not have dotenv
const SUPABASE_URL = 'https://eibpggemygcaodazgfuk.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpYnBnZ2VteWdjYW9kYXpnZnVrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYwODEwNjMsImV4cCI6MjA4MTY1NzA2M30._GVCRa0VwIS-Y9078X4f2xNPyHh90xHZ9M4jBF-fHsI';
const BASE_URL = 'https://soorajchhabria16-coder.github.io/sungat-platform';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.resolve(__dirname, '../public');

const staticRoutes = [
  '',
  '/talent',
  '/locations',
  '/productions',
  '/about',
  '/success-stories',
  '/opportunities',
  '/auth'
];

async function generateSitemap() {
  console.log('Generating sitemap...');

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  // Add static routes
  for (const route of staticRoutes) {
    xml += '  <url>\n';
    xml += `    <loc>${BASE_URL}${route}</loc>\n`;
    xml += '    <changefreq>daily</changefreq>\n';
    xml += '    <priority>0.8</priority>\n';
    xml += '  </url>\n';
  }

  // Fetch dynamic routes from Supabase

  // 1. Talent
  const { data: talentData } = await supabase.from('profiles').select('id, updated_at').eq('role', 'talent');
  if (talentData) {
    for (const item of talentData) {
      xml += '  <url>\n';
      xml += `    <loc>${BASE_URL}/talent/${item.id}</loc>\n`;
      xml += `    <lastmod>${item.updated_at ? new Date(item.updated_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]}</lastmod>\n`;
      xml += '    <changefreq>weekly</changefreq>\n';
      xml += '    <priority>0.6</priority>\n';
      xml += '  </url>\n';
    }
  }

  // 2. Locations
  const { data: locationData } = await supabase.from('locations').select('id, created_at'); // locations might not have updated_at
  if (locationData) {
    for (const item of locationData) {
      xml += '  <url>\n';
      xml += `    <loc>${BASE_URL}/locations/${item.id}</loc>\n`;
      xml += `    <lastmod>${item.created_at ? new Date(item.created_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]}</lastmod>\n`;
      xml += '    <changefreq>weekly</changefreq>\n';
      xml += '    <priority>0.6</priority>\n';
      xml += '  </url>\n';
    }
  }

  // 3. Productions
  const { data: productionData } = await supabase.from('production_houses').select('id, created_at');
  if (productionData) {
    for (const item of productionData) {
      xml += '  <url>\n';
      xml += `    <loc>${BASE_URL}/productions/${item.id}</loc>\n`;
      xml += `    <lastmod>${item.created_at ? new Date(item.created_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]}</lastmod>\n`;
      xml += '    <changefreq>weekly</changefreq>\n';
      xml += '    <priority>0.6</priority>\n';
      xml += '  </url>\n';
    }
  }

  xml += '</urlset>';

  if (!fs.existsSync(PUBLIC_DIR)){
    // fallback if scripts dir is not where we expect or public doesn't exist relative to it
     console.error(`Public directory not found at ${PUBLIC_DIR}`);
  }

  const sitemapPath = path.join(PUBLIC_DIR, 'sitemap.xml');
  fs.writeFileSync(sitemapPath, xml);

  console.log(`Sitemap generated at ${sitemapPath}`);
}

generateSitemap().catch(err => {
  console.error('Error generating sitemap:', err);
  process.exit(1);
});
