import { useEffect } from 'react'
import { profile } from '../data/profile'

export default function PageHeader({ title, intro }) {
  useEffect(() => {
    document.title = `${title} | ${profile.name}`
  }, [title])

  return (
    <header className="mb-10 max-w-3xl">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      {intro && <p className="mt-4 text-lg text-(--muted)">{intro}</p>}
    </header>
  )
}
