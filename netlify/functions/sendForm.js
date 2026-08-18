// Netlify function: netlify/functions/sendForm.js
// Receives POST { name, email, message }
// If SENDGRID_API_KEY is set in Netlify env, sends email via SendGrid; otherwise returns ok (demo mode)

const fetch = require('node-fetch');

exports.handler = async function(event, context) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }
  let data;
  try {
    data = JSON.parse(event.body);
  } catch (err) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON' }) };
  }
  const { name, email, message } = data || {};
  if (!name || !email || !message) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Missing fields' }) };
  }

  const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
  const TO_EMAIL = process.env.TO_EMAIL || 'hello@calmpath.example';

  if (!SENDGRID_API_KEY) {
    // Demo mode: log and return success
    console.log('Received message (demo):', { name, email, message });
    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true, demo: true, message: 'Received (demo). Set SENDGRID_API_KEY to enable email delivery.' })
    };
  }

  // Send via SendGrid
  try {
    const payload = {
      personalizations: [{ to: [{ email: TO_EMAIL }] }],
      from: { email: email, name: name },
      subject: `Website contact from ${name}`,
      content: [{ type: 'text/plain', value: message }]
    };
    const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${SENDGRID_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const text = await res.text();
      console.error('SendGrid error', res.status, text);
      return { statusCode: 502, body: JSON.stringify({ error: 'Email provider error' }) };
    }
    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ error: 'Server error' }) };
  }
};