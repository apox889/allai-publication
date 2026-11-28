import fs from 'fs';
import path from 'path';

const apiKey = process.env.RESEND_API_KEY;
const subscribersPath = path.resolve('src/data/subscribers.json');

async function sendNewsletter(issueFile) {
  if (!apiKey) {
    console.error("Error: RESEND_API_KEY is not set.");
    process.exit(1);
  }

  if (!fs.existsSync(subscribersPath)) {
    console.error("No subscribers file found.");
    process.exit(1);
  }

  const subscribers = JSON.parse(fs.readFileSync(subscribersPath, 'utf-8'));
  const activeEmails = subscribers.filter(s => s.status === 'active').map(s => s.email);

  if (activeEmails.length === 0) {
    console.log("No active subscribers to send to.");
    return;
  }

  const content = fs.readFileSync(issueFile, 'utf-8');

  console.log(`Sending weekly newsletter to ${activeEmails.length} subscribers...`);

  for (const email of activeEmails) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'User-Agent': 'AllAI-Publication/1.0',
        },
        body: JSON.stringify({
          from: 'All AI Weekly <onboarding@resend.dev>',
          to: [email],
          subject: 'All AI Weekly Digest: Verified Signal & Quiet Releases',
          text: content,
          headers: {
            'List-Unsubscribe': '<https://allai.news/unsubscribe>',
            'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
          },
        }),
      });

      if (res.ok) {
        console.log(`✓ Delivered to ${email}`);
      } else {
        const err = await res.text();
        console.error(`✗ Failed for ${email}:`, err);
      }
    } catch (e) {
      console.error(`✗ Error for ${email}:`, e.message);
    }
  }

  console.log("Newsletter dispatch run complete!");
}

const args = process.argv.slice(2);
if (args[0]) {
  sendNewsletter(args[0]);
} else {
  console.log("Usage: node send-newsletter.js <path-to-issue.md>");
}
