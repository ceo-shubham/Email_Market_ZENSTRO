import { Resend } from 'resend'

/**
 * Send email via Resend API
 */
export async function sendEmail({ to, subject, body, companyName, cfg }) {
  const resend = new Resend(cfg.resendKey)

  // Convert plain text to simple HTML with ZYANIX branding
  const htmlBody = plainTextToHTML(body, companyName)

  const result = await resend.emails.send({
    from: `${cfg.fromName} <${cfg.fromEmail}>`,
    to: [to],
    subject,
    text: body,  // Plain text version
    html: htmlBody,  // Branded HTML version
    headers: {
      'X-Entity-Ref-ID': `zyanix-${Date.now()}`,
    },
  })

  if (result.error) {
    throw new Error(result.error.message || 'Resend API error')
  }

  return result.data
}

/**
 * Convert plain text email body to branded HTML
 */
function plainTextToHTML(text, companyName) {
  const paragraphs = text
    .split('\n\n')
    .filter(p => p.trim())
    .map(p => `<p style="margin: 0 0 16px 0; color: #374151; line-height: 1.7;">${p.replace(/\n/g, '<br/>')}</p>`)
    .join('')

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
</head>
<body style="margin: 0; padding: 0; background-color: #f9fafb; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background: #f9fafb; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e2e8f0;">
          
          <!-- Top Accent Line -->
          <tr>
            <td style="background: #2563EB; height: 3px;"></td>
          </tr>

          <!-- Header -->
          <tr>
            <td style="background: #0F172A; padding: 24px 36px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <span style="font-size: 18px; font-weight: 700; color: #ffffff; letter-spacing: 1.5px; text-transform: uppercase;">ZYANIX</span>
                    <br/>
                    <span style="font-size: 11px; color: #94A3B8; letter-spacing: 1px; text-transform: uppercase;">Technology Solutions</span>
                  </td>
                  <td align="right">
                    <a href="https://zyanix.shop" style="font-size: 12px; color: #38BDF8; text-decoration: none;">zyanix.shop</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 32px 36px;">
              <div style="font-size: 14.5px; color: #1E293B; line-height: 1.65;">
                ${paragraphs}
              </div>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding: 0 36px;">
              <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 0;"/>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 20px 36px; background: #f8fafc;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <p style="margin: 0 0 4px 0; font-size: 13px; font-weight: 600; color: #0F172A;">ZYANIX Technology Solutions</p>
                    <p style="margin: 0 0 2px 0; font-size: 12px; color: #64748b;">support@zyanix.shop</p>
                    <p style="margin: 0 0 2px 0; font-size: 12px; color: #64748b;">+91 9193706066</p>
                  </td>
                  <td align="right" valign="top">
                    <span style="font-size: 11px; color: #64748b; font-family: monospace;">B2B Engineering</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>

        <!-- Unsubscribe notice -->
        <p style="margin: 16px 0 0 0; font-size: 11px; color: #94A3B8; text-align: center; line-height: 1.5;">
          You are receiving this commercial communication regarding relevant enterprise services.<br/>
          To decline future communications, reply to this email with "Unsubscribe".
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`
}
