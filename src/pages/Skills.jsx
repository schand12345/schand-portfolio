import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import SkillIcon from '../components/SkillIcon'
import { skills } from '../data/skills'

export default function Skills() {
  return (
    <>
      <PageHeader title="Skills" intro="The tools and ideas I work with." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ group, items }, index) => (
          <Reveal as="section" key={group} delay={(index % 3) * 90}>
            {/* The hover lift sits inside Reveal, which already uses transform to fade the card in. */}
            <div className="card group relative h-full overflow-hidden p-6 transition duration-300 hover:-translate-y-1.5 hover:border-(--accent) hover:shadow-2xl motion-reduce:transform-none">
              <span className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-25 bg-linear-to-r from-forest to-mint transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
              <div className="flex items-center gap-3">
                <span className="grid size-11 flex-none place-items-center rounded-2xl bg-(--soft) text-xl text-(--accent) transition duration-300 group-hover:-rotate-6 group-hover:bg-forest group-hover:text-white motion-reduce:transform-none">
                  <SkillIcon name={group} group />
                </span>
                <h2 className="text-xl font-semibold tracking-tight">{group}</h2>
                <span className="ml-auto text-sm text-(--muted)" aria-label={`${items.length} skills`}>
                  {items.length}
                </span>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item} className="chip inline-flex items-center gap-1.5 transition duration-200 hover:-translate-y-0.5 hover:scale-105 hover:border-(--accent) hover:bg-(--surface) hover:shadow-md motion-reduce:transform-none">
                    <SkillIcon name={item} className="text-base" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  )
}
