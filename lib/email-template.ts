import { siteConfig } from "@/lib/site-config"

export interface ContactEmailPayload {
  name: string
  phone: string
  email?: string
  locationText: string
  serviceTitle: string
  urgencyLabel: string
  vrm?: string
  tyreSize?: string
  notes?: string
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}

/**
 * Clean, responsive HTML + plain-text email template sent to the business mailbox.
 */
export function buildContactEnquiryEmail(payload: ContactEmailPayload) {
  const safeName = escapeHtml(payload.name)
  const safePhone = escapeHtml(payload.phone)
  const safeEmail = payload.email ? escapeHtml(payload.email) : "Not provided"
  const safeLocation = escapeHtml(payload.locationText)
  const safeService = escapeHtml(payload.serviceTitle)
  const safeUrgency = escapeHtml(payload.urgencyLabel)
  const safeVrm = payload.vrm ? escapeHtml(payload.vrm.toUpperCase()) : "Not provided"
  const safeTyreSize = payload.tyreSize ? escapeHtml(payload.tyreSize) : "Not provided"
  const safeNotes = payload.notes ? escapeHtml(payload.notes) : "No extra notes provided."

  const telHref = `tel:${payload.phone.replace(/\s+/g, "")}`
  const waMessage = encodeURIComponent(
    `Hi ${payload.name}, thanks for contacting ${siteConfig.name} regarding ${payload.serviceTitle} in ${payload.locationText}.`
  )
  const cleanPhoneDigits = payload.phone.replace(/[^0-9]/g, "")
  const ukWaDigits = cleanPhoneDigits.startsWith("0")
    ? `44${cleanPhoneDigits.slice(1)}`
    : cleanPhoneDigits
  const waCustomerHref = ukWaDigits
    ? `https://wa.me/${ukWaDigits}?text=${waMessage}`
    : siteConfig.whatsappHref

  const subject = `[${payload.urgencyLabel}] Tyre Enquiry — ${payload.locationText} (${payload.name})`

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#EDF2F6;font-family:Arial,Helvetica,sans-serif;color:#09111B;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#EDF2F6;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #DCE3EC;">
            <!-- Header -->
            <tr>
              <td style="background-color:#0A131F;padding:22px 24px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td>
                      <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#FFD025;">
                        ${escapeHtml(siteConfig.name)}
                      </p>
                      <h1 style="margin:6px 0 0;font-size:20px;line-height:1.3;color:#FBFDFE;">
                        New Website Tyre Enquiry
                      </h1>
                    </td>
                    <td align="right" valign="top">
                      <span style="display:inline-block;background-color:#FFD025;color:#0A131F;font-size:11px;font-weight:700;padding:5px 10px;border-radius:999px;text-transform:uppercase;">
                        ${safeUrgency}
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Body Details -->
            <tr>
              <td style="padding:24px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #EDF2F6;width:38%;font-size:12px;font-weight:700;text-transform:uppercase;color:#5B6778;">Customer Name</td>
                    <td style="padding:10px 0;border-bottom:1px solid #EDF2F6;font-size:14px;font-weight:600;color:#09111B;">${safeName}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #EDF2F6;font-size:12px;font-weight:700;text-transform:uppercase;color:#5B6778;">Phone Number</td>
                    <td style="padding:10px 0;border-bottom:1px solid #EDF2F6;font-size:14px;font-weight:700;color:#0053C4;">
                      <a href="${escapeHtml(telHref)}" style="color:#0053C4;text-decoration:none;">${safePhone}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #EDF2F6;font-size:12px;font-weight:700;text-transform:uppercase;color:#5B6778;">Customer Email</td>
                    <td style="padding:10px 0;border-bottom:1px solid #EDF2F6;font-size:14px;color:#09111B;">${safeEmail}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #EDF2F6;font-size:12px;font-weight:700;text-transform:uppercase;color:#5B6778;">Town / Location</td>
                    <td style="padding:10px 0;border-bottom:1px solid #EDF2F6;font-size:14px;font-weight:600;color:#09111B;">${safeLocation}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #EDF2F6;font-size:12px;font-weight:700;text-transform:uppercase;color:#5B6778;">Service Needed</td>
                    <td style="padding:10px 0;border-bottom:1px solid #EDF2F6;font-size:14px;color:#09111B;">${safeService}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #EDF2F6;font-size:12px;font-weight:700;text-transform:uppercase;color:#5B6778;">Vehicle Reg</td>
                    <td style="padding:10px 0;border-bottom:1px solid #EDF2F6;font-size:14px;font-family:monospace;font-weight:700;color:#09111B;">${safeVrm}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #EDF2F6;font-size:12px;font-weight:700;text-transform:uppercase;color:#5B6778;">Tyre Size</td>
                    <td style="padding:10px 0;border-bottom:1px solid #EDF2F6;font-size:14px;font-family:monospace;color:#09111B;">${safeTyreSize}</td>
                  </tr>
                </table>

                <div style="margin-top:18px;padding:14px 16px;background-color:#FBFDFE;border:1px solid #DCE3EC;border-radius:12px;">
                  <p style="margin:0 0 6px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.8px;color:#5B6778;">
                    Driver Notes
                  </p>
                  <p style="margin:0;font-size:14px;line-height:1.5;color:#09111B;white-space:pre-line;">${safeNotes}</p>
                </div>

                <!-- Quick Actions -->
                <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:22px;">
                  <tr>
                    <td style="padding-right:10px;">
                      <a href="${escapeHtml(telHref)}" style="display:inline-block;background-color:#0053C4;color:#FFFFFF;font-size:13px;font-weight:700;text-decoration:none;padding:11px 18px;border-radius:10px;">
                        Call ${safePhone}
                      </a>
                    </td>
                    <td>
                      <a href="${escapeHtml(waCustomerHref)}" style="display:inline-block;background-color:#008838;color:#FFFFFF;font-size:13px;font-weight:700;text-decoration:none;padding:11px 18px;border-radius:10px;">
                        Message on WhatsApp
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background-color:#F7FAFC;padding:14px 24px;border-top:1px solid #EDF2F6;font-size:12px;color:#5B6778;">
                Sent from the ${escapeHtml(siteConfig.name)} website contact form • ${escapeHtml(siteConfig.location.baseSummary)}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`

  const text = [
    `${siteConfig.name} — New Contact Form Enquiry (${payload.urgencyLabel})`,
    `--------------------------------------------------`,
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email || "Not provided"}`,
    `Location: ${payload.locationText}`,
    `Service: ${payload.serviceTitle}`,
    `Vehicle Reg: ${payload.vrm ? payload.vrm.toUpperCase() : "Not provided"}`,
    `Tyre Size: ${payload.tyreSize || "Not provided"}`,
    `Notes: ${payload.notes || "None"}`,
  ].join("\n")

  return { subject, html, text }
}

/**
 * Simple polite confirmation email sent back to the customer when they provide an email address.
 */
export function buildCustomerConfirmationEmail(payload: ContactEmailPayload) {
  const safeName = escapeHtml(payload.name)
  const safeService = escapeHtml(payload.serviceTitle)
  const safeLocation = escapeHtml(payload.locationText)

  const subject = `We received your enquiry — ${siteConfig.name}`

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#EDF2F6;font-family:Arial,Helvetica,sans-serif;color:#09111B;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#EDF2F6;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #DCE3EC;">
            <tr>
              <td style="background-color:#0A131F;padding:20px 24px;">
                <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#FFD025;">
                  ${escapeHtml(siteConfig.name)}
                </p>
                <h1 style="margin:6px 0 0;font-size:19px;color:#FBFDFE;">
                  Thanks ${safeName}, we have your message
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding:24px;font-size:14px;line-height:1.6;color:#09111B;">
                <p style="margin:0 0 12px;">
                  We have received your request for <strong>${safeService}</strong> in <strong>${safeLocation}</strong> and will get back to you shortly.
                </p>
                <p style="margin:0 0 18px;color:#475569;">
                  Need urgent roadside assistance right now? Call or WhatsApp us 24/7 on <strong>${escapeHtml(siteConfig.phoneDisplay)}</strong>.
                </p>
                <a href="${escapeHtml(siteConfig.phoneHref)}" style="display:inline-block;background-color:#0053C4;color:#FFFFFF;font-size:13px;font-weight:700;text-decoration:none;padding:10px 18px;border-radius:10px;">
                  Call ${escapeHtml(siteConfig.phoneDisplay)}
                </a>
              </td>
            </tr>
            <tr>
              <td style="background-color:#F7FAFC;padding:14px 24px;border-top:1px solid #EDF2F6;font-size:12px;color:#5B6778;">
                ${escapeHtml(siteConfig.name)} • ${escapeHtml(siteConfig.location.baseSummary)} • Open 24/7
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`

  const text = [
    `Hi ${payload.name},`,
    ``,
    `Thanks for contacting ${siteConfig.name}.`,
    `We have received your request for ${payload.serviceTitle} in ${payload.locationText} and will respond shortly.`,
    ``,
    `For urgent 24/7 roadside help, call or WhatsApp: ${siteConfig.phoneDisplay}`,
  ].join("\n")

  return { subject, html, text }
}
