import type { MouseEvent } from "react"

export const HOME_SECTION_ORDER: ReadonlyArray<{ id: string; href: string }> = [
  { id: "home", href: "/" },
  { id: "about", href: "/about" },
  { id: "skills", href: "/skills" },
  { id: "experience", href: "/experience" },
  { id: "projects", href: "/projects" },
  { id: "achievements", href: "/experience" },
  { id: "contact", href: "/contact" },
]

export const HREF_TO_HOME_SECTION: Record<string, string> = {
  "/": "home",
  "/about": "about",
  "/skills": "skills",
  "/experience": "experience",
  "/projects": "projects",
  "/contact": "contact",
}

export function trySmoothScrollOnHome(
  pathname: string,
  href: string | undefined,
  reducedMotion: boolean,
  event: MouseEvent<HTMLElement>
): boolean {
  if (pathname !== "/" || !href) return false
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return false
  }

  const sectionId = HREF_TO_HOME_SECTION[href]
  if (!sectionId) return false

  if (sectionId === "home") {
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })
    return true
  }

  const target = document.getElementById(sectionId)
  if (!target) return false

  event.preventDefault()
  target.scrollIntoView({
    behavior: reducedMotion ? "auto" : "smooth",
    block: "start",
  })
  return true
}
