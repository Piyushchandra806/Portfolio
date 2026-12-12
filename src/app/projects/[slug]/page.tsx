import type { Metadata } from "next"
import { notFound } from "next/navigation"
import {
  PROJECTS_DATA,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/config/projects-data"
import { SITE_CONFIG } from "@/config/site"
import { ProjectDetailContent } from "@/components/projects/ProjectDetailContent"

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return PROJECTS_DATA.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return {
      title: `Project Not Found – ${SITE_CONFIG.displayName}`,
    }
  }

  return {
    title: `${project.title} – ${SITE_CONFIG.displayName} | ${SITE_CONFIG.title}`,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} – ${SITE_CONFIG.displayName}`,
      description: project.description,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} – ${SITE_CONFIG.displayName}`,
      description: project.description,
    },
  }
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const { previous, next } = getAdjacentProjects(project.slug)

  return (
    <ProjectDetailContent
      project={project}
      previousProject={previous}
      nextProject={next}
    />
  )
}
