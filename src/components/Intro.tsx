"use client";
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Full-screen loading sequence. Plays once per browser session, then fades away.
const Intro = () => {
  const [show, setShow] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem('intro-seen') === '1';
    } catch {}
    if (seen) return;

    setShow(true);
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 1600;
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setCount(Math.round(p * 100));
      if (p < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setShow(false);
          document.body.style.overflow = '';
          try { sessionStorage.setItem('intro-seen', '1'); } catch {}
        }, 250);
      }
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0a] text-white"
          aria-hidden
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="tech-text mb-6 text-xs tracking-[0.4em] text-[#ff4d2e]"
          >
            Michael Wassie
          </motion.p>
          <span className="font-bold tabular-nums text-7xl sm:text-9xl">
            {String(count).padStart(3, '0')}
          </span>
          <div className="mt-8 h-px w-48 overflow-hidden bg-white/15">
            <div className="h-full bg-[#ff4d2e]" style={{ width: `${count}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Intro;
