"use client"

import { useState, FormEvent } from 'react'

const FIELD =
  'w-full rounded-2xl border border-accent/20 bg-[var(--color-surface)] px-4 py-3 text-base text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] transition-all duration-300 focus:border-accent/50 focus:outline-none'

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')

    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const response = await fetch('https://formspree.io/f/xppzynnd', {
        method: 'POST',
        body: data,
        headers: {
          Accept: 'application/json',
        },
      })

      if (response.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="py-8 text-center">
        <p className="mb-2 text-lg font-medium text-green-400">
          ✓ Message sent!
        </p>
        <p className="text-sm text-[var(--text-muted)]">
          Thanks! I&apos;ll get back to you soon.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-4 text-sm text-[var(--text-accent)] transition-colors hover:text-[var(--text-heading)]"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label htmlFor="name" className="sr-only">Name</label>
        <input
          id="name"
          type="text"
          name="name"
          placeholder="Your Name"
          required
          className={FIELD}
        />
      </div>

      <div>
        <label htmlFor="email" className="sr-only">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="Email Address"
          required
          className={FIELD}
        />
      </div>

      <div>
        <label htmlFor="message" className="sr-only">Message</label>
        <textarea
          id="message"
          name="message"
          placeholder="Your Message"
          required
          rows={5}
          className={`${FIELD} resize-none`}
        />
      </div>

      {status === 'error' && (
        <p className="text-red-400 text-sm">
          Something went wrong. Please email me directly at{' '}
          <a 
            href="mailto:sandeshd531@gmail.com"
            className="underline hover:text-red-300"
          >
            sandeshd531@gmail.com
          </a>
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full rounded-full bg-accent py-3 text-base font-medium text-[var(--color-text-on-accent)] transition-all duration-300 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}
