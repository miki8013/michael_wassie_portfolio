"use client";

// Tilted wall of project screenshots that drifts behind the hero.
const TILES = [
  "/quickrunner/quickrunnerhomepage.png",
  "/pharmaET/pharmaet_homepage.png",
  "/zemenevents/zemenhomepage.png",
  "/freshfashion/freshfashionhome.jpg",
  "/Weatheru/screen_1.png",
  "/QuesaChatBot/quesan.png",
  "/quickrunner/quickrunnerproductcard.jpg",
  "/zemenevents/zemeneventdetail.png",
  "/freshfashion/freshfashionproductpage.jpg",
  "/quickrunner/quickrunnerreviewpage.png",
  "/Pharmaet_app/hoem.webp",
  "/QuesaChatBot/quesaore.png",
];

const ROWS = [
  { items: TILES.slice(0, 6), duration: 70, reverse: false },
  { items: TILES.slice(6, 12), duration: 90, reverse: true },
];

const TileWall = () => (
  <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
    <div
      className="absolute left-1/2 top-1/2 flex w-[180%] -translate-x-1/2 -translate-y-1/2 flex-col gap-4"
      style={{ transform: "translate(-50%, -50%) perspective(1400px) rotateX(26deg) rotateZ(-8deg)" }}
    >
      {ROWS.map((row, r) => (
        <div
          key={r}
          className="flex w-max gap-4"
          style={{
            animation: `tile-drift ${row.duration}s linear infinite`,
            animationDirection: row.reverse ? "reverse" : "normal",
          }}
        >
          {[...row.items, ...row.items].map((src, i) => (
            <div key={i} className="relative h-56 w-80 shrink-0 overflow-hidden rounded-md border border-white/10 bg-[#121212]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                loading="eager"
                decoding="sync"
                fetchPriority={i < row.items.length ? "high" : "auto"}
                className="h-full w-full object-cover opacity-100"
              />
            </div>
          ))}
        </div>
      ))}
    </div>
    {/* Fade the wall into the background only at the very top/bottom, so the text stays readable */}
    <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-transparent to-[var(--background)]" />
  </div>
);

export default TileWall;
