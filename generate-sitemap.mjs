import {writeFile} from 'node:fs/promises';
const base=(process.env.SITE_URL||'').replace(/\/$/,'');
if(!base||!/^https:\/\//.test(base)){console.error('Set SITE_URL to the verified production HTTPS domain before generating sitemap.xml.');process.exit(1)}
const paths=['/','/about','/services','/portfolio','/insights',...['web-development','custom-software','ai-machine-learning','business-automation','mobile-app-development','ui-ux-design','ecommerce-solutions','crm-business-systems','digital-growth','quality-assurance','cloud-devops','data-analytics'].map(x=>`/services/${x}`),...['bhubaneswar','cuttack','puri','rourkela'].map(x=>`/locations/${x}`)];
const xml=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(path=>`  <url><loc>${base}${path}</loc><changefreq>monthly</changefreq></url>`).join('\n')}\n</urlset>\n`;
await writeFile(new URL('../client/public/sitemap.xml',import.meta.url),xml);console.log(`Wrote sitemap for ${paths.length} URLs.`);
