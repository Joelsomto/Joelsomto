// Draws the animated SVGs used in README.md. Run: npm install && npm run art
// Fonts and the portrait are embedded, because GitHub shows SVGs as isolated images.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const root = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const fontFiles = {
    Sans: ['node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2', '100 900'],
    Mono: ['node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2', '100 900'],
    Serif: ['node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2', '400'],
};

const ACCENT = '#FF5B1F';
const ease = 'cubic-bezier(.22,1,.36,1)';

// Wraps artwork in an SVG with only the glyphs it uses, and stills it for reduced motion.
async function save(name, { w, h, title, css, body, fonts }) {
    const glyphs = [...new Set(body.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&'))].join('');
    const faces = await Promise.all(
        fonts.map(async (f) => {
            const [file, weight] = fontFiles[f];
            const data = await subsetFont(fs.readFileSync(root(file)), glyphs, { targetFormat: 'woff2' });
            return `@font-face{font-family:${f};font-weight:${weight};src:url(data:font/woff2;base64,${data.toString('base64')}) format('woff2')}`;
        }),
    );
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}">
<style>${faces.join('')}
.s{font-family:Sans,Helvetica,Arial,sans-serif;font-weight:600}
.m{font-family:Mono,Consolas,monospace}
.i{font-family:Serif,Georgia,serif;font-weight:400;font-style:italic}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
${body}
</svg>
`;
    fs.writeFileSync(root(`assets/${name}.svg`), svg);
    console.log(`${name}.svg ${(svg.length / 1024).toFixed(0)} KB`);
}

const face = fs.readFileSync(root('assets/face.webp')).toString('base64');

const hero = (t) => {
    const ticker = 'WEB PLATFORMS  ✳  MOBILE APPS  ✳  APIS &amp; DATA  ✳  INTERNAL TOOLS  ✳  AUTOMATION  ✳  AI FEATURES  ✳  RESCUING CODEBASES  ✳  '
        .replaceAll('✳', '/');
    const run = 1720;
    return {
        w: 1200,
        h: 590,
        title: 'Joel Somtochukwu, software engineer. I build software people actually use.',
        fonts: ['Sans', 'Mono', 'Serif'],
        css: `
.up{animation:up 1s ${ease} both}
@keyframes up{from{opacity:0;transform:translateY(46px)}}
.pill{animation:pill 1.1s ${ease} .35s both;transform-origin:44px 0}
@keyframes pill{from{opacity:0;transform:scaleX(.2)}}
.tick{animation:tick 38s linear infinite}
@keyframes tick{to{transform:translateX(-${run}px)}}
.drop{animation:drop 7s ease-in-out infinite}
@keyframes drop{0%{transform:translateY(0);opacity:0}12%{opacity:1}88%{opacity:1}100%{transform:translateY(530px);opacity:0}}
.ping{animation:ping 2s ease-out infinite;transform-origin:1141px 45px}
@keyframes ping{from{transform:scale(1);opacity:.7}to{transform:scale(3.2);opacity:0}}
.draw{stroke-dasharray:620;animation:draw 1.1s ${ease} 1.1s both}
@keyframes draw{from{stroke-dashoffset:620}}`,
        body: `
<defs>
<clipPath id="card"><rect width="1200" height="590" rx="22"/></clipPath>
<clipPath id="face"><rect x="44" y="236" width="208" height="104" rx="52"/></clipPath>
</defs>
<g clip-path="url(#card)">
<rect width="1200" height="590" fill="${t.bg}"/>
<g stroke="${t.fg}" stroke-opacity=".09">${Array.from({ length: 11 }, (_, i) => `<path d="M${(i + 1) * 100} 0V534"/>`).join('')}</g>
<circle class="drop" cx="900" cy="0" r="5" fill="${ACCENT}"/>
<circle class="drop" cx="1100" cy="0" r="4" fill="${ACCENT}" style="animation-delay:3.2s"/>
<text class="m" x="44" y="52" font-size="21" fill="${t.muted}"><tspan fill="${t.accent}">[00]</tspan> JOEL SOMTOCHUKWU</text>
<text class="m" x="1118" y="52" font-size="21" fill="${t.muted}" text-anchor="end">SOFTWARE ENGINEER, LAGOS</text>
<circle class="ping" cx="1141" cy="45" r="6" fill="#10B981"/><circle cx="1141" cy="45" r="6" fill="#10B981"/>
<g fill="${t.fg}">
<g class="up"><text class="s" x="36" y="208" font-size="142" letter-spacing="-8">I build software</text></g>
<g class="pill" clip-path="url(#face)"><image x="44" y="152" width="208" height="208" href="data:image/webp;base64,${face}"/></g>
<g class="up" style="animation-delay:.15s"><text class="s" x="274" y="334" font-size="142" letter-spacing="-8">people</text></g>
<g class="up" style="animation-delay:.3s"><text x="40" y="462"><tspan class="i" font-size="160" letter-spacing="-3" fill="${t.accent}">actually</tspan><tspan class="s" font-size="142" letter-spacing="-8" dx="34">use.</tspan></text></g>
</g>
<path class="draw" d="M46 494C150 482 290 480 408 485" fill="none" stroke="${t.accent}" stroke-width="5" stroke-linecap="round"/>
<path d="M0 534H1200" stroke="${t.fg}" stroke-opacity=".16"/>
<g class="tick m" font-size="20" fill="${t.fg}">
<text x="24" y="569" textLength="${run}" xml:space="preserve">${ticker}</text>
<text x="${24 + run}" y="569" textLength="${run}" xml:space="preserve">${ticker}</text>
</g>
</g>
<rect x=".5" y=".5" width="1199" height="589" rx="22" fill="none" stroke="${t.fg}" stroke-opacity=".16"/>`,
    };
};

const INK = '#12120F';
const card = ({ n, label, lines, color, css, art }) => ({
    w: 400,
    h: 440,
    title: `Case study: ${lines.join(' ')}`,
    fonts: ['Sans', 'Mono'],
    css,
    body: `
<defs><clipPath id="c"><rect width="400" height="440" rx="20"/></clipPath></defs>
<g clip-path="url(#c)">
<rect width="400" height="440" fill="${color}"/>
<g fill="${INK}" fill-opacity=".22">${Array.from({ length: 80 }, (_, i) => `<circle cx="${24 + (i % 10) * 39}" cy="${24 + Math.floor(i / 10) * 32}" r="1.8"/>`).join('')}</g>
${art}
<path d="M24 286H376" stroke="${INK}" stroke-width="1.5"/>
<text class="m" x="24" y="314" font-size="17" fill="${INK}">${n} / ${label}</text>
<text class="s" font-size="41" letter-spacing="-1.8" fill="${INK}"><tspan x="22" y="367">${lines[0]}</tspan><tspan x="22" y="411">${lines[1]}</tspan></text>
<path d="M352 398L374 376M356 376H374V394" fill="none" stroke="${INK}" stroke-width="3.5"/>
</g>`,
});

// 1. A phone scrolling through a feed, always playing the clip in view.
const video = card({
    n: '01',
    label: 'VIDEO',
    lines: ['Smooth video on', 'low-end phones'],
    color: '#F08BD8',
    css: `.feed{animation:feed 7s ${ease} infinite}
@keyframes feed{0%,20%{transform:translateY(0)}30%,53%{transform:translateY(-124px)}63%,86%{transform:translateY(-248px)}96%,100%{transform:translateY(-372px)}}
.play{animation:play 2.33s linear infinite;transform-origin:150px 0}
@keyframes play{from{transform:scaleX(0)}}`,
    art: `<defs><clipPath id="ph"><rect x="138" y="34" width="124" height="230" rx="15"/></clipPath></defs>
<rect x="130" y="26" width="140" height="246" rx="22" fill="${INK}"/>
<g clip-path="url(#ph)"><rect x="138" y="34" width="124" height="230" fill="#ECE9E2"/>
<g class="feed">${[0, 1, 2, 3, 4].map((i) => `<g transform="translate(0 ${i * 124})"><rect x="146" y="92" width="108" height="92" rx="9" fill="${['#FF5B1F', '#5CC8F5', '#F4B740', '#FF5B1F', '#5CC8F5'][i]}"/><path d="M192 122V154L219 138Z" fill="${INK}"/><rect x="146" y="192" width="66" height="7" rx="3.5" fill="${INK}" fill-opacity=".35"/></g>`).join('')}</g>
<rect x="138" y="236" width="124" height="28" fill="#ECE9E2"/><rect x="150" y="248" width="100" height="6" rx="3" fill="${INK}" fill-opacity=".25"/><rect class="play" x="150" y="248" width="100" height="6" rx="3" fill="${INK}"/></g>`,
});

// 2. An update downloading, then its checksum passing.
const updates = card({
    n: '02',
    label: 'UPDATES',
    lines: ['Updates without', 'the app store'],
    color: '#F4B740',
    css: `.bar{animation:bar 5s ease-in-out infinite;transform-origin:70px 0}
@keyframes bar{0%{transform:scaleX(0)}55%,100%{transform:scaleX(1)}}
.arrow{animation:arrow 5s ease-in-out infinite}
@keyframes arrow{0%,14%,28%,42%{transform:translateY(-9px)}7%,21%,35%,49%,100%{transform:translateY(7px)}}
.ok{stroke-dasharray:70;animation:ok 5s ease-out infinite}
@keyframes ok{0%,58%{stroke-dashoffset:70}70%,100%{stroke-dashoffset:0}}
.okt{animation:okt 5s linear infinite}
@keyframes okt{0%,62%{opacity:0}68%,100%{opacity:1}}`,
    art: `<rect x="46" y="44" width="308" height="212" rx="20" fill="${INK}"/>
<g class="arrow" stroke="#F4B740" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M98 74V116M80 99L98 117L116 99"/></g>
<path d="M76 138H120" stroke="#F4B740" stroke-width="7" stroke-linecap="round"/>
<text class="s" x="146" y="102" font-size="27" fill="#ECE9E2" letter-spacing="-.6">New version</text>
<text class="m" x="146" y="132" font-size="17" fill="#ECE9E2" fill-opacity=".6">downloading</text>
<rect x="70" y="168" width="260" height="13" rx="6.5" fill="#ECE9E2" fill-opacity=".18"/><rect class="bar" x="70" y="168" width="260" height="13" rx="6.5" fill="#F4B740"/>
<path class="ok" d="M74 220L85 231L106 208" fill="none" stroke="#34D399" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<text class="m okt" x="122" y="227" font-size="18" fill="#34D399">SHA-256 verified</text>`,
});

// 3. A request that fails twice, waits longer each time, then gets through.
const network = card({
    n: '03',
    label: 'NETWORK',
    lines: ['Built for', 'bad networks'],
    color: '#5CC8F5',
    css: `.r1,.r2,.r3{animation:6s linear infinite both}
.r1{animation-name:r1}.r2{animation-name:r2}.r3{animation-name:r3}
@keyframes r1{0%{transform:translateX(0);opacity:1}10%{transform:translateX(88px);opacity:1}12%,100%{transform:translateX(88px);opacity:0}}
@keyframes r2{0%,17%{transform:translateX(0);opacity:0}18%{opacity:1}30%{transform:translateX(130px);opacity:1}32%,100%{transform:translateX(130px);opacity:0}}
@keyframes r3{0%,45%{transform:translateX(0);opacity:0}46%{opacity:1}66%{transform:translateX(196px);opacity:1}68%,100%{transform:translateX(196px);opacity:0}}
.x1,.x2,.x3{animation:6s linear infinite both}
.x1{animation-name:x1}.x2{animation-name:x2}.x3{animation-name:x3}
@keyframes x1{0%,10%{opacity:.12}12%,94%{opacity:1}100%{opacity:.12}}
@keyframes x2{0%,30%{opacity:.12}32%,94%{opacity:1}100%{opacity:.12}}
@keyframes x3{0%,66%{opacity:.12}69%,94%{opacity:1}100%{opacity:.12}}`,
    art: [
        [78, 88, 'x1', 'r1', 'wait 100 ms', false],
        [146, 130, 'x2', 'r2', 'wait 200 ms', false],
        [214, 196, 'x3', 'r3', 'delivered', true],
    ]
        .map(
            ([y, d, x, r, text, ok]) => `<circle cx="66" cy="${y}" r="13" fill="${INK}"/><path d="M82 ${y}H${66 + d - 14}" stroke="${INK}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>
<circle class="${r}" cx="66" cy="${y}" r="9" fill="#FF5B1F"/>
<g class="${x}">${ok ? `<path d="M${54 + d} ${y}l9 9l17 -19" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M${58 + d} ${y - 8}l16 16m0 -16l-16 16" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`}
<text class="m" x="${ok ? 262 : 86 + d}" y="${ok ? y + 36 : y + 6}" font-size="17" fill="${INK}" ${ok ? 'text-anchor="middle"' : ''}>${text}</text></g>`,
        )
        .join('\n'),
});

const steps = [
    ['a41f09c', 'feat(discovery)', 'understand the business before the backlog'],
    ['7be2d14', 'feat(architecture)', 'design the data model and API contract'],
    ['c90e3a7', 'build(iterate)', 'ship in small, reviewable slices'],
    ['f12d8b0', 'perf(launch)', 'measure, harden, hand over'],
];
const terminal = {
    w: 1000,
    h: 420,
    title: `How I work: ${steps.map((s) => s[2]).join('; ')}`,
    fonts: ['Mono'],
    css: `.l{animation:l .5s ${ease} both}
@keyframes l{from{opacity:0;transform:translateX(-14px)}}
.cur{animation:cur 1.1s steps(1) infinite}
@keyframes cur{50%{opacity:0}}
.rail{stroke-dasharray:260;animation:rail 2.2s ease-out .5s both}
@keyframes rail{from{stroke-dashoffset:260}}`,
    body: `
<rect x=".5" y=".5" width="999" height="419" rx="18" fill="#0C0C0A" stroke="#ECE9E2" stroke-opacity=".2"/>
<path d="M0 50H1000" stroke="#ECE9E2" stroke-opacity=".14"/>
<g><circle cx="30" cy="25" r="7" fill="#3A3935"/><circle cx="54" cy="25" r="7" fill="#3A3935"/><circle cx="78" cy="25" r="7" fill="${ACCENT}"/></g>
<text class="m" x="970" y="32" text-anchor="end" font-size="18" fill="#8E8B83">how-i-work</text>
<text class="m l" x="30" y="96" font-size="23" fill="#ECE9E2"><tspan fill="${ACCENT}">$</tspan> git log --graph</text>
<path class="rail" d="M38 132V376" stroke="${ACCENT}" stroke-opacity=".5" stroke-width="2"/>
${steps
    .map(
        ([hash, type, text], i) => `<g class="l" style="animation-delay:${(0.6 + i * 0.5).toFixed(1)}s"><circle cx="38" cy="${137 + i * 66}" r="7" fill="#0C0C0A" stroke="${ACCENT}" stroke-width="3"/>
<text class="m" x="64" y="${143 + i * 66}" font-size="18" fill="#8E8B83"><tspan fill="${ACCENT}">${hash}</tspan> ${type}:</text>
<text class="m" x="64" y="${171 + i * 66}" font-size="25" fill="#ECE9E2">${text}</text></g>`,
    )
    .join('\n')}
<rect class="cur" x="472" y="350" width="13" height="25" fill="${ACCENT}"/>`,
};

const dark = { bg: '#0C0C0A', fg: '#ECE9E2', muted: '#9A978F', accent: ACCENT };
const light = { bg: '#ECE9E2', fg: '#12120F', muted: '#5F5C55', accent: '#D9430C' };
await save('hero-dark', hero(dark));
await save('hero-light', hero(light));
await save('case-video', video);
await save('case-updates', updates);
await save('case-network', network);
await save('how-i-work', terminal);
