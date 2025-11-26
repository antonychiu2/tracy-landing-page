export function generateWelcomeEmail(
  firstName: string | null,
  referralLink: string
): { html: string; text: string } {
  const greeting = firstName ? `Hey ${firstName}!` : 'Hey!';

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Tracy</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      background-color: #f5f5f5;
      line-height: 1.6;
    }
    .email-container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
    }
    .header {
      background-color: #ffffff;
      padding: 32px 40px 24px;
      text-align: center;
      border-bottom: 1px solid #e5e5e5;
    }
    .logo {
      font-size: 28px;
      font-weight: 700;
      color: #1a1a1a;
      text-decoration: none;
    }
    .content {
      padding: 40px;
      color: #1a1a1a;
    }
    .greeting {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 24px;
      color: #1a1a1a;
    }
    .message {
      font-size: 16px;
      line-height: 1.6;
      color: #404040;
      margin-bottom: 20px;
    }
    .mobb-section {
      background-color: #f8f9fa;
      padding: 24px;
      border-radius: 8px;
      margin: 28px 0;
    }
    .mobb-section p {
      margin: 0 0 16px 0;
      font-size: 15px;
      color: #404040;
    }
    .mobb-link {
      color: #2563eb;
      text-decoration: none;
      font-weight: 500;
    }
    .mobb-link:hover {
      text-decoration: underline;
    }
    .referral-section {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 32px 28px;
      border-radius: 12px;
      margin: 32px 0;
      text-align: center;
    }
    .referral-title {
      color: #ffffff;
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 12px;
    }
    .referral-subtitle {
      color: rgba(255, 255, 255, 0.9);
      font-size: 14px;
      margin-bottom: 20px;
    }
    .referral-link-container {
      background-color: #ffffff;
      padding: 16px 20px;
      border-radius: 8px;
      margin: 16px 0;
      word-break: break-all;
    }
    .referral-link {
      color: #2563eb;
      text-decoration: none;
      font-size: 15px;
      font-weight: 500;
    }
    .cta-button {
      display: inline-block;
      background-color: #ffffff;
      color: #667eea;
      padding: 14px 32px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      font-size: 15px;
      margin-top: 8px;
    }
    .cta-button:hover {
      background-color: #f8f9fa;
    }
    .next-steps {
      font-size: 15px;
      color: #404040;
      margin: 28px 0;
      padding-top: 24px;
      border-top: 1px solid #e5e5e5;
    }
    .footer {
      background-color: #f8f9fa;
      padding: 32px 40px;
      text-align: center;
      font-size: 13px;
      color: #737373;
      border-top: 1px solid #e5e5e5;
    }
    .footer-signature {
      font-size: 15px;
      color: #404040;
      margin-bottom: 24px;
      font-weight: 500;
    }
    .footer-links {
      margin-top: 16px;
    }
    .footer-link {
      color: #2563eb;
      text-decoration: none;
      margin: 0 8px;
    }
    .footer-link:hover {
      text-decoration: underline;
    }
    @media only screen and (max-width: 600px) {
      .content {
        padding: 24px 20px;
      }
      .header {
        padding: 24px 20px 20px;
      }
      .referral-section {
        padding: 24px 20px;
      }
      .footer {
        padding: 24px 20px;
      }
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="header">
      <div class="logo">Mobb</div>
    </div>

    <div class="content">
      <div class="greeting">${greeting}</div>

      <p class="message">
        Thanks for signing up for early access to <strong>Tracy</strong>. We'll let you know the moment it's ready so you can be among the first to try it.
      </p>

      <div class="mobb-section">
        <p>
          In the meantime, a little about us: <strong>Mobb</strong> helps dev teams ship secure code without slowing down. Our flagship product, <strong>Mobb Fixer</strong>, automates vulnerability remediation — and we just launched <strong>Vibe Shield</strong> to help teams secure AI-generated code.
        </p>
        <p>
          If you're doing any vibe coding, Vibe Shield might be worth a look while you wait:
          <a href="https://mobb.ai/products/vibe-shield" class="mobb-link">Learn about Vibe Shield →</a>
        </p>
      </div>

      <div class="referral-section">
        <div class="referral-title">🎁 Want priority access?</div>
        <div class="referral-subtitle">Share your referral link and move to the front of the line when we launch</div>

        <div class="referral-link-container">
          <a href="${referralLink}" class="referral-link">${referralLink}</a>
        </div>

        <a href="${referralLink}" class="cta-button">Copy & Share Your Link</a>
      </div>

      <div class="next-steps">
        <strong>What happens next:</strong><br>
        We'll email you as soon as Tracy is ready for early access.
      </div>
    </div>

    <div class="footer">
      <div class="footer-signature">
        Talk soon,<br>
        <strong>The Mobb Team</strong>
      </div>

      <p>
        Mobb Security<br>
        Building tools for secure software development
      </p>

      <div class="footer-links">
        <a href="https://mobb.ai" class="footer-link">Website</a>
        <a href="https://twitter.com/mobbdev" class="footer-link">Twitter</a>
        <a href="https://linkedin.com/company/mobb-ai" class="footer-link">LinkedIn</a>
      </div>

      <p style="margin-top: 20px; font-size: 12px; color: #999;">
        You're receiving this email because you signed up for Tracy early access at tracy.mobb.ai
      </p>
    </div>
  </div>
</body>
</html>
  `;

  const text = `
${greeting}

Thanks for signing up for early access to Tracy. We'll let you know the moment it's ready so you can be among the first to try it.

In the meantime, a little about us: Mobb helps dev teams ship secure code without slowing down. Our flagship product, Mobb Fixer, automates vulnerability remediation — and we just launched Vibe Shield to help teams secure AI-generated code.

If you're doing any vibe coding, Vibe Shield might be worth a look while you wait:
https://mobb.ai/products/vibe-shield

---

WANT PRIORITY ACCESS?

Share your referral link and move to the front of the line when we launch:

${referralLink}

---

WHAT HAPPENS NEXT:
We'll email you as soon as Tracy is ready for early access.

Talk soon,
The Mobb Team

---

Mobb Security
Building tools for secure software development

Website: https://mobb.ai
Twitter: https://twitter.com/mobbdev
LinkedIn: https://linkedin.com/company/mobb-ai

You're receiving this email because you signed up for Tracy early access at tracy.mobb.ai
  `.trim();

  return { html, text };
}
