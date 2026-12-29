import { useEffect, useState } from 'react'
import { FiDownload, FiMenu, FiX } from 'react-icons/fi'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { profile } from '../data/profile'
import Button from './Button'
import ThemeToggle from './ThemeToggle'

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/experience', 'Experience'],
  ['/projects', 'Projects'],
  ['/skills', 'Skills'],
  ['/resume', 'Resume'],
  ['/contact', 'Contact'],
]

const navClass = ({ isActive }) =>
  `flex items-center gap-2 rounded-full border px-3 py-2 text-[0.95rem] transition-colors ${
    isActive ? 'border-forest bg-forest font-semibold text-white' : 'border-(--line) bg-(--surface) hover:border-forest hover:bg-(--soft)'
  }`

function NavItems() {
  return links.map(([to, label]) => (
    <li key={to}>
      <NavLink to={to} end={to === '/'} className={navClass}>
        {({ isActive }) => (
          <>
            {isActive && <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />}
            {label}
          </>
        )}
      </NavLink>
    </li>
  ))
}

function HeaderButtons() {
  return (
    <>
      <Button to="/contact" variant="contact">
        Contact Me
      </Button>
      <Button href={profile.resume.url} download={profile.resume.fileName} icon={FiDownload}>
        Download Resume
      </Button>
    </>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="sticky top-0 z-30 border-b border-(--line) bg-(--header) shadow-[0_6px_20px_-8px_rgb(6_60_34/0.35)]">
      <div className="mx-auto flex max-w-[92rem] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-bold tracking-wide whitespace-nowrap">
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="36" height="36" />
          <span className="text-base sm:text-lg">{profile.name}</span>
          <span className="sr-only">, home</span>
        </Link>

        {/* Its own row on laptops, inline once there is room. */}
        <nav aria-label="Main" className="order-last hidden w-full lg:block min-[82rem]:order-none min-[82rem]:w-auto">
          <ul className="flex items-center justify-center gap-2">
            <NavItems />
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden gap-2 lg:flex">
            <HeaderButtons />
          </div>
          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-ink text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="max-h-[calc(100vh-4.5rem)] overflow-y-auto px-4 pb-4 lg:hidden">
          <div className="card mx-auto max-w-xl p-3">
            <ul className="grid gap-1">
              <NavItems />
            </ul>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <HeaderButtons />
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
