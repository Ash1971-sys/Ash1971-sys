// Run node generate-header.mjs after changing the pixel lettering or skyline.
import {readFileSync,writeFileSync} from 'node:fs'
import {Resvg} from '@resvg/resvg-js'
import {wordmark,letters} from './art.js'

const skyline = readFileSync('horizon.svg','utf8').replace('<svg ', '<svg y="225" width="1200" height="150" preserveAspectRatio="none" ')
const name = letters('ASHMIT RANA').map(([x,y])=>{
  const color = x < 45 ? '#30251f' : '#e95b08'
  const delay = 14*x + (x*7+y*23)%148
  return `<rect x="${10*x}" y="${10*y}" width="8.8" height="8.8" rx="1.5" fill="${color}" style="animation-delay:${delay}ms"/>`
}).join('\n')
const player = `<g class="player"><g transform="translate(909 64) rotate(-8 93 126)" stroke="#402a1a" stroke-width="6" stroke-linejoin="round">
 <rect x="26" y="-29" width="132" height="52" fill="#694027" rx="6"/>
 <path d="M44-18h92V5H44z" fill="#ffe199" stroke-width="4"/>
 <path d="M4 50h-25v141H4" fill="none" stroke-width="16"/>
 <path d="M4 50h-25v141H4" fill="none" stroke="#fff" stroke-width="6"/>
 <rect x="-7" y="8" width="192" height="252" fill="#da5204" rx="20"/>
 <rect width="192" height="252" fill="url(#case)" rx="20"/>
 <path d="M22 17h38m11 0h9" stroke="#7d390a"/>
 <circle cx="166" cy="17" r="5" fill="#5befad" stroke-width="2"/>
 <rect x="16" y="32" width="160" height="111" rx="10" fill="#665140"/>
 <rect x="24" y="40" width="144" height="95" rx="6" fill="#30241d" stroke-width="2"/>
 <rect x="24" y="40" width="144" height="95" rx="6" fill="url(#lines)" stroke="none"/>
 <g fill="#ffdc89" stroke="none"><path class="eyes" d="M53 66h16v29H53zM123 66h16v29h-16z"/>
 <path d="M79 101h8v7h18v-7h8v8h-7v7H86v-7h-7z"/></g>
 <circle cx="56" cy="190" r="31" fill="#ffd681"/><circle cx="59" cy="187" r="26" fill="white" stroke-width="4"/>
 <path d="M49 173l6 8" stroke="#ff7100"/>
 <path d="M112 165h50v21h-50z" fill="#fff4da" stroke-width="4"/>
 <path d="M112 195h50v21h-50z" fill="#5c4939" stroke-width="4"/>
 <path d="M133 231v8m10-8v8m10-8v8m10-8v8" stroke-width="4"/>
</g></g>`
const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="375" viewBox="0 0 1200 375" role="img" aria-labelledby="title">
<title id="title">Ashmit Rana — AI/ML Engineer in India. Open to AI/ML and data roles.</title>
<style>
 text {font-family:Arial,Helvetica,sans-serif;fill:#30251f;font-weight:700}
 .small {font: bold 20px monospace;letter-spacing:2px;fill:#683616}
 @media (prefers-reduced-motion:no-preference) {
  .letters rect{animation:light .52s both}
  .player{animation:lift 5s ease-in-out infinite}
  .eyes{transform-origin:0 81px;animation:blink 5s infinite}
  .star{animation:shine 3s infinite alternate}
  @keyframes light{from{opacity:.12;fill:#ffcf83}45%{opacity:1;fill:#ff9235}}
  @keyframes lift{50%{transform:translateY(-8px)}}
  @keyframes blink{0%,42%,46%,100%{transform:scaleY(1)}44%{transform:scaleY(.12)}}
  @keyframes shine{from{opacity:.28}to{opacity:1}}
 }
</style>
<defs>
 <linearGradient id="bg" x2="1" y2=".55"><stop stop-color="#fffaf0"/><stop offset=".65" stop-color="#ffebc9"/><stop offset="1" stop-color="#ffbd73"/></linearGradient>
 <linearGradient id="case" x2=".6" y2="1"><stop stop-color="#ffba4a"/><stop offset="1" stop-color="#fa660c"/></linearGradient>
 <pattern id="grid" width="13" height="13" patternUnits="userSpaceOnUse"><rect width="10" height="10" rx="2" fill="#dd7f29" opacity=".075"/></pattern>
 <pattern id="lines" width="4" height="5" patternUnits="userSpaceOnUse"><path d="M0 0H4" stroke="#ffbb5b" opacity=".46"/></pattern>
 <clipPath id="panel"><rect width="1200" height="375" rx="26"/></clipPath>
 <path id="spark" d="M-4-14h8v10h10v8H4v10h-8V4h-10v-8h10z"/>
 <g id="cloud"><path fill="#ffd197" d="M0 42h18V28h25V12h40v16h17v12h26v15H0z"/><path fill="white" d="M0 34h18V20h25V4h40v16h17v12h26v14H0z"/></g>
</defs>
<g clip-path="url(#panel)">
<path fill="url(#bg)" d="M0 0h1200v375H0z"/>
<path fill="url(#grid)" d="M0 0h1200v375H0z"/>
<circle cx="1008" cy="181" r="165" fill="#fff6bf"/>
${skyline}
<use xlink:href="#cloud" x="580" y="25"/><use xlink:href="#cloud" x="1110" y="126"/>
<use xlink:href="#cloud" x="705" y="266"/>
<g class="star" fill="#ff8d1c"><use xlink:href="#spark" x="817" y="57"/><use xlink:href="#spark" x="1150" y="249"/></g>
<g fill="#e76c1e"><use xlink:href="#spark" x="803" y="249"/><use xlink:href="#spark" x="1120" y="47"/></g>
<circle fill="#c7edcf" cx="70" cy="68" r="15"/><circle fill="#008864" cx="70" cy="68" r="8"/>
<text class="small" x="97" y="75">OPEN TO WORK  ·  INDIA</text>
<g class="letters" transform="translate(56 114)">${name}</g>
<text x="56" y="278" font-size="40" letter-spacing="-1">AI/ML Engineer</text>
<text x="57" y="322" font-size="24" style="fill:#59371e;font-weight:500">AI agents  ·  Machine learning  ·  Data analytics</text>
<ellipse cx="1000" cy="338" rx="112" ry="11" fill="#a1470c" opacity=".25"/>
${player}</g></svg>`
writeFileSync('profile-header.svg',svg+'\n')

const portrait = player.replace('translate(909 64)', 'translate(790 130) scale(1.55)')
const poster = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630">
  ${svg.match(/<defs>[\s\S]*?<\/defs>/)[0]}
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <circle cx="926" cy="305" r="245" fill="#fff7c5"/>
  ${skyline.replace('y="225"','y="480"')}
  <use xlink:href="#cloud" x="487" y="55"/>
  <use xlink:href="#cloud" x="594" y="400"/>
  <use xlink:href="#spark" x="692" y="215" fill="#ee7516"/>
  <use xlink:href="#spark" x="1099" y="77" fill="#dd6413"/>
  <g font-family="Arial" font-weight="bold" fill="#30251f">
    <text x="86" y="115" font-size="29" letter-spacing="4" fill="#963a00">PORTFOLIO</text>
    ${wordmark().replace('<svg ', '<svg x="84" y="158" width="560" height="268" ')}
    <text x="82" y="505" font-size="54" letter-spacing="-1">AI/ML Engineer</text>
  </g>
  <ellipse cx="937" cy="557" rx="184" ry="17" fill="#99400a" opacity=".22"/>
  ${portrait}
</svg>`
writeFileSync('public/portfolio-sunset.png',new Resvg(poster).render().asPng())
