// Fills .motif with the light window and the dark phone (styles: motif.css).
const card = (g) => `<div class="card"><b class="${g}"></b><i class="l t" style="width:62%;margin-top:9px"></i><i class="l" style="width:88%"></i></div>`;
const who = (w) => `<div class="who"><i class="ava"></i><div><i class="l t" style="width:${w}px"></i><i class="l" style="width:${w * 1.45}px"></i><i class="l b" style="width:${w * 0.6}px"></i></div></div>`;
document.querySelector('.motif').innerHTML =
  `<div class="win"><div class="bar"><i></i><i></i><i></i><span class="url">www.francois-g.com</span></div>${who(150)}<div class="cards">${card('g1')}${card('g2')}${card('g3')}</div></div>` +
  `<div class="phone">${who(66)}${card('g4')}${card('g2')}</div>`;
