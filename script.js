(()=>{
const CFG={phone:"0548468959",intl:"966548468959",phone2:"0570042310",intl2:"966570042310",fb:"https://www.facebook.com/share/17UzqgSwiu/"};
const seq=(n,p,s)=>Array.from({length:n},(_,i)=>p+(i+1)+s);
const IMGS = Array.from({length: 24}, (_, i) =>
  `images/photo_58146362388609158${40 + i}_y.jpg`
);
const ALT=['تسليك مجاري في حائل','أعمال سباكة في حائل','تمديدات كهرباء في حائل','تركيب أدوات صحية في حائل','تشطيبات وترميمات في حائل','أعمال صرف صحي في حائل'];
const SHOW=12,STEP=12;
const QS={
pl:{t:'سباكة',i:'drop',l:['تسرب مياه','تركيب خلاط أو أدوات صحية','تأسيس سباكة','سخان لا يسخن','ضعف ضغط المياه']},
dr:{t:'مجاري وصرف',i:'waves',l:['انسداد مجاري','بلاعة مسدودة','رائحة مجاري','تنظيف منهل','طفح في الحمام']},
el:{t:'كهرباء',i:'bolt',l:['انقطاع الكهرباء','ماس كهربائي','تركيب إنارة وثريات','القاطع يفصل','تأسيس كهرباء']},
fn:{t:'تشطيبات',i:'brick',l:['دهانات','بلاط وسيراميك','جبس بورد','لياسة','ترميم وتشطيب']}
};
const $=(s,e=document)=>e.querySelector(s);
const $$=(s,e=document)=>[...e.querySelectorAll(s)];
const P={
drop:'<path d="M12 2.7s6 6.3 6 10.8a6 6 0 01-12 0c0-4.5 6-10.8 6-10.8z"/>',
bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
wrench:'<path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>',
pipe:'<path d="M3 8h9a4 4 0 014 4v9M3 12h5M16 21h5M3 5v10"/>',
toilet:'<path d="M6 4h12v5H6z"/><path d="M5 9h14c0 5-2 7-5 8v3h-4v-3c-3-1-5-3-5-8z"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
flame:'<path d="M12 2c1 4 5 6 5 11a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z"/>',
gauge:'<circle cx="12" cy="12" r="9"/><path d="M12 12l4-4M7 16h.01M12 6v1"/>',
waves:'<path d="M3 8c3-3 6 3 9 0s6 3 9 0M3 14c3-3 6 3 9 0s6 3 9 0M3 20c3-3 6 3 9 0s6 3 9 0"/>',
spiral:'<path d="M12 12a2 2 0 112 2 4 4 0 11-6-3 6 6 0 119 5"/>',
grate:'<path d="M4 4h16v16H4z"/><path d="M4 9h16M4 14h16M9 4v16M15 4v16"/>',
manhole:'<circle cx="12" cy="12" r="9"/><path d="M5 12h14M12 5v14M7.5 7.5l9 9M16.5 7.5l-9 9"/>',
sewer:'<path d="M12 3s5 5.4 5 9a5 5 0 01-10 0c0-3.6 5-9 5-9z"/><path d="M12 18v4M9 20l3 3 3-3"/>',
wind:'<path d="M3 8h10a3 3 0 10-3-3M3 12h14a3 3 0 11-3 3M3 16h7"/>',
cycle:'<path d="M21 12a9 9 0 11-3-6.7"/><path d="M21 4v5h-5"/>',
bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z"/>',
plug:'<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 01-12 0zM12 17v5"/>',
panel:'<path d="M5 3h14v18H5z"/><path d="M9 7h6M9 11h2M13 11h2M9 15h2M13 15h2"/>',
outlet:'<path d="M5 4h14v16H5z"/><path d="M9 9v3M15 9v3M10 16h4"/>',
tiles:'<path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/>',
trowel:'<path d="M4 20l9-9M12 6l6 6-4 4-6-6z"/>',
roller:'<path d="M5 4h12v5H5z"/><path d="M17 6h3v6H11v3M10 15h2v6h-2z"/>',
ceiling:'<path d="M3 5h18v4H3z"/><path d="M6 9v3M12 9v3M18 9v3M3 15h18M3 19h18"/>',
brick:'<path d="M3 5h18v14H3z"/><path d="M3 10h18M3 15h18M9 5v5M15 10v5M9 15v4"/>',
hammer:'<path d="M14 4l6 6-3 3-6-6z"/><path d="M13 11L4 20M4 20l2 1"/>',
home:'<path d="M3 11l9-8 9 8v9H3z"/><path d="M9 20v-6h6v6"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
chat:'<path d="M21 12a8 8 0 01-11.6 7.1L3 21l1.9-5.4A8 8 0 1121 12z"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1"/>',
tool:'<path d="M4 20l7-7M13 5a4 4 0 005 5l-4 4-5-5z"/><path d="M14 4l6 6"/>',
snow:'<path d="M12 2v20M4 7l16 10M4 17L20 7"/>',
grid:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>'
};
const ic=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(P[n]||'')+'</svg>';
const tel='tel:+'+CFG.intl;
const tel2='tel:+'+CFG.intl2;
const wa='https://wa.me/'+CFG.intl;
const items=[['home','الرئيسية'],['services','خدماتنا'],['works','أعمالنا'],['about','من نحن'],['areas','مناطقنا'],['reviews','آراء العملاء'],['faq','أسئلة شائعة'],['contact','تواصل معنا']];
const svc=['تأسيس سباكة','تمديد وإصلاح مواسير المياه','الأدوات الصحية','كشف وإصلاح تسربات المياه','سخانات المياه','خزانات المياه والمضخات','تسليك مجاري','تسليك البلاعات','المناهل وغرف التفتيش','الصرف الصحي','طفح المجاري والروائح','ماكينة السيرنج','تأسيس كهرباء','الإنارة والثريات','إصلاح الأعطال الكهربائية','لوحات التوزيع والقواطع','الأفياش والمفاتيح والمخارج','بلاط وسيراميك','اللياسة','الدهانات','جبس بورد وأسقف','بناء عظم','تكسير وإزالة','ترميمات وتشطيبات متكاملة'];

const sprite=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="q1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#222c48"/><stop offset="1" stop-color="#0e1424"/></linearGradient><linearGradient id="q2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22c3ee"/><stop offset="1" stop-color="#0a8fc4"/></linearGradient></defs>
<symbol id="lg" viewBox="0 0 48 48"><rect width="48" height="48" rx="13" fill="url(#q1)"/><path d="M24 6a11 11 0 00-6.5 19.9c1 .8 1.5 1.8 1.5 3.1v1h10v-1c0-1.3.5-2.3 1.5-3.1A11 11 0 0024 6z" fill="none" stroke="#ffd21f" stroke-width="2.6" stroke-linejoin="round"/><path d="M24 13s4.4 4.6 4.4 8a4.4 4.4 0 01-8.8 0c0-3.4 4.4-8 4.4-8z" fill="url(#q2)"/><path d="M19.5 35h9M21 39.5h6" stroke="#ffd21f" stroke-width="2.6" stroke-linecap="round"/></symbol>
<symbol id="ph" viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z"/></symbol>
<symbol id="wa" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></symbol></svg>`;
const header=`<header id="hd"><div class="tb"><span class="t1"><i data-ic="bolt"></i>خدمة سريعة للأعطال في حائل</span><a href="${tel}"><i data-ic="bolt"></i>${CFG.phone}</a></div><div class="hd-in">
<a class="brand" href="#home" aria-label="فكرة الإبداع للسباكة والكهرباء"><span class="logo"><svg viewBox="0 0 48 48"><use href="#lg"/></svg></span><span class="bt"><b>فكرة الإبداع</b><small>سباكة وكهرباء • حائل</small></span></a>
<nav class="nav" id="nav" aria-label="القائمة الرئيسية">${items.map((i,k)=>`<a href="#${i[0]}"${k===0?' class="on"':''}>${i[1]}</a>`).join('')}</nav>
<a class="callbtn" href="${tel}" aria-label="اتصال"><svg viewBox="0 0 24 24"><use href="#ph"/></svg><span>${CFG.phone}</span></a>
<button class="burger" id="bg" aria-label="القائمة" aria-expanded="false"><span></span><span></span><span></span></button>
</div></header><div class="ov" id="ov"></div>`;
const footer=`<footer><div class="wrap">
<div class="ft-grid">
<div><div class="brand"><span class="logo"><svg viewBox="0 0 48 48"><use href="#lg"/></svg></span><span class="bt"><b>فكرة الإبداع</b><small>سباكة وكهرباء • حائل</small></span></div><p class="fd">فني كهرباء وسباكة بحائل: نقدم خدمات السباكة والكهرباء وتسليك المجاري والبلاعات والصرف الصحي والمناهل وكشف التسربات، إلى جانب البلاط واللياسة والدهانات والجبس بورد والترميمات والتشطيبات بإتقان وسرعة وتعامل راقٍ.</p></div>
<div><h4>روابط سريعة</h4><ul>${items.map(i=>`<li><a href="#${i[0]}">${i[1]}</a></li>`).join('')}</ul></div>
<div><h4>خدماتنا</h4><ul>${svc.slice(0,12).map(s=>`<li><a href="#services">${s}</a></li>`).join('')}<li><a href="#services">وأكثر من 12 خدمة أخرى</a></li></ul></div>
<div><h4>بيانات التواصل</h4><ul><li><a class="ltr" href="${tel}">${CFG.phone}</a></li><li><a class="ltr" href="${tel2}">${CFG.phone2}</a></li><li><a href="${wa}" target="_blank" rel="noopener">واتساب</a></li><li>حائل – المملكة العربية السعودية</li></ul></div>
</div>
<p class="seo">فني كهرباء وسباكة بحائل • سباك حائل • كهربائي حائل • تسليك مجاري حائل • تسليك بلاعات حائل • تنظيف مناهل • صرف صحي حائل • كشف تسربات المياه • تركيب سخانات • تأسيس سباكة وكهرباء • إصلاح أعطال الكهرباء • بلاط ولياسة ودهانات وجبس بورد • ترميمات وتشطيبات حائل</p>
<div class="cp"><p>جميع الحقوق محفوظة © 2026 فكرة الإبداع للسباكة والكهرباء</p><p>تصميم وبرمجة <a href="${CFG.fb}" target="_blank" rel="noopener">GMTWeb</a></p></div>
</div></footer>
<div class="fl2"><a class="fb wa" href="${wa}" target="_blank" rel="noopener" aria-label="واتساب"><svg viewBox="0 0 24 24"><use href="#wa"/></svg></a><a class="fb cl" href="${tel}" aria-label="اتصال"><svg viewBox="0 0 24 24"><use href="#ph"/></svg></a></div>`;
document.body.insertAdjacentHTML('afterbegin',sprite+header);
document.body.insertAdjacentHTML('beforeend',footer);

const qst=$('#qst'),qsl=$('#qsl');
if(qst&&qsl){
const keys=Object.keys(QS);
const showQ=k=>{
$$('button',qst).forEach(b=>b.classList.toggle('on',b.dataset.k===k));
qsl.innerHTML=QS[k].l.map((t,i)=>`<a style="animation-delay:${i*0.06}s" href="${wa}?text=${encodeURIComponent('السلام عليكم، أحتاج في حائل: '+t)}" target="_blank" rel="noopener">${t}</a>`).join('');
};
qst.innerHTML=keys.map(k=>`<button type="button" data-k="${k}"><i data-ic="${QS[k].i}"></i>${QS[k].t}</button>`).join('');
$$('button',qst).forEach(b=>b.addEventListener('click',()=>showQ(b.dataset.k)));
showQ('pl');
}

const flt=$('#flt'),svg=$('#svg');
if(flt&&svg){
$$('button',flt).forEach(b=>{
b.addEventListener('click',()=>{
$$('button',flt).forEach(x=>x.classList.toggle('on',x===b));
const f=b.dataset.f;
$$('.sv',svg).forEach(c=>{
c.classList.remove('rev','in','pop');
const show=f==='all'||c.dataset.c===f;
c.classList.toggle('hid',!show);
if(show){
void c.offsetWidth;
c.classList.add('pop');
}
});
});
});
}

const mg=$('#mg');
if(mg){
mg.innerHTML=IMGS.map((src,i)=>{
const vis=i<SHOW;
return `<button class="mi gi${vis?' rev':' hid'}"${vis?` data-a="zoom" data-d="${i%3}"`:''} aria-label="عرض الصورة"><img src="${encodeURI(src)}" alt="${ALT[i%ALT.length]}" loading="lazy"></button>`;
}).join('');
const more=$('#mgm');
const left=()=>$$('.mi.hid',mg);
const sync=()=>{if(!left().length)more.parentElement.style.display='none'};
more.addEventListener('click',()=>{
left().slice(0,STEP).forEach((el,k)=>{
el.classList.remove('hid');
el.classList.add('pop');
el.style.animationDelay=(k*0.05)+'s';
});
sync();
});
sync();
}

$$('.req').forEach(a=>{
a.href=wa+'?text='+encodeURIComponent('السلام عليكم، أريد الاستفسار عن خدمة '+a.dataset.s+' في حائل');
a.target='_blank';
a.rel='noopener';
});

$$('[data-ic]').forEach(e=>{e.innerHTML=ic(e.dataset.ic)});

const acp=$$('.acp');
const act=p=>acp.forEach(x=>x.classList.toggle('on',x===p));
acp.forEach(p=>{
p.addEventListener('mouseenter',()=>{if(innerWidth>1000)act(p)});
p.addEventListener('click',()=>act(p));
});

const hd=$('#hd'),nav=$('#nav'),bg=$('#bg'),ov=$('#ov'),pg=$('#pg');
const links=$$('#nav a');
links.forEach((a,i)=>a.style.setProperty('--i',i));
const setMenu=o=>{
nav.classList.toggle('open',o);
ov.classList.toggle('show',o);
bg.classList.toggle('x',o);
bg.setAttribute('aria-expanded',String(o));
document.body.classList.toggle('lock',o);
};
bg.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
ov.addEventListener('click',()=>setMenu(false));
links.forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
addEventListener('resize',()=>{if(innerWidth>1180)setMenu(false)});
const onScroll=()=>{
hd.classList.toggle('sc',scrollY>20);
const m=document.documentElement.scrollHeight-innerHeight;
pg.style.transform='scaleX('+(m>0?Math.min(scrollY/m,1):0)+')';
};
onScroll();
addEventListener('scroll',onScroll,{passive:true});

const spy=new IntersectionObserver(es=>{
es.forEach(en=>{
if(en.isIntersecting){
const key=en.target.dataset.nav||en.target.id;
links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+key));
}
});
},{rootMargin:'-45% 0px -50% 0px'});
$$('main section').forEach(s=>spy.observe(s));

const rv=new IntersectionObserver(es=>{
es.forEach(en=>{
if(en.isIntersecting){
const t=en.target;
t.classList.add('in');
rv.unobserve(t);
setTimeout(()=>t.classList.remove('rev','in'),1900);
}
});
},{threshold:.1});
$$('.rev').forEach(el=>rv.observe(el));

$$('.fq-i button').forEach(b=>{
b.addEventListener('click',()=>{
const it=b.parentElement,p=b.nextElementSibling,open=it.classList.contains('open');
$$('.fq-i.open').forEach(o=>{
o.classList.remove('open');
o.lastElementChild.style.maxHeight=null;
o.firstElementChild.setAttribute('aria-expanded','false');
});
if(!open){
it.classList.add('open');
p.style.maxHeight=p.scrollHeight+'px';
b.setAttribute('aria-expanded','true');
}
});
});

const gi=$$('.gi');
if(gi.length){
const lb=document.createElement('div');
lb.className='lb';
lb.innerHTML='<button class="lc" aria-label="إغلاق">×</button><button class="ln" aria-label="التالي">‹</button><button class="lp" aria-label="السابق">›</button><img alt="">';
document.body.appendChild(lb);
let cur=0;
const show=i=>{
cur=(i+gi.length)%gi.length;
$('img',lb).src=gi[cur].querySelector('img').src;
lb.classList.add('show');
document.body.classList.add('lock');
};
const hide=()=>{
lb.classList.remove('show');
document.body.classList.remove('lock');
};
gi.forEach((g,i)=>g.addEventListener('click',()=>show(i)));
$('.lc',lb).addEventListener('click',hide);
$('.ln',lb).addEventListener('click',()=>show(cur+1));
$('.lp',lb).addEventListener('click',()=>show(cur-1));
lb.addEventListener('click',e=>{if(e.target===lb)hide()});
addEventListener('keydown',e=>{
if(!lb.classList.contains('show'))return;
if(e.key==='Escape')hide();
if(e.key==='ArrowLeft')show(cur+1);
if(e.key==='ArrowRight')show(cur-1);
});
}
})();