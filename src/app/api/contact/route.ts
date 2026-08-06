import { NextResponse } from 'next/server'
import { Resend } from 'resend'

type ContactBody = {
  name?: string
  email?: string
  message?: string
  company?: string
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody
    const { name, email, message, company } = body

    if (company) {
      return NextResponse.json({ ok: true })
    }

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 })
    }

    if (!isValidEmail(email.trim())) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
    }

    const apiKey = process.env.RESEND_API_KEY
    const to = process.env.CONTACT_TO_EMAIL
    const from = process.env.CONTACT_FROM_EMAIL ?? 'ONYATTA Contact <onboarding@resend.dev>'

    if (!apiKey || !to) {
      console.error('Missing RESEND_API_KEY or CONTACT_TO_EMAIL')
      return NextResponse.json(
        { error: 'Contact form is not configured yet. Please try again later.' },
        { status: 503 },
      )
    }

    const resend = new Resend(apiKey)
    const safeName = name.trim()
    const safeEmail = email.trim()
    const safeMessage = message.trim()

    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: safeEmail,
      subject: `New message from ${safeName} — ONYATTA`,
      text: [
        `Name: ${safeName}`,
        `Email: ${safeEmail}`,
        '',
        'Message:',
        safeMessage,
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
          <h2 style="margin-bottom: 8px;">New contact form message</h2>
          <p><strong>Name:</strong> ${escapeHtml(safeName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
          <p style="margin-top: 20px;"><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(safeMessage)}</p>
        </div>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json({ error: 'Unable to send your message. Please try again.' }, { status: 502 })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}
