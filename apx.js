/* Código compartilhado: logo Appeiron, ilustrações dos arquétipos e notas de termos */
(function(){
const logo=(s=40,id='a')=>`<svg role="img" aria-label="Appeiron Lab" width="${s}" height="${s}" viewBox="0 0 40 40" fill="none"><defs><linearGradient id="lg${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E8D3A2"/><stop offset="1" stop-color="#B58F52"/></linearGradient></defs><circle cx="20" cy="20" r="17" stroke="#EFEAE0" stroke-opacity=".55" stroke-width=".7"/><ellipse cx="20" cy="20" rx="17" ry="7" transform="rotate(-28 20 20)" stroke="url(#lg${id})" stroke-width="1.2"/><circle cx="20" cy="20" r="5" fill="url(#lg${id})"/><circle cx="35" cy="12" r="1.6" fill="#EFEAE0"/></svg>`;
const lockup=(s=34)=>`<span class="lockup">${logo(s,'k'+Math.random().toString(36).slice(2,6))}<span class="lk-t">APPEIRON <i>LAB</i></span></span>`;

const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\(.*\)/,'').trim();
/* Ilustrações originais (SVG) por arquétipo. Cada uma: cores [c1,c2] e motivo. */
const ART={
 inocente:{c:['#F3E4BD','#C9A66B'],m:'<circle cx="100" cy="92" r="26" fill="#FFF3CF"/><g stroke="#FFF3CF" stroke-width="3" stroke-linecap="round"><path d="M100 48v-14M100 150v-0M62 62l-10-10M138 62l10-10M52 92H38M162 92h-14"/></g><path d="M0 150Q50 120 100 142T200 130V200H0Z" fill="#8F7A47" opacity=".55"/><path d="M0 168Q60 140 110 160T200 152V200H0Z" fill="#6E5C34"/><g transform="translate(150 140)"><circle r="5" fill="#FFF3CF"/><g fill="#fff"><circle cx="0" cy="-9" r="5"/><circle cx="9" cy="0" r="5"/><circle cx="0" cy="9" r="5"/><circle cx="-9" cy="0" r="5"/></g><circle r="4" fill="#E8B64A"/></g>'},
 sabio:{c:['#16294A','#0B1426'],m:'<path d="M100 70C80 58 52 58 34 66V146C52 138 80 138 100 150C120 138 148 138 166 146V66C148 58 120 58 100 70Z" fill="#EFEAE0" opacity=".92"/><path d="M100 70V150" stroke="#B58F52" stroke-width="2.5"/><g stroke="#B58F52" stroke-width="2" opacity=".7"><path d="M48 84C62 80 78 82 90 90M48 100C62 96 78 98 90 106M48 116C62 112 78 114 90 122M110 90C122 82 138 80 152 84M110 106C122 98 138 96 152 100M110 122C122 114 138 112 152 116"/></g><g fill="#E8D3A2"><circle cx="100" cy="34" r="5"/><circle cx="54" cy="40" r="2"/><circle cx="150" cy="46" r="2.5"/></g><g stroke="#E8D3A2" stroke-width="1.6" opacity=".6"><path d="M100 44V58M88 40l6 12M112 40l-6 12"/></g>'},
 explorador:{c:['#1C4A46','#0A2422'],m:'<path d="M0 160L50 100L80 135L120 82L170 150L200 125V200H0Z" fill="#0A2422" opacity=".85"/><path d="M120 82L106 102L116 98L124 108L132 96Z" fill="#EFEAE0" opacity=".9"/><circle cx="100" cy="82" r="38" fill="none" stroke="#E8D3A2" stroke-width="2.5"/><circle cx="100" cy="82" r="31" fill="#0F2E2B" opacity=".6"/><path d="M100 54L108 82L100 110L92 82Z" fill="#E8D3A2"/><path d="M100 54L108 82H92Z" fill="#D26B5E"/><g fill="#E8D3A2"><circle cx="100" cy="82" r="3"/><circle cx="100" cy="44" r="1.6"/><circle cx="100" cy="120" r="1.6"/><circle cx="62" cy="82" r="1.6"/><circle cx="138" cy="82" r="1.6"/></g>'},
 foradalei:{c:['#2A2420','#0B0B0D'],m:'<path d="M112 28L66 104H98L84 172L140 86H106Z" fill="#E8D3A2"/><path d="M112 28L66 104H98L84 172L140 86H106Z" fill="none" stroke="#C9A66B" stroke-width="2" stroke-linejoin="round" transform="translate(5 4)" opacity=".5"/><g stroke="#8B7B62" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"><path d="M28 150a12 8 0 1 1 22 4M44 158l8-4M150 46a12 8 0 1 0 22 -4"/></g><g fill="#D26B5E"><circle cx="40" cy="60" r="2.5"/><circle cx="162" cy="140" r="3"/><circle cx="150" cy="170" r="1.8"/></g>'},
 mago:{c:['#17353A','#071216'],m:'<g transform="translate(100 96)"><path d="M0 -58L10 -14L54 0L10 14L0 58L-10 14L-54 0L-10 -14Z" fill="#E8D3A2"/><path d="M0 -36L6 -8L34 0L6 8L0 36L-6 8L-34 0L-6 -8Z" fill="#FFF6E0"/></g><g fill="#E8D3A2"><circle cx="40" cy="48" r="3"/><circle cx="160" cy="62" r="2.5"/><circle cx="52" cy="150" r="2"/><circle cx="154" cy="146" r="3.2"/></g><ellipse cx="100" cy="96" rx="78" ry="26" transform="rotate(-24 100 96)" fill="none" stroke="#C9A66B" stroke-width="1.6" opacity=".7"/><path d="M30 168L72 126" stroke="#B58F52" stroke-width="5" stroke-linecap="round"/><circle cx="76" cy="122" r="5" fill="#FFF6E0"/>'},
 heroi:{c:['#6B2A1F','#1C0C09'],m:'<path d="M100 30L156 50V100C156 134 130 158 100 172C70 158 44 134 44 100V50Z" fill="#E8D3A2"/><path d="M100 30L156 50V100C156 134 130 158 100 172Z" fill="#C9A66B"/><path d="M100 30L156 50V100C156 134 130 158 100 172C70 158 44 134 44 100V50Z" fill="none" stroke="#FFF6E0" stroke-width="2.5"/><path d="M70 126L92 90L106 110L118 94L134 126Z" fill="#6B2A1F"/><path d="M100 62V86" stroke="#6B2A1F" stroke-width="3"/><path d="M100 62L118 68L100 76Z" fill="#D26B5E"/>'},
 amante:{c:['#6A2530','#220C12'],m:'<path d="M100 158C58 124 40 98 40 76C40 56 56 44 74 44C86 44 96 50 100 60C104 50 114 44 126 44C144 44 160 56 160 76C160 98 142 124 100 158Z" fill="#E8B6AC"/><path d="M100 158C58 124 40 98 40 76C40 56 56 44 74 44C86 44 96 50 100 60Z" fill="#F4CFC6"/><circle cx="100" cy="96" r="70" fill="none" stroke="#E8D3A2" stroke-width="1.4" opacity=".5"/><circle cx="100" cy="96" r="88" fill="none" stroke="#E8D3A2" stroke-width="1" opacity=".3"/><g fill="#FFF6E0"><circle cx="64" cy="70" r="4" opacity=".8"/></g>'},
 bobo:{c:['#B8741E','#4A2A08'],m:'<circle cx="100" cy="104" r="52" fill="#FFE7A8"/><path d="M52 70L40 30L76 56L100 24L124 56L160 30L148 70" fill="#D26B5E" stroke="#8A2F26" stroke-width="2" stroke-linejoin="round"/><g fill="#8A2F26"><circle cx="40" cy="30" r="6"/><circle cx="100" cy="24" r="6"/><circle cx="160" cy="30" r="6"/></g><g fill="#4A2A08"><circle cx="82" cy="98" r="5"/><circle cx="118" cy="98" r="5"/></g><path d="M74 118Q100 148 126 118" fill="none" stroke="#4A2A08" stroke-width="5" stroke-linecap="round"/><g fill="#FFF6E0" opacity=".9"><path d="M34 150l4 8 8 4-8 4-4 8-4-8-8-4 8-4Z"/><path d="M168 138l3 6 6 3-6 3-3 6-3-6-6-3 6-3Z"/></g>'},
 caracomum:{c:['#46515A','#171C20'],m:'<g opacity=".95"><circle cx="72" cy="98" r="40" fill="#C9A66B"/><circle cx="128" cy="98" r="40" fill="#E8D3A2" style="mix-blend-mode:screen" opacity=".85"/><circle cx="100" cy="64" r="40" fill="#EFEAE0" opacity=".75"/></g><g fill="#171C20"><circle cx="72" cy="94" r="9"/><path d="M54 126Q72 108 90 126V132H54Z"/><circle cx="128" cy="94" r="9"/><path d="M110 126Q128 108 146 126V132H110Z"/></g>'},
 prestativo:{c:['#2E5B45','#0D1F17'],m:'<path d="M30 134C52 150 84 158 100 158C116 158 148 150 170 134L170 120C150 128 128 132 100 132C72 132 50 128 30 120Z" fill="#E8D3A2"/><path d="M36 110C60 128 84 134 100 134C116 134 140 128 164 110L164 98C142 112 120 116 100 116C80 116 58 112 36 98Z" fill="#C9A66B"/><path d="M100 104C80 88 72 78 72 68C72 58 80 52 88 52C94 52 98 56 100 60C102 56 106 52 112 52C120 52 128 58 128 68C128 78 120 88 100 104Z" fill="#F4CFC6"/><g stroke="#E8D3A2" stroke-width="1.6" opacity=".7"><path d="M100 36V28M78 40l-6-6M122 40l6-6"/></g>'},
 governante:{c:['#1B2433','#07090E'],m:'<path d="M44 128L36 70L76 96L100 54L124 96L164 70L156 128Z" fill="#E8D3A2"/><path d="M44 128L36 70L76 96L100 54V128Z" fill="#C9A66B"/><rect x="44" y="128" width="112" height="18" rx="4" fill="#B58F52"/><g fill="#FFF6E0"><circle cx="36" cy="66" r="6"/><circle cx="100" cy="50" r="7"/><circle cx="164" cy="66" r="6"/></g><g fill="#D26B5E"><circle cx="70" cy="137" r="3.5"/><circle cx="100" cy="137" r="3.5"/><circle cx="130" cy="137" r="3.5"/></g><path d="M20 176H180" stroke="#B58F52" stroke-width="2" opacity=".6"/>'},
 criador:{c:['#6D5322','#1E1608'],m:'<g transform="rotate(38 100 100)"><rect x="88" y="26" width="24" height="112" rx="3" fill="#E8D3A2"/><rect x="88" y="26" width="24" height="18" rx="3" fill="#D26B5E"/><path d="M88 138L100 168L112 138Z" fill="#F4E4BD"/><path d="M95 158L100 168L105 158Z" fill="#14110C"/></g><path d="M40 150C50 126 78 140 70 160C64 176 40 170 46 150" fill="none" stroke="#FFF6E0" stroke-width="2.5" stroke-linecap="round" opacity=".8"/><g fill="#FFF6E0"><path d="M150 40l4 9 9 4-9 4-4 9-4-9-9-4 9-4Z"/><circle cx="44" cy="52" r="3"/><circle cx="168" cy="112" r="2.5"/></g>'}
};
const arqKey=n=>{const k=norm(n).replace(/[^a-z]/g,'');return ART[k]?k:(k.startsWith('prestativo')||k.startsWith('cuidador')?'prestativo':k.startsWith('bobo')?'bobo':k.startsWith('foradalei')?'foradalei':k)};
const arqArt=(nome,cls='')=>{const k=arqKey(nome),a=ART[k]||ART.sabio;return `<svg class="art ${cls}" viewBox="0 0 200 200" role="img" aria-label="Ilustração do arquétipo ${nome}" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="ag${k}" cx=".3" cy=".2" r="1"><stop offset="0" stop-color="${a.c[0]}"/><stop offset="1" stop-color="${a.c[1]}"/></radialGradient></defs><rect width="200" height="200" fill="url(#ag${k})"/>${a.m}</svg>`};

/* Notas de termos */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const G=(window.APX_CONTENT&&window.APX_CONTENT.glossario)||[];
const TERMS=G.map(g=>{const base=g.termo.replace(/\s*\(.*?\)\s*/g,'').trim();const alt=(g.termo.match(/\(ou ([^)]+)\)/)||[])[1];return {t:base,alts:[base,alt].filter(Boolean),def:g.def,full:g.termo}});
const rx=(w)=>new RegExp('(?<![\\p{L}\\p{N}])('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'s?)(?![\\p{L}\\p{N}])','iu');
/* termify: marca a primeira ocorrência de cada termo dentro de root, retorna os termos usados em ordem */
function termify(root,{skip='h1,h2,h3,.pill,.ft,.notes,.nav,button,a,.no-term,svg,.tag',mode='tip'}={}){
  const used=[];const seen=new Set();
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){if(!n.nodeValue.trim())return NodeFilter.FILTER_REJECT;if(n.parentElement.closest(skip))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  for(const n of nodes){
    let txt=n.nodeValue,html=null;
    for(const T of TERMS){
      if(seen.has(T.t))continue;
      for(const a of T.alts){
        const m=rx(a).exec(txt);if(!m)continue;
        seen.add(T.t);used.push(T);const idx=used.length;
        const before=txt.slice(0,m.index),after=txt.slice(m.index+m[0].length);
        const span=document.createElement('span');span.className='tm';span.tabIndex=0;span.dataset.def=T.def;span.dataset.term=T.full;
        span.innerHTML=esc(m[0])+(mode==='note'?`<sup>${idx}</sup>`:'');
        const f=document.createDocumentFragment();f.append(document.createTextNode(before),span);
        const rest=document.createTextNode(after);f.append(rest);n.replaceWith(f);
        /* continua procurando outros termos no resto */
        const sub=[rest];let k=0;
        while(k<sub.length){const nn=sub[k++];let t2=nn.nodeValue;let hit=false;
          for(const T2 of TERMS){if(seen.has(T2.t))continue;for(const a2 of T2.alts){const m2=rx(a2).exec(t2);if(!m2)continue;
            seen.add(T2.t);used.push(T2);const i2=used.length;
            const sp=document.createElement('span');sp.className='tm';sp.tabIndex=0;sp.dataset.def=T2.def;sp.dataset.term=T2.full;sp.innerHTML=esc(m2[0])+(mode==='note'?`<sup>${i2}</sup>`:'');
            const b2=document.createTextNode(t2.slice(0,m2.index)),a3=document.createTextNode(t2.slice(m2.index+m2[0].length));
            nn.replaceWith(b2,sp,a3);sub.push(a3);hit=true;break}if(hit)break}}
        txt=null;break}
      if(txt===null)break;
    }
  }
  return used;
}
/* Balão flutuante (hover/toque) */
function tipInit(){
  if(document.getElementById('apx-tip'))return;
  const tip=document.createElement('div');tip.id='apx-tip';tip.className='tip glass';tip.innerHTML='<b></b><span></span>';document.body.appendChild(tip);
  const show=el=>{tip.firstChild.textContent=el.dataset.term;tip.lastChild.textContent=el.dataset.def;tip.classList.add('on');const r=el.getBoundingClientRect(),w=tip.offsetWidth;let x=Math.min(Math.max(8,r.left+r.width/2-w/2),innerWidth-w-8),y=r.top-tip.offsetHeight-10;if(y<8)y=r.bottom+10;tip.style.transform=`translate(${x}px,${y}px)`};
  const hide=()=>tip.classList.remove('on');
  document.addEventListener('mouseover',e=>{const t=e.target.closest&&e.target.closest('.tm');t?show(t):hide()});
  document.addEventListener('focusin',e=>{const t=e.target.closest&&e.target.closest('.tm');t?show(t):hide()});
  document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.tm');t?show(t):hide()});
  document.addEventListener('scroll',hide,true);
}
window.APX_UI={logo,lockup,arqArt,arqKey,termify,tipInit,esc,norm,TERMS};
})();
