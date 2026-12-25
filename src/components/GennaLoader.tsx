// Genna loading screen: a player strikes the ball across the loading bar.
// Only shown while <html data-genna> is set (see layout.tsx), and hides itself with CSS.
const css = `
.genna-loader{display:none}
html[data-genna] .genna-loader{display:flex;position:fixed;inset:0;z-index:200;align-items:center;justify-content:center;padding:16px;background:var(--background);animation:genna-out .35s ease 2.8s forwards}
.genna-loader svg{width:100%;max-width:560px;height:auto}
.genna-hit{animation:genna-hit 2.8s ease-in forwards;transform-origin:8px -52px}
.genna-ball{animation:genna-ball 2.8s linear forwards}
.genna-fill{animation:genna-fill 2.8s linear forwards;transform-origin:62px 0}
@keyframes genna-hit{0%{transform:rotate(0)}22%{transform:rotate(95deg)}32%{transform:rotate(-30deg)}55%,100%{transform:rotate(0)}}
@keyframes genna-ball{0%,29%{transform:translate(0,0)}45%{transform:translate(80px,-55px)}62%{transform:translate(170px,-55px)}80%,100%{transform:translate(268px,0)}}
@keyframes genna-fill{0%,29%{transform:scaleX(0)}80%,100%{transform:scaleX(1)}}
@keyframes genna-out{to{opacity:0;visibility:hidden}}
@media (prefers-reduced-motion:reduce){
  .genna-hit,.genna-ball,.genna-fill{animation:none}
  html[data-genna] .genna-loader{animation-delay:1s}
}`;

export default function GennaLoader() {
    return (
        <div className="genna-loader" aria-hidden>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <svg viewBox="-16 0 432 240">
                <g fill="var(--text-primary)" textAnchor="middle">
                    <text x="200" y="44" fontSize="24" fontWeight="600">መልካም ገና</text>
                    <text x="200" y="63" fontSize="12">Melkam Genna</text>
                </g>
                <path d="M62 190H330" stroke="var(--border-color)" strokeWidth="4" />
                <path className="genna-fill" d="M62 190H330" stroke="var(--accent)" strokeWidth="4" />
                <g transform="translate(10,188)">
                    <path d="M-6 -30L-16 -14L-18 0M4 -30L14 -15L12 0" stroke="#6b3a22" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M-12 -26L-3 -56Q8 -64 17 -55L12 -26Z" fill="#f5f2ea" stroke="#c9c3b4" />
                    <path d="M-2 -55L12 -29" stroke="#10b981" strokeWidth="4" />
                    <circle cx="14" cy="-68" r="9" fill="#8a4b2c" />
                    <path d="M4 -68a10 10 0 0 1 19-6q-8-1-11 4q-2 6-8 2Z" fill="#17100c" />
                    <circle cx="19" cy="-68" r="1.3" fill="#17100c" />
                    <g className="genna-hit">
                        <path d="M8 -52L17 -39L26 -35" stroke="#8a4b2c" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M21 -43L40 -9Q43 -1 53 -4" stroke="#b07a3f" strokeWidth="4.5" fill="none" strokeLinecap="round" />
                    </g>
                </g>
                <path d="M336 190V150H370V190" stroke="#b07a3f" strokeWidth="4" fill="none" />
                <circle className="genna-ball" cx="62" cy="184" r="6" fill="#d9a066" />
            </svg>
        </div>
    );
}
