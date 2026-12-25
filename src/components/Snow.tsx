"use client";
import { useEffect, useRef } from 'react';

// Christmas snow: flakes of different sizes fall, pile up on anything marked
// data-snow, and can be swatted off with the mouse or a finger.
type Flake = { x: number; y: number; r: number; vx: number; vy: number; phase: number; loose?: boolean };

const BIN = 6;      // width of one pile column, px
const MAX = 22;     // tallest pile, px
const INSET = 10;   // keep snow off the rounded corners

export default function Snow() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;
        // Holiday only: same switch as the Genna loading screen (see layout.tsx)
        if (!document.documentElement.hasAttribute('data-genna')) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        let w = 0, h = 0, frame = 0, last = performance.now();
        const piles = new WeakMap<Element, number[]>();
        let flakes: Flake[] = [];
        let loose: Flake[] = [];
        let surfaces: { rect: DOMRect; pile: number[] }[] = [];

        const spawn = (y: number): Flake => {
            const r = Math.random() < 0.08 ? 4 + Math.random() * 2.5 : 1 + Math.random() * 2.5;
            return { x: Math.random() * w, y, r, vx: 0, vy: 25 + r * 12, phase: Math.random() * 6.28 };
        };

        const resize = () => {
            const dpr = window.devicePixelRatio || 1;
            w = window.innerWidth; h = window.innerHeight;
            canvas.width = w * dpr; canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            flakes = Array.from({ length: w < 768 ? 90 : 180 }, () => spawn(Math.random() * h));
        };

        const measure = () => {
            surfaces = [];
            document.querySelectorAll<HTMLElement>('[data-snow]').forEach((el) => {
                const rect = el.getBoundingClientRect();
                if (!rect.width || rect.bottom < 0 || rect.top > h) return;
                const count = Math.max(1, Math.floor((el.offsetWidth - INSET * 2) / BIN));
                let pile = piles.get(el);
                if (!pile || pile.length !== count) {
                    // start with a light dusting
                    pile = Array.from({ length: count }, (_, i) => 3 + Math.sin(i * 0.4) * 1.5 + Math.random());
                    piles.set(el, pile);
                }
                surfaces.push({ rect, pile });
            });
        };

        const binX = (rect: DOMRect, n: number, i: number) => rect.left + INSET + ((i + 0.5) / n) * (rect.width - INSET * 2);

        const land = (pile: number[], i: number, r: number) => {
            for (let d = -2; d <= 2; d++) {
                const j = i + d;
                if (j >= 0 && j < pile.length) pile[j] = Math.min(MAX, pile[j] + r * (0.8 - Math.abs(d) * 0.3));
            }
        };

        // Knock snow loose around the pointer
        const swat = (x: number, y: number, dx: number) => {
            measure();
            for (const { rect, pile } of surfaces) {
                if (x < rect.left - 30 || x > rect.right + 30 || y < rect.top - MAX - 30 || y > rect.top + 30) continue;
                for (let i = 0; i < pile.length; i++) {
                    const bx = binX(rect, pile.length, i);
                    if (Math.abs(bx - x) > 34 || pile[i] < 1) continue;
                    for (let k = 0; k < Math.ceil(pile[i] / 6) && loose.length < 500; k++) {
                        loose.push({
                            x: bx + (Math.random() - 0.5) * BIN, y: rect.top - Math.random() * pile[i],
                            r: 1.5 + Math.random() * 2.5, phase: 0, loose: true,
                            vx: Math.max(-200, Math.min(200, dx * 8)) + (Math.random() - 0.5) * 90,
                            vy: -40 - Math.random() * 110,
                        });
                    }
                    pile[i] = 0;
                }
            }
        };

        let px = 0;
        const onPointer = (e: PointerEvent) => { swat(e.clientX, e.clientY, e.clientX - px); px = e.clientX; };
        const onTouch = (e: TouchEvent) => {
            const t = e.touches[0];
            if (t) { swat(t.clientX, t.clientY, t.clientX - px); px = t.clientX; }
        };

        const draw = (now: number) => {
            const dt = Math.min(0.05, (now - last) / 1000); last = now;
            measure();
            ctx.clearRect(0, 0, w, h);
            const light = document.documentElement.classList.contains('light');
            ctx.fillStyle = light ? '#a9c8e8' : '#f4f9ff';

            for (const { rect, pile } of surfaces) {
                ctx.beginPath();
                for (let i = 0; i < pile.length; i++) {
                    if (pile[i] < 0.5) continue;
                    const x = binX(rect, pile.length, i);
                    const rx = Math.max(BIN, (rect.width - INSET * 2) / pile.length);
                    ctx.moveTo(x + rx, rect.top + 1);
                    ctx.ellipse(x, rect.top + 1, rx, pile[i], 0, 0, Math.PI, true);
                }
                ctx.fill();
            }

            ctx.beginPath();
            flakes.forEach((f, n) => {
                const prev = f.y;
                f.y += f.vy * dt;
                f.x += Math.sin(now / 900 + f.phase) * 14 * dt;
                for (const { rect, pile } of surfaces) {
                    const i = Math.floor(((f.x - rect.left - INSET) / (rect.width - INSET * 2)) * pile.length);
                    if (i < 0 || i >= pile.length || pile[i] >= MAX) continue;
                    const top = rect.top - pile[i];
                    if (prev < top && f.y >= top) { land(pile, i, f.r); flakes[n] = spawn(-10); return; }
                }
                if (f.y > h + 10) { flakes[n] = spawn(-10); return; }
                ctx.moveTo(f.x + f.r, f.y);
                ctx.arc(f.x, f.y, f.r, 0, 6.29);
            });
            loose = loose.filter((f) => f.y < h + 10);
            for (const f of loose) {
                f.vy += 600 * dt; f.x += f.vx * dt; f.y += f.vy * dt;
                ctx.moveTo(f.x + f.r, f.y);
                ctx.arc(f.x, f.y, f.r, 0, 6.29);
            }
            ctx.fill();
            frame = requestAnimationFrame(draw);
        };

        resize();
        frame = requestAnimationFrame(draw);
        window.addEventListener('resize', resize);
        window.addEventListener('pointermove', onPointer, { passive: true });
        window.addEventListener('pointerdown', onPointer, { passive: true });
        window.addEventListener('touchmove', onTouch, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('resize', resize);
            window.removeEventListener('pointermove', onPointer);
            window.removeEventListener('pointerdown', onPointer);
            window.removeEventListener('touchmove', onTouch);
        };
    }, []);

    return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[60] h-full w-full" />;
}
