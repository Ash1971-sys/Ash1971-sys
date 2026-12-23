export const pixels = {
  A: ['0111110','1111111','1100011','1100011','1100011','1111111','1111111','1100011','1100011','1100011'],
  S: ['0111110','1111111','1100011','1100000','1111110','0111111','0000011','1100011','1111111','0111110'],
  H: ['1100011','1100011','1100011','1100011','1111111','1111111','1100011','1100011','1100011','1100011'],
  M: ['1100011','1110111','1111111','1111111','1101011','1100011','1100011','1100011','1100011','1100011'],
  I: ['1111','1111','0110','0110','0110','0110','0110','0110','1111','1111'],
  T: ['111111','111111','001100','001100','001100','001100','001100','001100','001100','001100'],
  R: ['1111110','1111111','1100011','1100011','1111111','1111110','1101100','1100110','1100011','1100011'],
  N: ['1100011','1100011','1110011','1110011','1111011','1101111','1100111','1100111','1100011','1100011'],
  '.': ['00','00','00','00','00','00','00','00','11','11']
}

export function letters(word, startY = 0) {
  const cells = []
  let x = 0
  for (const char of word) {
    if (char === ' ') { x += 3; continue }
    const glyph = pixels[char]
    glyph.forEach((line,y) => [...line].forEach((cell,i) => {
      if (cell === '1') cells.push([x+i, startY+y])
    }))
    x += glyph[0].length+1
  }
  return cells
}

export function wordmark(){
  const cells = [...letters('ASHMIT'), ...letters('RANA.',11)]
  return '<svg viewBox="0 0 440 210" aria-hidden="true">' + cells.map(([x,y])=>{
    const fill = y<10 ? '#142c59' : x>=32 ? '#08bda6' : '#275eea'
    return '<rect x="'+x*10+'" y="'+y*10+'" width="9.15" height="9.15" rx="1.2" fill="'+fill+'" style="--delay:'+(x*14+y*18)+'ms"/>'
  }).join('')+'</svg>'
}
const icons = [
  'M5 0h6v2h2v6h-2v2H5V8H3V2h2zm1 2v1H5v4h1v1h4V7h1V3h-1V2zM2 11h12v1h2v4h-2v-3H2v3H0v-4h2z',
  'M0 2h7v2h9v11H0zm2 2v2h5V5H5V4zm0 4v5h12V8z',
  'M4 0h2v2h4V0h2v2h2v2h2v2h-2v4h2v2h-2v2h-2v2h-2v-2H6v2H4v-2H2v-2H0v-2h2V6H0V4h2V2h2zm0 4v8h8V4zm2 2h4v4H6z',
  'M0 2h16v12H0zm2 2v8h12V4zm2 1h3v3H4zM3 9h5v2H3zm6-3h4v1H9zm0 3h4v1H9z',
  'M0 2h16v12H0zm3 2v1h2v1h2v1h2V6h2V5h2V4zM2 7v5h12V7h-2v1h-2v1H6V8H4V7z'
]
export const menuIcon = i => '<svg aria-hidden="true" viewBox="0 0 16 16"><path fill-rule="evenodd" d="'+icons[i]+'"/></svg>'
export const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>'
