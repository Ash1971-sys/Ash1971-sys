// Run node generate-header.mjs after changing the pixel lettering or skyline.
import {readFileSync,writeFileSync} from 'node:fs'
import {letters} from './art.js'

const skyline = readFileSync('horizon.svg','utf8').replace('<svg ', '<svg y="225" width="1200" height="150" preserveAspectRatio="none" ')
const name = letters('ASHMIT RANA').map(([x,y])=>{
  const color = x < 45 ? '#142f64' : '#255de5'
  const delay = 14*x + (x*7+y*23)%148
  return `<rect x="${10*x}" y="${10*y}" width="8.8" height="8.8" rx="1.5" fill="${color}" style="animation-delay:${delay}ms"/>`
}).join('\n')
const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="375" viewBox="0 0 1200 375" role="img" aria-labelledby="title">
<title id="title">Ashmit Rana — AI/ML Engineer in India. Open to AI/ML and data roles.</title>
<style>
 text {font-family:Arial,Helvetica,sans-serif;fill:#153260;font-weight:700}
 .small {font: bold 20px monospace;letter-spacing:2px;fill:#205483}
 @media (prefers-reduced-motion:no-preference) {
  .letters rect{animation:light .52s both}
  .player{animation:lift 5s ease-in-out infinite}
  .eyes{transform-origin:0 81px;animation:blink 5s infinite}
  .star{animation:shine 3s infinite alternate}
  @keyframes light{from{opacity:.12;fill:#84dcff}45%{opacity:1;fill:#469bff}}
  @keyframes lift{50%{transform:translateY(-8px)}}
  @keyframes blink{0%,42%,46%,100%{transform:scaleY(1)}44%{transform:scaleY(.12)}}
  @keyframes shine{from{opacity:.28}to{opacity:1}}
 }
</style>
<defs>
 <linearGradient id="bg" x2="1" y2=".55"><stop stop-color="#f4fcff"/><stop offset=".65" stop-color="#e0f1ff"/><stop offset="1" stop-color="#d9ddff"/></linearGradient>
 <linearGradient id="case" x2=".6" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#b3ceff"/></linearGradient>
 <pattern id="grid" width="13" height="13" patternUnits="userSpaceOnUse"><rect width="10" height="10" rx="2" fill="#6aa4ef" opacity=".075"/></pattern>
 <pattern id="lines" width="4" height="5" patternUnits="userSpaceOnUse"><path d="M0 0H4" stroke="#629bff" opacity=".46"/></pattern>
 <clipPath id="panel"><rect width="1200" height="375" rx="26"/></clipPath>
 <path id="spark" d="M-4-14h8v10h10v8H4v10h-8V4h-10v-8h10z"/>
 <g id="cloud"><path fill="#c5dcff" d="M0 42h18V28h25V12h40v16h17v12h26v15H0z"/><path fill="white" d="M0 34h18V20h25V4h40v16h17v12h26v14H0z"/></g>
</defs>
<g clip-path="url(#panel)">
<path fill="url(#bg)" d="M0 0h1200v375H0z"/>
<path fill="url(#grid)" d="M0 0h1200v375H0z"/>
${skyline}
<use xlink:href="#cloud" x="580" y="25"/><use xlink:href="#cloud" x="1110" y="126"/>
<use xlink:href="#cloud" x="705" y="266"/>
<g class="star" fill="#836ced"><use xlink:href="#spark" x="817" y="57"/><use xlink:href="#spark" x="1150" y="249"/></g>
<g fill="#0abca8"><use xlink:href="#spark" x="803" y="249"/><use xlink:href="#spark" x="1120" y="47"/></g>
<circle fill="#b1f0e9" cx="70" cy="68" r="15"/><circle fill="#008d81" cx="70" cy="68" r="8"/>
<text class="small" x="97" y="75">OPEN TO WORK  ·  INDIA</text>
<g class="letters" transform="translate(56 114)">${name}</g>
<text x="56" y="278" font-size="40" letter-spacing="-1">AI/ML Engineer</text>
<text x="57" y="322" font-size="24" style="fill:#315581;font-weight:500">AI agents  ·  Machine learning  ·  Data analytics</text>
<ellipse cx="1000" cy="338" rx="112" ry="11" fill="#648ae0" opacity=".25"/>
<g class="player"><g transform="translate(909 64) rotate(-8 93 126)" stroke="#173668" stroke-width="6" stroke-linejoin="round">
 <rect x="26" y="-29" width="132" height="52" fill="#4265c7" rx="6"/>
 <path d="M44-18h92V5H44z" fill="#72edec" stroke-width="4"/>
 <path d="M4 50h-25v141H4" fill="none" stroke-width="16"/>
 <path d="M4 50h-25v141H4" fill="none" stroke="#fff" stroke-width="6"/>
 <rect x="-7" y="8" width="192" height="252" fill="#7693ce" rx="20"/>
 <rect width="192" height="252" fill="url(#case)" rx="20"/>
 <path d="M22 17h38m11 0h9" stroke="#6c8bc8"/>
 <circle cx="166" cy="17" r="5" fill="#0bc6ab" stroke-width="2"/>
 <rect x="16" y="32" width="160" height="111" rx="10" fill="#244c86"/>
 <rect x="24" y="40" width="144" height="95" rx="6" fill="#102e64" stroke-width="2"/>
 <rect x="24" y="40" width="144" height="95" rx="6" fill="url(#lines)" stroke="none"/>
 <g fill="#79f8f2" stroke="none"><path class="eyes" d="M53 66h16v29H53zM123 66h16v29h-16z"/>
 <path d="M79 101h8v7h18v-7h8v8h-7v7H86v-7h-7z"/></g>
 <circle cx="56" cy="190" r="31" fill="#94abe0"/><circle cx="59" cy="187" r="26" fill="white" stroke-width="4"/>
 <path d="M49 173l6 8" stroke="#2655ee"/>
 <path d="M112 165h50v21h-50z" fill="#7de3ed" stroke-width="4"/>
 <path d="M112 195h50v21h-50z" fill="#4876ff" stroke-width="4"/>
 <path d="M133 231v8m10-8v8m10-8v8m10-8v8" stroke-width="4"/>
</g></g></g></svg>`
writeFileSync('profile-header.svg',svg+'\n')
