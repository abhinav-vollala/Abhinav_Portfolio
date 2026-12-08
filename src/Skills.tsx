import { BrainCircuit, Code2, LayoutDashboard, Server } from 'lucide-react';
import { motion } from 'motion/react';
import * as si from 'simple-icons';
import { Card, Reveal, Section } from './ui';

type Skill = { name: string; icon?: { path: string; hex: string } };

const groups: { title: string; text: string; Icon: typeof Code2; span: string; items: Skill[] }[] = [
  {
    title: 'Languages',
    text: 'What I write code in',
    Icon: Code2,
    span: 'lg:col-span-3',
    items: [
      { name: 'Python', icon: si.siPython },
      { name: 'TypeScript', icon: si.siTypescript },
      { name: 'JavaScript', icon: si.siJavascript },
      { name: 'Java', icon: si.siOpenjdk },
      { name: 'C', icon: si.siC },
    ],
  },
  {
    title: 'Frontend',
    text: 'Interfaces people use',
    Icon: LayoutDashboard,
    span: 'lg:col-span-2',
    items: [
      { name: 'React', icon: si.siReact },
      { name: 'Redux', icon: si.siRedux },
      { name: 'HTML', icon: si.siHtml5 },
      { name: 'CSS', icon: si.siCss },
    ],
  },
  {
    title: 'Backend & databases',
    text: 'APIs and data',
    Icon: Server,
    span: 'lg:col-span-2',
    items: [
      { name: 'Node.js', icon: si.siNodedotjs },
      { name: 'Express', icon: si.siExpress },
      { name: 'PostgreSQL', icon: si.siPostgresql },
      { name: 'MongoDB', icon: si.siMongodb },
      { name: 'MySQL', icon: si.siMysql },
      { name: 'REST APIs' },
    ],
  },
  {
    title: 'Machine learning & tools',
    text: 'Models, data and workflow',
    Icon: BrainCircuit,
    span: 'lg:col-span-3',
    items: [
      { name: 'scikit-learn', icon: si.siScikitlearn },
      { name: 'Pandas', icon: si.siPandas },
      { name: 'NumPy', icon: si.siNumpy },
      { name: 'NLP' },
      { name: 'Git', icon: si.siGit },
      { name: 'GitHub', icon: si.siGithub },
      { name: 'Linux', icon: si.siLinux },
    ],
  },
];

/** Very dark or very light brand colours would vanish on one of the themes. */
function colour(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const light = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return light < 0.3 || light > 0.85 ? 'var(--fg)' : `#${hex}`;
}

function Logo({ skill, size }: { skill: Skill; size: number }) {
  if (!skill.icon) return <Code2 size={size} className="text-brand" />;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={colour(skill.icon.hex)} aria-hidden="true">
      <path d={skill.icon.path} />
    </svg>
  );
}

function Marquee() {
  const logos = groups.flatMap((g) => g.items).filter((s) => s.icon);
  return (
    <div className="marquee mb-8 overflow-hidden py-2" aria-hidden="true">
      <div className="marquee-track flex w-max">
        {[...logos, ...logos].map((s, i) => (
          <span key={i} className="mr-10 flex items-center gap-2.5 text-sm font-medium text-muted">
            <Logo skill={s} size={26} /> {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <Section id="skills" kicker="Skills" title="Tools I work with">
      <Marquee />
      <div className="grid gap-5 lg:grid-cols-5">
        {groups.map(({ title, text, Icon, span, items }, i) => (
          <Reveal key={title} delay={i * 0.08} className={span}>
            <Card className="h-full overflow-hidden p-6">
              <div className="absolute inset-x-0 top-0 h-1 bg-brand" />
              <div className="relative flex items-center gap-3">
                <span className="rounded-xl bg-brand/15 p-2.5 text-brand">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">{title}</h3>
                  <p className="text-xs text-muted">{text}</p>
                </div>
              </div>
              <ul className="relative mt-5 flex flex-wrap gap-2.5">
                {items.map((s) => (
                  <motion.li key={s.name} whileHover={{ y: -4, scale: 1.05 }} className="flex items-center gap-2 rounded-xl border border-line bg-card px-3.5 py-2.5 text-sm font-medium">
                    <Logo skill={s} size={18} /> {s.name}
                  </motion.li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
