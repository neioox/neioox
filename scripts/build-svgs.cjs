// Builds the SVG images in ../assets in the landing page design (see landing/DESIGN.md).
// Uses react + react-icons from the landing project, so pass its folder:
//   node scripts/build-svgs.cjs ../niclas-p-landingpage/landing assets
const path = require('path');
const fs = require('fs');
const { createRequire } = require('module');

const [landingDir, outDir] = process.argv.slice(2).map((p) => path.resolve(p));
const req = createRequire(path.join(landingDir, 'package.json'));
const React = req('react');
const { renderToStaticMarkup } = req('react-dom/server');
const pi = req('react-icons/pi'); // Phosphor, the landing page's only icon set

// design tokens (DESIGN.md)
const C = {
	bg: '#0b0b0d',
	accent: '#ff4757',
	accent2: '#9b5cff',
	mid: '#d14fd8', // middle stop of the red → magenta → purple gradient
	text: '#ececef',
	muted: '#9497a0',
	line: 'rgba(255,255,255,0.1)',
};
// colors for the images without their own card, per GitHub theme
const THEMES = {
	dark: { text: C.text, chipFill: '#ffffff', chipFillOpacity: 0.035, chipStroke: C.line, neutral: '#f0f0f0' },
	light: { text: '#16171c', chipFill: '#16171c', chipFillOpacity: 0.04, chipStroke: 'rgba(22,23,28,0.14)', neutral: '#16171c' },
};
const FONT = "'Space Grotesk', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

// Same list, icons and brand colors as TECH in landing/src/modules/ProgrammingLangs.tsx.
// 'neutral' = near-white on dark, near-black on light.
const TECH = [
	['JavaScript', pi.PiFileJsDuotone, '#f7df1e'],
	['TypeScript', pi.PiFileTsDuotone, '#3178c6'],
	['Python', pi.PiFilePyDuotone, '#4b8bbe'],
	['Java', pi.PiCoffeeDuotone, '#f89820'],
	['C#', pi.PiFileCSharpDuotone, '#a179dc'],
	['C++', pi.PiFileCppDuotone, '#659ad2'],
	['Go', pi.PiCodeSimpleDuotone, '#00add8'],
	['Rust', pi.PiFileRsDuotone, 'neutral'],
	['GraphQL', pi.PiGraphDuotone, '#e10098'],
	['Azure', pi.PiCloudDuotone, '#3a96dd'],
	['Claude', pi.PiAsteriskDuotone, '#d97757'],
	['React', pi.PiAtomDuotone, '#61dafb'],
	['Docker', pi.PiShippingContainerDuotone, '#2496ed'],
	['Linux', pi.PiLinuxLogoDuotone, '#fcc624'],
	['GitHub', pi.PiGithubLogoDuotone, 'neutral'],
];

/** An icon as a <symbol>, defined once per image and placed with <use>. */
function symbol(id, Comp, color) {
	const markup = renderToStaticMarkup(React.createElement(Comp));
	const viewBox = markup.match(/viewBox="([^"]+)"/)[1];
	const inner = markup.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
	return `<symbol id="${id}" viewBox="${viewBox}" fill="${color}">${inner}</symbol>`;
}
const iconId = (name) => 'i-' + name.toLowerCase().replace(/#/g, 'sharp').replace(/[^a-z]/g, 'p');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/'/g, '&#39;');

// ───────────────────────── header

function header() {
	const W = 1200;
	const H = 340;
	// "Hey, I'm " ends and "Niclas." starts at NAME_X; widths estimated for 68px bold, so the
	// whole line stays roughly centered whatever font GitHub falls back to.
	const NAME_W = 215;
	const NAME_X = W / 2 + 30;
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Hey, I'm Niclas. Software Engineer.">
<defs>
	<linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
		<stop offset="0" stop-color="${C.accent}"/>
		<stop offset="1" stop-color="${C.accent2}"/>
	</linearGradient>
	<linearGradient id="name" gradientUnits="userSpaceOnUse" x1="${NAME_X}" x2="${NAME_X + NAME_W}" y1="0" y2="0">
		<stop offset="0" stop-color="${C.accent}"/>
		<stop offset="0.5" stop-color="${C.mid}"/>
		<stop offset="1" stop-color="${C.accent2}"/>
	</linearGradient>
	<filter id="nameGlow" x="-20%" y="-40%" width="140%" height="180%">
		<feGaussianBlur stdDeviation="9"/>
	</filter>
	<radialGradient id="glowR"><stop offset="0" stop-color="${C.accent}" stop-opacity="0.35"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0"/></radialGradient>
	<radialGradient id="glowP"><stop offset="0" stop-color="${C.accent2}" stop-opacity="0.35"/><stop offset="1" stop-color="${C.accent2}" stop-opacity="0"/></radialGradient>
	<pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.1" fill="#fff" fill-opacity="0.07"/></pattern>
	<clipPath id="card"><rect width="${W}" height="${H}" rx="18"/></clipPath>
</defs>
<style>
	.t { font-family: ${FONT}; text-anchor: middle; }
	.title { font-weight: 700; font-size: 68px; letter-spacing: -1.5px; fill: ${C.text}; }
	.name { fill: url(#name); }
	.nameGlow { fill: ${C.accent2}; opacity: .35; animation: pulse 3.2s ease-in-out infinite alternate; }
	.role { font-weight: 600; font-size: 22px; fill: ${C.accent}; }
	.sub { font-weight: 500; font-size: 18px; fill: ${C.muted}; }
	.rise { opacity: 0; animation: rise .9s cubic-bezier(.16,1,.3,1) forwards; }
	.d1 { animation-delay: .15s } .d2 { animation-delay: .35s } .d3 { animation-delay: .55s }
	.under { transform-box: fill-box; transform-origin: center; transform: scaleX(0); animation: draw 1.1s cubic-bezier(.16,1,.3,1) .4s forwards; }
	.drift { animation: drift 14s ease-in-out infinite alternate; }
	.drift2 { animation: drift 18s ease-in-out infinite alternate-reverse; }
	@keyframes rise { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: none } }
	@keyframes draw { to { transform: scaleX(1) } }
	@keyframes drift { to { transform: translate(60px, 30px) } }
	@keyframes pulse { from { opacity: .2 } to { opacity: .5 } }
	@media (prefers-reduced-motion: reduce) {
		.rise, .under { animation: none; opacity: 1; transform: none }
		.drift, .drift2, .nameGlow { animation: none }
	}
</style>
<g clip-path="url(#card)">
	<rect width="${W}" height="${H}" fill="${C.bg}"/>
	<rect width="${W}" height="${H}" fill="url(#dots)"/>
	<g class="drift"><circle cx="160" cy="40" r="300" fill="url(#glowR)"/></g>
	<g class="drift2"><circle cx="1080" cy="320" r="320" fill="url(#glowP)"/></g>
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="17.5" fill="none" stroke="${C.line}"/>

<g class="t">
	<!-- the name in the red → magenta → purple gradient with a soft, pulsing glow, as on the landing page -->
	<g class="rise d1">
		<text class="title nameGlow" x="${NAME_X}" y="148" style="text-anchor:start" filter="url(#nameGlow)">Niclas</text>
		<text class="title" x="${NAME_X}" y="148" style="text-anchor:end">Hey, I'm&#160;</text>
		<text class="title" x="${NAME_X}" y="148" style="text-anchor:start"><tspan class="name">Niclas</tspan>.</text>
	</g>
	<rect class="under" x="${W / 2 - 110}" y="174" width="220" height="4" rx="2" fill="url(#g)"/>
	<text class="role rise d2" x="${W / 2}" y="224">Software Engineer</text>
	<text class="sub rise d3" x="${W / 2}" y="258">Cloud &amp; SaaS · Java · C# · TypeScript · Azure</text>
</g>
</svg>
`;
}

// ───────────────────────── tech slider

function chip(name, Icon, color, x, th) {
	// bare icon (no tile) in its brand color, like the landing page chips
	const w = 42 + Math.round(name.length * 8.6) + 20;
	const svg = `<g transform="translate(${x} 0)">
		<rect x=".5" y=".5" width="${w - 1}" height="43" rx="21.5" fill="${th.chipFill}" fill-opacity="${th.chipFillOpacity}" stroke="${th.chipStroke}"/>
		<use href="#${iconId(name)}" x="12" y="12" width="20" height="20"/>
		<text x="42" y="27.5" class="chip">${esc(name)}</text>
	</g>`;
	return { svg, w };
}

function row(items, y, cls, th) {
	const gap = 12;
	let x = 0;
	let set = '';
	for (const [name, Icon, color] of items) {
		const c = chip(name, Icon, color, x, th);
		set += c.svg;
		x += c.w + gap;
	}
	const width = x; // one full set, gap included, so the loop is seamless
	return {
		width,
		svg: `<g transform="translate(0 ${y})"><g class="${cls}" style="--w:-${width}px">${set}<g transform="translate(${width} 0)">${set}</g><g transform="translate(${width * 2} 0)">${set}</g></g></g>`,
	};
}

function stack(th) {
	const W = 1200;
	const H = 150;
	const a = row(TECH, 22, 'left', th);
	const b = row([...TECH].reverse(), 80, 'right', th);
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tech stack: ${TECH.map((t) => t[0]).join(', ')}">
<defs>
	${TECH.map(([name, Icon, color]) => symbol(iconId(name), Icon, color === 'neutral' ? th.neutral : color)).join('\n\t')}
	<linearGradient id="fade" x1="0" x2="1">
		<stop offset="0" stop-color="#fff" stop-opacity="0"/>
		<stop offset="0.07" stop-color="#fff"/>
		<stop offset="0.93" stop-color="#fff"/>
		<stop offset="1" stop-color="#fff" stop-opacity="0"/>
	</linearGradient>
	<mask id="edges" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
</defs>
<style>
	.chip { font-family: ${FONT}; font-weight: 600; font-size: 15px; fill: ${th.text}; }
	.left { animation: left ${Math.round(a.width / 35)}s linear infinite; }
	.right { animation: right ${Math.round(b.width / 35)}s linear infinite; }
	@keyframes left { from { transform: translateX(0) } to { transform: translateX(-${a.width}px) } }
	@keyframes right { from { transform: translateX(-${b.width}px) } to { transform: translateX(0) } }
	@media (prefers-reduced-motion: reduce) { .left, .right { animation: none } }
</style>
<g mask="url(#edges)">${a.svg}${b.svg}</g>
</svg>
`;
}

// ───────────────────────── section headings + divider

function heading(file, label, th) {
	const W = 1200;
	const H = 70;
	return [
		file,
		`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">
<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="${C.accent}"/><stop offset="1" stop-color="${C.accent2}"/></linearGradient></defs>
<style>
	.h { font-family: ${FONT}; font-weight: 700; font-size: 34px; letter-spacing: -0.6px; fill: ${th.text}; }
	.u { transform-box: fill-box; transform-origin: left; animation: draw 1.1s cubic-bezier(.16,1,.3,1) .2s both; }
	@keyframes draw { from { transform: scaleX(0) } to { transform: scaleX(1) } }
	@media (prefers-reduced-motion: reduce) { .u { animation: none } }
</style>
<text class="h" x="2" y="38">${esc(label)}</text>
<rect class="u" x="3" y="56" width="160" height="4" rx="2" fill="url(#g)"/>
</svg>
`,
	];
}

function divider() {
	return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="8" viewBox="0 0 1200 8" role="presentation">
<defs><linearGradient id="g" x1="0" x2="1">
	<stop offset="0" stop-color="${C.accent}" stop-opacity="0"/>
	<stop offset="0.25" stop-color="${C.accent}"/>
	<stop offset="0.5" stop-color="${C.mid}"/>
	<stop offset="0.75" stop-color="${C.accent2}"/>
	<stop offset="1" stop-color="${C.accent2}" stop-opacity="0"/>
</linearGradient></defs>
<rect y="3" width="1200" height="2" rx="1" fill="url(#g)"/>
</svg>
`;
}

const HEADINGS = [
	['h-about', 'About me'],
	['h-stack', 'Technologies I work with'],
	['h-projects', "Things I've built"],
	['h-stats', 'GitHub stats'],
	['h-contact', "Let's build something together"],
];
const files = [
	['header.svg', header()],
	['divider.svg', divider()],
];
for (const [mode, th] of Object.entries(THEMES)) {
	const suffix = mode === 'dark' ? '' : '-light';
	files.push([`stack${suffix}.svg`, stack(th)]);
	for (const [name, label] of HEADINGS) files.push(heading(`${name}${suffix}.svg`, label, th));
}
for (const [name, svg] of files) {
	fs.writeFileSync(path.join(outDir, name), svg);
	console.log(name, svg.length);
}
