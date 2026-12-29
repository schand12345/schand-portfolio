import { FiCheck, FiDownload, FiStar } from 'react-icons/fi'
import Button from '../components/Button'
import { isVisible } from '../data/approvals'
import { profile } from '../data/profile'

export default function Home() {
  const { badges, stats, portrait, resume } = profile

  return (
    <section className="grid items-center gap-x-12 gap-y-8 py-4 lg:grid-cols-[1.05fr_1fr]">
      <ul aria-label="Achievements" className="flex flex-wrap gap-2 lg:col-span-2 lg:justify-end">
        {badges.filter(isVisible).map(({ text, note }) => (
          <li key={text} className="inline-flex items-center gap-2 rounded-full border border-(--accent) bg-(--surface)/70 py-1.5 pr-4 pl-1.5 text-sm">
            <span className="grid size-7 flex-none place-items-center rounded-full bg-forest text-white">
              <FiStar aria-hidden="true" />
            </span>
            <strong>{text}</strong>
            {note && <span className="text-(--muted)">• {note}</span>}
          </li>
        ))}
      </ul>

      <div>
        <h1 className="text-5xl leading-[1.04] font-semibold tracking-tighter text-balance sm:text-6xl xl:text-[4.25rem]">
          {profile.headline}
        </h1>
        <p className="mt-5 max-w-xl text-lg text-(--muted)">{profile.subtitle}</p>

        <ul className="mt-7 space-y-3">
          {profile.highlights.filter(isVisible).map(({ text }) => (
            <li key={text} className="flex items-center gap-3">
              <span className="grid size-6 flex-none place-items-center rounded-full border border-(--accent) text-(--accent)">
                <FiCheck aria-hidden="true" />
              </span>
              {text}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/contact">Book a Call</Button>
          <Button href={resume.url} download={resume.fileName} variant="outline" icon={FiDownload}>
            Download Resume
          </Button>
        </div>
      </div>

      {/* On phones the cards stack under the portrait; from sm up they float over it. */}
      <div className="relative mx-auto w-full max-w-md sm:max-w-xl sm:py-6">
        <img
          src={portrait.src}
          alt={portrait.alt}
          width="600"
          height="750"
          fetchPriority="high"
          className="mx-auto aspect-[4/5] w-full rounded-3xl bg-linear-to-b from-mint to-forest object-cover object-bottom shadow-xl sm:w-[68%]"
        />

        <div className="mt-4 grid gap-3 sm:contents">
          <div className="card float p-4 sm:absolute sm:top-[14%] sm:left-0">
            <p className="text-3xl font-bold tracking-tight">{stats.experience.value}</p>
            <p className="text-sm text-(--muted)">{stats.experience.label}</p>
          </div>

          {isVisible(stats.scale) && (
            <div className="float rounded-2xl bg-forest p-5 text-white shadow-xl [animation-delay:-2s] sm:absolute sm:bottom-[16%] sm:left-0 sm:w-52">
              <p className="text-4xl font-bold tracking-tight">{stats.scale.value}</p>
              <p className="mt-1 text-sm">{stats.scale.label}</p>
            </div>
          )}

          {isVisible(stats.award) && (
            <div className="card float flex items-center gap-3 p-4 [animation-delay:-4s] sm:absolute sm:top-[52%] sm:right-0 sm:max-w-60">
              <span className="grid size-8 flex-none place-items-center rounded-full bg-(--soft) text-(--accent)">
                <FiCheck aria-hidden="true" />
              </span>
              <p className="text-sm">
                <strong>{stats.award.value}</strong>
                <br />
                {stats.award.label}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
