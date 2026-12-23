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
  ['PriceLab','Machine learning','How much does pack size affect price? Change the quantity or train a model on your own catalog. On 180 held-out synthetic listings, my browser model had a mean absolute error of $2.81, compared with $21.52 for a median-price baseline.','Amazon-ML-challenge','Live demo','https://ashmit-pricelab.vercel.app/','#ffb25c',['Model report','https://ashmit-pricelab.vercel.app/#model']],
  ['Premier League Analytics','Computer vision','Choose “Load sample clip” to follow players on a 2D pitch and jump to match events. The demo uses a synthetic clip. For your own footage, my local Python pipeline tracks players and the ball with YOLO and ByteTrack, then maps their positions with OpenCV.','PL-','Video analysis','https://premier-league-analytics-ecru.vercel.app/video-analysis','#edbc99',['Dashboard','https://premier-league-analytics-ecru.vercel.app/']],
  ['ClimatePulse India','Data analysis','Choose one of 700+ Indian districts to see when heat and humidity peak. I built the map and REST APIs to turn 8,760 hours of weather data per district into interactive heatmaps and CSV downloads.','Climate','Live demo','https://indian-climate-analysis.vercel.app/','#b8d2a6'],
  ['AgentOS','AI agents','Our two-person team built a workspace that plans a task, connects tools and asks for approval before acting. I refined the interface, implemented animations and fixed front-end bugs for the All Things Agentic Hackathon.','Devpost_AgentOS','View on Devpost','https://devpost.com/software/agentos-e0wuf1','#ffcd7d'],
  ['Checkout Analytics','A/B testing','Did a new checkout improve conversion? Start with 10,000 simulated visitors per group, change the purchase counts and see how the evidence changes. My Python notebooks show how I compared the groups.','Samatrix','Live demo','https://ashmit-checkout-analytics.vercel.app/','#ffdf8f'],
  ['AI Trip Planner','Python','Choose a month or country to find a festival. I wrote a Python command-line tool that turns your choices and budget into a day-by-day itinerary with estimated costs.','AI-Trip-Planner','See example',github+'/AI-Trip-Planner#preview','#f8ae69']
]
function about(){
  return '<div class="bio"><p>I’m Ashmit, a final-year computer science student in Jaipur.</p><p>I study AI and machine learning at JECRC University. As a data analyst intern at Samatrix, I used Python and pandas to clean more than 10,000 user activity records and shared the patterns I found with business teams.</p><p>I like building tools that let people check a model’s work. In PriceLab, you can see which products were hardest to price and by how much. In my football analysis tool, you can compare player tracks with the original footage.</p><div class="links">'+link('GitHub',github)+link('LinkedIn',linkedin)+'</div></div>'
}
function project(n){
  const i=((n%projects.length)+projects.length)%projects.length
  const [name,category,desc,repo,label,url,color,extra]=projects[i]
  const projectLinks=link(label,url)+(extra?link(...extra):'')+link('Source',github+'/'+repo)
  const prints=[
    '<path d="M20 64l46-46h69v68l-47 47z"/><circle cx="112" cy="42" r="8"/><path d="M60 61l40 40M86 55H62v24h25v24H64"/>',
    '<path d="M16 32h128v96H16zM80 32v96M16 58h22v44H16m128-44h-22v44h22"/><circle cx="80" cy="80" r="22"/>',
    '<circle cx="80" cy="80" r="59"/><ellipse cx="80" cy="80" rx="27" ry="59"/><path d="M21 80h118M30 49h100M30 111h100"/>',
    '<path d="M24 24h36v36H24zM100 24h36v36h-36zM62 100h36v36H62zM60 40h40M40 60v20h78V60M80 80v20"/>',
    '<path d="M21 20v116h120M40 119V91h18v28zm34 0V63h18v56zm34 0V30h18v89z"/>',
    '<path d="M16 75l128-54-51 119-20-46zm57 19 71-73M18 130l28-28M48 137l12-13"/>'
  ]
  const picker=projects.map(([title],j)=>'<button data-action="choose" data-index="'+j+'" aria-pressed="'+(i===j)+'">'+title+'</button>').join('')
  return '<div class="picker" aria-label="Select project" role="group">'+picker+'</div><div class="projects"><div class="print" style="background-color:'+color+'"><svg aria-hidden="true" viewBox="0 0 160 160" stroke="currentColor" stroke-width="6" fill="none">'+prints[i]+'</svg></div><div class="description" aria-live="polite"><div class="eyebrow">0'+(i+1)+' / 0'+projects.length+' &nbsp; '+category+'</div><h3>'+name+'</h3><p>'+desc+'</p><div class="links">'+projectLinks+'</div><div class="controls"><button class="left" data-action="left" aria-label="Previous project">'+icon('arrow')+'</button><button class="right" data-action="right" aria-label="Next project">'+icon('arrow')+'</button></div></div></div>'
}
function skills(){
  const data=[
    ['Data preparation','Python, pandas, NumPy, SQL, data cleaning and feature engineering'],
    ['Machine learning','scikit-learn, XGBoost, regression, model training and validation'],
    ['Evaluation','Baseline comparisons, MAE, SMAPE, error analysis and A/B testing'],
    ['Computer vision','PyTorch, YOLO, ByteTrack and OpenCV'],
    ['Data visualization','Matplotlib, Seaborn, Plotly and Jupyter Notebook'],
    ['Applied AI','LangChain, document retrieval, embeddings and ChromaDB'],
    ['Web development','Flask, FastAPI, REST APIs, JavaScript, React and Git']
  ]
  return '<dl>'+data.map(([field,tools])=>'<div><dt>'+field+'</dt><dd>'+tools+'</dd></div>').join('')+'</dl>'
}
function businessCard(){
  return '<div class="card-area"><div class="perspective"><button class="business" data-action="flip" aria-label="Flip business card to show QR code"><span class="business-face front"><span class="card-top"><img src="'+mark+'" alt="">AR–01</span><strong>Ashmit Rana</strong><span>AI/ML Engineer</span><small>'+email+'</small></span><span class="business-face reverse" aria-hidden="true"><span><strong>Ashmit Rana</strong>Scan for LinkedIn</span><canvas aria-label="LinkedIn QR code"></canvas></span></button></div><div class="links"><button data-action="flip">'+icon('flip')+'Flip card</button><a href="'+download+'" download="Ashmit-Rana.vcf">'+icon('download')+'Save contact</a></div></div>'
}
function contact(){
  return '<div class="contact"><p>I’m looking for an AI/ML internship.</p><p>I’m based in Jaipur and interested in model evaluation, computer vision and bringing machine learning into web applications.</p><div class="links">'+contacts()+'</div><button data-action="card" class="pill">'+icon('card')+'Business card</button></div>'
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
  QRCode.toCanvas(qr,linkedin,{scale:10,margin:4,color:{dark:'#30251f'}})
  qr.removeAttribute('style')
  const box=$('.perspective')
  box.onpointermove=e=>{
    if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const b=box.getBoundingClientRect()
    $('.business').style.rotate=((b.top+b.height/2-e.clientY)/b.height)+' '+((e.clientX-b.left-b.width/2)/b.width)+' 0 '+(Math.hypot((e.clientX-b.left)/b.width-.5,(e.clientY-b.top)/b.height-.5)*19)+'deg'
  }
  box.onpointerleave=()=>$('.business').style.rotate='none'
}
