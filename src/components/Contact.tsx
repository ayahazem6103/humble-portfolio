import { useState, type FormEvent } from 'react'

import { Button } from './Button'
import { useLocale } from '../i18n/useLocale'

export function Contact() {
  const { strings } = useLocale()
  const { contact } = strings
  const [status, setStatus] = useState<'idle' | 'sent'>('idle')

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')
    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`)
    window.location.href = `mailto:?subject=${subject}&body=${body}`
    setStatus('sent')
    form.reset()
  }

  return (
    <section
      id="contacts"
      className="mx-auto w-full max-w-(--max-content) px-(--page-inline) py-(--section-block)"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-start md:gap-16">
        <div>
          <h2 className="text-[clamp(1.55rem,1.2rem+1.8vw,2.75rem)] leading-tight text-pretty">
            {contact.title}
          </h2>
          <p className="mt-3 text-lavender-300 md:mt-4">{contact.subtitle}</p>
          <div className="mt-8 hidden md:block">
            <Button type="submit" form="contact-form" variant="filled">
              {contact.send}
            </Button>
          </div>
        </div>

        <form id="contact-form" className="space-y-8" onSubmit={onSubmit}>
          <label className="block">
            <span className="sr-only">{contact.name}</span>
            <input
              name="name"
              required
              autoComplete="name"
              placeholder={contact.name}
              className="w-full border-0 border-b border-jet-700 bg-transparent px-0 py-3 text-jet-50 outline-none transition-colors placeholder:text-lavender-400 focus:border-thistle-400"
            />
          </label>
          <label className="block">
            <span className="sr-only">{contact.email}</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={contact.email}
              className="w-full border-0 border-b border-jet-700 bg-transparent px-0 py-3 text-jet-50 outline-none transition-colors placeholder:text-lavender-400 focus:border-thistle-400"
            />
          </label>
          <label className="block">
            <span className="sr-only">{contact.message}</span>
            <textarea
              name="message"
              required
              rows={3}
              placeholder={contact.message}
              className="w-full resize-y border-0 border-b border-jet-700 bg-transparent px-0 py-3 text-jet-50 outline-none transition-colors placeholder:text-lavender-400 focus:border-thistle-400"
            />
          </label>

          <div className="md:hidden">
            <Button type="submit" variant="filled" className="w-full">
              {contact.send}
            </Button>
          </div>

          {status === 'sent' ? (
            <p className="text-sm text-thistle-300" role="status">
              Opening your email client…
            </p>
          ) : null}
        </form>
      </div>
    </section>
  )
}
