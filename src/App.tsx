import { BrainCircuit, Check, Command, Copy, LayoutDashboard, Mail, Menu, Moon, Send, Server, Sun, X } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig, useScroll } from 'motion/react';
import { useEffect, useState, type FormEvent } from 'react';
import { profile, sections } from './data';
import Hero from './Hero';
import { Card, Chip, GithubIcon, LinkedinIcon, Reveal, Section } from './ui';
import Journey from './Journey';
import Skills from './Skills';
import { Work } from './Work';

/** Ctrl+K quick navigation */
function Palette({ open, close, toggleTheme }: { open: boolean; close: () => void; toggleTheme: () => void }) {
  const [query, setQuery] = useState('');
  const items = [
    ...sections.map(([id, label]) => ({ label: `Go to ${label}`, run: () => document.getElementById(id)?.scrollIntoView() })),
    { label: 'Open GitHub', run: () => void window.open(profile.github, '_blank', 'noopener') },
    { label: 'Open LinkedIn', run: () => void window.open(profile.linkedin, '_blank', 'noopener') },
    { label: 'Send email', run: () => void (location.href = `mailto:${profile.email}`) },
    { label: 'Switch theme', run: toggleTheme },
  ].filter((i) => i.label.toLowerCase().includes(query.toLowerCase()));
  const pick = (run: () => void) => {
    setQuery('');
    close();
    run();
  };
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 bg-black/60 px-4 pt-[15vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
          <motion.div role="dialog" aria-label="Quick navigation" className="mx-auto max-w-md overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl" initial={{ scale: 0.95 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()}>
            <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && items[0] && pick(items[0].run)} placeholder="Type a command…" className="w-full border-b border-line bg-transparent px-5 py-4 outline-none" />
            <ul className="max-h-72 overflow-auto p-2">
              {items.map((i) => (
                <li key={i.label}>
                  <button onClick={() => pick(i.run)} className="w-full cursor-pointer rounded-lg px-3 py-2.5 text-left text-sm hover:bg-brand hover:text-ink">
                    {i.label}
                  </button>
                </li>
              ))}
              {items.length === 0 && <li className="px-3 py-3 text-sm text-muted">No matches</li>}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Nav({ theme, toggleTheme, openPalette }: { theme: string; toggleTheme: () => void; openPalette: () => void }) {
  const [active, setActive] = useState('');
  const [menu, setMenu] = useState(false);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(([id]) => observer.observe(document.getElementById(id)!));
    observer.observe(document.querySelector('header')!); // clears the highlight at the top
    return () => observer.disconnect();
  }, []);
  const icon = 'cursor-pointer rounded-full border border-line p-2 transition hover:border-brand';
  return (
    <nav className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/70 backdrop-blur-xl">
      <motion.div className="absolute top-0 left-0 h-0.5 w-full origin-left bg-brand" style={{ scaleX: scrollYProgress }} />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#" className="font-display text-xl font-bold">
          AV<span className="text-brand">.</span>
        </a>
        <div className="hidden gap-1 md:flex">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={`relative rounded-full px-4 py-1.5 text-sm transition ${active === id ? 'text-fg' : 'text-muted hover:text-fg'}`}>
              {active === id && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-brand/20" />}
              <span className="relative">{label}</span>
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a href="#contact" className="mr-1 hidden rounded-md bg-brand px-4 py-1.5 text-sm font-semibold text-ink transition hover:brightness-110 sm:block">
            Hire Me
          </a>
          <button onClick={openPalette} aria-label="Quick navigation (Ctrl+K)" title="Quick navigation (Ctrl + K)" className={icon}>
            <Command size={17} />
          </button>
          <button onClick={toggleTheme} aria-label="Switch theme" title="Switch theme" className={icon}>
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu} className={`${icon} md:hidden`}>
            {menu ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>
      {menu && (
        <div className="border-t border-line bg-bg px-5 py-2 md:hidden">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className="block py-2.5 text-muted">
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  // No backend: opens the visitor's email app with the message filled in.
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${f.get('name')}`);
    const body = encodeURIComponent(`${f.get('message')}\n\nFrom: ${f.get('name')}`);
    location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  const field = 'w-full rounded-xl border border-line bg-transparent px-4 py-3 outline-none transition focus:border-brand';
  const row = 'flex items-center gap-3 rounded-xl border border-line px-4 py-3 text-sm transition hover:border-brand';
  return (
    <Section id="contact" kicker="Contact" title="Let's work together">
      <Reveal>
        <Card className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
          <div className="relative space-y-3">
            <p className="mb-5 text-muted">I'm open to internships and full-time roles. Send me a message and I'll get back to you.</p>
            <button onClick={copy} title="Copy email address" className={`${row} w-full cursor-pointer`}>
              <Mail size={18} />
              <span className="flex-1 text-left break-all">{profile.email}</span>
              {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
            </button>
            <a href={profile.linkedin} target="_blank" rel="noopener" className={row}>
              <LinkedinIcon /> linkedin.com/in/abhinav-vollala
            </a>
            <a href={profile.github} target="_blank" rel="noopener" className={row}>
              <GithubIcon /> github.com/abhinav-vollala
            </a>
          </div>
          <form onSubmit={send} className="relative space-y-3">
            <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
            <textarea name="message" required rows={5} placeholder="Your message" aria-label="Your message" className={field} />
            <button className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand py-3 font-semibold text-ink transition hover:brightness-110">
              <Send size={17} /> Write email
            </button>
          </form>
        </Card>
      </Reveal>
    </Section>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') ?? 'dark');
  const [palette, setPalette] = useState(false);
  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette((p) => !p);
      }
      if (e.key === 'Escape') setPalette(false);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Nav theme={theme} toggleTheme={toggleTheme} openPalette={() => setPalette(true)} />
      <Palette open={palette} close={() => setPalette(false)} toggleTheme={toggleTheme} />
      <Hero />
      <main>
        <Section id="about" kicker="About" title="A developer who likes both web and AI">
          <Reveal>
            <p className="max-w-3xl text-lg text-muted">
              I'm a B.Tech CSE (Artificial Intelligence) student at SR University, Warangal. I enjoy designing backends, building clear React interfaces and training models to solve real problems.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { Icon: LayoutDashboard, title: 'Frontend', text: 'Responsive, interactive interfaces with React and TypeScript.' },
              { Icon: Server, title: 'Backend', text: 'REST APIs with Node.js and Express, backed by SQL and NoSQL databases.' },
              { Icon: BrainCircuit, title: 'Machine learning', text: 'Data analysis and models with Python and scikit-learn.' },
            ].map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <Card className="h-full p-6">
                  <span className="inline-block rounded-lg bg-brand/15 p-3 text-brand">
                    <Icon size={24} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-muted">{text}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>

        <Work />

        <Skills />
        <Journey />

        <Contact />
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        © 2026 {profile.name} · Built with React, TypeScript and Tailwind CSS
      </footer>
    </MotionConfig>
  );
}
