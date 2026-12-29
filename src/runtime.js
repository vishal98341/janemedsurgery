
/* ================= BROWSER BEHAVIOUR ================= */
(function(){
const PAGE = document.body.dataset.page || "";

/* Google Analytics: count WhatsApp / email / phone taps as leads (only runs when GA is switched on) */
document.addEventListener("click", e=>{
  const a=e.target.closest && e.target.closest("a[href]"); if(!a || typeof window.gtag!=="function") return;
  const h=a.getAttribute("href")||"";
  const method=/wa\.me|whatsapp/i.test(h)?"whatsapp":h.startsWith("mailto:")?"email":h.startsWith("tel:")?"phone":"";
  if(method) window.gtag("event","generate_lead",{method, page:PAGE});
});

/* Old #links (from the earlier one-page site) go to the new page addresses */
if(location.pathname==="/" && location.hash.length>1){
  const k=location.hash.slice(1), key=PROC_ALIAS[k]||k;
  if(PATHS[key] && key!=="home") { location.replace(PATHS[key]); return; }
}

/* Menus */
const closeMegas = () => { document.querySelectorAll(".mega").forEach(m=>m.hidden=true); document.querySelectorAll("button.navbtn").forEach(b=>b.setAttribute("aria-expanded","false")); };
document.querySelectorAll("button.navbtn").forEach(b=>{
  b.addEventListener("click", e=>{ e.stopPropagation(); const open=b.getAttribute("aria-expanded")==="true"; closeMegas(); if(!open){ const m=document.getElementById(b.dataset.menu); if(m){ m.hidden=false; b.setAttribute("aria-expanded","true"); } } });
});
document.addEventListener("click", e=>{ if(!e.target.closest("#hdr")) closeMegas(); });
const drawer=$("#drawer");
const closeDrawer = ()=>{ drawer.hidden=true; document.body.style.overflow=""; };
$("#burger").addEventListener("click", ()=>{ drawer.hidden=false; document.body.style.overflow="hidden"; });
drawer.addEventListener("click", e=>{ if(e.target.closest("#dclose") || e.target.closest("a")) closeDrawer(); });
document.addEventListener("keydown", e=>{ if(e.key==="Escape"){ closeMegas(); closeDrawer(); } });

/* On-page jumps and copy buttons */
function selectNear(btn){ const code=btn.parentElement.querySelector("code"); const r=document.createRange(); r.selectNodeContents(code); const s=getSelection(); s.removeAllRanges(); s.addRange(r); }
document.addEventListener("click", e=>{
  const j=e.target.closest("[data-jump]");
  if(j){ const t=document.getElementById(j.dataset.jump); if(t){ e.preventDefault(); window.scrollTo({top:t.getBoundingClientRect().top+scrollY-90,behavior:"smooth"}); } return; }
  const c=e.target.closest("[data-copy]");
  if(c){ const v=c.dataset.copy; const done=()=>{c.textContent="Copied"; setTimeout(()=>c.textContent="Copy",1500)};
    try{ navigator.clipboard.writeText(v).then(done).catch(()=>selectNear(c)); }catch(_){ selectNear(c); } }
});

/* WhatsApp hours: refresh the "online now" status for the visitor's time */
document.querySelectorAll(".wahours").forEach(el=>{ const d=document.createElement("div"); d.innerHTML=fixLinks(waHours(el.dataset.title||undefined)); el.replaceWith(d.firstElementChild); });

/* Filters (results, gallery, blog) */
function filterBar(bar, items, attr, onChange){
  if(!bar) return;
  const set=c=>{ bar.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed", String(x.dataset[attr]===c))); items().forEach(el=>{ el.hidden = !(c==="All"||c==="all"||el.dataset.c===c); }); onChange&&onChange(c); };
  bar.addEventListener("click", e=>{ const b=e.target.closest("button"); if(b) set(b.dataset[attr]); });
  return set;
}
if(PAGE==="results"){
  const grid=$("#cases");
  filterBar(document.querySelector(".filters"), ()=>grid.querySelectorAll(".case"), "f", ()=>{
    const any=[...grid.querySelectorAll(".case")].some(x=>!x.hidden); let empty=grid.querySelector(".empty");
    if(!any && !empty){ grid.insertAdjacentHTML("beforeend", fixLinks(`<div class="card empty" style="grid-column:1/-1"><h3>Cases coming soon</h3><p class="muted small">Consented cases in this category are shared during your consultation. <a class="link" href="#consult">Book a consultation</a></p></div>`)); }
    if(any && empty) empty.remove();
  });
}
if(PAGE==="blog"){ filterBar($("#blogf"), ()=>document.querySelectorAll("#posts .post-card"), "c"); }

/* Gallery + photo viewer */
function openLB(list,i){
  const lb=document.createElement("div"); lb.className="lb"; lb.setAttribute("role","dialog"); lb.setAttribute("aria-label","Photo viewer");
  const show=()=>{ const g=list[i]; lb.innerHTML=`<button class="x" aria-label="Close">✕</button><button class="nv pv" aria-label="Previous photo">‹</button><img src="${g.src}" alt="${esc(g.alt)}"><p>${esc(g.alt)}</p><button class="nv nx" aria-label="Next photo">›</button>`; };
  const close=()=>{ lb.remove(); document.removeEventListener("keydown",key); document.body.style.overflow=""; };
  const step=d=>{ i=(i+d+list.length)%list.length; show(); };
  const key=e=>{ if(e.key==="Escape") close(); if(e.key==="ArrowRight") step(1); if(e.key==="ArrowLeft") step(-1); };
  lb.onclick=e=>{ if(e.target.closest(".x")||e.target===lb) close(); else if(e.target.closest(".pv")) step(-1); else if(e.target.closest(".nx")) step(1); };
  document.addEventListener("keydown",key); show(); document.body.appendChild(lb); document.body.style.overflow="hidden"; lb.querySelector(".x").focus();
}
if(PAGE==="gallery"){
  const figs=()=>[...document.querySelectorAll("#gal figure")];
  const set=filterBar($("#galf"), figs, "c");
  const fromHash={"patient-care":"Patient care","our-team":"Our team","procedures":"Procedures","results":"Results","campaigns":"Campaigns"};
  const applyHash=()=>{ const c=fromHash[location.hash.slice(1)]; if(c) set(c); };
  applyHash(); window.addEventListener("hashchange", applyHash);
  $("#gal").addEventListener("click", e=>{ const b=e.target.closest("button[data-i]"); if(!b) return;
    const vis=figs().filter(f=>!f.hidden).map(f=>{ const im=f.querySelector("img"); return {src:im.currentSrc||im.src, alt:im.alt}; });
    const idx=figs().filter(f=>!f.hidden).indexOf(b.closest("figure")); openLB(vis, Math.max(0,idx)); });
}

/* Consultation form */
if(PAGE==="consult"){
  if(new URLSearchParams(location.search).get("estimate")) $("#f-msg").value = "I would like an individual treatment estimate.";
  $("#cform").addEventListener("submit", async e=>{
    e.preventDefault();
    const miss=[]; if(!$("#f-name").value.trim()) miss.push("your name"); if(!/^\S+@\S+\.\S+$/.test($("#f-email").value)) miss.push("a valid email"); if(!$("#f-country").value) miss.push("your country"); if(!$("#f-consent").checked) miss.push("your agreement to be contacted");
    if(miss.length){ const er=$("#ferr"); er.hidden=false; er.textContent = "Please add " + miss.join(", ") + " so we can reply."; return; }
    const er=$("#ferr"), btn=$("#cform button[type=submit]"), label=btn.innerHTML;
    if(btn.disabled) return;
    const val=id=>$(id).value.trim(), picked=n=>(document.querySelector(`#cform input[name="${n}"]:checked`)||{}).value||"";
    const name=val("#f-name").split(" ")[0];
    er.hidden=true; btn.disabled=true; btn.textContent="Sending…";
    let ok=false;
    try{
      const r=await fetch("/api/enquiry/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
        name:val("#f-name"), email:val("#f-email"), phone:val("#f-phone"), country:val("#f-country"), proc:picked("proc"), method:picked("method"),
        time:val("#f-time"), prev:picked("prev"), cond:val("#f-cond"), msg:val("#f-msg"), consent:$("#f-consent").checked, website:val("#f-website")})});
      ok=r.ok && (await r.json()).ok===true;
    }catch(_){}
    if(!ok){ btn.disabled=false; btn.innerHTML=label; er.hidden=false; er.textContent=`Sorry, your request could not be sent. Your answers are still here, so please try again, or write to ${EMAIL}.`; return; }
    if(typeof window.gtag==="function") window.gtag("event","generate_lead",{method:"form", page:PAGE});
    $("#formWrap").innerHTML = `<div class="done" role="status"><span class="eyebrow">Request sent</span><h2>Thank you, ${esc(name)}.</h2><p class="muted">We have received your consultation request. A patient coordinator will read it and reply by email or WhatsApp.</p><p class="note"><b>Medical reports or photos?</b> You can share them with your coordinator once they reply.</p></div>`;
    window.scrollTo({top:$("#formWrap").getBoundingClientRect().top+scrollY-100,behavior:"smooth"});
  });
}

/* Video: click to play */
document.addEventListener("click", e=>{ const v=e.target.closest(".vplay"); if(!v) return; const id=v.dataset.yt; v.parentElement.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="JaneMED recovery apartment video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`; });

/* Cookie consent banner (only when Google Analytics is on) */
const GA_ON = typeof window.gtag==="function";
const getConsent=()=>{ try{ return localStorage.getItem("jm_consent"); }catch(_){ return null; } };
function cookieBanner(){
  if(!GA_ON || document.querySelector(".ck")) return;
  const ck=document.createElement("div"); ck.className="ck"; ck.setAttribute("role","region"); ck.setAttribute("aria-label","Cookie choices");
  ck.innerHTML=fixLinks(`<p><strong>Cookies</strong><br>With your permission, we use analytics cookies (Google Analytics and Microsoft Clarity) to see how visitors use this website. No advertising cookies. <a class="link" href="#privacy">Privacy policy</a></p><div class="ck-row"><button type="button" class="btn btn-ghost btn-sm" data-ck="denied">Decline</button><button type="button" class="btn btn-primary btn-sm" data-ck="granted">Accept</button></div>`);
  ck.addEventListener("click",e=>{ const b=e.target.closest("[data-ck]"); if(!b) return;
    const v=b.dataset.ck; try{ localStorage.setItem("jm_consent",v); }catch(_){}
    window.gtag("consent","update",{analytics_storage:v}); if(window.clarity) window.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:v});
    ck.remove(); document.dispatchEvent(new Event("jm:consent"));
  });
  document.body.appendChild(ck);
}
if(GA_ON && !getConsent()) cookieBanner();
document.addEventListener("click",e=>{ if(e.target.closest(".ck-open")){ e.preventDefault(); cookieBanner(); } });

/* Welcome pop-up: once per visit */
(function(){
  let seen=false; try{ seen=sessionStorage.getItem("jm_pop")==="1"; }catch(_){}
  if(seen || PAGE==="consult") return;
  if(document.querySelector(".ck")){ document.addEventListener("jm:consent",()=>setTimeout(show,800),{once:true}); return; }
  setTimeout(show, 1500);
  function show(){
    if(document.querySelector(".lb") || !$("#chatPanel").hidden || !drawer.hidden) return;
    try{ sessionStorage.setItem("jm_pop","1"); }catch(_){}
    const w=waStatus();
    const pop=document.createElement("div"); pop.className="pop"; pop.setAttribute("role","dialog"); pop.setAttribute("aria-modal","true"); pop.setAttribute("aria-labelledby","popT");
    pop.innerHTML=fixLinks(`<div class="pop-card"><button class="pop-x" aria-label="Close">✕</button>
      <div class="pop-top"><span class="eyebrow">Welcome to JaneMED</span><h2 id="popT">No waiting lists.</h2><div class="big"><span>5%</span><p>extra off when you book your surgery 4 months or more in advance.</p></div></div>
      <div class="pop-body"><p>Specialised surgical care in India, exclusively for international patients. Start with a free conversation from home.</p>
        <a class="btn btn-primary" href="#consult" data-close>Book a Virtual Consultation ${arrow}</a>
        <a class="btn btn-wa" href="${WA}?text=${encodeURIComponent("Hi JaneMED, I'd like to know more about the 5% early-booking offer.")}" target="_blank" rel="noopener" data-close>${w.on?"Chat on WhatsApp now":"Message us on WhatsApp"}</a>
        <span class="pop-note">WhatsApp: 10:00 am to 9:00 pm IST</span></div></div>`);
    const close=()=>{ pop.remove(); document.removeEventListener("keydown",key); };
    const key=e=>{ if(e.key==="Escape") close(); };
    pop.addEventListener("click",e=>{ if(e.target===pop || e.target.closest(".pop-x") || e.target.closest("[data-close]")) close(); });
    document.addEventListener("keydown",key);
    document.body.appendChild(pop); pop.querySelector(".pop-x").focus();
  }
})();

/* ================= ENQUIRY ASSISTANT ================= */
(function(){
  const fab=$("#chatFab"), panel=$("#chatPanel"), log=$("#chatLog"), opts=$("#chatOpts"), form=$("#chatForm"), input=$("#chatInput");
  let started=false, step=null, lead={};
  const scroll=()=>{ log.scrollTop=log.scrollHeight; };
  const say=(html,who="bot")=>{ const d=document.createElement("div"); d.className="msg "+who; d.innerHTML=fixLinks(html); log.appendChild(d); scroll(); };
  const bot=(html,delay=450)=>new Promise(r=>{ const t=document.createElement("div"); t.className="msg bot typing"; t.innerHTML="<span></span><span></span><span></span>"; log.appendChild(t); scroll(); setTimeout(()=>{ t.remove(); say(html); r(); },delay); });
  const chips=list=>{ opts.innerHTML=list.map((c,i)=>`<button type="button" data-i="${i}">${c[0]}</button>`).join(""); opts.querySelectorAll("button").forEach(b=>b.onclick=()=>{ const c=list[b.dataset.i]; say(esc(c[0]),"me"); opts.innerHTML=""; c[1](); }); };
  const open=()=>{ panel.hidden=false; fab.setAttribute("aria-expanded","true"); const bd=fab.querySelector(".badge"); if(bd) bd.remove(); if(window.innerWidth<768) document.body.style.overflow="hidden"; if(!started){ started=true; greet(); } setTimeout(()=>{ if(window.innerWidth>=768) input.focus(); },50); };
  const close=()=>{ panel.hidden=true; fab.setAttribute("aria-expanded","false"); document.body.style.overflow=""; };
  fab.onclick=()=> panel.hidden?open():close();
  $("#chatClose").onclick=close;
  document.addEventListener("keydown",e=>{ if(e.key==="Escape") close(); });

  const dental=async()=>{ await bot(`JaneMED also arranges dental treatment in Mumbai, including implants, crowns, veneers, root canal treatment and smile makeovers. <a href="#dentistry">Dentistry →</a>`,600); chips([["Request a consultation",()=>{ lead.proc="Dentistry"; startLead(); }],["Main menu",()=>menu()]]); };
  const sights=async()=>{ await bot(`Many patients explore Mumbai or Maharashtra before surgery, or once their surgeon clears them. <a href="#travelindia">Travel India ideas →</a>`,600); chips([["Book a consultation",startLead],["Main menu",()=>menu()]]); };
  const MAIN=()=>[["Book a consultation",startLead],["Procedures",procs],["Dentistry",dental],["Costs",costs],["Travel & visa",travel],["Recovery",recov],["Talk to a person",human]];
  const menu=async(msg="Is there anything else I can help with?")=>{ step=null; await bot(msg); chips(MAIN()); };
  const greet=async()=>{ await bot("Hello! I'm the JaneMED assistant. 👋",300); await bot("I can answer questions about procedures, costs, travel and recovery, or help you request a consultation. What would you like to do?",600); chips(MAIN()); };
  const procs=async()=>{ await bot("Which area are you interested in?"); chips(CAT_ORDER.map(k=>[CATS[k].name,()=>procInfo(k)]).concat([["Main menu",()=>menu("What can I help with?")]])); };
  const procInfo=async k=>{ const c=CATS[k]; lead.proc=c.name;
    await bot(`<b>${c.long}</b><br>${esc(c.what)}<br><br>Procedures include ${c.procs.slice(0,5).map(id=>PROCS[id].name.toLowerCase()).join(", ")}${c.procs.length>5?" and more":""}.<br><a href="#${k}">Read the ${c.short} page →</a>`,700);
    chips([["Request a consultation for this",startLead],["Other procedures",procs],["Main menu",()=>menu()]]); };
  const costs=async()=>{ await bot("Good news: there are no waiting lists, and you get an extra 5% off when you book 4 months or more in advance.",500); await bot("Every estimate is individual. It depends on the procedure, its complexity, how many procedures you combine, the hospital, anaesthesia, and your recovery and accommodation needs.",700); await bot(`After a surgeon reviews your case, you get a written estimate listing exactly what is included. <a href="#costs">How costs work →</a>`); chips([["Request my estimate",()=>{ lead.estimate=true; startLead(); }],["Main menu",()=>menu()]]); };
  const travel=async()=>{ await bot("Most patients travel on India's e-Medical Visa, applied for online at least 4 days before arrival. Up to two companions can travel on e-Medical Attendant Visas. Your coordinator arranges the hospital letter you need.",700); await bot(`Rules can change, so always check the official site, indianvisaonline.gov.in. <a href="#visa">Our e-Visa guide →</a>`); chips([["How long will I stay?",recov],["Book a consultation",startLead],["Main menu",()=>menu()]]); };
  const recov=async()=>{ await bot("You recover first in hospital, then for a period in Mumbai with check-ups. You fly home only once your surgeon clears you, and follow-up continues by video. The exact length of stay depends on your procedures and is in your treatment plan.",800); await bot(`<a href="#recovery">Recovery & aftercare →</a>`,300); chips([["Book a consultation",startLead],["Main menu",()=>menu()]]); };
  const human=async()=>{ await bot(`A patient coordinator can help you directly on WhatsApp, 10:00 am to 9:00 pm IST.<div class="acts"><a class="wa" href="${WA}?text=${encodeURIComponent("Hi JaneMED, I have a question.")}" target="_blank" rel="noopener">Chat on WhatsApp</a><a class="em" href="mailto:${EMAIL}">Email ${EMAIL}</a></div>`,500); await bot(`WhatsApp: <b>${WA_TXT}</b>`,250); chips([["Main menu",()=>menu()]]); };
  const startLead=async()=>{ step="name"; await bot(lead.estimate?"Happy to help with an estimate. A few quick questions so a coordinator can reply. What's your first name?":"Great. A few quick questions so a coordinator can reply. What's your first name?"); input.placeholder="Your first name"; if(window.innerWidth>=768) input.focus(); };
  const askProc=async()=>{ if(lead.proc){ await bot(`Thanks, ${esc(lead.name)}. Is this about <b>${lead.proc}</b>?`); chips([["Yes",askCountry],["Something else",()=>{ lead.proc=null; askProc(); }]]); return; }
    await bot(`Thanks, ${esc(lead.name)}. Which procedure are you interested in?`); chips(CAT_ORDER.map(k=>[CATS[k].name,()=>{ lead.proc=CATS[k].name; askCountry(); }]).concat([["Dentistry",()=>{ lead.proc="Dentistry"; askCountry(); }],["Not sure yet",()=>{ lead.proc="Not sure yet"; askCountry(); }]])); };
  const askCountry=async()=>{ step="country"; await bot("Which country are you travelling from?"); input.placeholder="Your country"; if(window.innerWidth>=768) input.focus(); };
  const askTime=async()=>{ await bot("When are you hoping to have surgery?"); chips(["Within 3 months","3 to 6 months","6 to 12 months","Just researching"].map(t=>[t,()=>{ lead.time=t; askMethod(); }])); };
  const askMethod=async()=>{ await bot("How would you like your consultation?"); chips(["Video","Phone","Email"].map(t=>[t,()=>{ lead.method=t; askCond(); }])); };
  const askCond=async()=>{ step="cond"; await bot("Do you have any medical conditions we should know about, such as diabetes, high blood pressure or allergies? Type them below, or tap None."); input.placeholder="Medical conditions"; chips([["None",()=>{ step=null; input.placeholder="Type your question"; lead.cond="None"; finish(); }]]); };
  const finish=async()=>{
    const msg=`Hi JaneMED, I'd like ${lead.estimate?"a treatment estimate":"a consultation"}.\nName: ${lead.name}\nProcedure: ${lead.proc}\nCountry: ${lead.country}\nTimeframe: ${lead.time}\nPreferred consultation: ${lead.method}\nMedical conditions: ${lead.cond||"Not specified"}`;
    const rows=[["Name",lead.name],["Procedure",lead.proc],["Country",lead.country],["Timeframe",lead.time],["Consultation",lead.method],["Medical conditions",lead.cond||"Not specified"]].map(r=>`<div><b>${r[0]}</b><span>${esc(r[1])}</span></div>`).join("");
    await bot(`Here's your enquiry:<div class="sum">${rows}</div>`,600);
    await bot(`Send it to our coordinators. Tap WhatsApp for the fastest reply.<div class="acts"><a class="wa" href="${WA}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">Send on WhatsApp</a><a class="em" href="mailto:${EMAIL}?subject=${encodeURIComponent((lead.estimate?"Estimate":"Consultation")+" enquiry: "+lead.name)}&body=${encodeURIComponent(msg)}">Send by email</a></div>`,500);
    await bot(`Have medical reports or photos? Attach them in WhatsApp or email when you send your enquiry.`,300);
    chips([["Start again",()=>{ lead={}; menu("What would you like to do?"); }],["Main menu",()=>menu()]]); };
  const procByWord = (k)=>()=>procInfo(k);
  const KEYS=[
    [/\b(hi|hello|hey|namaste)\b/,()=>menu("Hello! What can I help you with?")],
    [/(book|consult|appointment|enquir|inquir|contact me)/,startLead],
    [/(cost|price|fee|how much|estimate|charges|package|afford)/,costs],
    [/(blog|article|guide|read more)/,async()=>{ await bot(`Our blog has practical guides on procedures, recovery and travelling to India for surgery. <a href="#blog">Read the blog →</a>`,500); chips([["Main menu",()=>menu()]]); }],
    [/(visa|flight|airport|passport|companion)/,travel],
    [/(recover|aftercare|after care|how long|stay|fly home|dilat|follow)/,recov],
    [/(ffs|feminis|feminiz|face|facial|nose|rhino|jaw|chin|cheek|lip|brow|forehead|eyelid|bleph|facelift)/,procByWord("ffs")],
    [/(vagin|ppv|peritone|bottom|srs|grs|sigmoid|penile|gender reassign|gender confirm)/,procByWord("vaginoplasty")],
    [/(mommy|mummy|mom makeover|post.?pregnan|after pregnan|after delivery|post.?delivery|c.?section)/,async()=>{ await bot(`Our Mommy Makeover package combines breast and tummy procedures after pregnancy, such as a breast lift, tummy tuck and liposuction, in one trip. <a href="#mommy-makeover">Mommy Makeover →</a>`,600); chips([["Request an estimate",()=>{ lead.proc="Mommy Makeover"; lead.estimate=true; startLead(); }],["Main menu",()=>menu()]]); }],
    [/(wait|waiting|discount|offer|early)/,async()=>{ await bot("There are no waiting lists. Book your surgery whenever suits you, and get an extra 5% off when you book 4 months or more in advance.",500); chips([["Book a consultation",startLead],["Main menu",()=>menu()]]); }],
    [/(laser eye|lasik|smile surgery|eye surgery|glasses|spectacles|contact lens|vision)/,async()=>{ await bot(`JaneMED also arranges laser eye surgery in Mumbai, including LASIK, SMILE and PRK. <a href="#laser-eye">Laser eye surgery →</a>`,600); chips([["Request a consultation",()=>{ lead.proc="Laser eye surgery"; startLead(); }],["Main menu",()=>menu()]]); }],
    [/(dental|dentist|teeth|tooth|veneer|crown|root canal|smile|aligner|whiten|denture)/,dental],
    [/(sightsee|tourism|tourist|explore|holiday|vacation|goa|taj|elephanta|lonavala|maharashtra|travel india)/,sights],
    [/(travel)/,travel],
    [/(breast|top surgery|implant|augment|boob)/,procByWord("breast")],
    [/(lipo|tummy|bbl|butt|hip|body|contour|fat)/,procByWord("body")],
    [/(hair|fue|fut|hairline|bald)/,procByWord("hair")],
    [/(surgeon|doctor|dr\.?\b|qualif|experience)/,async()=>{ await bot(`Every surgery is performed by JaneMED's own surgeons: plastic surgeons, a gynaecologist, laparoscopic surgeons and a dentist, with decades of combined experience. <a href="#surgeons">Our surgeons →</a>`,600); chips([["Book a consultation",startLead],["Main menu",()=>menu()]]); }],
    [/(hospital|clinic|facility|where)/,async()=>{ await bot(`Surgery takes place at our affiliated hospitals, including KMS Hospital, Global Hospitals, Fortis Healthcare and Reliance. Our office is in Vashi, Navi Mumbai. <a href="#hospitals">Hospitals →</a>`,600); chips([["Book a consultation",startLead],["Main menu",()=>menu()]]); }],
    [/(safe|risk|complication)/,async()=>{ await bot(`All surgery carries risk. Your surgeon explains the specific risks of your procedures before you decide. <a href="#safety">Safety & quality →</a>`,600); chips([["Book a consultation",startLead],["Main menu",()=>menu()]]); }],
    [/(human|person|agent|whatsapp|call|phone|talk|speak|number|email)/,human],
    [/(thank|thanks|\bok\b|great|bye)/,()=>menu("You're welcome! Anything else I can help with?")]
  ];
  form.addEventListener("submit",async e=>{
    e.preventDefault(); const t=input.value.trim(); if(!t) return;
    say(esc(t),"me"); input.value=""; opts.innerHTML="";
    if(step==="name"){ step=null; input.placeholder="Type your question"; lead.name=t.split(" ")[0].replace(/^./,c=>c.toUpperCase()); return askProc(); }
    if(step==="cond"){ step=null; input.placeholder="Type your question"; lead.cond=t; return finish(); }
    if(step==="country"){ step=null; input.placeholder="Type your question"; lead.country=t; return askTime(); }
    const low=t.toLowerCase(); const hit=KEYS.find(k=>k[0].test(low));
    if(hit) return hit[1]();
    await bot("I'm not sure about that one, but a patient coordinator can answer it.",500); chips([["Talk to a person",human],["Book a consultation",startLead],["Main menu",()=>menu("What can I help with?")]]);
  });
})();
})();
