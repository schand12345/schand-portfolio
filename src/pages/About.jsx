import { FiAward } from 'react-icons/fi'
import Button from '../components/Button'
import CompanyLogo from '../components/CompanyLogo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { education } from '../data/education'
import { profile } from '../data/profile'

export default function About() {
  return (
    <>
      <PageHeader title="About me" />
      <Reveal className="card max-w-4xl space-y-4 p-6 text-lg leading-relaxed sm:p-10">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div className="flex flex-wrap gap-3 pt-3 text-base">
          <Button to="/experience">See my experience</Button>
          <Button to="/contact" variant="outline">
            Get in touch
          </Button>
        </div>
      </Reveal>

      <section aria-labelledby="education" className="mt-14">
        <h2 id="education" className="text-3xl font-semibold tracking-tight">
          Education and awards
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {education.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 80} className="card p-5">
              {item.school ? <CompanyLogo name={item.school} className="size-10" /> : <FiAward className="text-2xl text-(--accent)" aria-hidden="true" />}
              <h3 className="mt-3 font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-(--muted)">{item.detail}</p>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  )
}
