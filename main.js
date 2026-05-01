/* ================================================================
   BERRY WINE — main.js
   ================================================================ */

'use strict';

/* ─── SHARED MENU DATA ──────────────────────────────────────────
   Single source of truth used by both index.html featured preview
   AND menu.html full management page.
   Stored in localStorage under key 'bw_menu_data'.
   ────────────────────────────────────────────────────────────── */
const DEFAULT_MENU = [
  /* ── ХОЛОДНІ ЗАКУСКИ ── */
  {id:1, cat:'starters', name:'Парфе з курячої печінки', desc:'Ніжне парфе з курячої печінки, підсмажені грінки та джем з червоної цибулі / 200 г', price:'195', weight:'200 г', tag:'', featured:true},
  {id:2, cat:'starters', name:'Асорті сирів', desc:'Добірка імпортних та крафтових сирів з медом, горіхами та виноградом / 250 г', price:'345', weight:'250 г', tag:'Популярне', featured:true},
  {id:3, cat:'starters', name:'Карпаччо з лосося', desc:'Тонко нарізане філе лосося з каперсами, руколою, лимонною заправкою та пармезаном', price:'265', weight:'180 г', tag:'', featured:true},
  {id:4, cat:'starters', name:'Брускета з томатами', desc:'Підсмажений хліб, томати черрі, базилік, моцарелла фіор ді латте, оливкова олія', price:'145', weight:'160 г', tag:'', featured:false},
  {id:5, cat:'starters', name:'Тартар з яловичини', desc:'Рубана вирізка яловичини, жовток, каперси, гірчиця, цибуля шалот / 150 г', price:'285', weight:'150 г', tag:'Шеф рекомендує', featured:false},
  {id:6, cat:'starters', name:'Хумус із запеченим перцем', desc:'Ніжний хумус з нутового пюре, запечений болгарський перець, коріандр, піта', price:'155', weight:'200 г', tag:'', featured:false},

  /* ── ГАРЯЧІ ЗАКУСКИ ── */
  {id:7, cat:'hot', name:'Крем-суп із білих грибів', desc:'Оксамитовий суп з лісових грибів, трюфельна олія, підсмажені кростіні / 300 мл', price:'175', weight:'300 мл', tag:'', featured:true},
  {id:8, cat:'hot', name:'Смажений камамбер', desc:'Панірований камамбер у хрусткій скоринці, журавлинний соус, горіхи, мед', price:'215', weight:'180 г', tag:'Популярне', featured:false},
  {id:9, cat:'hot', name:'Кальмари темпура', desc:'Хрусткі кільця кальмара у клярі темпура, соус айолі, лимон', price:'235', weight:'200 г', tag:'', featured:false},
  {id:10, cat:'hot', name:'Равіолі з бичачим хвостом', desc:'Домашні равіолі з томленим бичачим хвостом, помідори пелаті, травяна олія', price:'255', weight:'220 г', tag:'Шеф рекомендує', featured:false},

  /* ── ОСНОВНІ СТРАВИ ── */
  {id:11, cat:'mains', name:'Рібай Стейк', desc:'Класичний рібай з яловичини на кістці, травяне масло, запечені овочі, соус із червоного вина / 300 г', price:'595', weight:'300 г', tag:'Хіт', featured:true},
  {id:12, cat:'mains', name:'Конфі качиної ніжки', desc:'Ніжка качки, томлена у власному жирі, пюре з кореневої петрушки, соус із вишні', price:'425', weight:'280 г', tag:'', featured:true},
  {id:13, cat:'mains', name:'Лосось на грилі', desc:'Філе атлантичного лосося, соус беарнез, спаржа, картопляне пюре з кропом', price:'385', weight:'220 г', tag:'', featured:false},
  {id:14, cat:'mains', name:'Паста Карбонара', desc:'Свіжа тальятелле, гуанчале, яєчний жовток, пекоріно романо, чорний перець', price:'275', weight:'300 г', tag:'', featured:false},
  {id:15, cat:'mains', name:'Телятина Мілянезе', desc:'Шницель з телятини, соус з шавлією та масло, мікс-салат, дольки лимона / 250 г', price:'365', weight:'250 г', tag:'', featured:false},
  {id:16, cat:'mains', name:'Дорадо на вугіллі', desc:'Ціла дорадо, запечена на вугіллі з лимонною травою, соус з каперсів / 400 г', price:'445', weight:'400 г', tag:'Шеф рекомендує', featured:false},

  /* ── ПІЦА ── */
  {id:17, cat:'pizza', name:'Піца Цезаре', desc:'Томатний соус, моцарела, куряче філе гриль, салат романо, соус Цезаре, пармезан', price:'295', weight:'380 г', tag:'Хіт', featured:true},
  {id:18, cat:'pizza', name:'Піца Сицилійська', desc:'Томати Сан Марцано, фіор ді латте, оливи, каперси, анчоуси, орегано', price:'265', weight:'360 г', tag:'', featured:true},
  {id:19, cat:'pizza', name:'Трюфельна Бьянка', desc:'Основа без томату, моцарела, прошутто крудо, трюфельна олія, рукола, пармезан', price:'345', weight:'340 г', tag:'Преміум', featured:false},
  {id:20, cat:'pizza', name:'Чотири Сири', desc:'Моцарела, горгонзола, таледжо, пармезан, мед, волоські горіхи', price:'315', weight:'350 г', tag:'', featured:false},
  {id:21, cat:'pizza', name:'Дияволо', desc:'Гостра салямі, чорізо, перець чилі, моцарела, томатний соус, базилік', price:'285', weight:'360 г', tag:'Гостро', featured:false},
  {id:22, cat:'pizza', name:'Маргарита з буратою', desc:'Томати Сан Марцано, буrata, свіжий базилік, оливкова олія extra virgin', price:'255', weight:'340 г', tag:'', featured:false},

  /* ── ВИНА ── */
  {id:23, cat:'wine', name:'Каберне Совіньон (Україна)', desc:'Місцеве витримане вино, насичене, нотки темної вишні та дуба. Вино від подільських виноробів', price:'185', weight:'150 мл', tag:'Місцеве', featured:true},
  {id:24, cat:'wine', name:'Розе Прованс', desc:'Бліде рожеве вино, суниця та персик, освіжаючий сухий фінал', price:'210', weight:'150 мл', tag:'', featured:true},
  {id:25, cat:'wine', name:'Піно Гріджіо (Іт.)', desc:'Північна Італія, легке та ароматне, цитрусова цедра, мінеральний фінал', price:'195', weight:'150 мл', tag:'', featured:false},
  {id:26, cat:'wine', name:'Шардоне (Франція)', desc:'Бургундський стиль, повнотіле, ванільні та вершкові нотки, довгий фінал', price:'225', weight:'150 мл', tag:'', featured:false},
  {id:27, cat:'wine', name:'Berry Wine Хаус', desc:'Наш фірмовий бленд — запитайте сомельє про сьогоднішній вибір', price:'165', weight:'150 мл', tag:'Хаус', featured:true},
  {id:28, cat:'wine', name:'Просекко (Іт.)', desc:'Ігристе, сухе, яблуко та груша, ніжні бульбашки — ідеально для початку вечора', price:'175', weight:'150 мл', tag:'', featured:false},

  /* ── ДЕСЕРТИ ── */
  {id:29, cat:'desserts', name:'Тірамісу', desc:'Класичний рецепт: Савоярді, маскарпоне, кава еспресо, какао / 180 г', price:'165', weight:'180 г', tag:'Хіт', featured:true},
  {id:30, cat:'desserts', name:'Шоколадний фондан', desc:'Теплий бісквіт з рідким шоколадним центром, ванільне морозиво, малиновий кулі', price:'195', weight:'200 г', tag:'', featured:true},
  {id:31, cat:'desserts', name:'Панакота з ягодами', desc:'Ванільний крем панакота, компот зі свіжих ягід, мята, мигдальний тюль / 180 г', price:'155', weight:'180 г', tag:'', featured:false},
  {id:32, cat:'desserts', name:'Чізкейк', desc:'Ніжний Нью-Йорк чізкейк, соус з маракуї, ягоди', price:'175', weight:'160 г', tag:'', featured:false},
];

function getMenuData(){
  try{
    const saved = localStorage.getItem('bw_menu_data');
    return saved ? JSON.parse(saved) : DEFAULT_MENU;
  }catch{return DEFAULT_MENU}
}
function saveMenuData(data){
  localStorage.setItem('bw_menu_data', JSON.stringify(data));
}
// expose for menu.html
window.BW = {getMenuData, saveMenuData, DEFAULT_MENU};

/* ─── PAGE LOADER ────────────────────────── */
window.addEventListener('load', ()=>{
  const loader = document.getElementById('loader');
  if(!loader) return;
  setTimeout(()=>{ loader.classList.add('out'); },700);
});

/* ─── CUSTOM CURSOR ──────────────────────── */
(function(){
  const cur = document.getElementById('cur');
  const curf = document.getElementById('cur-f');
  if(!cur||!curf) return;
  let mx=0,my=0,fx=0,fy=0;
  window.addEventListener('mousemove', e=>{
    mx=e.clientX; my=e.clientY;
    cur.style.left=mx+'px'; cur.style.top=my+'px';
  });
  (function loop(){
    fx += (mx-fx)*.12; fy += (my-fy)*.12;
    curf.style.left=fx+'px'; curf.style.top=fy+'px';
    requestAnimationFrame(loop);
  })();
})();

/* ─── NAVBAR SCROLL ──────────────────────── */
(function(){
  const nav = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-links a');
  if(!nav) return;
  const sections = [...document.querySelectorAll('section[id]')];
  function update(){
    nav.classList.toggle('scrolled', window.scrollY>60);
    const mid = window.scrollY + window.innerHeight/2;
    let active = '';
    sections.forEach(s=>{
      if(s.offsetTop <= mid) active = s.id;
    });
    links.forEach(a=>{
      a.classList.toggle('active', a.dataset.section===active);
    });
    const bt = document.getElementById('backTop');
    if(bt) bt.classList.toggle('show', window.scrollY>500);
  }
  window.addEventListener('scroll', update, {passive:true});
  update();
})();

/* ─── MOBILE MENU ────────────────────────── */
(function(){
  const btn = document.getElementById('burgerBtn');
  const menu = document.getElementById('mobMenu');
  const close = document.getElementById('mobClose');
  if(!btn||!menu) return;
  function open(){menu.classList.add('open');btn.classList.add('open');document.body.style.overflow='hidden'}
  function shut(){menu.classList.remove('open');btn.classList.remove('open');document.body.style.overflow=''}
  btn.addEventListener('click', open);
  if(close) close.addEventListener('click', shut);
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click', shut));
})();

/* ─── HERO BG LOAD ───────────────────────── */
(function(){
  const hero = document.getElementById('hero');
  if(!hero) return;
  const img = new Image();
  img.src = hero.querySelector('.hero-bg').style.backgroundImage
    .replace(/url\(['"]?/,'').replace(/['"]?\)/,'');
  img.onload = ()=> hero.classList.add('loaded');
  // also add loaded after short delay regardless
  setTimeout(()=>hero.classList.add('loaded'),800);
})();

/* ─── HERO PARALLAX ──────────────────────── */
(function(){
  const hero = document.getElementById('hero');
  const bg = document.getElementById('heroBg');
  if(!hero||!bg) return;
  window.addEventListener('scroll',()=>{
    if(window.scrollY > window.innerHeight) return;
    bg.style.transform = `scale(1) translateY(${window.scrollY*.3}px)`;
  },{passive:true});
})();

/* ─── REVEAL ON SCROLL ───────────────────── */
(function(){
  const els = document.querySelectorAll('.reveal');
  if(!els.length) return;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        const delay = parseInt(e.target.dataset.delay||0);
        setTimeout(()=> e.target.classList.add('vis'), delay);
        io.unobserve(e.target);
      }
    });
  },{threshold:.08});
  els.forEach(el=> io.observe(el));
})();

/* ─── COUNTER ANIMATION ──────────────────── */
(function(){
  const nums = document.querySelectorAll('.stat-n[data-target]');
  if(!nums.length) return;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.target);
      const isFloat = target%1!==0;
      const dur = 1800;
      const start = performance.now();
      function step(now){
        const p = Math.min((now-start)/dur,1);
        const ease = 1-Math.pow(1-p,4);
        const val = target*ease;
        el.textContent = isFloat ? val.toFixed(1) : Math.round(val);
        if(p<1) requestAnimationFrame(step);
        else el.textContent = isFloat ? target.toFixed(1) : target;
      }
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  },{threshold:.5});
  nums.forEach(n=>io.observe(n));
})();

/* ─── GALLERY LIGHTBOX ───────────────────── */
(function(){
  const lb = document.getElementById('lb');
  if(!lb) return;
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  const close = document.getElementById('lbClose');
  const prev = document.getElementById('lbPrev');
  const next = document.getElementById('lbNext');

  let items = [];
  let current = 0;

  function buildItems(){
    items = [...document.querySelectorAll('.g-item')].map(el=>{
      const img = el.querySelector('img');
      const label = el.dataset.label||'';
      return {src: img ? img.src : '', label};
    }).filter(i=>i.src);
  }

  function show(i){
    if(!items.length) return;
    current = (i+items.length)%items.length;
    lbImg.src = items[current].src;
    if(lbCap) lbCap.textContent = items[current].label;
    lb.classList.add('open');
    document.body.style.overflow='hidden';
  }
  function hide(){ lb.classList.remove('open'); document.body.style.overflow=''; }

  document.querySelectorAll('.g-item').forEach((el,i)=>{
    el.addEventListener('click',()=>{ buildItems(); show(i); });
  });
  if(close) close.addEventListener('click', hide);
  lb.addEventListener('click', e=>{ if(e.target===lb) hide(); });
  if(prev) prev.addEventListener('click',()=> show(current-1));
  if(next) next.addEventListener('click',()=> show(current+1));
  document.addEventListener('keydown', e=>{
    if(!lb.classList.contains('open')) return;
    if(e.key==='Escape') hide();
    if(e.key==='ArrowLeft') show(current-1);
    if(e.key==='ArrowRight') show(current+1);
  });
})();

/* ─── FEATURED MENU TABS ─────────────────── */
(function(){
  const grid = document.getElementById('featGrid');
  const tabs = document.querySelectorAll('.ftab');
  if(!grid||!tabs.length) return;

  const CAT_UA = {
    starters:'Холодні закуски', hot:'Гарячі закуски',
    mains:'Основні страви', pizza:'Піца', wine:'Вина', desserts:'Десерти'
  };

  function render(cat){
    const data = getMenuData();
    const filtered = cat==='all'
      ? data.filter(d=>d.featured).slice(0,9)
      : data.filter(d=>d.cat===cat).slice(0,9);

    if(!filtered.length){
      grid.innerHTML='<p style="text-align:center;color:var(--muted);padding:3rem;grid-column:1/-1">Страви не знайдено</p>';
      return;
    }
    grid.innerHTML = filtered.map((d,i)=>`
      <div class="fc reveal vis" data-num="${String(i+1).padStart(2,'0')}" style="transition-delay:${i*50}ms">
        <div class="fc-cat">${CAT_UA[d.cat]||d.cat}</div>
        <div class="fc-name">${d.name}</div>
        <div class="fc-desc">${d.desc}</div>
        <div class="fc-footer">
          <div class="fc-price">₴ ${d.price}</div>
          ${d.tag?`<div class="fc-badge">${d.tag}</div>`:''}
        </div>
      </div>
    `).join('');
  }

  tabs.forEach(tab=>{
    tab.addEventListener('click',()=>{
      tabs.forEach(t=>t.classList.remove('active'));
      tab.classList.add('active');
      grid.style.opacity='0';
      setTimeout(()=>{
        render(tab.dataset.cat);
        grid.style.opacity='1';
      },200);
    });
  });
  grid.style.transition='opacity .3s';
  render('all');
})();

/* ─── BACK TO TOP ────────────────────────── */
(function(){
  const btn = document.getElementById('backTop');
  if(!btn) return;
  btn.addEventListener('click',()=> window.scrollTo({top:0,behavior:'smooth'}));
})();

/* ─── PARTICLES (hero canvas) ────────────── */
(function(){
  const canvas = document.getElementById('heroCanvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let W,H,pts=[];
  function resize(){ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);
  function randomPt(){
    return { x:Math.random()*W, y:Math.random()*H,
      vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3,
      r:Math.random()*1.2+.3, a:Math.random() };
  }
  for(let i=0;i<55;i++) pts.push(randomPt());
  function draw(){
    ctx.clearRect(0,0,W,H);
    pts.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>W) p.vx*=-1;
      if(p.y<0||p.y>H) p.vy*=-1;
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(201,168,76,${p.a*.25})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();