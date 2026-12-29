import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'
import { FiMail } from 'react-icons/fi'
import { mailto, profile } from '../data/profile'

const links = [
  { label: 'LinkedIn', href: profile.contact.linkedin, icon: FaLinkedinIn },
  { label: 'GitHub', href: profile.contact.github, icon: FaGithub },
  { label: 'WhatsApp', href: profile.contact.whatsapp, icon: FaWhatsapp },
  { label: 'Email', href: mailto(), icon: FiMail },
]

export default function SocialLinks() {
  return (
    <ul className="flex gap-2">
      {links.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
            className="grid size-11 place-items-center rounded-full border border-(--line) bg-(--surface) hover:text-(--accent)"
          >
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
