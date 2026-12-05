const cfg=JSON.parse(localStorage.getItem("vexonSettings")||"null")||window.SITE_CONFIG;
const wa=(text="Hi Vexon Editor, I want a video edit.")=>`https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(text)}`;
function apply(){document.querySelectorAll(".wa-link").forEach(a=>a.href=wa());document.querySelectorAll(".wa-number").forEach(e=>e.textContent="");
document.querySelectorAll(".order").forEach(a=>a.onclick=()=>open(wa(`Hi Vexon Editor, I want: ${a.dataset.service}`),"_blank"));}
const works=(window.SITE_CONFIG&&window.SITE_CONFIG.portfolio)||[];
const grid=document.getElementById("workGrid");
function addWork(src,isVideo=false){const el=document.createElement("article");el.className="work";el.innerHTML=`${isVideo?`<video src="${src}" controls playsinline></video>`:`<img src="${src}" alt="" loading="lazy">`}`;grid.prepend(el)}
function addReel(w){const el=document.createElement("a");el.className="work reel-card";el.href=w.url;el.target="_blank";el.rel="noopener";el.setAttribute("aria-label","Watch video");el.innerHTML=`<span class="reel-art ${w.art}"><i>▶</i></span>`;grid.append(el)}
works.forEach(addReel);
document.getElementById("uploadInput").onchange=e=>{[...e.target.files].reverse().forEach(f=>addWork(URL.createObjectURL(f),f.type.startsWith("video")));e.target.value="";document.getElementById("work").scrollIntoView({behavior:"smooth"})};
const reviews=[["Ahmed","Fast editing and captions were perfect. Video looked premium."],["Sara","Hook was strong. People watched till the end."],["Ali","Clean motion graphics and quick delivery. Recommended."]];
document.getElementById("reviewGrid").innerHTML=reviews.map(r=>`<article class="review"><div class="stars">★★★★★</div><p>“${r[1]}”</p><b>${r[0]}</b></article>`).join("");
function socialUrl(k,v){if(!v)return"#";if(v.startsWith("http"))return v;const h=v.replace("@","");return{tiktok:`https://www.tiktok.com/@${h}`,instagram:`https://instagram.com/${h}`,youtube:`https://youtube.com/@${h}`,facebook:`https://facebook.com/${h}`,x:`https://x.com/${h}`}[k]}
function renderSocials(){document.getElementById("socialGrid").innerHTML=Object.entries(cfg.socials).map(([k,v])=>`<a class="social ${k==="tiktok"?"hot":""}" target="_blank" rel="noopener" href="${socialUrl(k,v)}"><b>${k[0].toUpperCase()+k.slice(1)}</b><span>${v?"@"+v.replace("@",""):"Add in Settings"}</span></a>`).join("")}
document.getElementById("feedbackForm").onsubmit=e=>{e.preventDefault();open(wa(`Feedback for Vexon Editor\nName: ${fbName.value}\nRating: ${fbStars.value}\n${fbText.value}`),"_blank")};
const dlg=document.getElementById("settings");settingsBtn.onclick=()=>{setWhatsapp.value=cfg.whatsapp;setTiktok.value=cfg.socials.tiktok||"";setInstagram.value=cfg.socials.instagram||"";setYoutube.value=cfg.socials.youtube||"";setFacebook.value=cfg.socials.facebook||"";setX.value=cfg.socials.x||"";dlg.showModal()};
saveSettings.onclick=()=>{cfg.whatsapp=setWhatsapp.value.replace(/\D/g,"");cfg.whatsappDisplay=cfg.whatsapp;cfg.socials={tiktok:setTiktok.value,instagram:setInstagram.value,youtube:setYoutube.value,facebook:setFacebook.value,x:setX.value};localStorage.setItem("vexonSettings",JSON.stringify(cfg));apply();renderSocials();dlg.close()};
apply();renderSocials();
// Pointer tilt + parallax (static-host friendly)
if(matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.querySelectorAll('.phone,.work,.services article,.review,.social').forEach(el=>{
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*8}deg) translateY(-6px) translateZ(18px)`});
  el.addEventListener('pointerleave',()=>el.style.transform='');
 });
 addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;document.querySelector('.phones').style.transform=`translate3d(${x*16}px,${y*12}px,0) rotateY(${x*4}deg)`;document.querySelector('.g1').style.transform=`translate(${x*40}px,${y*30}px)`});
}
