import { motion } from 'motion/react';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import NeuralSphere from './NeuralSphere';

/** How many times the dot escapes before it gets tired and can be caught. */
const ESCAPES = 5;
const taunts = ['Catch me!', 'Too slow!', 'Missed me!', 'Nice try!', 'Almost!', "I'm tired, click me"];

type Point = { x: number; y: number }; // percent of the play area
const centre: Point = { x: 50, y: 50 };

export default function CatchMe() {
  const area = useRef<HTMLDivElement>(null);
  const lastEscape = useRef(0);
  const touch = useRef(false);
  const [spot, setSpot] = useState<Point>(centre);
  const [escapes, setEscapes] = useState(0);
  const [caught, setCaught] = useState(false);
  const tired = escapes >= ESCAPES;
  // the dot waits a moment, then bursts out of the middle of the network
  const [out, setOut] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => {
      setSpot({ x: 50, y: 50 });
      setOut(true);
    }, 1400);
    return () => clearTimeout(t);
  }, []);

  /** Jump to whichever of a few random places is farthest from the pointer. */
  const escape = (from: Point) => {
    const choices = Array.from({ length: 8 }, () => ({ x: 18 + Math.random() * 64, y: 14 + Math.random() * 72 }));
    const distance = (p: Point) => Math.hypot(p.x - from.x, p.y - from.y);
    setSpot(choices.reduce((best, p) => (distance(p) > distance(best) ? p : best)));
    setEscapes((n) => n + 1);
    lastEscape.current = Date.now();
  };

  const toPercent = (e: PointerEvent) => {
    const r = area.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, r };
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || !out || tired || caught || Date.now() - lastEscape.current < 280) return;
    const { x, y, r } = toPercent(e);
    const gap = Math.hypot(((x - spot.x) / 100) * r.width, ((y - spot.y) / 100) * r.height);
    if (gap < 75) escape({ x, y });
  };

  const onClick = () => {
    // a finger can't hover, so on touch screens each tap makes it jump until it is tired
    if (touch.current && !tired) escape(spot);
    else setCaught(true);
    touch.current = false;
  };

  const reset = () => {
    setCaught(false);
    setEscapes(0);
    setSpot(centre);
  };

  return (
    <div
      ref={area}
      onPointerMove={onMove}
      className="relative h-[22rem] w-full min-w-0 lg:h-[32rem]"
    >
      <div className={`flex h-full justify-center transition-opacity duration-500 ${caught ? 'opacity-15' : ''}`}>
        <NeuralSphere />
      </div>
      {caught ? (
        <motion.div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} aria-live="polite">
          <span className="text-6xl">🎉</span>
          <p className="font-display text-3xl font-bold text-brand">You caught me!</p>
          <p className="text-muted">You don't give up. Neither do I.</p>
          <a href="#contact" className="rounded-md bg-brand px-6 py-2.5 font-semibold text-ink transition hover:brightness-110">
            Now hire me
          </a>
          <button onClick={reset} className="cursor-pointer text-sm text-muted underline hover:text-fg">
            Play again
          </button>
        </motion.div>
      ) : (
        out && (
          <motion.button
            type="button"
            onPointerDown={(e) => (touch.current = e.pointerType === 'touch')}
            onClick={onClick}
            // the dot itself (not the label) is centred on the spot
            className="absolute -mt-[14px] flex w-44 -ml-[88px] cursor-pointer flex-col items-center gap-2"
            initial={{ left: '50%', top: '50%', scale: 0, opacity: 0 }}
            animate={{ left: `${spot.x}%`, top: `${spot.y}%`, scale: 1, opacity: 1 }}
            transition={tired ? { duration: 0.8 } : { type: 'spring', stiffness: 320, damping: 18 }}
          >
            {/* drawn like a node of the network: warm white core, amber halo */}
            <span className="node relative flex h-7 w-7 items-center justify-center">
              <span className="node-halo absolute -inset-1.5 rounded-full" />
              {!tired && <span className="absolute inset-1.5 animate-ping rounded-full border border-brand/70" />}
              <span className="node-core relative h-2.5 w-2.5 rounded-full" />
            </span>
            <motion.span
              key={escapes}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              className="text-xs font-medium tracking-wide whitespace-nowrap text-[var(--signal)] [text-shadow:0_0_10px_var(--bg),0_0_4px_var(--bg),0_0_14px_rgba(255,138,40,0.7)]"
            >
              {taunts[Math.min(escapes, ESCAPES)]}
            </motion.span>
          </motion.button>
        )
      )}
    </div>
  );
}
