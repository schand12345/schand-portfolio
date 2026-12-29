import { profile } from '../data/profile'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-(--line)">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <p className="text-sm text-(--muted)">
          © {new Date().getFullYear()} {profile.name}. {profile.location}.
        </p>
        <SocialLinks />
      </div>
    </footer>
  )
}
