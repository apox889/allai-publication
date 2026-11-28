import fs from 'fs';
import path from 'path';

const adPath = path.resolve('src/data/active-ad.json');

const args = process.argv.slice(2);
const params = {};

for (let i = 0; i < args.length; i++) {
  if (args[i].startsWith('--')) {
    const key = args[i].replace(/^--/, '');
    const val = args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true;
    params[key] = val;
  }
}

let ad = {
  active: true,
  link: params.link || 'https://allai.news',
  headline: params.headline || 'Sponsored Partner on All AI',
  sponsor: params.sponsor || 'Partner Sponsor',
  image_url: params.image || '',
  cta: params.cta || 'Visit ↗',
};

if (params.disable || params.link === 'none' || params.link === 'disable') {
  ad.active = false;
}

fs.writeFileSync(adPath, JSON.stringify(ad, null, 2), 'utf-8');
console.log(`[Ad Manager] Updated active ad:`, ad);
