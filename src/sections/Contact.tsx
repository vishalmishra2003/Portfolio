import { useEffect, useState } from 'react'
import { ArrowUp, Check, Copy } from 'lucide-react'
import { Socials, Stroke } from '../components/shared'
import { email } from '../content'

export function Contact() {
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (!status) return
    const timeout = window.setTimeout(() => setStatus(''), 3000)
    return () => window.clearTimeout(timeout)
  }, [status])
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Email copied')
    } catch {
      setStatus('Select the email address to copy it manually.')
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact text-center">
          <h2 className="title">Let’s <span>talk<Stroke /></span></h2>
          <p className="body-copy my-6">Have a role or a project in mind? Send me an email.</p>
          <div className="flex justify-center items-center gap-2">
            <a className="email" href={'mailto:' + email}>{email}</a>
            <button className="copy" onClick={copyEmail} aria-label="Copy email address">{status === 'Email copied' ? <Check size={19} /> : <Copy size={19} />}</button>
          </div>
          <div className="h-6 text-sm mt-1" role="status">{status}</div>
        </div>
        <div className="footer-row flex flex-wrap gap-5 items-center justify-between">
          <small>© {new Date().getFullYear()} Vishal Mishra</small>
          <Socials />
          <a className="more flex items-center gap-2" href="#home">Back to top <ArrowUp size={17} /></a>
        </div>
      </div>
    </footer>
  )
}
