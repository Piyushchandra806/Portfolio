import Image from "next/image"
import {
  BrainCircuit,
  Filter,
  MapPin,
  MessageCircle,
  Printer,
  QrCode,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react"
import type { ProjectItem } from "@/config/projects-data"

interface ProjectPreviewArtworkProps {
  project: ProjectItem
  priority?: boolean
  sizes?: string
  className?: string
}

export function ProjectPreviewArtwork({
  project,
  priority = false,
  sizes = "(min-width: 1024px) 640px, 100vw",
  className = "",
}: ProjectPreviewArtworkProps) {
  if (project.thumbnail) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center overflow-hidden p-3.5 sm:p-5 md:p-6 ${className}`}
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#EAEAEA]/90 bg-[#FFFFFF] shadow-[0_12px_32px_rgba(17,17,17,0.08)] dark:border-[#2A2A2A] dark:bg-[#141414] dark:shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
          <Image
            src={project.thumbnail}
            alt={`${project.title} preview`}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </div>
    )
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden p-5 sm:p-7 ${className}`}
    >
      {project.visualTheme === "operations" && (
        <div className="relative flex h-full w-full flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-4 shadow-[0_8px_28px_rgba(17,17,17,0.04)] transition-transform duration-500 ease-out group-hover:scale-[1.03] dark:border-[#262626] dark:bg-[#141414] dark:shadow-[0_8px_28px_rgba(0,0,0,0.45)] sm:p-5">
          <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3 dark:border-[#262626]">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#47A248]/10 text-[#47A248] dark:bg-[#47A248]/15 dark:text-[#6EE787]">
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] font-medium text-[#111111] dark:text-[#F5F5F5]">
                PRINT &amp; SHOP OPS
              </span>
            </div>
            <span className="rounded-full border border-[#EAEAEA] bg-[#F5F5F5] px-2.5 py-0.5 font-mono text-[10px] text-[#777777] dark:border-[#262626] dark:bg-[#1E1E1E] dark:text-[#A1A1AA]">
              MERN STACK
            </span>
          </div>

          <div className="my-3 grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-[#EAEAEA] bg-[#F5F5F5]/60 p-2.5 dark:border-[#262626] dark:bg-[#1C1C1C]">
              <p className="font-mono text-[10px] text-[#777777] dark:text-[#A1A1AA]">PRESS</p>
              <div className="mt-2 h-1.5 w-4/5 rounded-full bg-[#111111]/15 dark:bg-white/20" />
              <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-[#47A248]/40 dark:bg-[#47A248]/60" />
            </div>
            <div className="rounded-xl border border-[#EAEAEA] bg-[#F5F5F5]/60 p-2.5 dark:border-[#262626] dark:bg-[#1C1C1C]">
              <p className="font-mono text-[10px] text-[#777777] dark:text-[#A1A1AA]">STOCK</p>
              <div className="mt-2 h-1.5 w-3/4 rounded-full bg-[#111111]/15 dark:bg-white/20" />
              <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[#0891B2]/45 dark:bg-[#38BDF8]/60" />
            </div>
            <div className="rounded-xl border border-[#EAEAEA] bg-[#F5F5F5]/60 p-2.5 dark:border-[#262626] dark:bg-[#1C1C1C]">
              <p className="font-mono text-[10px] text-[#777777] dark:text-[#A1A1AA]">PAYMENTS</p>
              <div className="mt-2 h-1.5 w-4/5 rounded-full bg-[#111111]/15 dark:bg-white/20" />
              <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-[#339933]/45 dark:bg-[#52C452]/60" />
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#EAEAEA] bg-[#F5F5F5]/45 px-3 py-2 dark:border-[#262626] dark:bg-[#1A1A1A]">
            <div className="flex items-center gap-2 text-xs text-[#111111] dark:text-[#F5F5F5]">
              <QrCode className="h-3.5 w-3.5 text-[#111111] dark:text-[#F5F5F5]" aria-hidden="true" />
              <span className="font-medium">QR Integration</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#339933] dark:text-[#6EE787]">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-medium">WhatsApp</span>
            </div>
          </div>
        </div>
      )}

      {project.visualTheme === "ai" && (
        <div className="relative flex h-full w-full flex-col justify-between rounded-2xl border border-[#2563EB]/20 bg-[#FFFFFF] p-4 shadow-[0_8px_28px_rgba(37,99,235,0.06)] transition-transform duration-500 ease-out group-hover:scale-[1.03] dark:border-[#3B82F6]/30 dark:bg-[#141414] dark:shadow-[0_8px_28px_rgba(37,99,235,0.12)] sm:p-5">
          <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3 dark:border-[#262626]">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/20 dark:text-[#60A5FA]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] font-medium text-[#111111] dark:text-[#F5F5F5]">
                AI SCIENCE ADVISOR
              </span>
            </div>
            <span className="rounded-full border border-[#2563EB]/20 bg-[#2563EB]/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-[#2563EB] dark:border-[#60A5FA]/30 dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
              GROQ · NODE.JS
            </span>
          </div>

          <div className="my-3 space-y-2.5">
            <div className="ml-auto w-4/5 rounded-xl border border-[#EAEAEA] bg-[#F5F5F5]/80 px-3 py-2 dark:border-[#262626] dark:bg-[#1C1C1C]">
              <div className="h-1.5 w-3/4 rounded-full bg-[#111111]/20 dark:bg-white/25" />
            </div>
            <div className="w-11/12 rounded-xl border border-[#2563EB]/20 bg-[#2563EB]/[0.04] p-3 dark:border-[#3B82F6]/30 dark:bg-[#2563EB]/10">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#2563EB] dark:text-[#60A5FA]">
                <BrainCircuit className="h-3 w-3" aria-hidden="true" />
                <span>INTELLIGENT RESPONSE</span>
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-[#2563EB]/25 dark:bg-[#60A5FA]/40" />
                <div className="h-1.5 w-5/6 rounded-full bg-[#2563EB]/20 dark:bg-[#60A5FA]/30" />
                <div className="h-1.5 w-2/3 rounded-full bg-[#2563EB]/15 dark:bg-[#60A5FA]/20" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-[#777777] dark:text-[#A1A1AA]">
            <span>SCIENCE QUERY PIPELINE</span>
            <span className="text-[#2563EB] dark:text-[#60A5FA]">READY</span>
          </div>
        </div>
      )}

      {project.visualTheme === "civic" && (
        <div className="relative flex h-full w-full flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-4 shadow-[0_8px_28px_rgba(17,17,17,0.04)] transition-transform duration-500 ease-out group-hover:scale-[1.03] dark:border-[#262626] dark:bg-[#141414] dark:shadow-[0_8px_28px_rgba(0,0,0,0.45)] sm:p-5">
          <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3 dark:border-[#262626]">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#199900]/10 text-[#199900] dark:bg-[#199900]/20 dark:text-[#6EE787]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] font-medium text-[#111111] dark:text-[#F5F5F5]">
                CIVIC HOUSING MAP
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#EAEAEA] bg-[#F5F5F5] px-2.5 py-0.5 font-mono text-[10px] text-[#111111] dark:border-[#262626] dark:bg-[#1E1E1E] dark:text-[#E4E4E7]">
              <ShieldCheck className="h-3 w-3 text-[#47A248] dark:text-[#6EE787]" aria-hidden="true" />
              JWT ROLES
            </span>
          </div>

          {/* Clean civic map grid schematic */}
          <div
            className="relative my-3 flex-1 min-h-[96px] overflow-hidden rounded-xl border border-[#EAEAEA] bg-[#F5F5F5]/65 p-3 dark:border-[#262626] dark:bg-[#1A1A1A]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(128,128,128,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(128,128,128,0.12) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          >
            <div className="flex h-full items-center justify-around">
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#199900]/30 bg-[#FFFFFF] shadow-sm dark:border-[#6EE787]/40 dark:bg-[#141414]">
                <span className="h-2 w-2 rounded-full bg-[#199900] dark:bg-[#6EE787]" />
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#2563EB]/35 bg-[#FFFFFF] shadow-sm dark:border-[#60A5FA]/45 dark:bg-[#141414]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]" />
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#47A248]/30 bg-[#FFFFFF] shadow-sm dark:border-[#6EE787]/40 dark:bg-[#141414]">
                <span className="h-2 w-2 rounded-full bg-[#47A248] dark:bg-[#6EE787]" />
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-[#777777] dark:text-[#A1A1AA]">
            <span>LEAFLET INTEGRATION</span>
            <span>MULTI-ROLE WORKFLOW</span>
          </div>
        </div>
      )}

      {project.visualTheme === "travel" && (
        <div className="relative flex h-full w-full flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] p-4 shadow-[0_8px_28px_rgba(17,17,17,0.04)] transition-transform duration-500 ease-out group-hover:scale-[1.03] dark:border-[#262626] dark:bg-[#141414] dark:shadow-[0_8px_28px_rgba(0,0,0,0.45)] sm:p-5">
          <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3 dark:border-[#262626]">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#111111] text-white dark:bg-[#FFFFFF] dark:text-[#111111]">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] font-medium text-[#111111] dark:text-[#F5F5F5]">
                YATRA PASSENGER HUB
              </span>
            </div>
            <span className="rounded-full border border-[#00B87C]/25 bg-[#00B87C]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#008F60] dark:border-[#34D399]/30 dark:bg-[#00B87C]/15 dark:text-[#34D399]">
              NEXT.JS · UPSTASH
            </span>
          </div>

          <div className="my-3 space-y-2">
            <div className="flex items-center justify-between rounded-xl border border-[#EAEAEA] bg-[#F5F5F5]/75 px-3 py-2 dark:border-[#262626] dark:bg-[#1C1C1C]">
              <div className="flex items-center gap-2 text-xs text-[#111111] dark:text-[#F5F5F5]">
                <Filter className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                <span className="font-medium">Admin Filters</span>
              </div>
              <div className="h-1.5 w-16 rounded-full bg-[#111111]/15 dark:bg-white/20" />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-[#EAEAEA] bg-[#FFFFFF] p-2.5 dark:border-[#262626] dark:bg-[#181818]">
                <div className="h-1.5 w-3/4 rounded-full bg-[#111111]/20 dark:bg-white/25" />
                <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[#47A248]/45 dark:bg-[#6EE787]/60" />
              </div>
              <div className="rounded-xl border border-[#EAEAEA] bg-[#FFFFFF] p-2.5 dark:border-[#262626] dark:bg-[#181818]">
                <div className="h-1.5 w-2/3 rounded-full bg-[#111111]/20 dark:bg-white/25" />
                <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-[#00B87C]/45 dark:bg-[#34D399]/60" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-[#777777] dark:text-[#A1A1AA]">
            <span>PASSENGER RECORDS</span>
            <span className="text-[#111111] dark:text-[#F5F5F5]">WHATSAPP SHARE</span>
          </div>
        </div>
      )}
    </div>
  )
}
