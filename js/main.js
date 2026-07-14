/* ===== LIBRERIA GALLERIA DEMETRA · main.js ===== */
(function(){
  'use strict';

  /* ---------- INTRO ---------- */
  var intro=document.getElementById('intro'),skip=document.getElementById('intro-skip');
  function closeIntro(){if(intro){intro.classList.add('done');}try{sessionStorage.setItem('dm_seen','1');}catch(e){}}
  var seen=false;try{seen=sessionStorage.getItem('dm_seen')==='1';}catch(e){}
  if(seen&&intro){intro.parentNode.removeChild(intro);}
  else if(intro){setTimeout(closeIntro,2100);if(skip)skip.addEventListener('click',closeIntro);}

  /* ---------- HEADER SCROLL ---------- */
  var header=document.getElementById('site-header');
  function onScroll(){if(header)header.classList.toggle('scrolled',window.scrollY>12);}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  /* ---------- BURGER / NAV ---------- */
  var burger=document.getElementById('burger'),nav=document.querySelector('.nav');
  if(burger&&nav){
    burger.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      burger.setAttribute('aria-expanded',open?'true':'false');
    });
    nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');});});
  }

  /* ---------- ORARI DINAMICI ---------- */
  // getDay() 0=Dom..6=Sab. Lun–Ven 09:30–16:30 continuato · Sab e Dom chiuso.
  var W=[[9.5,16.5]];
  var TABLE={0:[],1:W,2:W,3:W,4:W,5:W,6:[]};
  var DAYS_IT=['dom','lun','mar','mer','gio','ven','sab'];
  var DAYS_EN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  function fmt(h){h=h%24;var H=Math.floor(h),M=Math.round((h-H)*60);return H+':'+(M<10?'0'+M:''+M);}
  function nowRome(){var s=new Date().toLocaleString('en-US',{timeZone:'Europe/Rome'});return new Date(s);}
  function computeLive(){
    var d=nowRome(),day=d.getDay(),hour=d.getHours()+d.getMinutes()/60;
    var wins=TABLE[day]||[],openNow=false,closeAt=null;
    for(var i=0;i<wins.length;i++){if(hour>=wins[i][0]&&hour<wins[i][1]){openNow=true;closeAt=wins[i][1];break;}}
    var nextOpen=null,nextDay=null;
    if(!openNow){
      for(var j=0;j<wins.length;j++){if(wins[j][0]>hour){nextOpen=wins[j][0];nextDay=day;break;}}
      if(nextOpen===null){for(var k=1;k<=7;k++){var dd=(day+k)%7,w2=TABLE[dd];if(w2&&w2.length){nextOpen=w2[0][0];nextDay=dd;break;}}}
    }
    return {openNow:openNow,closeAt:closeAt,nextOpen:nextOpen,nextDay:nextDay,day:day};
  }
  function renderLive(){
    var dot=document.getElementById('live-dot'),txt=document.getElementById('live-text');
    if(!dot||!txt)return;
    var L=computeLive(),en=document.documentElement.lang==='en',DAYS=en?DAYS_EN:DAYS_IT;
    dot.className='';
    if(L.openNow){
      dot.classList.add('open');
      txt.textContent=en?('Open now · until '+fmt(L.closeAt)):('Aperto ora · fino alle '+fmt(L.closeAt));
    }else{
      dot.classList.add('closed');
      if(L.nextOpen!==null){
        var sameDay=L.nextDay===L.day;
        var dl=DAYS[L.nextDay];
        if(en)txt.textContent='Closed · opens '+(sameDay?'':dl+' ')+fmt(L.nextOpen);
        else txt.textContent='Chiuso · apre '+(sameDay?'':dl+' ')+fmt(L.nextOpen);
      }else{txt.textContent=en?'Closed':'Chiuso';}
    }
  }

  /* ---------- I18N ---------- */
  var EN={
    'intro.skip':'Enter →',
    'brand.sub':'Bookshop · Gallery · Brera',
    'nav.storia':'The bookshop','nav.secoli':'Seven centuries','nav.collezioni':'The collections','nav.dove':'Find us',
    'cta.book':'Contact',
    'hero.eyebrow':'Via Fiori Oscuri · Brera · Milan',
    'hero.tag':'Seven centuries of books, in the shadow of Brera',
    'hero.sub':'A place devoted to the <b>antiquarian book</b> and the <b>artist’s book</b>. Rare volumes and incunabula beside today’s small typographic pearls, printed <em>exactly as they were in the 1400s</em>. In the heart of Brera, steps from the Pinacoteca.',
    'hero.cta1':'Browse seven centuries','hero.cta2':'Contact us',
    'hero.live':'Checking hours…','hero.f2':'★ 5.0 · A.L.A.I. member',
    'storia.kicker':'The bookshop',
    'storia.h2':'An antiquarian,<br>and his gallery.',
    'storia.p1':'Demetra was born from the passion of the antiquarian <b>Andrea Oioli</b>: a space devoted to the <b>antiquarian book and the artist’s book</b>, where rare volumes live alongside contemporary printing proofs.',
    'storia.p2':'It is a bookshop and a <b>gallery</b> at once: you come for a title and stay to look — «<em>walking in is a spectacle, it’s hard to leave</em>», a customer writes. A member of <b>A.L.A.I.</b>, the Italian Antiquarian Booksellers’ Association.',
    'storia.s1':'centuries of books','storia.s2':'on Google','storia.s3':'Italian antiquarian booksellers',
    'secoli.kicker':'Seven centuries','secoli.h2':'From the 1400s to today',
    'secoli.sub':'Seven centuries of the history of the book, under one roof. Here is the thread that binds them.',
    'tl.1t':'The incunabula','tl.1p':'The first printed books, when the printed word was still a marvel. The 15th century of Gutenberg and his heirs.',
    'tl.2t':'The old &amp; the rare','tl.2p':'16th- to 18th-century editions, fine and rare: the great antiquarian books, often illustrated with engravings and plates.',
    'tl.3t':'The modern illustrated','tl.3p':'From the 1800s to the 1900s: modern illustrated books, author’s series, proofs by great artists.',
    'tl.4t':'The artist’s books','tl.4p':'Today: artist’s books and artisanal typography, printed exactly as five centuries ago. The tradition that continues.',
    'coll.kicker':'The collections','coll.h2':'What you’ll find at Demetra',
    'cc.1t':'Antiquarian &amp; rare','cc.1p':'Incunabula, 16th-century editions, rare and fine books, for collectors and the curious.',
    'cc.2t':'Illustrated books','cc.2p':'Old and modern illustrated books: plates, engravings, author’s series to leaf through slowly.',
    'cc.3t':'Artist’s books &amp; type','cc.3p':'The book as artwork: printing proofs, artisanal typography, small author’s editions.',
    'gallery.kicker':'Among the shelves','gallery.h2':'A look inside',
    'rev.kicker':'Voices','rev.h2':'“Walking in is a spectacle”','rev.press':'Revenews · Press',
    'dove.kicker':'Find us','dove.h2':'On Via Fiori Oscuri,<br>in the heart of Brera.',
    'dove.addr':'Address','dove.addr2':'— Brera, by the Pinacoteca','dove.hours':'Hours','dove.hoursv':'Mon–Fri 9:30–16:30 · Saturday and Sunday closed',
    'dove.phone':'Phone','dove.email':'Email','dove.call':'Call the bookshop','dove.route':'Get directions',
    'faq.h2':'Frequently asked questions',
    'faq.q1':'Where is Libreria Galleria Demetra?','faq.a1':'On Via Fiori Oscuri 3, in the heart of Brera, a few steps from the Pinacoteca, in Milan.',
    'faq.q2':'What will I find at Demetra?','faq.a2':'Antiquarian and rare books, incunabula, old and modern illustrated books and artist’s books, as well as a selection of contemporary artisanal typography. Seven centuries of books, from the 1400s to today.',
    'faq.q3':'Do I need an appointment?','faq.a3':'No: you can walk in freely during opening hours. For particular searches or rare pieces, it’s best to call or write in advance.',
    'faq.q4':'When are you open?','faq.a4':'Monday to Friday, 9:30–16:30 continuously. Closed Saturday and Sunday.',
    'foot.sub':'Antiquarian &amp; artist’s books · Brera · Milan',
    'foot.where':'Where','foot.hours':'Hours','foot.hours2':'Mon–Fri 9:30–16:30','foot.hours3':'Sat & Sun closed','foot.contact':'Contact',
    'foot.disclaimer':'Demonstration site. Content and photos gathered from public sources (Google Maps); hours and details are indicative, to be confirmed with the bookshop.',
    'ab.call':'Contact','ab.secoli':'Seven centuries','ab.route':'Directions'
  };
  var IT={};
  function snapshotIT(){document.querySelectorAll('[data-i18n]').forEach(function(el){IT[el.getAttribute('data-i18n')]=el.innerHTML;});}
  function applyLang(lang){
    var dict=lang==='en'?EN:IT;
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var k=el.getAttribute('data-i18n');
      if(dict[k]!==undefined)el.innerHTML=dict[k];
      else if(IT[k]!==undefined)el.innerHTML=IT[k];
    });
    document.documentElement.lang=lang;
    document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-lang')===lang);});
    try{sessionStorage.setItem('dm_lang',lang);}catch(e){}
    renderLive();
  }
  snapshotIT();
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){applyLang(b.getAttribute('data-lang'));});});
  var savedLang='it';try{savedLang=sessionStorage.getItem('dm_lang')||'it';}catch(e){}
  if(savedLang==='en')applyLang('en');else renderLive();

  /* ---------- REVEAL ---------- */
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});
  },{threshold:0.1,rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});

  /* ---------- LIGHTBOX ---------- */
  var lb=document.getElementById('lightbox'),lbImg=document.getElementById('lb-img'),lbClose=document.getElementById('lb-close');
  document.querySelectorAll('.g-item').forEach(function(fig){
    fig.addEventListener('click',function(){
      var full=fig.getAttribute('data-full');if(!full)return;
      lbImg.src=full;var im=fig.querySelector('img');lbImg.alt=im?im.alt:'';
      lb.classList.add('open');lb.setAttribute('aria-hidden','false');
    });
  });
  function closeLb(){lb.classList.remove('open');lb.setAttribute('aria-hidden','true');setTimeout(function(){lbImg.src='';},300);}
  if(lbClose)lbClose.addEventListener('click',closeLb);
  if(lb)lb.addEventListener('click',function(e){if(e.target===lb)closeLb();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&lb.classList.contains('open'))closeLb();});

  /* ---------- LIVE tick ---------- */
  setInterval(renderLive,60000);
})();
