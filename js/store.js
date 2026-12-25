/* Abstract Enterprises Security Systems: equipment store (search, parts list, install links) */
(function(){
var MAP={"brooklyn":{"name":"Brooklyn","cam_build":"/security-camera-pricing-brooklyn","cam_inst":"/security-camera-installation-brooklyn-ny","ic_inst":"/intercom-installation-brooklyn-ny","ac_inst":"/access-control-installation-brooklyn","al_inst":"/alarm-installation-brooklyn","sc_build":"/structured-cabling-pricing-brooklyn","sc_inst":"/structured-cabling-installation-brooklyn"},"manhattan":{"name":"Manhattan","cam_build":"/security-camera-pricing-manhattan","cam_inst":"/security-camera-installation-manhattan-ny","ic_inst":"/intercom-installation-manhattan-ny","ac_inst":"/access-control-installation-manhattan","al_inst":"/alarm-installation-manhattan","sc_build":"/structured-cabling-pricing-manhattan","sc_inst":"/structured-cabling-installation-manhattan"},"queens":{"name":"Queens","cam_build":"/security-camera-pricing-queens","cam_inst":"/security-camera-installation-queens-ny","ic_inst":"/intercom-installation-queens-ny","ac_inst":"/access-control-installation-queens","al_inst":"/alarm-installation-queens","sc_build":"/structured-cabling-pricing-queens","sc_inst":"/structured-cabling-installation-queens"},"bronx":{"name":"Bronx","cam_build":"/security-camera-pricing-bronx","cam_inst":"/security-camera-installation-bronx-ny","ic_inst":"/intercom-installation-bronx-ny","ac_inst":"/access-control-installation-bronx","al_inst":"/alarm-installation-bronx","sc_build":"/structured-cabling-pricing-bronx","sc_inst":"/structured-cabling-installation-bronx"},"staten-island":{"name":"Staten Island","cam_build":"/security-camera-pricing-staten-island","cam_inst":"/security-camera-installation-staten-island-ny","ic_inst":"/intercom-installation-staten-island-ny","ac_inst":"/access-control-installation-staten-island","al_inst":"/alarm-installation-staten-island","sc_build":"/structured-cabling-pricing-staten-island","sc_inst":"/structured-cabling-installation-staten-island"},"nassau-county":{"name":"Nassau County","cam_build":"/security-camera-pricing-nassau-county","cam_inst":"/security-camera-installation-nassau-county-ny","ic_inst":"/intercom-installation-nassau-county-new-york","ac_inst":"/access-control-installation-nassau-county","al_inst":"/alarm-installation-nassau-county","sc_build":"/structured-cabling-pricing-nassau-county","sc_inst":"/structured-cabling-installation-nassau-county"},"suffolk-county":{"name":"Suffolk County","cam_build":"/security-camera-pricing-suffolk-county","cam_inst":"/security-camera-installation-suffolk-county-ny","ic_inst":"/intercom-installation-suffolk-county-new-york","ac_inst":"/access-control-installation-suffolk-county","al_inst":"/alarm-installation-suffolk-county","sc_build":"/structured-cabling-pricing-suffolk-county","sc_inst":"/structured-cabling-installation-suffolk-county"},"westchester-county":{"name":"Westchester County","cam_build":"/security-camera-pricing-westchester-county","cam_inst":"/security-camera-installation-westchester-county-ny","ic_inst":"/intercom-installation-westchester-new-york","ac_inst":"/access-control-installation-westchester-county","al_inst":"/alarm-installation-westchester-county","sc_build":"/structured-cabling-pricing-westchester-county","sc_inst":"/structured-cabling-installation-westchester-county"},"rockland-county":{"name":"Rockland County","cam_build":"/security-camera-pricing-rockland-county","cam_inst":"/security-camera-installation-rockland-county-ny","ic_inst":"/intercom-installation-rockland-county-ny","ac_inst":"/access-control-installation-rockland-county","al_inst":"/alarm-installation-rockland-county","sc_build":"/structured-cabling-pricing-rockland-county","sc_inst":"/structured-cabling-installation-rockland-county"},"orange-county":{"name":"Orange County","cam_build":"/security-camera-pricing-orange-county","cam_inst":"/security-camera-installation-orange-county-ny","ic_inst":"/intercom-installation-orange-county-ny","ac_inst":"/access-control-installation-orange-county","al_inst":"/alarm-installation-orange-county","sc_build":"/structured-cabling-pricing-orange-county","sc_inst":"/structured-cabling-installation-orange-county"},"putnam-county":{"name":"Putnam County","cam_build":"/security-camera-pricing-putnam-county","cam_inst":"/security-camera-installation-putnam-county-ny","ic_inst":"/intercom-installation-putnam-county-ny","ac_inst":"/access-control-installation-putnam-county","al_inst":"/alarm-installation-putnam-county","sc_build":"/structured-cabling-pricing-putnam-county","sc_inst":"/structured-cabling-installation-putnam-county"},"dutchess-county":{"name":"Dutchess County","cam_build":"/security-camera-pricing-dutchess-county","cam_inst":"/security-camera-installation-dutchess-county-ny","ic_inst":"/intercom-installation-dutchess-county-ny","ac_inst":"/access-control-installation-dutchess-county","al_inst":"/alarm-installation-dutchess-county","sc_build":"/structured-cabling-pricing-dutchess-county","sc_inst":"/structured-cabling-installation-dutchess-county"},"ulster-county":{"name":"Ulster County","cam_build":"/security-camera-pricing-ulster-county","cam_inst":"/security-camera-installation-ulster-county-ny","ic_inst":"/intercom-installation-ulster-county-ny","ac_inst":"/access-control-installation-ulster-county","al_inst":"/alarm-installation-ulster-county","sc_build":"/structured-cabling-pricing-ulster-county","sc_inst":"/structured-cabling-installation-ulster-county"}};
var KEY='aessPartsList',AKEY='aessArea';
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function getList(){try{return JSON.parse(ls(KEY)||'[]')}catch(e){return[]}}
function setList(l){ls(KEY,JSON.stringify(l));render()}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function add(it,q){var l=getList(),f=l.find(function(x){return x.sku==it.sku});if(f)f.qty+=q;else l.push({sku:it.sku,title:it.title,slug:it.slug,qty:q});setList(l);toast(it.sku+' added to your list');openDrawer()}
function toast(t){var d=document.createElement('div');d.className='st-toast';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.classList.add('on')},10);setTimeout(function(){d.remove()},2600)}
function render(){
 var l=getList(),n=l.reduce(function(a,x){return a+x.qty},0);
 document.querySelectorAll('.st-count').forEach(function(e){e.textContent=n;e.style.display=n?'':'none'});
 var box=document.getElementById('st-list-items');if(!box)return;
 if(!l.length){box.innerHTML='<p class="st-empty">Your list is empty. Tap "Add to my list" on any product.</p>';return}
 box.innerHTML=l.map(function(x,i){return '<div class="st-li"><a href="/equipment/'+esc(x.slug)+'">'+esc(x.title)+'</a><div class="st-li-r"><button data-q="-1" data-i="'+i+'" type="button" aria-label="Less">−</button><span>'+x.qty+'</span><button data-q="1" data-i="'+i+'" type="button" aria-label="More">+</button><button class="st-rm" data-rm="'+i+'" type="button" aria-label="Remove">✕</button></div></div>'}).join('');
}
function openDrawer(){var d=document.getElementById('st-drawer');if(d){d.classList.add('on');document.body.classList.add('st-lock')}}
function closeDrawer(){var d=document.getElementById('st-drawer');if(d){d.classList.remove('on');document.body.classList.remove('st-lock')}}
document.addEventListener('click',function(e){
 var t=e.target.closest('[data-add]');
 if(t){e.preventDefault();var it=JSON.parse(t.getAttribute('data-add'));var qi=document.getElementById('st-qty');add(it,(t.hasAttribute('data-useqty')&&qi)?Math.max(1,parseInt(qi.value)||1):1);return}
 if(e.target.closest('.st-open-list')){e.preventDefault();openDrawer();return}
 if(e.target.closest('.st-close')||e.target.id=='st-drawer'){closeDrawer();return}
 var q=e.target.closest('[data-q]');if(q){var l=getList(),i=+q.dataset.i;l[i].qty=Math.max(1,l[i].qty+(+q.dataset.q));setList(l);return}
 var r=e.target.closest('[data-rm]');if(r){var l2=getList();l2.splice(+r.dataset.rm,1);setList(l2);return}
});
/* parts-list form */
var f=document.getElementById('st-list-form');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var l=getList();var s=document.getElementById('st-list-status');
 if(!l.length){s.textContent='Add at least one item first.';return}
 var d=Object.fromEntries(new FormData(f));d.message='Parts list:\n'+l.map(function(x){return x.qty+' x '+x.sku+' ('+x.title+')'}).join('\n')+(d.notes?'\n\nNotes: '+d.notes:'');
 var b=f.querySelector('button[type=submit]');b.disabled=true;b.textContent='Sending...';
 fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)}).then(function(r){return r.json()}).then(function(j){if(j.success){f.style.display='none';document.getElementById('st-list-ok').style.display='block';ls(KEY,'[]');render()}else{b.disabled=false;b.textContent='Get prices for my list →';s.textContent='Something went wrong. Please call or text (347) 934-8335.'}}).catch(function(){b.disabled=false;b.textContent='Get prices for my list →';s.textContent='Connection error. Please call or text (347) 934-8335.'})});
/* search */
var IDX=null,inp=document.getElementById('st-search'),res=document.getElementById('st-results');
function load(cb){if(IDX)return cb();fetch('/equipment/search.json').then(function(r){return r.json()}).then(function(j){IDX=j;cb()})}
if(inp){inp.addEventListener('input',function(){var v=inp.value.trim().toLowerCase();if(v.length<2){res.innerHTML='';res.style.display='none';return}
 load(function(){var w=v.split(/\s+/);var hits=IDX.filter(function(x){var h=(x.t+' '+x.s+' '+(x.b||'')+' '+x.c).toLowerCase();return w.every(function(k){return h.indexOf(k)>-1})}).slice(0,10);
 res.innerHTML=hits.length?hits.map(function(x){return '<a href="/equipment/'+x.u+'">'+(x.i?'<img alt="" src="/images/equipment/'+x.u+'.webp" width="40" height="40" loading="lazy"/>':'<span class="st-ph"></span>')+'<span><b>'+esc(x.t)+'</b><small>'+esc(x.s)+' · '+esc(x.c)+'</small></span></a>'}).join(''):'<div class="st-nores">No match. Text us the model number at (347) 934-8335.</div>';res.style.display='block'})});
 document.addEventListener('click',function(e){if(!e.target.closest('.st-searchwrap')&&res)res.style.display='none'})}
/* install box */
var LBL={cam:[['cam_build','Build your installed camera system in {a}'],['cam_inst','Security camera installation in {a}']],
 ic:[['ic_inst','Intercom installation in {a}'],['/intercom-pricing','Intercom installation pricing']],
 ac:[['ac_inst','Access control installation in {a}'],['/free-quote','Get an installation quote']],
 al:[['/alarm-calculator','Build your alarm system'],['al_inst','Alarm installation in {a}']],
 sc:[['sc_build','Build your cabling project in {a}'],['sc_inst','Cabling installation in {a}']]};
document.querySelectorAll('.st-install').forEach(function(bx){var svc=bx.dataset.svc,sel=bx.querySelector('select'),out=bx.querySelector('.st-inst-links');
 function upd(){var a=sel.value,m=MAP[a];if(!m){out.innerHTML='';return}ls(AKEY,a);
  out.innerHTML=(LBL[svc]||[]).map(function(p,i){var href=p[0].charAt(0)=='/'?p[0]:m[p[0]];return '<a class="st-btn '+(i?'o':'r')+'" href="'+href+'">'+esc(p[1].replace('{a}',m.name))+' →</a>'}).join('')}
 var saved=ls(AKEY);if(saved&&MAP[saved])sel.value=saved;sel.addEventListener('change',upd);upd()});
/* brand filter chips */
document.querySelectorAll('.st-chip').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.st-chip').forEach(function(o){o.classList.remove('on')});b.classList.add('on');var f=b.dataset.f;document.querySelectorAll('.st-grid .st-card').forEach(function(c){c.style.display=(f=='all'||c.dataset.brand==f)?'':'none'})})});
document.querySelectorAll('.st-menubtn').forEach(function(b){var m=b.nextElementSibling;b.addEventListener('click',function(e){e.stopPropagation();var on=m.classList.toggle('on');b.setAttribute('aria-expanded',on)})});
document.addEventListener('click',function(e){if(!e.target.closest('.st-menuwrap'))document.querySelectorAll('.st-menu.on').forEach(function(m){m.classList.remove('on')})});
/* priced cart + checkout (only on pages that have #st-checkout) */
var co=document.getElementById('st-checkout');
if(co){var PR=null;
 function money(c){return '$'+(c/100).toLocaleString('en-US',{minimumFractionDigits:2})}
 function drawCo(){var l=getList();if(!PR||!l.length){co.innerHTML='';return}
  var no=l.filter(function(x){return !PR[x.sku]}),sum=l.reduce(function(a,x){return a+(PR[x.sku]?PR[x.sku].c*x.qty:0)},0);
  if(no.length){co.innerHTML='<p class="st-co-n">'+(sum?'Priced items: <b>'+money(sum)+'</b>. ':'')+no.map(function(x){return esc(x.sku)}).join(', ')+' still need a price. Send your list below, or remove them to check out now.</p>';return}
  var z=(document.getElementById('st-co-zip')||{}).value||'';
  co.innerHTML='<div class="st-co"><div class="st-co-t"><span>Subtotal</span><b>'+money(sum)+'</b></div><p class="st-co-n">Tax and delivery are added on the next page.</p><label for="st-co-zip">Delivery ZIP code</label><input id="st-co-zip" inputmode="numeric" maxlength="5" autocomplete="postal-code" value="'+esc(z)+'"/><button class="st-btn r" id="st-co-go" type="button">Check out →</button><p id="st-co-e" role="alert" class="st-co-e"></p></div>'}
 fetch('/equipment/prices.json').then(function(r){return r.json()}).then(function(j){PR=j;drawCo()}).catch(function(){});
 var r0=render;render=function(){r0();drawCo()};
 co.addEventListener('click',function(e){var b=e.target.closest('#st-co-go');if(!b)return;var er=document.getElementById('st-co-e');er.textContent='';b.disabled=true;b.textContent='Opening checkout...';
  function bad(m){b.disabled=false;b.textContent='Check out →';er.textContent=m}
  fetch('/api/store-checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({zip:document.getElementById('st-co-zip').value,items:getList().map(function(x){return{sku:x.sku,qty:x.qty}})})}).then(function(r){return r.json()}).then(function(j){if(j.url&&/^https:\/\/checkout\.stripe\.com\//.test(j.url))location.href=j.url;else bad(j.error||'Please call or text (347) 934-8335.')}).catch(function(){bad('Connection error. Please call or text (347) 934-8335.')})});
}
render();
})();
