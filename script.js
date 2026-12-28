const CONTACT_EMAIL = "ferdinand_Reisnecker@icloud.com";
const products = [
 {id:1,name:"Click Cube",category:"Clicker",price:6.90,symbol:"▦",tag:"POCKET FIDGET"},
 {id:2,name:"Gear Clicker",category:"Clicker",price:8.50,symbol:"⚙",tag:"MECHANICAL FEEL"},
 {id:3,name:"Magnet Slider",category:"Slider",price:9.90,symbol:"↔",tag:"SMOOTH MOTION"},
 {id:4,name:"Haptic Slider",category:"Slider",price:11.90,symbol:"⊞",tag:"TACTILE FEEDBACK"},
 {id:5,name:"Infinity Cube",category:"Cubes",price:7.90,symbol:"◇",tag:"ENDLESS FLIP"},
 {id:6,name:"Flexi Dragon",category:"Flexi Toys",price:12.90,symbol:"🐉",tag:"ARTICULATED"},
 {id:7,name:"Flexi Octopus",category:"Flexi Toys",price:10.90,symbol:"♧",tag:"FLEXI FRIEND"},
 {id:8,name:"Moon Lamp",category:"Deko",price:24.90,symbol:"☾",tag:"AMBIENT DECOR"}
];
const $=id=>document.getElementById(id);
const money=n=>n.toLocaleString("de-DE",{style:"currency",currency:"EUR"});
const safe=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mailto=(subject,body)=>`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
let cart=[];
try{cart=JSON.parse(localStorage.getItem("grazy3d-cart")||"[]").filter(x=>products.some(p=>p.id===x.id)&&Number.isInteger(x.qty)&&x.qty>0).map(x=>({...products.find(p=>p.id===x.id),qty:x.qty}));}catch(e){cart=[];}
function save(){try{localStorage.setItem("grazy3d-cart",JSON.stringify(cart.map(({id,qty})=>({id,qty}))));}catch(e){}}
function renderProducts(filter="Alle"){
 const list=products.filter(p=>filter==="Alle"||p.category===filter);
 $("product-grid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-visual"><span class="product-symbol" aria-hidden="true">${p.symbol}</span><span class="photo-placeholder">PRODUKTFOTO FOLGT</span></div><div class="product-info"><span class="product-category">${safe(p.category.toUpperCase())} / ${safe(p.tag)}</span><h3>${safe(p.name)}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-button" data-add="${p.id}" aria-label="${safe(p.name)} in den Warenkorb">+</button></div></div></article>`).join("");
 $("result-count").textContent=String(list.length).padStart(2,"0")+" OBJEKTE";
}
function renderCart(){
 const count=cart.reduce((s,p)=>s+p.qty,0),total=cart.reduce((s,p)=>s+p.qty*p.price,0);
 $("cart-count").textContent=count;$("cart-count-title").textContent=" ("+count+")";$("cart-total").textContent=money(total);
 $("cart-items").innerHTML=cart.length?cart.map(p=>`<div class="cart-line"><div><strong>${safe(p.name)}</strong>${money(p.price)} pro Stück<div class="qty"><button data-dec="${p.id}" aria-label="Menge verringern">−</button><span>${p.qty}</span><button data-inc="${p.id}" aria-label="Menge erhöhen">+</button></div></div><div><strong>${money(p.qty*p.price)}</strong><button data-remove="${p.id}">Entfernen</button></div></div>`).join(""):'<p class="empty-cart">Noch ist es hier leer. Entdecke die Kollektion.</p>';
 save();
}
renderProducts();renderCart();
$("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts(b.dataset.filter);});
$("product-grid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.add));const line=cart.find(x=>x.id===p.id);if(line)line.qty++;else cart.push({...p,qty:1});renderCart();b.textContent="✓";setTimeout(()=>{if(b.isConnected)b.textContent="+";},650);});
$("cart-items").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const id=Number(b.dataset.inc||b.dataset.dec||b.dataset.remove),line=cart.find(x=>x.id===id);if(!line)return;if(b.dataset.inc)line.qty++;else if(b.dataset.dec)line.qty--;else line.qty=0;cart=cart.filter(x=>x.qty>0);renderCart();});
const open=()=>{document.body.classList.add("cart-open");$("close-cart").focus();};
const close=()=>{document.body.classList.remove("cart-open");$("open-cart").focus();};
$("open-cart").onclick=open;$("close-cart").onclick=close;$("cart-backdrop").onclick=close;
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("cart-open"))close();});
$("checkout").onclick=()=>{if(!cart.length){$("cart-items").innerHTML='<p class="empty-cart">Dein Warenkorb ist noch leer.</p>';return;}const lines=cart.map(p=>p.qty+" × "+p.name+" — "+money(p.price)+" pro Stück").join("\n");const total=money(cart.reduce((s,p)=>s+p.qty*p.price,0));location.href=mailto("Bestellanfrage Grazy 3D", "Hallo Grazy 3D,\n\nich möchte folgende Produkte unverbindlich anfragen:\n\n"+lines+"\n\nZwischensumme: "+total+"\nVersand: bitte bestätigen\n\nName:\nLieferadresse:\nTelefon (optional):\n\nViele Grüße");};
$("custom-form").addEventListener("submit",e=>{e.preventDefault();const name=$("custom-name").value.trim(),email=$("custom-email").value.trim(),kind=$("custom-kind").value,message=$("custom-message").value.trim();$("form-feedback").textContent="Dein E-Mail-Programm wird geöffnet. Bitte prüfe die Angaben und sende die Nachricht dort ab.";location.href=mailto("Individuelle Anfrage — Grazy 3D", "Name: "+name+"\nE-Mail: "+email+"\nArt: "+kind+"\n\nIdee:\n"+message);});
$("year").textContent=new Date().getFullYear();
$("mobile-menu").onclick=()=>{const on=document.body.classList.toggle("menu-open");$("mobile-menu").setAttribute("aria-expanded",String(on));};
document.querySelectorAll("#main-nav a").forEach(a=>a.addEventListener("click",()=>{document.body.classList.remove("menu-open");$("mobile-menu").setAttribute("aria-expanded","false");}));
