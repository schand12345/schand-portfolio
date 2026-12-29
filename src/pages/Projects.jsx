import { useState } from 'react'
import { FiArrowUpRight, FiChevronDown } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import CompanyLogo from '../components/CompanyLogo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { isVisible } from '../data/approvals'
import { projects } from '../data/projects'

function ProjectCard({ project }) {
  const [open, setOpen] = useState(false)
  const panelId = `details-${project.slug}`

  return (
    <article className="card group relative overflow-hidden p-6 text-(--text) transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <span className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-25 bg-linear-to-r from-forest to-mint transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
      <div className="flex flex-wrap gap-1.5">
        <span className="chip inline-flex items-center gap-1.5">
          <CompanyLogo name={project.company} />
          {project.company}
        </span>
        {project.tag && <span className="chip">{project.tag}</span>}
      </div>
      <h2 className="mt-4 text-xl font-semibold tracking-tight">
        <Link to={`/projects/${project.slug}`} className="hover:text-(--accent) hover:underline">
          {project.title}
        </Link>
      </h2>
      <p className="mt-2 text-(--muted)">{project.summary}</p>
      {project.disclaimer && <p className="mt-3 text-sm font-medium">{project.disclaimer}</p>}

      {/* Animating grid rows lets the panel grow to its natural height. */}
      <div id={panelId} inert={!open} className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <h3 className="mt-4 font-semibold text-(--accent)">Problem</h3>
          <p className="text-sm">{project.problem}</p>
          <h3 className="mt-3 font-semibold text-(--accent)">Result</h3>
          <p className="text-sm">{project.result}</p>
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.tech.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 text-sm font-semibold">
        <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)} className="flex cursor-pointer items-center gap-1 rounded-full border border-(--line) px-3 py-2 hover:bg-(--soft)">
          {open ? 'Hide details' : 'Show details'}
          <FiChevronDown className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
        <Link to={`/projects/${project.slug}`} aria-label={`Full story: ${project.title}`} className="flex items-center gap-1 text-(--accent) hover:underline">
          Full story
          <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <div className="rounded-3xl bg-linear-to-br from-[#0b3d2a] via-[#0f5c46] to-[#0f6b73] p-5 text-white shadow-xl sm:p-10 [&_header_p]:text-[#d8efe2]">
      <PageHeader title="Projects" intro="Open a card for the short version, or read the full story." />
      <ul className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.filter(isVisible).map((project, index) => (
          <Reveal as="li" key={project.slug} delay={(index % 3) * 90}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
