import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import GlassCard from './GlassCard';
import { profile } from '../data/profile';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    if (!profile.web3formsKey) {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\nReply to: ${form.email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          subject: `Portfolio inquiry from ${form.name}`,
          ...form,
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const dockLinks = [
    { label: 'GitHub', href: profile.socials.github, icon: Github },
    { label: 'LinkedIn', href: profile.socials.linkedin, icon: Linkedin },
    { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  ];

  return (
    <section id="contact" className="section-pad" style={{ paddingBottom: '6.5rem' }}>
      <div className="container-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlassCard style={{ padding: 'clamp(1.5rem, 4vw, 2.75rem)' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2.25rem',
                alignItems: 'start',
              }}
            >
              {/* Left info + one-click copy */}
              <div>
                <div className="glass-chip" style={{ marginBottom: '1rem' }}>
                  <Mail size={13} color="#38bdf8" />
                  <span>Get in Touch</span>
                </div>
                <h2
                  className="font-display"
                  style={{
                    fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
                    fontWeight: 700,
                    margin: '0 0 0.75rem 0',
                  }}
                >
                  Let&apos;s build something remarkable.
                </h2>
                <p
                  style={{
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                    margin: '0 0 1.5rem 0',
                  }}
                >
                  Whether it&apos;s an engineering internship, software collaboration, or a technical project idea, drop a note anytime.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.75rem' }}>
                  <button type="button" onClick={copyEmail} className="glass-btn-secondary">
                    {copied ? <Check size={16} color="#34d399" /> : <Copy size={16} />}
                    <span>{copied ? 'Email Copied!' : profile.email}</span>
                  </button>
                </div>

                {/* iOS Dock social icons */}
                <div
                  className="liquid-pill"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.45rem 0.6rem',
                    borderRadius: '1.25rem',
                  }}
                >
                  {dockLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        target={item.label === 'Email' ? undefined : '_blank'}
                        rel={item.label === 'Email' ? undefined : 'noreferrer'}
                        aria-label={item.label}
                        whileHover={{ y: -4, scale: 1.12 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                        style={{
                          width: '2.6rem',
                          height: '2.6rem',
                          borderRadius: '0.9rem',
                          display: 'grid',
                          placeItems: 'center',
                          color: '#f8fafc',
                          background: 'rgba(255, 255, 255, 0.08)',
                          border: '1px solid rgba(255, 255, 255, 0.14)',
                        }}
                      >
                        <Icon size={18} />
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              {/* Right message form */}
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.9rem' }}>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="glass-input"
                />
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="glass-input"
                />
                <textarea
                  rows={4}
                  required
                  placeholder="Tell me about your project or opportunity..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="glass-input"
                  style={{ resize: 'vertical' }}
                />

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="glass-btn-primary"
                  >
                    <Send size={16} />
                    <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                  </button>

                  {status === 'sent' && (
                    <span style={{ fontSize: '0.86rem', color: '#34d399', fontWeight: 500 }}>
                      Message ready! Thank you for reaching out.
                    </span>
                  )}
                  {status === 'error' && (
                    <span style={{ fontSize: '0.86rem', color: '#fca5a5' }}>
                      Couldn&apos;t send right now—please use the copy email button.
                    </span>
                  )}
                </div>
              </form>
            </div>
          </GlassCard>
        </motion.div>

        <footer
          style={{
            marginTop: '2.5rem',
            textAlign: 'center',
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
          }}
        >
          © {new Date().getFullYear()} {profile.name} • {profile.domain}
        </footer>
      </div>

      {/* Dynamic Island toast when copying email */}
      <AnimatePresence>
        {copied && (
          <div
            style={{
              position: 'fixed',
              bottom: '1.5rem',
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              pointerEvents: 'none',
              zIndex: 80,
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.92 }}
              className="liquid-pill"
              style={{
                padding: '0.6rem 1.1rem',
                borderRadius: '9999px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.86rem',
                fontWeight: 600,
                color: '#34d399',
              }}
            >
              <Check size={16} />
              <span>Email copied to clipboard</span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
