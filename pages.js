import QRCode from 'qrcode'
import { icon,menuIcon } from './art.js'
import mark from './mark.svg'

export const sections=['About me','Projects','Skills','Business card','Contact']
const email='ashmitrana676@gmail.com'
const github='https://github.com/Ash1971-sys'
const linkedin='https://www.linkedin.com/in/ashmit-rana-43351628b/'
const download=import.meta.env.BASE_URL+'Ashmit-Rana.vcf'
const $=s=>document.querySelector(s)
const link=(label,url)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+icon('external')+'</a>'
const contacts=()=>link(email,'mailto:'+email)+link('LinkedIn',linkedin)+link('GitHub',github)
const projects=[
  ['PriceLab','Machine learning','Estimate a product’s price from its description, compare pack sizes or train a regression model with your own CSV. My Amazon ML Challenge pipeline uses brand, weight and pack size as features for XGBoost.','Amazon-ML-challenge','Live demo','https://ashmit-pricelab.vercel.app','#a5c7ff'],
  ['AgentOS','AI agents','A workspace that turns a request into a plan, builds missing tools and asks for approval before running tasks. I worked on frontend animations, interface design and bug fixes in a two-person team.','Devpost_AgentOS','View on Devpost','https://devpost.com/software/agentos-e0wuf1','#9cdefc'],
  ['ClimatePulse India','Climate data','Explore local climate conditions across more than 700 Indian districts and see which passive building strategies fit each location.','Climate','Live demo','https://indian-climate-analysis.vercel.app','#79e0d1'],
  ['Premier League Analytics','Sports analytics','Compare five seasons of match data, then try out formations and build your own lineup in Tactical 11.','PL-','Live demo','https://premier-league-analytics-ecru.vercel.app','#bab0fa'],
  ['Checkout Analytics','A/B testing','Test whether a new checkout improved conversion. Start with a simulated experiment of 10,000 visitors per group, change the counts and see how the result changes.','Samatrix','Live demo','https://ashmit-checkout-analytics.vercel.app','#95e6ed'],
  ['AI Trip Planner','Python','Start with a festival and a budget. This command-line planner filters events by month or country and builds a daily itinerary with cost estimates.','AI-Trip-Planner','See example',github+'/AI-Trip-Planner#preview','#90cbe3']
]
function about(){
  return '<div class="bio"><p>I’m Ashmit, an AI/ML engineer based in India.</p><p>I build tools that help people search documents, plan tasks and explore data. My favorite part is making the results easy to use, whether that means a map of India’s climate or a football tactics board.</p><div class="links">'+link('GitHub',github)+link('LinkedIn',linkedin)+'</div></div>'
}
function project(n){
  const i=((n%projects.length)+projects.length)%projects.length
  const [name,category,desc,repo,label,url,color]=projects[i]
  const prints=[
    '<path d="M20 64l46-46h69v68l-47 47z"/><circle cx="112" cy="42" r="8"/><path d="M60 61l40 40M86 55H62v24h25v24H64"/>',
    '<path d="M24 24h36v36H24zM100 24h36v36h-36zM62 100h36v36H62zM60 40h40M40 60v20h78V60M80 80v20"/>',
    '<circle cx="80" cy="80" r="59"/><ellipse cx="80" cy="80" rx="27" ry="59"/><path d="M21 80h118M30 49h100M30 111h100"/>',
    '<path d="M16 32h128v96H16zM80 32v96M16 58h22v44H16m128-44h-22v44h22"/><circle cx="80" cy="80" r="22"/>',
    '<path d="M21 20v116h120M40 119V91h18v28zm34 0V63h18v56zm34 0V30h18v89z"/>',
    '<path d="M16 75l128-54-51 119-20-46zm57 19 71-73M18 130l28-28M48 137l12-13"/>'
  ]
  const picker=projects.map(([title],j)=>'<button data-action="choose" data-index="'+j+'" aria-pressed="'+(i===j)+'">'+title+'</button>').join('')
  return '<div class="picker" aria-label="Select project" role="group">'+picker+'</div><div class="projects"><div class="print" style="background-color:'+color+'"><svg aria-hidden="true" viewBox="0 0 160 160" stroke="currentColor" stroke-width="6" fill="none">'+prints[i]+'</svg></div><div class="description" aria-live="polite"><div class="eyebrow">0'+(i+1)+' / 0'+projects.length+' &nbsp; '+category+'</div><h3>'+name+'</h3><p>'+desc+'</p><div class="links">'+link(label,url)+link('Source',github+'/'+repo)+'</div><div class="controls"><button class="left" data-action="left" aria-label="Previous project">'+icon('arrow')+'</button><button class="right" data-action="right" aria-label="Next project">'+icon('arrow')+'</button></div></div></div>'
}
function skills(){
  const data=[
    ['Applied AI','LLM agents, Google ADK, MCP, retrieval-augmented generation'],
    ['Machine learning','Python, XGBoost, regression, feature engineering'],
    ['Data analysis','Jupyter Notebook, data visualization, predictive modeling'],
    ['Web development','HTML, CSS, JavaScript, interactive dashboards']
  ]
  return '<dl>'+data.map(([field,tools])=>'<div><dt>'+field+'</dt><dd>'+tools+'</dd></div>').join('')+'</dl>'
}
function businessCard(){
  return '<div class="card-area"><div class="perspective"><button class="business" data-action="flip" aria-label="Flip business card to show QR code"><span class="business-face front"><span class="card-top"><img src="'+mark+'" alt="">AR–01</span><strong>Ashmit Rana</strong><span>AI/ML Engineer</span><small>'+email+'</small></span><span class="business-face reverse" aria-hidden="true"><span><strong>Ashmit Rana</strong>Scan for LinkedIn</span><canvas aria-label="LinkedIn QR code"></canvas></span></button></div><div class="links"><button data-action="flip">'+icon('flip')+'Flip card</button><a href="'+download+'" download="Ashmit-Rana.vcf">'+icon('download')+'Save contact</a></div></div>'
}
function contact(){
  return '<div class="contact"><p>Open to AI/ML and data roles.</p><div class="links">'+contacts()+'</div><button data-action="card" class="pill">'+icon('card')+'Business card</button></div>'
}
export function flipCard(){
  const card=$('.business')
  const flipped=card.classList.toggle('flipped')
  card.setAttribute('aria-label',flipped?'Flip business card to show contact details':'Flip business card to show QR code')
  $('.front').setAttribute('aria-hidden',flipped)
  $('.reverse').setAttribute('aria-hidden',!flipped)
}
export function renderSection(n,activeProject){
  const name=sections[n]
  $('.page-no').textContent='AR–01 / 0'+(n+1)
  $('.prev').innerHTML=icon('arrow')+sections[(n+sections.length-1)%sections.length]
  $('.next').innerHTML=sections[(n+1)%sections.length]+icon('arrow')
  $('.content').innerHTML='<div class="sheet section-'+n+'"><h2 id="page-title">'+menuIcon(n)+name+'</h2>'+[about,project,skills,businessCard,contact][n](activeProject)+'</div>'
  if(n!==3)return
  const qr=$('canvas')
  QRCode.toCanvas(qr,linkedin,{scale:10,margin:4,color:{dark:'#142c59'}})
  qr.removeAttribute('style')
  const box=$('.perspective')
  box.onpointermove=e=>{
    if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const b=box.getBoundingClientRect()
    $('.business').style.rotate=((b.top+b.height/2-e.clientY)/b.height)+' '+((e.clientX-b.left-b.width/2)/b.width)+' 0 '+(Math.hypot((e.clientX-b.left)/b.width-.5,(e.clientY-b.top)/b.height-.5)*19)+'deg'
  }
  box.onpointerleave=()=>$('.business').style.rotate='none'
}
