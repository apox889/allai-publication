const apiKey = process.env.RESEND_API_KEY;
const audienceId = process.env.RESEND_AUDIENCE_ID;

async function fetchSubscribers() {
  if (!apiKey || !audienceId) {
    console.log(JSON.stringify({
      status: 'unconfigured',
      message: 'RESEND_API_KEY or RESEND_AUDIENCE_ID is not configured in environment.',
      subscribers: [],
      instructions: 'Add RESEND_API_KEY and RESEND_AUDIENCE_ID to your environment variables or Vercel dashboard.',
    }, null, 2));
    return;
  }

  try {
    const res = await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      const err = await res.text();
      console.error(JSON.stringify({ error: err }, null, 2));
      return;
    }

    const data = await res.json();
    console.log(JSON.stringify({
      status: 'success',
      total: data.data ? data.data.length : 0,
      subscribers: data.data || [],
    }, null, 2));
  } catch (err) {
    console.error(JSON.stringify({ error: err.message }, null, 2));
  }
}

fetchSubscribers();
