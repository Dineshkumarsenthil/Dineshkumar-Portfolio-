import { FormEvent, useState } from 'react'
import { profile } from '../data'
export default function Contact() {
  const [status, setStatus] = useState<'' | 'sending' | 'sent' | 'error' | 'invalid'>('')
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget, d = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (!d.name.trim() || !/^\S+@\S+\.\S+$/.test(d.email) || !d.subject.trim() || d.message.trim().length < 10) return setStatus('invalid')
    setStatus('sending')
    try {
      const r = await fetch(`https://formsubmit.co/ajax/${profile.email}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })
      const j = await r.json()
      if (!r.ok || String(j.success) !== 'true') throw new Error()
      form.reset(); setStatus('sent')
    } catch { setStatus('error') }
  }
  const msg = { '': '', sending: 'Sending…', sent: 'Message sent.', error: 'Could not send. Please email me directly.', invalid: 'Fill every field with a valid email and at least 10 characters.' }
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="grid gap-2 content-start break-all">
        <a href={`mailto:${profile.email}`}>{profile.email}</a><a href={`tel:${profile.phone.replace(/ /g, '')}`}>{profile.phone}</a>
        <a href={profile.linkedin}>LinkedIn</a><a href={profile.github}>GitHub</a><p>{profile.location}</p>
      </div>
      <form onSubmit={send} noValidate className="grid gap-3">
        {['name', 'email', 'subject'].map(n => <input key={n} name={n} type={n === 'email' ? 'email' : 'text'} aria-label={n} placeholder={n} className="card" />)}
        <textarea name="message" aria-label="message" placeholder="message" rows={4} className="card" />
        <button disabled={status === 'sending'} className="btn primary justify-center">Send message</button>
        <p role="status">{msg[status]}</p>
      </form>
    </div>
  )
}
