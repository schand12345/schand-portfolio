import { useState } from 'react'
import { FiSend } from 'react-icons/fi'
import { mailto, profile } from '../data/profile'
import Button from './Button'

const formId = import.meta.env.VITE_FORMSPREE_ID

export default function ContactForm() {
  const [status, setStatus] = useState('idle')

  const submit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    // No form ID configured: hand the message to the visitor's email app instead.
    if (!formId) {
      window.location.href = mailto(`${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`)
      return
    }

    setStatus('sending')
    data.set('_subject', profile.contact.emailSubject)
    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error(`Formspree returned ${response.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <form onSubmit={submit} className="card space-y-4 p-6 sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight">Send a message</h2>
      <label className="block">
        <span className="mb-1 block font-medium">Your name</span>
        <input name="name" required autoComplete="name" className="field" />
      </label>
      <label className="block">
        <span className="mb-1 block font-medium">Your email</span>
        <input name="email" type="email" required autoComplete="email" className="field" />
      </label>
      <label className="block">
        <span className="mb-1 block font-medium">Message</span>
        <textarea name="message" required rows="6" className="field" />
      </label>
      {/* Honeypot: people never see it, bots fill it in. */}
      <input name="_gotcha" tabIndex="-1" autoComplete="off" aria-hidden="true" className="hidden" />
      <Button type="submit" icon={FiSend} disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : formId ? 'Send message' : 'Open in email app'}
      </Button>
      <p role="status" className="font-medium">
        {status === 'sent' && 'Thank you. Your message has been sent.'}
        {status === 'failed' && `The message could not be sent. Please write to ${profile.contact.emailAddress}.`}
      </p>
    </form>
  )
}
