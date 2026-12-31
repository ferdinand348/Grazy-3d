declare const Netlify: { env: { get(name: string): string | undefined } };
import type { Config, Context } from "@netlify/functions";
import { getStore } from "@netlify/blobs";

type Item={id:string;name:string;price:number;quantity:number};
const store=getStore("grazy3d-shop",{region:"eu-central-1"});
const fidgetNames=[
"Infinity Cube – Snap-Fit","Infinity Cube – Multicolor","Ultimate Folding Infinity Cube","Mini Pocket Infinity Cube","Print-in-Place Fidget Cube","Rounded Infinity Cube","Flexible-Hinge Infinity Cube","MegaClicker 9000","Compliant Clicker Keychain","Triple Rail Slider","Ultimate Multi-Action Fidget Cube","Textured Infinity Cube","Mini Pocket Cube 7g","Silent Fidget Cube – 6 Functions","Itty Bitty Slider Clicker","Magnetic Fidget Switch","Bistable Snap Clicker","Bike Chain Gear Fidget","Ball-Bearing Gear Spinner","Tri-Orbit Planetary Spinner","Helical Gear Spinner","Meshing Finger Gear Rings","Articulated Fidget Chain","Round Marble Maze","3×3 Fidget Maze Cube","Worry Stone – Smooth","Worry Stone – Textured","Square Frame Spinner","Gear Pencil Spinner","Magnetic Bug Spinner","Print-in-Place Hand Spinner","Wheel & Tire Spinner","Bolty Nut & Bolt Spinner","Ninja Star Gear Spinner","Ninja Star Spinner","Hexagon Gear Fidget","Donut Marble Keychain","Marble Loop Fidget","Race Wheel Clicky Spinner","Clover Magnetic Slider","Spade Magnetic Slider","Magnetic Slide Fidget","Hexagon Snap Slider","Multi-Action Grip Fidget","Magnetic Slider Spinner","Alpha 5-in-1 Fidget","Oreo Cookie Slider","Tako Sweet Clicker","Classic Slide Clicker","RushSlider Magnetic Fidget"];
const products:Record<string,{name:string;price:number}>={p16:{name:"Fidget Cube 3",price:5.9},p18:{name:"Gyro Fidget Spinner",price:4.9}};
fidgetNames.forEach((name,i)=>products["f"+String(i+1).padStart(2,"0")]={name,price:[6.9,5.9,4.9][i%3]});
const json=(data:unknown,status=200)=>Response.json(data,{status});
const clean=(v:unknown,n=500)=>typeof v==="string"?v.trim().slice(0,n):"";
const validEmail=(s:string)=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const env=(k:string)=>(Netlify.env.get(k)||"").trim();
const esc=(v:unknown)=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
const baseUrl=()=> (env("SITE_URL")||env("URL")||env("DEPLOY_PRIME_URL")||"https://crazy-3d.netlify.app").replace(/\/$/,"");
const discounted=()=>Date.now()<Date.parse("2027-01-03T00:00:00+01:00");

async function mailOwner(subject:string,rows:Array<[string,unknown]>,replyTo?:string){
 const key=env("RESEND_API_KEY"),to=env("OWNER_EMAIL"),from=env("EMAIL_FROM");
 if(!key||!to||!from)throw new Error("E-Mail-Konfiguration fehlt.");
 const html="<div style='font-family:Arial,sans-serif'><h2>"+esc(subject)+"</h2><table>"+rows.map(([k,v])=>"<tr><th style='text-align:left;padding:8px'>"+esc(k)+"</th><td style='padding:8px'>"+esc(v)+"</td></tr>").join("")+"</table></div>";
 const r=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({from,to:[to],subject,html,...(replyTo?{reply_to:replyTo}:{})})});
 if(!r.ok)throw new Error("E-Mailversand fehlgeschlagen: "+r.status);
}
async function stripe(path:string,method="GET",params?:URLSearchParams){
 const key=env("STRIPE_SECRET_KEY");if(!key.startsWith("sk_"))throw new Error("Stripe ist noch nicht eingerichtet.");
 const r=await fetch("https://api.stripe.com"+path,{method,headers:{Authorization:"Bearer "+key,...(params?{"Content-Type":"application/x-www-form-urlencoded"}:{})},...(params?{body:params.toString()}:{})});
 const data=await r.json();if(!r.ok)throw new Error(data?.error?.message||"Stripe-Anfrage fehlgeschlagen.");return data;
}
function makeItems(raw:unknown):Item[]{
 if(!Array.isArray(raw)||raw.length<1||raw.length>30)throw new Error("Der Warenkorb ist leer oder ungültig.");
 return raw.map((x:any)=>{const id=clean(x?.id,80),p=products[id],quantity=Number(x?.quantity);if(!p||!Number.isInteger(quantity)||quantity<1||quantity>50)throw new Error("Produkt oder Stückzahl ungültig.");return{id,name:p.name,price:discounted()?Math.round(p.price*.8*100)/100:p.price,quantity};});
}
async function saveOrder(id:string,o:any){await store.setJSON("order:"+id,o);}
async function completeSession(session:any){
 if(session.payment_status!=="paid")throw new Error("Zahlung ist noch nicht bestätigt.");
 const id=clean(session.metadata?.order_id,100),order=await store.get("order:"+id,{type:"json"}) as any;
 if(!id||!order)throw new Error("Bestellung nicht gefunden.");
 const a=session.shipping_details?.address||session.customer_details?.address||{};
 const address=[a.line1,a.line2,[a.postal_code,a.city].filter(Boolean).join(" "),a.state,a.country].filter(Boolean).join(", ");
 const customerName=clean(session.shipping_details?.name||session.customer_details?.name,120),customerEmail=clean(session.customer_details?.email||session.customer_email,180),phone=clean(session.customer_details?.phone,50);
 if(!address||!customerEmail)throw new Error("Lieferadresse oder E-Mail fehlt in Stripe.");
 const updated={...order,status:"paid",customerName,customerEmail,phone,shippingAddress:address,total:Number(session.amount_total||Math.round(order.total*100))/100,paidAt:order.paidAt||Date.now(),stripeSessionId:session.id};
 await saveOrder(id,updated);
 if(!updated.emailSent){
  try{const test=env("STRIPE_SECRET_KEY").startsWith("sk_test_");await mailOwner((test?"[TESTZAHLUNG] ":"")+"Neue Grazy 3D-Bestellung",[["Bestellnummer",id],["Modus",test?"Stripe-Testmodus – keine echte Zahlung":"Stripe-Livemodus"],["Kunde",customerName],["E-Mail",customerEmail],["Telefon",phone||"Nicht angegeben"],["Lieferadresse",address],["Produkte",order.items.map((x:Item)=>x.quantity+" × "+x.name).join(", ")],["Gesamtbetrag",updated.total.toFixed(2)+" EUR"]],customerEmail);updated.emailSent=true;await saveOrder(id,updated);}catch(e){console.error("Owner mail failed",e);}
 }
 return{ok:true,orderId:id,emailSent:Boolean(updated.emailSent)};
}
async function verifyWebhook(raw:string,sig:string){
 const secret=env("STRIPE_WEBHOOK_SECRET");if(!secret)throw new Error("Stripe-Webhook-Secret fehlt.");
 const parts=sig.split(",").map(x=>x.split("=")),t=parts.find(x=>x[0]==="t")?.[1],v1=parts.filter(x=>x[0]==="v1").map(x=>x[1]);
 if(!t||!v1.length||Math.abs(Date.now()/1000-Number(t))>300)throw new Error("Ungültige Webhook-Signatur.");
 const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
 const bytes=new Uint8Array(await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(t+"."+raw))),hex=[...bytes].map(x=>x.toString(16).padStart(2,"0")).join("");
 if(!v1.some(x=>x===hex))throw new Error("Ungültige Webhook-Signatur.");
}
async function managerOk(req:Request){
 const expected=env("MANAGER_ACCESS_CODE");if(!expected)return false;
 const body=await req.clone().json().catch(()=>({})) as any,ip=(req.headers.get("x-nf-client-connection-ip")||req.headers.get("x-forwarded-for")||"unknown").slice(0,100),key="manager-attempt:"+ip,now=Date.now();
 const old=await store.get(key,{type:"json"}) as any;if(old?.blockedUntil>now)return false;
 if(clean(body.code,100)===expected){await store.delete(key);return true;}
 const count=old?.startedAt&&now-old.startedAt<900000?Number(old.count||0)+1:1;
 await store.setJSON(key,{count,startedAt:old?.startedAt&&now-old.startedAt<900000?old.startedAt:now,blockedUntil:count>=5?now+900000:0});return false;
}
export default async function handler(req:Request,_context:Context){
 const path=new URL(req.url).pathname.replace(/\/+$/,"");
 try{
  if(req.method==="GET"&&path.endsWith("/_healthcheck"))return json({ok:true,service:"grazy3d-netlify"});
  if(req.method==="POST"&&path.endsWith("/stripe/webhook")){
   const raw=await req.text();await verifyWebhook(raw,req.headers.get("stripe-signature")||"");const event=JSON.parse(raw);
   if(["checkout.session.completed","checkout.session.async_payment_succeeded"].includes(event.type))await completeSession(event.data.object);
   return json({received:true});
  }
  const b=req.method==="POST"?await req.json().catch(()=>({})) as any:{};
  if(req.method==="POST"&&path.endsWith("/checkout")){
   const items=makeItems(b.items),total=items.reduce((s,x)=>s+x.price*x.quantity,0),id="g3_"+crypto.randomUUID().replace(/-/g,""),p=new URLSearchParams();
   p.set("mode","payment");p.set("success_url",baseUrl()+"/?checkout=success&session_id={CHECKOUT_SESSION_ID}");p.set("cancel_url",baseUrl()+"/?checkout=cancel");p.set("locale","de");p.set("customer_creation","always");p.append("shipping_address_collection[allowed_countries][]","DE");p.set("phone_number_collection[enabled]","true");p.set("metadata[order_id]",id);
   items.forEach((x,i)=>{p.set("line_items["+i+"][price_data][currency]","eur");p.set("line_items["+i+"][price_data][unit_amount]",String(Math.round(x.price*100)));p.set("line_items["+i+"][price_data][product_data][name]",x.name);p.set("line_items["+i+"][quantity]",String(x.quantity));});
   const session=await stripe("/v1/checkout/sessions","POST",p);if(!session.id||!session.url)return json({error:"Stripe hat keinen Bezahl-Link erstellt."},502);
   await saveOrder(id,{id,items,total,status:"checkout_created",stripeSessionId:session.id,createdAt:Date.now(),emailSent:false});return json({url:session.url});
  }
  if(req.method==="POST"&&path.endsWith("/checkout/confirm")){
   const id=clean(b.sessionId,255);if(!id.startsWith("cs_"))return json({error:"Ungültige Zahlungsreferenz."},400);return json(await completeSession(await stripe("/v1/checkout/sessions/"+encodeURIComponent(id))));
  }
  if(req.method==="POST"&&path.endsWith("/orders/request")){
   const name=clean(b.name,120),email=clean(b.email,180),address=clean(b.address,180),postal=clean(b.postalCode,20),city=clean(b.city,100);
   if(!name||!validEmail(email)||!address||!postal||!city)return json({error:"Bitte fülle alle Pflichtfelder korrekt aus."},400);
   const items=makeItems(b.items),total=items.reduce((s,x)=>s+x.price*x.quantity,0),id="g3_req_"+crypto.randomUUID().replace(/-/g,""),order={id,items,total,status:"awaiting_manual_confirmation",customerName:name,customerEmail:email,phone:clean(b.phone,50),shippingAddress:address+", "+postal+" "+city+", Deutschland",createdAt:Date.now()};
   await saveOrder(id,order);let emailSent=true;try{await mailOwner("Neue Bestellanfrage – Grazy 3D",[["Bestellnummer",id],["Kunde",name],["E-Mail",email],["Lieferadresse",order.shippingAddress],["Produkte",items.map(x=>x.quantity+" × "+x.name).join(", ")],["Summe",total.toFixed(2)+" EUR"]],email);}catch(e){emailSent=false;console.error(e);}return json({ok:true,orderId:id,emailSent});
  }
  if(req.method==="POST"&&path.endsWith("/print-requests")){
   const name=clean(b.name,120),email=clean(b.email,180),material=clean(b.material,40),color=clean(b.color,80),quantity=Number(b.quantity),description=clean(b.description,3000),fileName=clean(b.fileName,180),fileContent=clean(b.fileContent,4200000),fileType=clean(b.fileType,100)||"application/octet-stream";
   if(!name||!validEmail(email)||!material||!color||!Number.isInteger(quantity)||quantity<1||quantity>100||!description)return json({error:"Bitte prüfe deine Angaben und versuche es erneut."},400);
   if(fileName&&(!/\.(stl|3mf|obj|zip)$/i.test(fileName)||!/^[A-Za-z0-9+/=]+$/.test(fileContent)||fileContent.length>4200000))return json({error:"Datei ungültig oder zu groß. Erlaubt: STL, 3MF, OBJ, ZIP bis 3 MB."},400);
   const id="pr_"+crypto.randomUUID().replace(/-/g,"");if(fileName)await store.set("file:"+id,fileContent);
   await store.setJSON("print:"+id,{id,name,email,material,color,quantity,description,fileName,fileType,status:"new",createdAt:Date.now()});
   let emailSent=true;try{await mailOwner("Neue Druckanfrage – Grazy 3D",[["Anfrage",id],["Name",name],["E-Mail",email],["Material",material],["Farbe",color],["Stückzahl",quantity],["Beschreibung",description],["Datei",fileName||"Keine Datei"]],email);}catch(e){emailSent=false;console.error(e);}return json({id,emailSent});
  }
  if(req.method==="POST"&&path.endsWith("/inquiries")){
   const name=clean(b.name,120),email=clean(b.email,180),idea=clean(b.idea,4000);if(!name||!validEmail(email)||!idea)return json({error:"Bitte fülle alle Felder korrekt aus."},400);
   const id="inq_"+crypto.randomUUID().replace(/-/g,"");await store.setJSON("inquiry:"+id,{id,name,email,idea,status:"new",createdAt:Date.now()});let emailSent=true;try{await mailOwner("Neue individuelle Grazy 3D-Anfrage",[["Name",name],["E-Mail",email],["Idee",idea]],email);}catch(e){emailSent=false;console.error(e);}return json({id,emailSent});
  }
  if(req.method==="POST"&&path.endsWith("/manager/file")){
   if(!await managerOk(req))return json({error:"Manager-Zugang fehlgeschlagen."},401);
   const id=clean(b.id,100),item=await store.get("print:"+id,{type:"json"}) as any;
   if(!item||!item.fileName)return json({error:"Datei nicht gefunden."},404);
   const fileContent=await store.get("file:"+id);
   if(!fileContent)return json({error:"Datei nicht gefunden."},404);
   return json({fileName:item.fileName,fileType:item.fileType||"application/octet-stream",fileContent});
  }
  if(req.method==="POST"&&path.endsWith("/manager/requests")){
   if(!await managerOk(req))return json({error:env("MANAGER_ACCESS_CODE")?"Zugangscode falsch oder zu viele Versuche.":"Manager-Zugang ist nicht eingerichtet."},env("MANAGER_ACCESS_CODE")?401:503);
   const listed=await store.list({prefix:"print:"}),keys=listed.blobs.map(x=>x.key),requests:any[]=[];
   for(const key of keys.slice(0,50)){const item=await store.get(key,{type:"json"}) as any;if(item)requests.push(item);}
   requests.sort((a,b)=>Number(b.createdAt)-Number(a.createdAt));return json({requests});
  }
  return json({error:"API-Endpunkt nicht gefunden."},404);
 }catch(e){console.error("Grazy 3D API error",e);const message=e instanceof Error?e.message:"Serverfehler.";const status=/ungültig|ungültige|leer|bitte|stückzahl|pflichtfelder|nicht bestätigt/i.test(message)?400:500;return json({error:message},status);}
}
export const config:Config={path:"/api/*"};
