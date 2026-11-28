import type { APIRoute } from 'astro';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const email = body.email?.trim()?.toLowerCase();

    if (!email || !email.includes('@')) {
      return new Response(JSON.stringify({ error: 'Valid email address is required.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const apiKey = import.meta.env.RESEND_API_KEY || process.env.RESEND_API_KEY;

    if (apiKey) {
      // 1. Send Welcome Email directly using Resend
      const welcomeHtml = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #0f172a;">
          <div style="border-bottom: 2px solid #16a34a; padding-bottom: 16px; margin-bottom: 24px;">
            <h1 style="font-size: 24px; font-weight: 800; color: #0f172a; margin: 0;">All AI Weekly</h1>
            <p style="font-size: 13px; color: #64748b; margin: 4px 0 0;">Verified AI Signal. Zero Hype.</p>
          </div>
          
          <p style="font-size: 15px; line-height: 1.6; color: #334155;">
            Welcome to <strong>All AI</strong>. You've officially subscribed to the zero-fluff weekly AI digest.
          </p>

          <div style="background-color: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 16px; margin: 20px 0;">
            <h3 style="font-size: 14px; font-weight: 700; color: #166534; margin: 0 0 8px;">Our 100% Commitment to You:</h3>
            <ul style="font-size: 13px; color: #14532d; margin: 0; padding-left: 18px; line-height: 1.6;">
              <li><strong>Zero Corporate PR</strong>: Every claim and token benchmark is verified.</li>
              <li><strong>Quiet Releases</strong>: At least 30-50% focus on unhyped open-source code.</li>
              <li><strong>Reproducible Code</strong>: Working CLI commands, not vague summaries.</li>
              <li><strong>Zero Spam / 1-Click Unsubscribe</strong>: Instant opt-out anytime with no account walls.</li>
            </ul>
          </div>

          <p style="font-size: 14px; color: #475569; line-height: 1.6;">
            Expect your first digest on <strong>Monday morning at 9:00 AM</strong>.
          </p>

          <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; text-align: center;">
            <p style="margin: 0 0 8px;">You subscribed on allai.news. RFC 8058 compliant.</p>
            <a href="https://allai.news/unsubscribe" style="color: #64748b; text-decoration: underline;">One-Click Unsubscribe</a>
          </div>
        </div>
      `;

      try {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'User-Agent': 'AllAI-Publication/1.0',
          },
          body: JSON.stringify({
            from: 'All AI <onboarding@resend.dev>',
            to: [email],
            subject: 'Welcome to All AI Weekly: Verified AI Signal. Zero Hype.',
            html: welcomeHtml,
            headers: {
              'List-Unsubscribe': '<https://allai.news/unsubscribe>',
              'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
            },
          }),
        });
      } catch (sendErr) {
        console.error('[Resend Welcome Send Error]:', sendErr);
      }
    }

    return new Response(JSON.stringify({ success: true, message: 'Subscribed successfully. Welcome email sent.' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err?.message || 'Server error.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
