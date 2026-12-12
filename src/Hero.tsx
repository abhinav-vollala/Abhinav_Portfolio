import { ArrowRight, Download, Mail } from 'lucide-react';
import { animate, AnimatePresence, motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import NeuralSphere from './NeuralSphere';
import { profile, resume, stats } from './data';
import { GithubIcon, LinkedinIcon } from './ui';

const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`;

function Counter({ value, decimals }: { value: number; decimals: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  useEffect(() => {
    if (!seen) return;
    const run = animate(0, value, {
      duration: 1.4,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = v.toFixed(decimals);
      },
    });
    return () => run.stop();
  }, [seen, value, decimals]);
  return <span ref={ref}>0</span>;
}

export default function Hero() {
  const [role, setRole] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setRole((r) => (r + 1) % profile.roles.length), 2800);
    return () => clearInterval(t);
  }, []);

  const links = [
    { href: profile.github, label: 'GitHub', icon: <GithubIcon /> },
    { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedinIcon /> },
    { href: `mailto:${profile.email}`, label: 'Email', icon: <Mail size={18} /> },
  ];

  return (
    <header className="relative flex min-h-svh items-center overflow-hidden">
      <div className="absolute top-1/4 -left-40 h-[28rem] w-[28rem] rounded-full bg-brand/10 blur-[130px]" />
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-5 pt-28 pb-16 lg:grid-cols-[1.15fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="text-muted">Hi, I am</p>
          <h1 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">{profile.name}</h1>
          <div className="mt-3 min-h-[1.25em] font-display text-3xl font-bold whitespace-nowrap text-brand sm:text-5xl">
            <AnimatePresence mode="wait">
              <motion.p key={role} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
                {profile.roles[role]}
              </motion.p>
            </AnimatePresence>
          </div>
          <p className="mt-5 max-w-lg text-muted">
            I build web applications with React and Node.js, and apply machine learning to practical problems. Open to internships and full-time roles.
          </p>
          <div className="mt-6 flex gap-3">
            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener" aria-label={l.label} className="rounded-full bg-surface p-3 transition hover:-translate-y-0.5 hover:bg-brand hover:text-ink">
                {l.icon}
              </a>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#contact" className="rounded-md bg-brand px-7 py-3 font-semibold text-ink transition hover:-translate-y-0.5 hover:brightness-110">
              Hire Me
            </a>
            {resume ? (
              <a href={asset(resume)} download className="inline-flex items-center gap-2 rounded-md border border-muted/50 px-7 py-3 font-semibold transition hover:border-brand hover:text-brand">
                Download CV <Download size={18} />
              </a>
            ) : (
              <a href="#work" className="group inline-flex items-center gap-2 rounded-md border border-muted/50 px-7 py-3 font-semibold transition hover:border-brand hover:text-brand">
                View my work <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </a>
            )}
          </div>
          <dl className="mt-10 grid w-fit grid-cols-2 gap-y-4 rounded-lg bg-surface py-4 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="border-line px-6 sm:border-l sm:first:border-l-0">
                <dd className="font-display text-2xl font-bold text-brand">
                  <Counter value={s.value} decimals={s.decimals} />
                </dd>
                <dt className="text-xs text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        </motion.div>
        <div className="relative flex h-[22rem] w-full min-w-0 justify-center lg:h-[32rem]">
          <NeuralSphere />
        </div>
      </div>
    </header>
  );
}
