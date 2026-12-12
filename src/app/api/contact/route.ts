import { NextResponse } from "next/server"
import { Resend } from "resend"
import { SITE_CONFIG } from "@/config/site"

const PROJECT_TYPES = [
  "Internship Opportunity",
  "Freelance Project",
  "Collaboration",
  "General Inquiry",
  "Other",
] as const

type ProjectTypeOption = (typeof PROJECT_TYPES)[number]

interface ContactRequestBody {
  fullName?: unknown
  email?: unknown
  subject?: unknown
  projectType?: unknown
  message?: unknown
  website?: unknown // Honeypot field for spam bots
  formStartedAt?: unknown // Timestamp check for instant bot submissions
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_MAX_REQUESTS = 5
const MIN_HUMAN_SUBMIT_MS = 1_500
const DUPLICATE_WINDOW_MS = 30_000

const ipRequestLog = new Map<string, number[]>()
const recentSubmissions = new Map<string, number>()

function isDuplicateSubmission(key: string): boolean {
  const now = Date.now()
  for (const [entryKey, timestamp] of recentSubmissions.entries()) {
    if (now - timestamp >= DUPLICATE_WINDOW_MS) {
      recentSubmissions.delete(entryKey)
    }
  }
  const previous = recentSubmissions.get(key)
  return typeof previous === "number" && now - previous < DUPLICATE_WINDOW_MS
}

function recordSubmission(key: string) {
  recentSubmissions.set(key, Date.now())
}

function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return ""
  return value
    .replace(/[\r\n\t]+/g, " ")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength)
}

function sanitizeMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return ""
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength)
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown"
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown"
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (ipRequestLog.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  )
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequestLog.set(ip, recent)
    return true
  }
  recent.push(now)
  ipRequestLog.set(ip, recent)
  return false
}

function getMailConfiguration() {
  const resendApiKey = process.env.RESEND_API_KEY?.trim()
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT?.trim()
  const toEmail =
    process.env.CONTACT_EMAIL?.trim() ||
    process.env.CONTACT_TO_EMAIL?.trim() ||
    SITE_CONFIG.contact.email
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>"

  const provider = resendApiKey
    ? "resend"
    : formspreeEndpoint
      ? "formspree"
      : null

  return {
    configured: Boolean(provider),
    provider,
    resendApiKey,
    formspreeEndpoint,
    toEmail,
    fromEmail,
  }
}

export async function GET() {
  const config = getMailConfiguration()
  return NextResponse.json({
    configured: config.configured,
    provider: config.provider,
  })
}

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request)
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          code: "RATE_LIMITED",
          message: "Too many submission attempts. Please wait a minute and try again.",
        },
        { status: 429 }
      )
    }

    let body: ContactRequestBody
    try {
      body = (await request.json()) as ContactRequestBody
    } catch {
      return NextResponse.json(
        {
          ok: false,
          code: "INVALID_JSON",
          message: "Invalid request payload.",
        },
        { status: 400 }
      )
    }

    // Basic spam protection: honeypot & sub-second submission guard
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: false,
          code: "SPAM_DETECTED",
          message: "Submission blocked by spam verification.",
        },
        { status: 400 }
      )
    }

    if (typeof body.formStartedAt === "number" && Number.isFinite(body.formStartedAt)) {
      const elapsed = Date.now() - body.formStartedAt
      if (elapsed >= 0 && elapsed < MIN_HUMAN_SUBMIT_MS) {
        return NextResponse.json(
          {
            ok: false,
            code: "TOO_FAST",
            message: "Please take a moment to review your message before sending.",
          },
          { status: 400 }
        )
      }
    }

    const fullName = sanitizeSingleLine(body.fullName, 100)
    const email = sanitizeSingleLine(body.email, 160).toLowerCase()
    const subject = sanitizeSingleLine(body.subject, 160)
    const projectType = sanitizeSingleLine(body.projectType, 60)
    const message = sanitizeMultiline(body.message, 3000)

    const fieldErrors: Record<string, string> = {}

    if (fullName.length < 2) {
      fieldErrors.fullName = "Please enter your full name (at least 2 characters)."
    }
    if (!EMAIL_PATTERN.test(email)) {
      fieldErrors.email = "Please enter a valid email address."
    }
    if (subject.length < 3) {
      fieldErrors.subject = "Please add a short subject (at least 3 characters)."
    }
    if (!PROJECT_TYPES.includes(projectType as ProjectTypeOption)) {
      fieldErrors.projectType = "Please select a valid project type."
    }
    if (message.length < 10) {
      fieldErrors.message = "Please write a message of at least 10 characters."
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: "Please fix the highlighted form fields.",
          fieldErrors,
        },
        { status: 400 }
      )
    }

    const submissionKey = `${email}|${projectType}|${subject}|${message}`
    if (isDuplicateSubmission(submissionKey)) {
      return NextResponse.json(
        {
          ok: false,
          code: "DUPLICATE_SUBMISSION",
          message:
            "This message was just sent. Please wait a moment before submitting again.",
        },
        { status: 409 }
      )
    }

    const mailConfig = getMailConfiguration()

    if (!mailConfig.configured) {
      return NextResponse.json(
        {
          ok: false,
          code: "NOT_CONFIGURED",
          message:
            "Server email delivery is not configured yet. Add RESEND_API_KEY (or FORMSPREE_ENDPOINT) in .env.local to activate form delivery, or contact directly via Email or WhatsApp.",
        },
        { status: 503 }
      )
    }

    if (mailConfig.provider === "resend" && mailConfig.resendApiKey) {
      const resend = new Resend(mailConfig.resendApiKey)
      const { data, error } = await resend.emails.send({
        from: mailConfig.fromEmail,
        to: [mailConfig.toEmail],
        replyTo: email,
        subject: `[Portfolio · ${projectType}] ${subject}`,
        text: [
          `New portfolio contact submission`,
          `Name: ${fullName}`,
          `Email: ${email}`,
          `Project Type: ${projectType}`,
          `Subject: ${subject}`,
          "",
          "Message:",
          message,
        ].join("\n"),
        html: `
          <div style="font-family:Inter,Arial,sans-serif;color:#111111;line-height:1.6;">
            <h2 style="margin:0 0 12px;">New Portfolio Message</h2>
            <p style="margin:4px 0;"><strong>Name:</strong> ${escapeHtml(fullName)}</p>
            <p style="margin:4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p style="margin:4px 0;"><strong>Project Type:</strong> ${escapeHtml(projectType)}</p>
            <p style="margin:4px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
            <hr style="border:none;border-top:1px solid #EAEAEA;margin:16px 0;" />
            <p style="white-space:pre-line;margin:0;">${escapeHtml(message)}</p>
          </div>
        `,
      })

      if (error || !data?.id) {
        console.error("[/api/contact] Resend SDK error:", error)
        return NextResponse.json(
          {
            ok: false,
            code: "DELIVERY_FAILED",
            message:
              error?.message ||
              "Email provider rejected the submission. Please verify RESEND_API_KEY and CONTACT_FROM_EMAIL, or send directly via Email/WhatsApp.",
          },
          { status: 502 }
        )
      }

      recordSubmission(submissionKey)

      return NextResponse.json({
        ok: true,
        id: data.id,
        message: "Thank you! Your message has been delivered to Piyush Chandra.",
      })
    }

    if (mailConfig.provider === "formspree" && mailConfig.formspreeEndpoint) {
      const formspreeResponse = await fetch(mailConfig.formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: fullName,
          email,
          subject: `[${projectType}] ${subject}`,
          projectType,
          message,
        }),
      })

      if (!formspreeResponse.ok) {
        console.error("[/api/contact] Formspree API error:", formspreeResponse.status)
        return NextResponse.json(
          {
            ok: false,
            code: "DELIVERY_FAILED",
            message:
              "Form endpoint returned an error. Please verify FORMSPREE_ENDPOINT or reach out directly via Email/WhatsApp.",
          },
          { status: 502 }
        )
      }

      return NextResponse.json({
        ok: true,
        message: "Thank you! Your message has been sent to Piyush Chandra.",
      })
    }

    return NextResponse.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        message: "Email service configuration is incomplete.",
      },
      { status: 503 }
    )
  } catch (error) {
    console.error("[/api/contact] Unexpected error:", error)
    return NextResponse.json(
      {
        ok: false,
        code: "SERVER_ERROR",
        message: "An unexpected error occurred while sending your message.",
      },
      { status: 500 }
    )
  }
}
