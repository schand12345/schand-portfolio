import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { skills } from '../data/skills'

export default function Skills() {
  return (
    <>
      <PageHeader title="Skills" intro="The tools and ideas I work with." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ group, items }, index) => (
          <Reveal as="section" key={group} delay={(index % 3) * 90} className="card p-6">
            <h2 className="text-xl font-semibold tracking-tight">{group}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </>
  )
}
