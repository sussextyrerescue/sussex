import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import {
  buildContactEnquiryEmail,
  buildCustomerConfirmationEmail,
  type ContactEmailPayload,
} from "@/lib/email-template"
import { tyreServices } from "@/lib/data/services"

export const runtime = "nodejs"

interface ContactRequestBody {
  name?: string
  phone?: string
  email?: string
  locationText?: string
  serviceId?: string | null
  urgency?: string
  vrm?: string
  tyreSize?: string
  notes?: string
}

const urgencyLabels: Record<string, string> = {
  emergency: "Emergency ASAP",
  today: "Same-Day Slot",
  scheduled: "Book Ahead",
}

const DEFAULT_RECEIVER_EMAIL = "sussextyrerescue@gmail.com"

async function sendViaBrevo(params: {
  apiKey: string
  senderEmail: string
  senderName: string
  toEmail: string
  toName: string
  replyTo?: { email: string; name?: string }
  subject: string
  html: string
  text: string
}) {
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "api-key": params.apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      sender: {
        name: params.senderName,
        email: params.senderEmail,
      },
      to: [
        {
          email: params.toEmail,
          name: params.toName,
        },
      ],
      ...(params.replyTo ? { replyTo: params.replyTo } : {}),
      subject: params.subject,
      htmlContent: params.html,
      textContent: params.text,
    }),
  })

  if (!res.ok) {
    const errText = await res.text().catch(() => "")
    throw new Error(`Brevo API ${res.status}: ${errText}`)
  }
}

async function sendEnquiryViaBrevo(
  apiKey: string,
  payload: ContactEmailPayload
) {
  const receiverEmail =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() || DEFAULT_RECEIVER_EMAIL
  const senderEmail =
    process.env.BREVO_SENDER_EMAIL?.trim() || receiverEmail
  const senderName =
    process.env.BREVO_SENDER_NAME?.trim() || "Sussex Rapid Tyre Rescue"

  const enquiry = buildContactEnquiryEmail(payload)
  await sendViaBrevo({
    apiKey,
    senderEmail,
    senderName,
    toEmail: receiverEmail,
    toName: "Sussex Rapid Tyre Rescue",
    replyTo: payload.email
      ? { email: payload.email, name: payload.name }
      : undefined,
    subject: enquiry.subject,
    html: enquiry.html,
    text: enquiry.text,
  })

  if (payload.email) {
    const confirmation = buildCustomerConfirmationEmail(payload)
    await sendViaBrevo({
      apiKey,
      senderEmail,
      senderName,
      toEmail: payload.email,
      toName: payload.name,
      replyTo: { email: receiverEmail, name: senderName },
      subject: confirmation.subject,
      html: confirmation.html,
      text: confirmation.text,
    }).catch(() => {
      // Optional customer confirmation should not fail the main enquiry
    })
  }
}

export async function POST(request: Request) {
  let body: ContactRequestBody
  try {
    body = (await request.json()) as ContactRequestBody
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    )
  }

  const name = body.name?.trim() ?? ""
  const phone = body.phone?.trim() ?? ""
  const email = body.email?.trim() ?? ""
  const locationText = body.locationText?.trim() ?? ""

  if (!name || !phone || !locationText) {
    return NextResponse.json(
      { error: "Please fill in your name, phone number, and location." },
      { status: 400 }
    )
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    )
  }

  const serviceTitle =
    tyreServices.find((s) => s.id === body.serviceId)?.title ??
    "Mobile Tyre Fitting"
  const urgencyLabel = urgencyLabels[body.urgency ?? "today"] ?? "Same-Day Slot"

  const payload: ContactEmailPayload = {
    name,
    phone,
    email: email || undefined,
    locationText,
    serviceTitle,
    urgencyLabel,
    vrm: body.vrm?.trim() || undefined,
    tyreSize: body.tyreSize?.trim() || undefined,
    notes: body.notes?.trim() || undefined,
  }

  // 1. Primary: Brevo Transactional Email HTTP API (No SMTP required)
  const brevoApiKey = process.env.BREVO_API_KEY?.trim()
  if (brevoApiKey) {
    try {
      await sendEnquiryViaBrevo(brevoApiKey, payload)
      return NextResponse.json({ ok: true, provider: "brevo" })
    } catch (err) {
      console.error("Brevo send error:", err)
      return NextResponse.json(
        {
          error:
            "Could not send email via Brevo right now. Please check your Brevo API key / verified sender or call 07883 095002.",
        },
        { status: 500 }
      )
    }
  }

  // 2. Fallback: Optional SMTP via Nodemailer
  const smtpHost = process.env.SMTP_HOST?.trim()
  const smtpPort = Number(process.env.SMTP_PORT || "465")
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : smtpPort === 465
  const smtpUser = process.env.SMTP_USER?.trim()
  const smtpPass = process.env.SMTP_PASS?.trim()
  const smtpFrom = process.env.SMTP_FROM?.trim() || smtpUser
  const smtpTo =
    process.env.SMTP_TO?.trim() ||
    process.env.CONTACT_RECEIVER_EMAIL?.trim() ||
    smtpUser

  if (!smtpHost || !smtpUser || !smtpPass || !smtpFrom || !smtpTo) {
    return NextResponse.json(
      {
        error:
          "Email service is not configured yet. Add BREVO_API_KEY in .env.local (or Vercel env vars), or reach us directly on 07883 095002.",
      },
      { status: 503 }
    )
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  })

  try {
    const enquiry = buildContactEnquiryEmail(payload)
    await transporter.sendMail({
      from: smtpFrom,
      to: smtpTo,
      replyTo: payload.email || undefined,
      subject: enquiry.subject,
      html: enquiry.html,
      text: enquiry.text,
    })

    if (payload.email) {
      const confirmation = buildCustomerConfirmationEmail(payload)
      await transporter
        .sendMail({
          from: smtpFrom,
          to: payload.email,
          replyTo: smtpTo,
          subject: confirmation.subject,
          html: confirmation.html,
          text: confirmation.text,
        })
        .catch(() => {})
    }

    return NextResponse.json({ ok: true, provider: "smtp" })
  } catch (err) {
    console.error("SMTP send error:", err)
    return NextResponse.json(
      {
        error:
          "Could not send email right now. Please call or WhatsApp 07883 095002.",
      },
      { status: 500 }
    )
  }
}
