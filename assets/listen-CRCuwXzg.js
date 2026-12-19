import"./modulepreload-polyfill-B5Qt9EMX.js";/* empty css              */const f=e=>new URL("data/"+e,document.baseURI),p=new Set,o=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function h(e){const t=document.createElement("div");t.className="ear-card",t.innerHTML=`
    <div class="ear-top">
      <span class="ear-idx">${e.num}</span>
      <div style="min-width:0">
        <div class="ear-answer" data-role="answer" hidden>${o(e.title)}</div>
        <div class="ear-hidden" data-role="hidden">？ ？ ？</div>
        <div class="ear-meta" data-role="meta">${o(e.category)} · ${o(e.genre)}</div>
      </div>
    </div>
    <audio controls preload="metadata" src="${f(`audio/${e.file}`)}"></audio>
    <div class="ear-actions">
      <button class="btn" type="button" data-role="reveal">揭晓答案</button>
    </div>
    <div class="ear-meta" data-role="detail" hidden>${o(e.region)} · ${o(e.hint)}</div>
  `;const c=t.querySelector('[data-role="answer"]'),l=t.querySelector('[data-role="hidden"]'),r=t.querySelector('[data-role="meta"]'),s=t.querySelector('[data-role="detail"]'),a=t.querySelector('[data-role="reveal"]');r.textContent="盲听中 · 先判断体裁与乐种";const n=()=>{if(p.has(e.num))return;p.add(e.num),c.hidden=!1,l.hidden=!0,s.hidden=!1,r.textContent=`${e.category} · ${e.genre}`,a.textContent="已揭晓",a.disabled=!0;const d=document.querySelector("#count");d&&(d.textContent=String(p.size))};return a.addEventListener("click",n),t.__reveal=n,t}async function m(){const t=await(await fetch(f("ear.json"))).json(),c=document.querySelector("#groups"),l=[...new Set(t.map(a=>a.group))],r=[];for(const a of l){const n=document.createElement("section");n.className="ear-group";const d=t.filter(u=>u.group===a);n.innerHTML=`<h2>${o(a.replace("听辨"," 组"))}<span>${d.length} 段</span></h2>`;const i=document.createElement("div");i.className="ear-grid";for(const u of d){const v=h(u);r.push(v),i.appendChild(v)}n.appendChild(i),c.appendChild(n)}const s=[...document.querySelectorAll("audio")];for(const a of s)a.addEventListener("play",()=>{for(const n of s)n!==a&&n.pause()});document.querySelector("#reveal-all").addEventListener("click",()=>{for(const a of r)a.__reveal()})}m();
