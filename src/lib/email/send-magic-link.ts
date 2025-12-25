import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendMagicLinkEmail(email: string, url: string) {
  try {
    // In development, log the magic link
    if (process.env.NODE_ENV === 'development') {
      console.log('-------------------------------------')
      console.log('Magic Link for:', email)
      console.log('URL:', url)
      console.log('-------------------------------------')
    }

    // Only send email if RESEND_API_KEY is configured
    if (!process.env.RESEND_API_KEY) {
      console.log('RESEND_API_KEY not configured, skipping email send')
      return
    }

    await resend.emails.send({
      from: 'Data Governance Pulse <noreply@yourdomain.com>',
      to: email,
      subject: 'Sign in to Data Governance Pulse',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; background-color: #f9fafb;">
            <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
              <tr>
                <td>
                  <div style="background-color: #000000; padding: 24px; text-align: center;">
                    <h1 style="color: #ffffff; margin: 0; font-size: 18px; font-weight: 300; letter-spacing: 0.1em; text-transform: uppercase;">
                      Data Governance Pulse
                    </h1>
                  </div>
                  <div style="background-color: #ffffff; padding: 40px; border: 1px solid #e5e7eb;">
                    <h2 style="color: #111827; margin: 0 0 16px; font-size: 20px; font-weight: 400;">
                      Sign in to your account
                    </h2>
                    <p style="color: #6b7280; margin: 0 0 24px; font-size: 14px; line-height: 1.6;">
                      Click the button below to sign in to your Data Governance Pulse account.
                      This link will expire in 24 hours.
                    </p>
                    <a href="${url}" style="display: inline-block; background-color: #000000; color: #ffffff; padding: 12px 24px; text-decoration: none; font-size: 11px; font-weight: 500; letter-spacing: 0.05em; text-transform: uppercase;">
                      Sign In
                    </a>
                    <p style="color: #9ca3af; margin: 24px 0 0; font-size: 12px;">
                      If you didn't request this email, you can safely ignore it.
                    </p>
                  </div>
                  <div style="padding: 24px; text-align: center;">
                    <p style="color: #9ca3af; margin: 0; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em;">
                      Data Governance Pulse
                    </p>
                  </div>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
    })
  } catch (error) {
    console.error('Failed to send magic link email:', error)
    throw error
  }
}
