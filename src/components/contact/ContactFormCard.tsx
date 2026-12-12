"use client"

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type RefObject,
} from "react"
import { motion, useReducedMotion } from "motion/react"
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  Mail,
  Send,
} from "lucide-react"
import { SITE_CONFIG } from "@/config/site"
import { WhatsAppIcon } from "@/components/WhatsAppIcon"

const PROJECT_TYPE_OPTIONS = [
  "Internship Opportunity",
  "Freelance Project",
  "Collaboration",
  "General Inquiry",
  "Other",
] as const

type ProjectTypeOption = (typeof PROJECT_TYPE_OPTIONS)[number]

interface FormValues {
  fullName: string
  email: string
  subject: string
  projectType: ProjectTypeOption
  message: string
  website: string
}

type FieldErrors = Partial<Record<keyof FormValues, string>>

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "not_configured"; message: string }
  | { state: "error"; message: string }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const SPRING_CARD = {
  type: "spring",
  stiffness: 340,
  damping: 26,
} as const

function validateForm(values: FormValues): FieldErrors {
  const errors: FieldErrors = {}

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters)."
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address."
  }
  if (values.subject.trim().length < 3) {
    errors.subject = "Please provide a clear subject (at least 3 characters)."
  }
  if (!PROJECT_TYPE_OPTIONS.includes(values.projectType)) {
    errors.projectType = "Please choose a project type."
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please include at least 10 characters in your message."
  }

  return errors
}

interface ContactFormCardProps {
  idPrefix?: string
  nameInputRef?: RefObject<HTMLInputElement | null>
  className?: string
}

export function ContactFormCard({
  idPrefix = "contact",
  nameInputRef,
  className = "",
}: ContactFormCardProps) {
  const shouldReduceMotion = useReducedMotion()
  const formStartRef = useRef<number>(Date.now())

  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    subject: "",
    projectType: "Internship Opportunity",
    message: "",
    website: "",
  })
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>({ state: "idle" })
  const [serverConfigured, setServerConfigured] = useState<boolean | null>(null)

  useEffect(() => {
    let active = true
    fetch("/api/contact")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { configured?: boolean } | null) => {
        if (active && data && typeof data.configured === "boolean") {
          setServerConfigured(data.configured)
        }
      })
      .catch(() => {
        // Silent fallback: submit handler still reports server status accurately
      })
    return () => {
      active = false
    }
  }, [])

  const handleFieldChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))

    if (fieldErrors[name as keyof FormValues]) {
      setFieldErrors((prev) => {
        const next = { ...prev }
        delete next[name as keyof FormValues]
        return next
      })
    }

    if (submitStatus.state === "error" || submitStatus.state === "not_configured") {
      setSubmitStatus({ state: "idle" })
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitStatus.state === "submitting") return

    const clientErrors = validateForm(values)
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors)
      setSubmitStatus({
        state: "error",
        message: "Please check the highlighted fields before sending.",
      })
      return
    }

    setFieldErrors({})
    setSubmitStatus({ state: "submitting" })

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          formStartedAt: formStartRef.current,
        }),
      })

      const payload = (await response.json()) as {
        ok?: boolean
        code?: string
        message?: string
        fieldErrors?: FieldErrors
      }

      if (response.ok && payload.ok) {
        setSubmitStatus({
          state: "success",
          message:
            payload.message ||
            "Your message has been delivered. Thank you for reaching out!",
        })
        setValues({
          fullName: "",
          email: "",
          subject: "",
          projectType: "Internship Opportunity",
          message: "",
          website: "",
        })
        formStartRef.current = Date.now()
        return
      }

      if (payload.fieldErrors) {
        setFieldErrors(payload.fieldErrors)
      }

      if (payload.code === "NOT_CONFIGURED" || response.status === 503) {
        setServerConfigured(false)
        setSubmitStatus({
          state: "not_configured",
          message:
            payload.message ||
            "Email service is not configured on the server yet.",
        })
        return
      }

      setSubmitStatus({
        state: "error",
        message:
          payload.message || "Unable to send your message right now. Please try again.",
      })
    } catch {
      setSubmitStatus({
        state: "error",
        message:
          "Network error while submitting the form. Please try again or reach out directly via Email or WhatsApp.",
      })
    }
  }

  const prefilledMailto = (() => {
    const subjectLine = values.subject.trim()
      ? `[${values.projectType}] ${values.subject.trim()}`
      : `[${values.projectType}] Portfolio Inquiry`
    const bodyText = [
      values.fullName.trim()
        ? `Hi Piyush,\n\nMy name is ${values.fullName.trim()}.`
        : "Hi Piyush,",
      values.message.trim(),
      values.email.trim() ? `\nReply to: ${values.email.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n\n")
    return `${SITE_CONFIG.contact.emailHref}?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(bodyText)}`
  })()

  const inputBaseClass =
    "mt-2 w-full rounded-2xl border bg-[#FFFFFF] px-4 py-3 text-sm text-[#111111] placeholder:text-[#777777]/70 transition-all duration-200 focus:outline-none focus:ring-2 dark:bg-[#141414] dark:text-[#F5F5F5] dark:placeholder:text-[#71717A]"

  const getFieldBorderClass = (field: keyof FormValues) =>
    fieldErrors[field]
      ? "border-red-500/70 focus:border-red-500 focus:ring-red-500/15 dark:border-red-400/70"
      : "border-[#EAEAEA] hover:border-[#111111]/25 focus:border-[#2563EB] focus:ring-[#2563EB]/15 dark:border-[#262626] dark:hover:border-white/25 dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/20"

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`w-full min-w-0 rounded-3xl border border-[#EAEAEA] bg-[#FFFFFF] p-5 shadow-[0_12px_40px_rgba(17,17,17,0.035)] dark:border-[#262626] dark:bg-[#141414] dark:shadow-[0_12px_40px_rgba(0,0,0,0.4)] sm:p-8 ${className}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EAEAEA] pb-5 dark:border-[#262626]">
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#2563EB] uppercase dark:text-[#60A5FA]">
            SEND A MESSAGE
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.025em] text-[#111111] dark:text-[#FFFFFF]">
            Project &amp; Inquiry Form
          </h2>
        </div>

        {serverConfigured !== null && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] ${
              serverConfigured
                ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                : "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                serverConfigured ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
            <span>{serverConfigured ? "Email Relay Ready" : "Env Setup Needed"}</span>
          </span>
        )}
      </div>

      {serverConfigured === false && submitStatus.state !== "not_configured" && (
        <div className="mt-5 flex min-w-0 items-start gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-4 text-xs leading-relaxed text-[#111111]/85 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-[#E4E4E7]">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
            aria-hidden="true"
          />
          <p className="min-w-0 break-words">
            Server email relay is not configured yet. To deliver messages directly from this form, copy{" "}
            <code className="break-all rounded bg-black/5 px-1.5 py-0.5 font-mono text-[11px] dark:bg-white/10">
              .env.example
            </code>{" "}
            to{" "}
            <code className="break-all rounded bg-black/5 px-1.5 py-0.5 font-mono text-[11px] dark:bg-white/10">
              .env.local
            </code>{" "}
            and add{" "}
            <code className="break-all rounded bg-black/5 px-1.5 py-0.5 font-mono text-[11px] dark:bg-white/10">
              RESEND_API_KEY
            </code>{" "}
            (or{" "}
            <code className="break-all rounded bg-black/5 px-1.5 py-0.5 font-mono text-[11px] dark:bg-white/10">
              FORMSPREE_ENDPOINT
            </code>
            ). Direct Email, Call, and WhatsApp cards are active immediately.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="sr-only" aria-hidden="true">
          <label htmlFor={`${idPrefix}-website`}>Company Website</label>
          <input
            id={`${idPrefix}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={handleFieldChange}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor={`${idPrefix}-fullName`}
              className="block text-xs font-medium text-[#111111] dark:text-[#E4E4E7]"
            >
              Full Name <span className="text-[#2563EB] dark:text-[#60A5FA]">*</span>
            </label>
            <input
              ref={nameInputRef}
              id={`${idPrefix}-fullName`}
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              value={values.fullName}
              onChange={handleFieldChange}
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={
                fieldErrors.fullName ? `${idPrefix}-error-fullName` : undefined
              }
              className={`${inputBaseClass} ${getFieldBorderClass("fullName")}`}
            />
            {fieldErrors.fullName && (
              <p
                id={`${idPrefix}-error-fullName`}
                role="alert"
                className="mt-1.5 text-xs text-red-600 dark:text-red-400"
              >
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div className="min-w-0">
            <label
              htmlFor={`${idPrefix}-email`}
              className="block text-xs font-medium text-[#111111] dark:text-[#E4E4E7]"
            >
              Email Address <span className="text-[#2563EB] dark:text-[#60A5FA]">*</span>
            </label>
            <input
              id={`${idPrefix}-email`}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={handleFieldChange}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={
                fieldErrors.email ? `${idPrefix}-error-email` : undefined
              }
              className={`${inputBaseClass} ${getFieldBorderClass("email")}`}
            />
            {fieldErrors.email && (
              <p
                id={`${idPrefix}-error-email`}
                role="alert"
                className="mt-1.5 text-xs text-red-600 dark:text-red-400"
              >
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor={`${idPrefix}-subject`}
              className="block text-xs font-medium text-[#111111] dark:text-[#E4E4E7]"
            >
              Subject <span className="text-[#2563EB] dark:text-[#60A5FA]">*</span>
            </label>
            <input
              id={`${idPrefix}-subject`}
              name="subject"
              type="text"
              required
              placeholder="What is this regarding?"
              value={values.subject}
              onChange={handleFieldChange}
              aria-invalid={Boolean(fieldErrors.subject)}
              aria-describedby={
                fieldErrors.subject ? `${idPrefix}-error-subject` : undefined
              }
              className={`${inputBaseClass} ${getFieldBorderClass("subject")}`}
            />
            {fieldErrors.subject && (
              <p
                id={`${idPrefix}-error-subject`}
                role="alert"
                className="mt-1.5 text-xs text-red-600 dark:text-red-400"
              >
                {fieldErrors.subject}
              </p>
            )}
          </div>

          <div className="min-w-0">
            <label
              htmlFor={`${idPrefix}-projectType`}
              className="block text-xs font-medium text-[#111111] dark:text-[#E4E4E7]"
            >
              Project Type <span className="text-[#2563EB] dark:text-[#60A5FA]">*</span>
            </label>
            <select
              id={`${idPrefix}-projectType`}
              name="projectType"
              required
              value={values.projectType}
              onChange={handleFieldChange}
              aria-invalid={Boolean(fieldErrors.projectType)}
              aria-describedby={
                fieldErrors.projectType ? `${idPrefix}-error-projectType` : undefined
              }
              className={`${inputBaseClass} cursor-pointer ${getFieldBorderClass(
                "projectType"
              )}`}
            >
              {PROJECT_TYPE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {fieldErrors.projectType && (
              <p
                id={`${idPrefix}-error-projectType`}
                role="alert"
                className="mt-1.5 text-xs text-red-600 dark:text-red-400"
              >
                {fieldErrors.projectType}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-message`}
            className="block text-xs font-medium text-[#111111] dark:text-[#E4E4E7]"
          >
            Message <span className="text-[#2563EB] dark:text-[#60A5FA]">*</span>
          </label>
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            required
            rows={5}
            placeholder="Share a brief overview of your project, timeline, or question..."
            value={values.message}
            onChange={handleFieldChange}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={
              fieldErrors.message ? `${idPrefix}-error-message` : undefined
            }
            className={`${inputBaseClass} resize-y ${getFieldBorderClass("message")}`}
          />
          {fieldErrors.message && (
            <p
              id={`${idPrefix}-error-message`}
              role="alert"
              className="mt-1.5 text-xs text-red-600 dark:text-red-400"
            >
              {fieldErrors.message}
            </p>
          )}
        </div>

        {submitStatus.state === "success" && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-800 dark:text-emerald-300"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>{submitStatus.message}</p>
          </div>
        )}

        {submitStatus.state === "not_configured" && (
          <div
            role="status"
            className="space-y-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-[#111111] dark:text-[#F5F5F5]"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                aria-hidden="true"
              />
              <p>{submitStatus.message}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pl-7">
              <a
                href={prefilledMailto}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#2563EB] dark:bg-[#FFFFFF] dark:text-[#111111] dark:hover:bg-[#2563EB] dark:hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send via Email App Instead</span>
              </a>
              <a
                href={SITE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-3.5 py-1.5 text-xs font-medium text-[#16A34A] transition-colors hover:bg-[#25D366] hover:text-white dark:text-[#4ADE80]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        )}

        {submitStatus.state === "error" && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-xs leading-relaxed text-red-700 dark:text-red-300"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>{submitStatus.message}</p>
          </div>
        )}

        <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="text-xs text-[#777777] dark:text-[#A1A1AA]">
            Submitted inquiries go directly to{" "}
            <span className="break-all font-medium text-[#111111] dark:text-[#F5F5F5] sm:break-normal">
              {SITE_CONFIG.contact.email}
            </span>
          </p>

          <motion.button
            type="submit"
            disabled={submitStatus.state === "submitting"}
            whileHover={
              submitStatus.state === "submitting" || shouldReduceMotion
                ? undefined
                : { y: -1.5, scale: 1.015 }
            }
            whileTap={
              submitStatus.state === "submitting" ? undefined : { scale: 0.98 }
            }
            transition={SPRING_CARD}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-2.5 text-sm font-medium text-white shadow-[0_6px_20px_rgba(17,17,17,0.12)] transition-colors hover:bg-[#2563EB] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-[#FFFFFF] dark:text-[#111111] dark:hover:bg-[#2563EB] dark:hover:text-white sm:w-auto"
          >
            {submitStatus.state === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send Message</span>
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            )}
          </motion.button>
        </div>
      </form>
    </motion.div>
  )
}
