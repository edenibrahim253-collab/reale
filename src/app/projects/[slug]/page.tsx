import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { SiteHeader } from "@/components/ee/site-header"
import { SiteFooter } from "@/components/ee/site-footer"
import { ProjectPortal } from "@/components/ee/project-portal"
import { etb, projects } from "@/lib/ee-data"

type Params = Promise<{ slug: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug) ?? projects[0]
  return {
    title: `${project.name} — Off-plan from ${etb(project.priceFrom)} | EthioEstate`,
    description: project.description,
  }
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug) ?? projects[0]

  return (
    <>
      <SiteHeader />
      <nav aria-label="Breadcrumb" className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-1.5 px-4 py-3 text-[12px] text-muted sm:px-6 lg:px-8">
        <Link className="hover:text-primary" href="/">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link className="hover:text-primary" href="/projects">Off-Plan Developments</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-foreground">{project.name}</span>
      </nav>
      <main>
        <ProjectPortal project={project} />
      </main>
      <SiteFooter />
    </>
  )
}
