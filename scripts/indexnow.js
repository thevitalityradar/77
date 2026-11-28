/**
 * IndexNow automated submitter for 77 Reviews
 * Submits all pages to Bing & IndexNow search engines
 */

import https from 'node:https';
import { SITE_URL } from './site-config.js';
import { CANONICAL_ROUTES, getCanonicalUrl } from './routes-config.js';

const HOST = '77-reviews.vercel.app';
const KEY = 'b52a5a5e712e405d802997ad0f5579a7';
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;

const URL_LIST = CANONICAL_ROUTES.map(route => getCanonicalUrl(route.path));


async function submitToIndexNow(endpointHost, endpointPath = '/indexnow') {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: URL_LIST
    });

    const options = {
      hostname: endpointHost,
      port: 443,
      path: endpointPath,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(payload),
        'User-Agent': '77Reviews-IndexNow-Client/1.0'
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        resolve({
          endpoint: endpointHost,
          statusCode: res.statusCode,
          statusMessage: res.statusMessage,
          responseBody: data
        });
      });
    });

    req.on('error', (e) => {
      reject({ endpoint: endpointHost, error: e.message });
    });

    req.write(payload);
    req.end();
  });
}

async function main() {
  console.log(`Submitting ${URL_LIST.length} URLs to IndexNow for host ${HOST}...`);
  console.log(`Key location: ${KEY_LOCATION}`);

  const endpoints = ['api.indexnow.org', 'www.bing.com'];

  for (const ep of endpoints) {
    try {
      const res = await submitToIndexNow(ep);
      console.log(`[${ep}] Status: ${res.statusCode} ${res.statusMessage}`);
      if (res.statusCode === 200 || res.statusCode === 202) {
        console.log(`  -> Successfully submitted to ${ep}! (HTTP ${res.statusCode})`);
      } else {
        console.log(`  -> Response: ${res.responseBody || 'No body'}`);
      }
    } catch (err) {
      console.error(`[${ep}] Failed:`, err);
    }
  }
}

main();
