import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import Button from '../components/Button'
import ContactForm from '../components/ContactForm'
import PageHeader from '../components/PageHeader'
import { mailto, profile } from '../data/profile'

export default function Contact() {
  const { contact, location } = profile

  return (
    <>
      <PageHeader title="Contact Me" intro="Call, message or email me. I am happy to talk about roles, platforms and AI tooling." />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6 sm:p-8">
          <div className="grid gap-3 sm:grid-cols-2">
            <Button href={contact.phone} icon={FiPhone}>
              Call Me
            </Button>
            <Button href={contact.whatsapp} icon={FaWhatsapp}>
              WhatsApp
            </Button>
            <Button href={mailto()} variant="outline" icon={FiMail}>
              Email
            </Button>
            <Button href={contact.linkedin} variant="outline" icon={FaLinkedinIn}>
              LinkedIn
            </Button>
            <Button href={contact.github} variant="outline" icon={FaGithub}>
              GitHub
            </Button>
          </div>
          <dl className="mt-8 space-y-2">
            {[
              ['Phone', contact.phoneLabel],
              ['Email', contact.emailAddress],
            ].map(([term, value]) => (
              <div key={term} className="flex flex-wrap gap-2">
                <dt className="font-semibold">{term}:</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 flex items-center gap-2 text-(--muted)">
            <FiMapPin aria-hidden="true" /> {location}
          </p>
        </div>

        <ContactForm />
      </div>
    </>
  )
}
