import { wordmark, menuIcon } from './art.js'
import { renderSection, sections, flipCard } from './pages.js'

const $ = selector => document.querySelector(selector)
const dialog=$('dialog'), wheel=$('.wheel'), nav=$('nav')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let index=0, angle=-40, audio, sound=false, activeProject=0
const wrap=(n,length)=>(n%length+length)%length

$('h1').innerHTML=wordmark()
$('.speaker').innerHTML='<i></i>'.repeat(10)
nav.innerHTML=sections.map((title,i)=>'<button>'+menuIcon(i)+title+'</button>').join('')
const clock = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'})
function tick(){ $('time').textContent=clock.format(new Date()) }
tick()
setInterval(tick,1000)

function beep(hz=640){
  if(!sound || !audio) return
  const tone=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime
  tone.frequency.value=hz
  tone.type='triangle'
  tone.connect(gain).connect(audio.destination)
  gain.gain.setValueAtTime(.055,t)
  gain.gain.exponentialRampToValueAtTime(.0001,t+.085)
  tone.start(t)
  tone.stop(t+.09)
}
$('.sound').onclick=()=>{
  audio ??= new AudioContext()
  audio.resume()
  sound=!sound
  $('.sound').setAttribute('aria-pressed',sound)
  $('.status').textContent=sound?'on':'off'
  beep(880)
}

function select(n){
  index=wrap(n,sections.length)
  nav.style.setProperty('--pos',index*100+'%')
  ;[...nav.children].forEach((button,i)=>button.setAttribute('aria-current',i===index))
  $('#counter').textContent='0'+(index+1)+' / 0'+sections.length
  $('.track i').style.transform='translateX('+index*100+'%)'
  wheel.style.setProperty('--angle',angle+'deg')
}
select(0)
function press(key){
  const el=$('[data-key="'+key+'"]')
  el.classList.add('pressed')
  clearTimeout(el.releaseTimer)
  el.releaseTimer=setTimeout(()=>el.classList.remove('pressed'),120)
}
function browse(step,turn=true){
  if(turn) angle+=step*36
  select(index+step)
  press(step>0?'down':'up')
  beep(420+index*75)
  if(nav.contains(document.activeElement)) nav.children[index].focus({preventScroll:true})
}
function render(){
  renderSection(index,activeProject)
  dialog.scrollTop=0
}
const hashes=sections.map(name=>'#'+name.toLowerCase().replaceAll(' ','-'))
let closing=false
function zoom(inward){
  const box=$('.lcd').getBoundingClientRect()
  const x=box.left+box.width/2-innerWidth/2
  const y=box.top+box.height/2-innerHeight/2
  const frames=[
    {transform:'translate('+x+'px,'+y+'px) scale('+box.width/innerWidth+','+box.height/innerHeight+') rotate(-7deg)',borderRadius:'40px',opacity:.6},
    {transform:'none',borderRadius:'0',opacity:1}
  ]
  return dialog.animate(inward?frames:frames.reverse(),{
    duration:inward?460:320,easing:inward?'cubic-bezier(.18,.84,.26,1)':'cubic-bezier(.6,0,.28,1)'
  })
}
function open(n,fromLocation=false){
  if(closing)return
  angle+=(n-index)*36
  select(n)
  press('select')
  beep(890)
  activeProject=0
  render()
  if(!fromLocation){
    if(dialog.open) history.replaceState(history.state,'',hashes[n])
    else history.pushState({portfolio:true},'',hashes[n])
  }
  if(dialog.open){
    $('.exit').focus({preventScroll:true})
    return
  }
  dialog.showModal()
  if(!reduced.matches&&!fromLocation)zoom(true)
}
async function closePanel(){
  if(!dialog.open||closing)return
  closing=true
  beep(300)
  if(!reduced.matches)await zoom(false).finished
  dialog.close()
  closing=false
  press('back')
  if(hashes.includes(location.hash)) syncLocation()
}
function back(){
  if(closing)return
  if(dialog.open){
    if(history.state?.portfolio) history.back()
    else {
      history.replaceState(null,'',location.pathname+location.search)
      closePanel()
    }
  } else {
    press('back')
    if(index!==0){angle-=index*36;select(0)}
    beep(310)
  }
}
function syncLocation(){
  const n=hashes.indexOf(location.hash)
  if(n<0)closePanel()
  else open(n,true)
}
window.addEventListener('popstate',syncLocation)
syncLocation()
dialog.oncancel=e=>{e.preventDefault();back()}
$('.exit').onclick=back
$('.prev').onclick=()=>open(wrap(index-1,sections.length))
$('.next').onclick=()=>open(wrap(index+1,sections.length))
$('.card-button').onclick=()=>open(3)
;[...nav.children].forEach((el,i)=>el.onclick=()=>open(i))
const commands={up:()=>browse(-1),down:()=>browse(1),select:()=>open(index),back}
for(const key in commands) $('[data-key="'+key+'"]').onclick=commands[key]

function changeProject(step){
  activeProject+=step
  render()
  beep()
  $('.projects '+(step<0?'.left':'.right')).focus({preventScroll:true})
}
dialog.addEventListener('click',e=>{
  const control=e.target.closest('[data-action]')
  if(!control)return
  const action=control.dataset.action
  if(action==='choose'){
    activeProject=Number(control.dataset.index)
    render()
    $('.picker [aria-pressed="true"]').focus({preventScroll:true})
    beep()
  }
  if(action==='flip'){flipCard();beep()}
  if(action==='left'||action==='right') changeProject(action==='left'?-1:1)
  if(action==='card')open(3)
})
window.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return
  if(dialog.open){
    if(index===1 && ['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault()
      changeProject(e.key==='ArrowRight'?1:-1)
    }
    return
  }
  if(e.key==='Enter' && e.target.closest('button,a'))return
  const cmd={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'up',ArrowRight:'down',Enter:'select',Escape:'back'}[e.key]
  if(cmd){
    e.preventDefault()
    commands[cmd]()
    if(cmd==='up'||cmd==='down') nav.children[index].focus({preventScroll:true})
  }
})

let drag=null
function pointerAngle(e){
  const box=wheel.getBoundingClientRect()
  return Math.atan2(e.clientY-box.top-box.height/2,e.clientX-box.left-box.width/2)*180/Math.PI
}
wheel.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  drag={last:pointerAngle(e),delta:0,moved:false}
  wheel.setPointerCapture(e.pointerId)
}
wheel.onpointermove=e=>{
  if(!drag||!wheel.hasPointerCapture(e.pointerId))return
  const next=pointerAngle(e)
  const diff=wrap(next-drag.last+180,360)-180
  drag.delta+=diff
  drag.last=next
  if(Math.abs(drag.delta)>6)drag.moved=true
  angle+=diff
  wheel.style.setProperty('--angle',angle+'deg')
  while(Math.abs(drag.delta)>=32){
    const step=Math.sign(drag.delta)
    browse(step,false)
    drag.delta-=step*32
  }
}
wheel.onclick=e=>{
  if(!drag?.moved||e.detail===0)open(index)
  drag=null
}
wheel.onpointercancel=()=>{drag=null}
let scroll=0,lastScroll=0
$('.device').addEventListener('wheel',e=>{
  if(e.ctrlKey||!e.deltaY||dialog.open)return
  e.preventDefault()
  if(e.timeStamp-lastScroll>140)scroll=0
  lastScroll=e.timeStamp
  scroll+=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?100:1)
  if(Math.abs(scroll)>=60){browse(Math.sign(scroll));scroll=0}
},{passive:false})

// Keep the wheel under the pointer while dragging. Dampen tilt when at rest.
const stage=$('.stage'), device=$('.device')
let frame,rx=0,ry=0,tx=0,ty=0
function tilt(){
  rx+=(tx-rx)*.14
  ry+=(ty-ry)*.14
  device.style.transform='perspective(460cqw) rotateX('+(10+rx)+'deg) rotateY('+(14+ry)+'deg) rotateZ(-8deg)'
  if(Math.abs(tx-rx)+Math.abs(ty-ry)>.025)frame=requestAnimationFrame(tilt)
  else frame=0
}
stage.onpointermove=e=>{
  if(reduced.matches||e.pointerType!=='mouse'||innerWidth<=760||e.buttons)return
  const b=stage.getBoundingClientRect()
  tx=(.5-(e.clientY-b.top)/b.height)*8
  ty=((e.clientX-b.left)/b.width-.5)*10
  if(!frame)frame=requestAnimationFrame(tilt)
}
stage.onpointerleave=()=>{
  tx=ty=0
  if(!frame&&!reduced.matches&&innerWidth>760)frame=requestAnimationFrame(tilt)
}
window.addEventListener('resize',()=>{
  cancelAnimationFrame(frame)
  frame=rx=ry=tx=ty=0
  device.style.transform=''
})
