import { Award, BrainCircuit, BriefcaseBusiness, GraduationCap, ShieldCheck } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useRef } from 'react';
import { Card, Chip, Reveal, Section } from './ui';

const steps = [
  {
    Icon: GraduationCap,
    when: '2023 – 2027',
    title: 'B.Tech, Computer Science & Engineering (AI)',
    place: 'SR University, Warangal',
    highlight: 'CGPA 8.02',
    points: [] as string[],
    tags: ['Artificial Intelligence', 'Machine Learning', 'Full-stack development'],
  },
  {
    Icon: BriefcaseBusiness,
    when: 'Internship',
    title: 'Software Development Intern',
    place: 'Upskillink',
    highlight: '',
    points: [
      'Built responsive, interactive frontend interfaces with React.js.',
      'Integrated REST APIs between frontend components and backend services.',
      'Used Redux for state management across application flows.',
      'Worked in an Agile team with sprint planning, code reviews and stand-ups.',
    ],
    tags: ['React', 'Redux', 'REST APIs', 'Agile'],
  },
];

const certificates = [
  { Icon: BrainCircuit, title: 'Artificial Intelligence Fundamentals', issuer: 'IBM SkillsBuild' },
  { Icon: Award, title: 'Python for Data Science', issuer: 'NPTEL' },
  { Icon: ShieldCheck, title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy' },
];

export default function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const grow = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <Section id="journey" kicker="Journey" title="Education and experience">
      <ol ref={ref} className="relative space-y-10">
        {/* line that fills as you scroll */}
        <div className="absolute top-0 bottom-0 left-6 w-0.5 bg-line md:left-1/2 md:-translate-x-1/2">
          <motion.div className="h-full w-full origin-top bg-brand" style={{ scaleY: grow }} />
        </div>
        {steps.map(({ Icon, ...s }, i) => {
          const left = i % 2 === 0;
          return (
            <li key={s.title} className="relative pl-16 md:grid md:grid-cols-2 md:gap-20 md:pl-0">
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="absolute top-5 left-0 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-brand text-ink shadow-lg shadow-brand/30 ring-8 ring-bg md:left-[calc(50%-1.5rem)]"
              >
                <Icon size={22} />
              </motion.span>
              <motion.div
                className={left ? 'md:col-start-1' : 'md:col-start-2'}
                initial={{ opacity: 0, x: left ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6 }}
              >
                <Card className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-brand">{s.when}</span>
                    {s.highlight && <span className="text-brand font-display text-xl font-bold">{s.highlight}</span>}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
                  <p className="text-sm text-muted">{s.place}</p>
                  {s.points.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm text-muted">
                      {s.points.map((p) => (
                        <li key={p} className="flex gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /> {p}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-4 flex flex-wrap gap-2">{s.tags.map((t) => <Chip key={t}>{t}</Chip>)}</div>
                </Card>
              </motion.div>
            </li>
          );
        })}
      </ol>

      <Reveal>
        <h3 className="mt-16 mb-5 text-center font-display text-2xl font-semibold">Certifications</h3>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map(({ Icon, title, issuer }, i) => (
          <Reveal key={title} delay={i * 0.1}>
            <motion.div whileHover={{ y: -6 }} className="h-full">
              <Card className="flex h-full items-center gap-4 p-6">
                <span className="rounded-2xl bg-brand/15 p-4 text-brand">
                  <Icon size={28} />
                </span>
                <div>
                  <h4 className="font-display text-lg font-semibold">{title}</h4>
                  <p className="text-sm text-muted">{issuer}</p>
                </div>
              </Card>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
