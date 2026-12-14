import { useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Check, Copy, FileText, Mail, PenLine, Send } from 'lucide-react';
import desk from '../assets/contact/desk.webp';
import envelope from '../assets/contact/envelope.webp';
import pad from '../assets/contact/pad.webp';
import deskStrip from '../assets/contact/desk-strip.webp';
import { personal } from '../data/personal';
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './Decor';

type Status = 'idle' | 'sending' | 'sent' | 'error';
const ease = [0.23, 1, 0.32, 1] as const;

/* Every size inside the notebook is in em, so the whole page scales with the drawing on laptops. */

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (value: string) => {
    // Fallback for browsers or contexts without the Clipboard API.
    const fallback = () => {
      const t = document.createElement('textarea');
      t.value = value;
      t.setAttribute('readonly', '');
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    };
    if (navigator.clipboard) navigator.clipboard.writeText(value).catch(fallback);
    else fallback();
    setCopied(value);
    window.setTimeout(() => setCopied(null), 1800);
  };
  return { copied, copy };
}

function LeftPage({ children }: { children?: ReactNode }) {
  const { copied, copy } = useCopy();
  const emails = [personal.email, personal.secondaryEmail].filter(Boolean);

  return (
    <div className="flex h-full flex-col text-[#3a2a45]">
      <h2 className="text-balance font-serif text-[2.2em] font-semibold leading-[1.02] tracking-[-0.01em] text-[#2b1d36]">
        One last thing before you go
      </h2>
      <p className="mt-[0.9em] text-[1em] leading-[1.55]">{personal.lookingFor}</p>
      <p className="mt-[0.6em] text-[1em] leading-[1.55]">
        If you&apos;d like to talk, collaborate, or even become friends, I&apos;d love to hear from you.
      </p>

      <ul className="mt-auto space-y-[0.45em] pt-[1em]">
        {emails.map((email) => (
          <li key={email} className="flex items-center gap-[0.5em] rounded-[0.6em] border border-[#3a2a45]/20 bg-white/35 py-[0.2em] pl-[0.7em] pr-[0.2em]">
            <Mail className="h-[1.05em] w-[1.05em] shrink-0 text-[#7d4a6b]" aria-hidden="true" />
            <a href={`mailto:${email}`} className="min-w-0 flex-1 break-all text-[0.95em] font-semibold leading-snug hover:text-[#7d4a6b] xl:truncate xl:break-normal">
              {email}
            </a>
            <button
              type="button"
              onClick={() => copy(email)}
              aria-label={`Copy ${email}`}
              className="grid h-[2.4em] min-h-9 w-[2.4em] min-w-9 shrink-0 place-items-center rounded-[0.5em] text-[#5b4566] transition-colors duration-200 hover:bg-[#3a2a45]/10 active:scale-95"
            >
              {copied === email ? <Check className="h-[1em] w-[1em]" /> : <Copy className="h-[1em] w-[1em]" />}
            </button>
          </li>
        ))}
        <li>
          <a
            href={personal.links.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-9 items-center gap-[0.5em] py-[0.3em] text-[0.95em] font-bold text-[#7d4a6b] underline decoration-[#7d4a6b]/40 underline-offset-4 hover:decoration-[#7d4a6b]"
          >
            <WhatsAppIcon className="h-[1.05em] w-[1.05em]" /> Message me on WhatsApp
          </a>
        </li>
      </ul>
      {children}
      <p className="sr-only" aria-live="polite">
        {copied ? 'Email copied' : ''}
      </p>
    </div>
  );
}

interface FormPageProps {
  status: Status;
  onSubmit: (form: { name: string; email: string; message: string }) => void;
  onReset: () => void;
  onBack?: () => void;
}

function FormPage({ status, onSubmit, onReset, onBack }: FormPageProps) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const label = 'block text-[0.82em] font-bold uppercase tracking-[0.12em] text-[#5b4566]';
  const field = 'ink-field mt-[0.35em] text-[1em]';

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="relative h-full text-[#3a2a45]">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'sent' ? (
          <motion.div
            key="sent"
            className="flex h-full flex-col items-center justify-center text-center"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.9, duration: 0.5, ease } }}
            exit={{ opacity: 0 }}
            role="status"
          >
            <p className="font-hand text-[2.4em] font-bold leading-none text-[#2b1d36]">Your note is on its way</p>
            <p className="mt-[0.7em] max-w-[22em] text-[1em] leading-[1.55]">
              Thank you for writing. It just flew out the window toward the moon, and I&apos;ll reply soon.
            </p>
            <button
              type="button"
              onClick={onReset}
              className="mt-[1.2em] inline-flex min-h-11 items-center gap-[0.5em] rounded-full border border-[#3a2a45]/35 px-[1.2em] text-[0.95em] font-bold transition-[background-color,transform] duration-200 hover:bg-[#3a2a45]/10 active:scale-[0.97]"
            >
              <PenLine className="h-[1em] w-[1em]" aria-hidden="true" /> Write another note
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={submit}
            className="flex h-full origin-top flex-col"
            exit={{ opacity: 0, scaleY: 0.92, filter: 'blur(2px)', transition: { duration: 0.28, ease } }}
          >
            <h3 className="font-hand text-[2.3em] font-bold leading-none text-[#2b1d36]">Leave me a note</h3>
            <div className="mt-[0.8em] grid grid-cols-2 gap-[0.7em]">
              <div>
                <label htmlFor="note-name" className={label}>
                  Your name
                </label>
                <input
                  id="note-name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="note-email" className={label}>
                  Your email
                </label>
                <input
                  id="note-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={field}
                />
              </div>
            </div>
            <div className="mt-[0.8em] flex flex-1 flex-col">
              <label htmlFor="note-message" className={label}>
                Your message
              </label>
              <textarea
                id="note-message"
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${field} min-h-[6em] flex-1 resize-none`}
              />
            </div>
            <div className="mt-[0.9em] flex flex-wrap items-center gap-[0.8em]">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex min-h-11 items-center gap-[0.55em] rounded-full bg-[#3a2340] px-[1.4em] text-[1em] font-bold text-cream transition-[background-color,transform] duration-200 hover:bg-[#4d2f55] active:scale-[0.97] disabled:opacity-70"
              >
                <Send className="h-[1em] w-[1em]" aria-hidden="true" />
                {status === 'sending' ? 'Sending…' : 'Send my note'}
              </button>
              {status === 'error' && (
                <p className="text-[0.88em] font-semibold text-[#8a2f4f]" role="alert">
                  It didn&apos;t send. Please try again, or email me directly.
                </p>
              )}
            </div>
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="mt-[1em] inline-flex min-h-11 items-center gap-[0.4em] self-center text-[0.92em] font-bold text-[#7d4a6b] underline decoration-[#7d4a6b]/40 underline-offset-4"
              >
                <ArrowLeft className="h-[1em] w-[1em]" aria-hidden="true" /> Back to contact info
              </button>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

const notes = [
  { label: 'GitHub', href: personal.links.github, Icon: GitHubIcon },
  { label: 'LinkedIn', href: personal.links.linkedin, Icon: LinkedInIcon },
  { label: 'Resume', href: personal.resumeUrl, Icon: FileText },
];

/** The flight: the note becomes an envelope and leaves through the window toward the moon. */
function Envelope({ from, to }: { from: CSSProperties; to: { left: string; top: string } }) {
  return (
    <motion.img
      src={envelope}
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute z-20 w-[12%] min-w-24 -translate-x-1/2 -translate-y-1/2"
      style={from}
      initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
      animate={{
        opacity: [0, 1, 1, 0],
        scale: [0.9, 1, 0.6, 0.2],
        rotate: [0, -4, -14, -20],
        left: [from.left as string, from.left as string, to.left],
        top: [from.top as string, from.top as string, to.top],
      }}
      transition={{ duration: 1.6, times: [0, 0.2, 0.75, 1], ease: [0.77, 0, 0.175, 1] }}
    />
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [flight, setFlight] = useState(0);
  const sending = useRef(false);

  const send = async (form: { name: string; email: string; message: string }) => {
    if (sending.current) return;
    sending.current = true;
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'fa0afc55-0302-4d15-8e8d-f199c23ed8de',
          subject: `New portfolio note from ${form.name}`,
          from_name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setFlight((n) => n + 1);
        setStatus('sent');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      sending.current = false;
    }
  };

  const reset = () => setStatus('idle');

  return (
    <section id="contact" className="relative overflow-hidden bg-[#140d1c]">
      {/* Laptops and up: the whole desk, with the pages and sticky notes made live. */}
      <div className="@container relative mx-auto hidden w-full max-w-[120rem] xl:block" style={{ aspectRatio: '1671 / 941' }}>
        <img src={desk} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full select-none" draggable={false} />
        <div className="absolute inset-0" style={{ fontSize: 'clamp(12px, 0.98cqw, 18px)' }}>
          <div className="absolute" style={{ left: '27.4%', top: '26.5%', width: '20.8%', height: '40%' }}>
            <LeftPage />
          </div>
          <div className="absolute" style={{ left: '53%', top: '24%', width: '23.2%', height: '47%' }}>
            <FormPage status={status} onSubmit={send} onReset={reset} />
          </div>
          {notes.map(({ label, href, Icon }, i) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="absolute flex flex-col items-center justify-center gap-[0.2em] text-[#3a2a45] transition-transform duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.97]"
              style={{ left: '83%', top: ['28.5%', '43.5%', '59%'][i], width: '7.3%', height: '11%' }}
            >
              <Icon className="h-[1.6em] w-[1.6em]" aria-hidden="true" />
              <span className="font-hand text-[1.7em] font-bold leading-none">{label}</span>
            </a>
          ))}
          <AnimatePresence>
            {status === 'sent' && <Envelope key={flight} from={{ left: '64.5%', top: '48%' }} to={{ left: '93%', top: '13%' }} />}
          </AnimatePresence>
        </div>
      </div>

      {/* Phones and tablets: a spiral notepad. Page one is contact info; it flips up to show the form. */}
      <MobileNotepad status={status} flight={flight} onSubmit={send} onReset={reset} />
    </section>
  );
}

function MobileNotepad({ status, flight, onSubmit, onReset }: FormPageProps & { flight: number }) {
  const [open, setOpen] = useState(false);
  const padStyle = { '--pad': `url(${pad})` } as CSSProperties;

  return (
    <div className="relative px-4 pb-6 pt-24 sm:px-8 xl:hidden">
      <div className="relative mx-auto max-w-md [perspective:1600px]">
        <div className="grid">
          {/* Page two (underneath): the form. */}
          <div className="notepad [grid-area:1/1]" style={padStyle} inert={!open}>
            <div className="notepad-inner text-[15px]">
              <FormPage status={status} onSubmit={onSubmit} onReset={onReset} onBack={() => setOpen(false)} />
            </div>
          </div>

          {/* Page one (on top): contact info. Flips up over the rings. */}
          <AnimatePresence initial={false}>
            {!open && (
              <motion.div
                key="front"
                className="notepad relative z-10 origin-top [backface-visibility:hidden] [grid-area:1/1]"
                style={padStyle}
                initial={{ rotateX: -100, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1, transition: { duration: 0.5, ease } }}
                exit={{ rotateX: -100, opacity: 0, transition: { duration: 0.55, ease: [0.77, 0, 0.175, 1] } }}
              >
                <div className="notepad-inner text-[15px]">
                  <LeftPage>
                    <ul className="mt-[1.2em] grid grid-cols-3 gap-[0.7em]">
                      {notes.map(({ label, href, Icon }, i) => (
                        <li key={label}>
                          <a
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            className={`relative flex min-h-[4.6em] flex-col items-center justify-center gap-[0.2em] rounded-[3px] text-[#3a2a45] shadow-[0_4px_10px_-6px_rgba(58,42,69,0.7)] transition-transform duration-200 ease-out active:scale-[0.97] ${
                              i === 1 ? 'rotate-1 bg-[#e8bfcc]' : i === 2 ? '-rotate-1 bg-[#f3e2b8]' : '-rotate-1 bg-[#f3e2b8]'
                            }`}
                          >
                            <span aria-hidden="true" className="absolute -top-[0.45em] h-[0.9em] w-[2.4em] rounded-[2px] bg-[#c9a9d6]/70" />
                            <Icon width={20} height={20} className="h-[1.3em] w-[1.3em]" aria-hidden="true" />
                            <span className="font-hand text-[1.45em] font-bold leading-none">{label}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => setOpen(true)}
                      className="mt-[1.4em] inline-flex min-h-12 items-center justify-center gap-[0.55em] self-center rounded-full bg-[#3a2340] px-[1.4em] text-[1em] font-bold text-cream shadow-[0_6px_16px_-8px_rgba(58,35,64,0.9)] transition-[background-color,transform] duration-200 hover:bg-[#4d2f55] active:scale-[0.97]"
                    >
                      <PenLine className="h-[1em] w-[1em]" aria-hidden="true" />
                      Want to leave me a note?
                    </button>
                  </LeftPage>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {status === 'sent' && (
            <motion.img
              key={flight}
              src={envelope}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-20 w-28 -translate-x-1/2"
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.9 }}
              animate={{ opacity: [0, 1, 1, 0], x: [0, 0, 110, 170], y: [0, 0, -360, -560], scale: [0.9, 1, 0.6, 0.3], rotate: [0, -4, -14, -20] }}
              transition={{ duration: 1.5, times: [0, 0.2, 0.75, 1], ease: [0.77, 0, 0.175, 1] }}
            />
          )}
        </AnimatePresence>
      </div>

      <img
        src={deskStrip}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="relative -mt-6 block w-full select-none [mask-image:linear-gradient(to_bottom,transparent,#000_30%)] sm:mx-auto sm:max-w-xl"
        draggable={false}
      />
    </div>
  );
}
