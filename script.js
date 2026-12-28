/* Grazy3D shop – GitHub Pages frontend, AppDeploy order backend */
const API_BASE = 'https://api-v2.appdeploy.ai/app/grazy3d-shop-hdnqgb';
const OWNER_EMAIL = 'ferdinand_Reisnecker@icloud.com';
const PRODUCTS = [
  {id:'click-cube',name:'Click Cube',price:6.90},{id:'gear-clicker',name:'Gear Clicker',price:8.50},
  {id:'magnet-slider',name:'Magnet Slider',price:9.90},{id:'haptic-slider',name:'Haptic Slider',price:11.90},
  {id:'infinity-cube',name:'Infinity Cube',price:7.90},{id:'flexi-dragon',name:'Flexi Dragon',price:12.90},
  {id:'flexi-octopus',name:'Flexi Octopus',price:10.90},{id:'moon-lamp',name:'Moon Lamp',price:24.90}
];
const money=n=>new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR'}).format(n);
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const drawer=$('#cart-drawer'),backdrop=$('#drawer-backdrop'),toast=$('#toast');
let toastTimer;
const cart=new Map();
try { for (const [id,q] of JSON.parse(localStorage.getItem('grazy3d-cart')||'[]')) if(PRODUCTS.some(p=>p.id===id)&&Number.isInteger(q)&&q>0&&q<=50) cart.set(id,q); } catch {}
function persist(){try{localStorage.setItem('grazy3d-cart',JSON.stringify([...cart]))}catch{}}
function notify(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),3600)}
function openCart(){document.body.classList.add('cart-open');drawer.setAttribute('aria-hidden','false')}
function closeCart(){document.body.classList.remove('cart-open');drawer.setAttribute('aria-hidden','true')}
function add(id){if(!PRODUCTS.some(p=>p.id===id))return;cart.set(id,Math.min(50,(cart.get(id)||0)+1));renderCart();notify('Zum Warenkorb hinzugefügt')}
function change(id,delta){const n=(cart.get(id)||0)+delta;if(n<=0)cart.delete(id);else cart.set(id,Math.min(50,n));renderCart()}
function renderCart(){
 const count=[...cart.values()].reduce((a,b)=>a+b,0);$('#cart-count').textContent=count;$('#cart-items').replaceChildren();let total=0;
 if(!count){const p=document.createElement('p');p.className='cart-empty';p.textContent='Dein Warenkorb ist noch leer.';$('#cart-items').append(p)}
 for(const [id,qty] of cart){const p=PRODUCTS.find(x=>x.id===id);total+=p.price*qty;const row=document.createElement('div');row.className='cart-row';
 const info=document.createElement('div'),name=document.createElement('h3'),meta=document.createElement('p'),controls=document.createElement('div');
 name.textContent=p.name;meta.textContent=money(p.price)+' · '+money(p.price*qty);info.append(name,meta);controls.className='cart-controls';
 const minus=document.createElement('button'),plus=document.createElement('button'),amount=document.createElement('span');minus.type=plus.type='button';minus.textContent='−';plus.textContent='+';amount.textContent=qty;minus.setAttribute('aria-label','Menge verringern');plus.setAttribute('aria-label','Menge erhöhen');
 minus.addEventListener('click',()=>change(id,-1));plus.addEventListener('click',()=>change(id,1));controls.append(minus,amount,plus);row.append(info,controls);$('#cart-items').append(row)
 }
 $('#cart-total').textContent=money(total);$('#checkout-button').disabled=!count;persist()
}
$$('[data-add]').forEach(b=>b.addEventListener('click',()=>add(b.dataset.add)));
$('#open-cart').addEventListener('click',openCart);$('#close-cart').addEventListener('click',closeCart);backdrop.addEventListener('click',closeCart);
$('#checkout-button').addEventListener('click',()=>{$('#checkout-dialog').showModal();closeCart()});$('#close-checkout').addEventListener('click',()=>$('#checkout-dialog').close());
$$('.filter').forEach(btn=>btn.addEventListener('click',()=>{$$('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');filterProducts()}));
$('#product-search').addEventListener('input',filterProducts);
function filterProducts(){const category=$('.filter.active').dataset.filter,term=$('#product-search').value.trim().toLocaleLowerCase('de-DE');let shown=0;$$('.product-card').forEach(card=>{const ok=(category==='all'||card.dataset.category===category)&&card.dataset.name.toLocaleLowerCase('de-DE').includes(term);card.hidden=!ok;if(ok)shown++});$('#empty-state').hidden=shown!==0}
function emailFallback(subject,body){window.location.href='mailto:'+OWNER_EMAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)}
function orderMail(data){const lines=['Hallo Grazy3D,','','ich möchte folgende Produkte anfragen:',''];let total=0;for(const[id,qty]of cart){const p=PRODUCTS.find(x=>x.id===id);total+=p.price*qty;lines.push(qty+' × '+p.name+' – '+money(p.price*qty))}lines.push('','Zwischensumme (ohne Versand): '+money(total),'','Lieferadresse:',data.get('customer'),data.get('street'),data.get('zip')+' '+data.get('city'),'E-Mail: '+data.get('email'),'Zahlungswunsch: '+data.get('payment'),'','Bitte bestätigt mir Verfügbarkeit, Versandkosten und die Zahlungsdetails.');return lines.join('\n')}
async function post(path,payload){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
 try{const response=await fetch(API_BASE+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:controller.signal,mode:'cors'});let result={};try{result=await response.json()}catch{}if(!response.ok)throw new Error(result.message||'Serverantwort '+response.status);return result}
 finally{clearTimeout(timer)}
}
$('#checkout-form').addEventListener('submit',async e=>{
 e.preventDefault();if(!cart.size)return;const form=e.currentTarget,data=new FormData(form),button=form.querySelector('button[type="submit"]');
 const items=[...cart].map(([id,quantity])=>{const p=PRODUCTS.find(x=>x.id===id);return{id:p.id,name:p.name,price:p.price,quantity}});
 button.disabled=true;button.textContent='Wird übermittelt …';
 const requestId=(crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(16).slice(2));
 try{const result=await post('/api/orders',{requestId,customer:String(data.get('customer')),email:String(data.get('email')),street:String(data.get('street')),zip:String(data.get('zip')),city:String(data.get('city')),payment:String(data.get('payment')),items});
  $('#checkout-dialog').close();cart.clear();renderCart();form.reset();notify('Bestellanfrage gespeichert. Referenz: '+result.id)
 }catch(err){
  notify('Online-Übermittlung nicht erreichbar – E-Mail-Alternative wird geöffnet.');
  emailFallback('Bestellanfrage Grazy3D',orderMail(data)+'\n\nHinweis: automatische Übermittlung war nicht verfügbar.');
 }finally{button.disabled=false;button.innerHTML='Bestellanfrage per E-Mail öffnen <span>↗</span>'}
});
$('#custom-form').addEventListener('submit',async e=>{
 e.preventDefault();const form=e.currentTarget,d=new FormData(form),button=form.querySelector('button');
 button.disabled=true;
 try{await post('/api/inquiries',{name:String(d.get('name')),email:String(d.get('email')),idea:String(d.get('idea'))});form.reset();notify('Danke! Deine Anfrage wurde gespeichert.')}
 catch{const body='Name: '+d.get('name')+'\nE-Mail: '+d.get('email')+'\n\nIdee:\n'+d.get('idea');emailFallback('Individuelle Anfrage Grazy3D',body);notify('E-Mail-Alternative wird geöffnet.')}
 finally{button.disabled=false}
});
$('#menu-toggle').addEventListener('click',()=>$('.main-nav').classList.toggle('open'));$$('.main-nav a').forEach(a=>a.addEventListener('click',()=>$('.main-nav').classList.remove('open')));
$('#year').textContent=new Date().getFullYear();renderCart();
