import fs from 'fs';
import path from 'path';

const subscribersPath = path.resolve('src/data/subscribers.json');

function listSubscribers() {
  if (!fs.existsSync(subscribersPath)) {
    console.log(JSON.stringify({ status: 'empty', total: 0, subscribers: [] }, null, 2));
    return;
  }

  try {
    const data = JSON.parse(fs.readFileSync(subscribersPath, 'utf-8'));
    console.log(JSON.stringify({
      status: 'success',
      total: data.length,
      subscribers: data,
    }, null, 2));
  } catch (err) {
    console.error(JSON.stringify({ error: err.message }, null, 2));
  }
}

listSubscribers();
