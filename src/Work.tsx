import { ArrowUpRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { featured, projects, type Category } from './data';
import { Card, Chip, GithubIcon, Reveal, Section } from './ui';

const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`;

function Featured() {
  const [active, setActive] = useState(0);
  const [shot, setShot] = useState(0);
  const project = featured[active];
  const current = project.shots[shot];
  return (
    <Reveal>
      <div className="mb-5 flex flex-wrap gap-2">
        {featured.map((f, i) => (
          <button key={f.tab} onClick={() => { setActive(i); setShot(0); }} aria-pressed={i === active} className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition ${i === active ? 'bg-brand text-ink' : 'border border-line text-muted hover:text-fg'}`}>
            {f.tab}
          </button>
        ))}
      </div>
      <Card className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.35fr]">
        <div className="relative flex flex-col">
          <p className="text-sm font-semibold text-brand">Featured project</p>
          <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{project.title}</h3>
          <p className="mt-4 text-muted">{project.text}</p>
          <ul className="mt-5 space-y-2 text-sm">
            {project.points.map((f) => (
              <li key={f} className="flex gap-2">
                <Check size={18} className="shrink-0 text-brand" /> {f}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((t) => <Chip key={t}>{t}</Chip>)}
          </div>
          <a href={project.code} target="_blank" rel="noopener" className="mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-line px-5 py-2.5 font-semibold transition hover:border-brand hover:text-brand">
            <GithubIcon /> View code <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="relative min-w-0">
          <div className="mb-3 flex flex-wrap gap-2">
            {project.shots.map((s, i) => (
              <button key={s.file} onClick={() => setShot(i)} aria-pressed={i === shot} className={`cursor-pointer rounded-full px-4 py-1.5 text-sm transition ${i === shot ? 'bg-fg text-bg' : 'border border-line text-muted hover:text-fg'}`}>
                {s.label}
              </button>
            ))}
          </div>
          <div className="overflow-hidden rounded-xl border border-line bg-white shadow-2xl">
            <div className="flex gap-1.5 bg-slate-200 px-3 py-2">
              <i className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <i className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <i className="h-2.5 w-2.5 rounded-full bg-green-400" />
            </div>
            <div className="aspect-[16/10]">
              <AnimatePresence mode="wait">
                <motion.img key={current.file} src={asset(current.file)} alt={`${current.label} screen of ${project.title}`} className="h-full w-full object-cover object-top" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} />
              </AnimatePresence>
            </div>
          </div>
          <p className="mt-2 text-xs text-muted">Screens shown with demo data.</p>
        </div>
      </Card>
    </Reveal>
  );
}

export function Work() {
  const [filter, setFilter] = useState<'All' | Category>('All');
  const shown = projects.filter((p) => filter === 'All' || p.category === filter);
  return (
    <Section id="work" kicker="Work" title="Things I've built">
      <Featured />
      <div className="mt-12 mb-6 flex flex-wrap gap-2">
        {(['All', 'Full-stack', 'AI / ML'] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={f === filter} className={`cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition ${f === filter ? 'bg-fg text-bg' : 'border border-line text-muted hover:text-fg'}`}>
            {f}
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.div key={p.title} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} whileHover={{ y: -6 }}>
              <Card className="flex h-full flex-col p-6">
                <span className="text-4xl">{p.emoji}</span>
                <h3 className="mt-4 font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{p.text}</p>
                <div className="mt-5 flex flex-wrap gap-2">{p.tags.map((t) => <Chip key={t}>{t}</Chip>)}</div>
                {p.code ? (
                  <a href={p.code} target="_blank" rel="noopener" className="relative mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-line px-5 py-2.5 font-semibold transition hover:border-brand hover:text-brand">
                    <GithubIcon /> View code <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <p className="mt-5 inline-flex items-center gap-2 text-xs text-muted">
                    <GithubIcon size={14} /> Code coming soon
                  </p>
                )}
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
