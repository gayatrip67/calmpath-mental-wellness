CalmPath — Mental Wellness Coach (Static site + Netlify function)

What's included
- index.html — main static site
- css/styles.css — styling with three visual variants and light/dark
- js/main.js — interactions, Calendly loader, breathing exercise, contact submit to Netlify function
- images/ — small SVG placeholders
- netlify/functions/sendForm.js — Netlify function to accept form submissions and optionally send email via SendGrid

Quick local preview
1. Open index.html in a browser for a static preview. Some features (Netlify function) won't work locally without a server.

Deploy to Netlify (recommended)
1. Create a new site at https://app.netlify.com/sites/new and connect your Git repo or drag & drop the project folder.
2. Netlify will publish the static site. For the Netlify function to work, ensure the deploy settings include the `netlify/functions` folder as functions (Netlify auto-detects when placed under project root).

Configure email delivery (optional)
- The function supports SendGrid. Create a SendGrid API key and set the Netlify environment variable SENDGRID_API_KEY to that value.
- Optionally set TO_EMAIL to the destination email address.
- If SENDGRID_API_KEY is not set, the function returns a demo response and logs the submission.

Calendly integration
- To embed Calendly in the booking modal, edit js/main.js and set the CALENDLY_URL constant to your Calendly scheduling URL, e.g.:
  const CALENDLY_URL = 'https://calendly.com/yourname/15min';
- Alternatively, host this site and click "Load Calendly" in the booking modal and follow instructions.

Notes & next steps
- Replace SVG placeholders in /images with real photos (optimize for web).
- Customize copy, colors, and fonts in css/styles.css and via the variant selector.
- For production email sending, configure SendGrid (or modify the function to use another provider) and keep API keys in Netlify environment variables.

How contact form works
- The contact form POSTs to /.netlify/functions/sendForm. In Netlify, this will route to netlify/functions/sendForm.js.
- The function validates fields and (if configured) sends email via SendGrid.

If you'd like, next steps I can do for you:
- Initialize a git repo here and make an initial commit
- Create a sample GitHub repo and push (you'll need to provide credentials or push yourself)
- Add real images and copy adjustments
- Wire up a real Calendly URL if you provide it

Enjoy — open index.html in your browser to preview.