import { FiArrowLeft } from 'react-icons/fi'
import { useParams } from 'react-router-dom'
import Button from '../components/Button'
import CompanyLogo from '../components/CompanyLogo'
import FlowDiagram from '../components/FlowDiagram'
import InteractiveDiagram from '../components/InteractiveDiagram'
import PageHeader from '../components/PageHeader'
import { approvals, isVisible } from '../data/approvals'
import { projects } from '../data/projects'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.filter(isVisible).find((item) => item.slug === slug)
  if (!project) return <NotFound />

  // The permission line must never appear before permission is actually given.
  const showPermission = project.permissionNote && approvals[project.approval].approved
  const sections = [
    ['Problem', project.problem],
    ['What I built', project.built],
    ['Client benefit', project.benefit],
    ['Performance', project.performance],
    ['Caching and solution', project.solution],
  ].filter(([, text]) => text)

  return (
    <article>
      <Button to="/projects" variant="outline" icon={FiArrowLeft} className="mb-6">
        All projects
      </Button>
      <p className="mb-3 flex items-center gap-2 font-semibold">
        <CompanyLogo name={project.company} className="size-8" />
        {project.company}
      </p>
      <PageHeader title={project.title} intro={project.summary} />
      {showPermission && <p className="-mt-6 mb-6 text-sm text-(--muted)">{project.permissionNote}.</p>}
      {project.disclaimer && <p className="card mb-6 inline-block px-5 py-3 font-medium">{project.disclaimer}</p>}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          {sections.map(([heading, text]) => (
            <section key={heading} className="card p-6">
              <h2 className="text-lg font-semibold text-(--accent)">{heading}</h2>
              <p className="mt-2">{text}</p>
            </section>
          ))}
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {project.tech.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
          {project.link && <Button href={project.link.url}>{project.link.label}</Button>}
        </div>

        <section className="card self-start p-4 sm:p-6">
          <h2 className="mb-5 text-lg font-semibold">{project.design ? 'High-level design' : 'How it flows'}</h2>
          {project.design ? (
            <InteractiveDiagram key={project.slug} design={project.design} />
          ) : (
            <FlowDiagram steps={project.flow} label={`${project.title} flow`} />
          )}
        </section>
      </div>
    </article>
  )
}
