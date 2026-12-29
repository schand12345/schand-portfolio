import CompanyLogo from '../components/CompanyLogo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { isVisible } from '../data/approvals'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <>
      <PageHeader title="Experience" intro="From war gaming simulators to identity and HCM platforms, newest first." />
      <ol className="relative ml-2 space-y-8 border-l-2 border-(--line) pl-6 sm:pl-10">
        {experience.filter(isVisible).map((job) => (
          <li key={job.company} className="relative">
            <span
              className="absolute top-7 -left-[2.05rem] size-4 rounded-full border-4 border-(--surface) bg-forest sm:-left-[3.05rem]"
              aria-hidden="true"
            />
            <Reveal as="article" className="card p-6 sm:p-8">
              <p className="text-sm font-semibold text-(--accent)">{job.dates}</p>
              <h2 className="mt-1 flex items-center gap-3 text-2xl font-semibold tracking-tight">
                <CompanyLogo name={job.company} className="size-9" />
                {job.nowPartOf ? (
                  <span className="flex flex-wrap items-center gap-x-2">
                    {job.company} (now <CompanyLogo name={job.nowPartOf} className="size-7" /> {job.nowPartOf})
                  </span>
                ) : (
                  job.company
                )}
              </h2>
              <p className="text-(--muted)">
                {job.role} · {job.location}
              </p>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="font-semibold text-(--accent)">Problem</dt>
                  <dd className="mt-1">{job.problem}</dd>
                </div>
                {[
                  ['What I built', job.built],
                  ['Impact', job.impact],
                ].map(([heading, items]) => (
                  <div key={heading}>
                    <dt className="font-semibold text-(--accent)">{heading}</dt>
                    <dd>
                      <ul className="mt-1 list-disc space-y-1 pl-5">
                        {items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                {job.tech.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </>
  )
}
