"use client";
import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const ThreeBackground: React.FC<{ className?: string }> = ({ className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement!;
    let W = parent.clientWidth;
    let H = parent.clientHeight;

    // ── Renderer ───────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();

    // ── Perspective camera ─────────────────────────────────────────────────
    // FOV 60, camera at z=10
    // visible half-height at z=0: tan(30°) * 10 = 5.77
    // Narrower FOV and camera further back = much less side-stretching of the wave
    const FOV      = 35;
    const CAM_Z    = 18;
    const HALF_H   = Math.tan((FOV / 2) * (Math.PI / 180)) * CAM_Z; // ~5.77
    const getHalfW = () => HALF_H * (W / H);

    const camera = new THREE.PerspectiveCamera(FOV, W / H, 0.1, 100);
    camera.position.set(0, 0, CAM_Z);
    camera.lookAt(0, 0, 0);

    // ── Grid ───────────────────────────────────────────────────────────────
    // 70 cols × 45 rows — denser grid, spans 110% of visible area
    const COLS     = 70;
    const ROWS     = 45;
    const BLEED    = 1.15; // 15% extra on each side
    const totalPts = COLS * ROWS;

    const baseX = new Float32Array(totalPts);
    const baseY = new Float32Array(totalPts);
    const pos   = new Float32Array(totalPts * 3);

    const buildGrid = () => {
      const hw = getHalfW() * BLEED;
      const hh = HALF_H     * BLEED;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const i  = r * COLS + c;
          const x  = -hw + (c / (COLS - 1)) * hw * 2;
          const y  = -hh + (r / (ROWS - 1)) * hh * 2;
          baseX[i] = x;
          baseY[i] = y;
          pos[i * 3]     = x;
          pos[i * 3 + 1] = y;
          pos[i * 3 + 2] = 0;
        }
      }
    };
    buildGrid();

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));

    const idx: number[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        if (c < COLS - 1) idx.push(i, i + 1);
        if (r < ROWS - 1) idx.push(i, i + COLS);
      }
    }
    geo.setIndex(idx);

    // Per-vertex color lets lines near the cursor/touch point brighten toward
    // the accent color while the rest stay the dim theme color — a real glow
    // tied to interaction, not just a flat line tint.
    const colorArr = new Float32Array(totalPts * 3);
    geo.setAttribute("color", new THREE.BufferAttribute(colorArr, 3));

    const mat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.22,
    });

    scene.add(new THREE.LineSegments(geo, mat));

    // ── Theme-aware base color ───────────────────────────────────────────────
    // Dark mode: white lines, low opacity, read as a glowing overlay.
    // Light mode: the page foreground color instead, at lower opacity still,
    // so the grid stays a subtle wash rather than a wall of white on a pale
    // background.
    let baseR = 1, baseG = 1, baseB = 1;
    // Reused scratch object for the per-vertex rainbow hue — avoids
    // allocating a THREE.Color for every one of ~3000 points every frame.
    const hueColor = new THREE.Color();

    const applyThemeColor = () => {
      const isLight = document.documentElement.classList.contains("light");
      if (isLight) {
        const fg = getComputedStyle(document.documentElement)
          .getPropertyValue("--foreground")
          .trim() || "#0f172a";
        const c = new THREE.Color(fg);
        baseR = c.r; baseG = c.g; baseB = c.b;
        mat.opacity = 0.16;
      } else {
        baseR = 1; baseG = 1; baseB = 1;
        mat.opacity = 0.22;
      }
    };
    applyThemeColor();

    const themeObserver = new MutationObserver(applyThemeColor);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    // ── Mouse/touch in world space (unproject NDC at z=0) ──────────────────
    // Initialize at center to show initial ripple on desktop
    const mouse = new THREE.Vector2(0, 0);
    let hasInteracted = false;
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    // One shared hue for the whole glow at any instant — it only advances
    // when the cursor actually moves, so color changes with movement instead
    // of showing every hue at once around the cursor.
    let hue = 0.05; // start near the accent orange
    const HUE_PER_WORLD_UNIT = 0.05; // how fast the color shifts per unit moved

    const updateMousePosition = (clientX: number, clientY: number) => {
      // Map against the canvas's own bounding box, not raw viewport
      // coordinates — otherwise the ripple drifts away from the real cursor
      // position as soon as the page scrolls.
      const rect = canvas.getBoundingClientRect();
      const localX = clientX - rect.left;
      const localY = clientY - rect.top;
      const nx =  (localX / rect.width) * 2 - 1;
      const ny = -(localY / rect.height) * 2 + 1;
      const newX = nx * getHalfW();
      const newY = ny * HALF_H;

      if (hasInteracted) {
        const moved = Math.hypot(newX - mouse.x, newY - mouse.y);
        hue = (hue + moved * HUE_PER_WORLD_UNIT) % 1;
      }

      mouse.set(newX, newY);
      hasInteracted = true;
    };

    const onMouseMove = (e: MouseEvent) => {
      updateMousePosition(e.clientX, e.clientY);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updateMousePosition(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updateMousePosition(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    // ── Resize ─────────────────────────────────────────────────────────────
    const onResize = () => {
      W = parent.clientWidth;
      H = parent.clientHeight;
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      renderer.setSize(W, H);
      buildGrid();
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("resize",    onResize);

    // ── Animate ────────────────────────────────────────────────────────────
    let raf: number;
    let t = 0;
    let frameCount = 0;
    const R = 3.6; // world-unit ripple radius — wide enough to be unmissable

    const animate = () => {
      raf = requestAnimationFrame(animate);
      t  += 0.016;
      frameCount++;

      // Mark as ready after first frame to prevent flashing
      if (frameCount === 1) {
        setIsReady(true);
      }

      const arr = geo.attributes.position.array as Float32Array;
      const col = geo.attributes.color.array as Float32Array;

      // One shared color for this frame's glow — it only shifts as the
      // cursor moves (see updateMousePosition), so the whole glow is a
      // single color at any instant instead of a rainbow spread around it.
      hueColor.setHSL(hue, 0.85, 0.62);

      for (let i = 0; i < totalPts; i++) {
        const x = baseX[i];
        const y = baseY[i];

        // Slow ambient wave — breathes Z in and out (no sideways travel)
        // Spatial shape is fixed; amplitude pulses over time
        // Full-width travelling wave: rows of crests roll across the whole
        // section, so the pattern is visible at the edges as well as the centre.
        const wave1   = Math.sin(x * 0.7 - t * 1.4);
        const wave2   = Math.sin(y * 0.9 + x * 0.25 - t * 0.9) * 0.5;
        const ambient = (wave1 + wave2) * 0.6;

        // Mouse/touch ripple — gaussian bell on Z, cosine rings spreading out
        // On mobile, only show ripple after user interaction
        // On desktop, show initial ripple at center
        const dx   = x - mouse.x;
        const dy   = y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const shouldShowRipple = isMobile ? hasInteracted : true;
        const envelope = shouldShowRipple ? Math.exp((-dist * dist) / (R * R * 0.5)) : 0;
        const oscillation = Math.cos(dist * 2.8 - t * 6);
        const ripple = envelope * 0.9 * oscillation;

        arr[i * 3]     = x;
        arr[i * 3 + 1] = y;
        arr[i * 3 + 2] = ambient + ripple; // ONLY z moves

        const glowT = Math.min(1, envelope * 1.6) * (0.8 + 0.2 * oscillation);
        col[i * 3]     = baseR + (hueColor.r - baseR) * glowT;
        col[i * 3 + 1] = baseG + (hueColor.g - baseG) * glowT;
        col[i * 3 + 2] = baseB + (hueColor.b - baseB) * glowT;
      }

      geo.attributes.position.needsUpdate = true;
      geo.attributes.color.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize",    onResize);
      themeObserver.disconnect();
      renderer.dispose();
      geo.dispose();
      mat.dispose();
    };
  }, []);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
        opacity: isReady ? 1 : 0,
        transition: "opacity 0.3s ease",
        // Wave-shaped fade at the bottom using a mask.
        // The SVG encodes a gradient that is opaque at the top and dissolves
        // along a wave curve toward the bottom — grid just fades out, no hard edge.
        maskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='fade' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0%25' stop-color='white' stop-opacity='1'/%3E%3Cstop offset='60%25' stop-color='white' stop-opacity='1'/%3E%3Cstop offset='100%25' stop-color='white' stop-opacity='0'/%3E%3C/linearGradient%3E%3CclipPath id='wc' clipPathUnits='objectBoundingBox'%3E%3Cpath d='M0,0 L1,0 L1,0.75 C0.83,0.95 0.67,0.72 0.5,0.88 C0.33,1.0 0.17,0.78 0,0.9 Z'/%3E%3C/clipPath%3E%3C/defs%3E%3Crect width='1' height='1' fill='url(%23fade)' clip-path='url(%23wc)'/%3E%3C/svg%3E")`,
        WebkitMaskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='fade' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0%25' stop-color='white' stop-opacity='1'/%3E%3Cstop offset='60%25' stop-color='white' stop-opacity='1'/%3E%3Cstop offset='100%25' stop-color='white' stop-opacity='0'/%3E%3C/linearGradient%3E%3CclipPath id='wc' clipPathUnits='objectBoundingBox'%3E%3Cpath d='M0,0 L1,0 L1,0.75 C0.83,0.95 0.67,0.72 0.5,0.88 C0.33,1.0 0.17,0.78 0,0.9 Z'/%3E%3C/clipPath%3E%3C/defs%3E%3Crect width='1' height='1' fill='url(%23fade)' clip-path='url(%23wc)'/%3E%3C/svg%3E")`,
        maskSize: "100% 100%",
        WebkitMaskSize: "100% 100%",
      }}
    >
      <canvas
        ref={canvasRef}
        className={className}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: "block",
        }}
      />
    </div>
  );
};

export default ThreeBackground;
