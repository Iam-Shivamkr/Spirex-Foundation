const money=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
const getBookings=()=>{try{return JSON.parse(localStorage.getItem("travelBookings")||"[]")}catch{return[]}};
const saveBookings=b=>localStorage.setItem("travelBookings",JSON.stringify(b));
const byId=id=>document.getElementById(id);
function showModal(html){const m=byId("modalRoot");if(!m)return;m.innerHTML=`<div class="modal-backdrop show" role="dialog" aria-modal="true"><div class="modal"><button class="modal-close" aria-label="Close" onclick="closeModal()">×</button>${html}</div></div>`;m.querySelector(".modal-backdrop").addEventListener("click",e=>{if(e.target.classList.contains("modal-backdrop"))closeModal()})}
function closeModal(){const m=byId("modalRoot");if(m)m.innerHTML=""}
function packageById(id){return packages.find(p=>p.id===id)}
function destinationByName(name){return destinations.find(d=>d.name.toLowerCase()===name.toLowerCase())}
function openPackage(id){const p=packageById(id);if(!p)return;showModal(`<span class="tag">${p.type}</span><h2>${p.title}</h2><img class="card-img" src="${p.image}" alt="${p.destination}" style="border-radius:14px;margin:18px 0"><div class="package-meta"><span>📍 ${p.destination}</span><span>🗓 ${p.duration} days / ${p.nights} nights</span><span>⭐ ${p.rating}</span></div><p>${money(p.price)} per person</p><h3>What's included</h3><p>${p.hotel} · ${p.transport}</p><ul>${p.activities.map(x=>`<li>${x}</li>`).join("")}</ul><h3>Itinerary</h3><ol>${p.itinerary.map(x=>`<li>${x}</li>`).join("")}</ol><button class="btn" onclick="startBooking('${p.id}')">Book this trip →</button>`)}
function startBooking(id){sessionStorage.setItem("selectedPackage",id);location.href="bookings.html#new"}
function createRef(){return "TRV-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,6).toUpperCase()}
function searchPackages(form){const fd=new FormData(form);const dest=(fd.get("destination")||"").toLowerCase();const type=fd.get("type")||"";return packages.filter(p=>(!dest||p.destination.toLowerCase().includes(dest)||p.title.toLowerCase().includes(dest))&&(!type||p.type===type))}
function destCard(d){return `<article class="dest-card"><img class="card-img" src="${d.image}" alt="${d.name}" loading="lazy"><div class="card-body"><div class="card-top"><div><h3>${d.name}, ${d.country}</h3><span class="muted small">Best: ${d.best}</span></div><span class="rating">★ ${d.rating}</span></div><p>${d.description}</p><div class="card-bottom"><span class="price">${money(d.price)} <small>from / person</small></span><button class="btn secondary" onclick="showDestination('${d.id}')">Explore ↗</button></div></div></article>`}
function packageCard(p){return `<article class="package-card"><img class="card-img" src="${p.image}" alt="${p.title}" loading="lazy"><div class="card-body"><span class="tag">${p.type}</span><div class="card-top" style="margin-top:12px"><h3>${p.title}</h3><span class="rating">★ ${p.rating}</span></div><div class="package-meta"><span>📍 ${p.destination}</span><span>🗓 ${p.duration} days</span></div><p class="muted small">${p.activities.slice(0,2).join(" · ")}</p><div class="card-bottom"><span class="price">${money(p.price)} <small>/ person</small></span><button class="btn" onclick="openPackage('${p.id}')">Details</button></div></div></article>`}
function showDestination(id){const d=destinations.find(x=>x.id===id);if(!d)return;const list=packages.filter(p=>p.destination===d.name);showModal(`<img class="card-img" src="${d.image}" style="border-radius:14px" alt="${d.name}"><h2>${d.name}, ${d.country}</h2><p>${d.description}</p><p><b>Best time to visit:</b> ${d.best} · <b>From:</b> ${money(d.price)}</p><h3>Available experiences</h3>${list.length?list.map(p=>`<p>${p.title} — ${money(p.price)} <button class="btn secondary" onclick="openPackage('${p.id}')">View</button></p>`).join(""):"<p>New packages coming soon.</p>"}`)}
document.addEventListener("DOMContentLoaded",()=>{
  const toggle=byId("menuToggle");
  const links=byId("navLinks");
  if(toggle&&links){
    toggle.setAttribute("aria-label","Toggle navigation");
    toggle.setAttribute("aria-expanded","false");
    toggle.addEventListener("click",()=>{
      const open=links.classList.toggle("open");
      toggle.setAttribute("aria-expanded",String(open));
    });
    links.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded","false");
    }));
  }
  document.querySelectorAll("[data-year]").forEach(e=>e.textContent=new Date().getFullYear());
});
document.addEventListener("error",e=>{
  if(e.target instanceof HTMLImageElement&&e.target.dataset.fallback!== "true"){
    e.target.dataset.fallback="true";
    e.target.src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='500'%3E%3Crect width='100%25' height='100%25' fill='%23dff7f3'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%230d9f9a' font-family='Arial' font-size='28'%3EWanderly%3C/text%3E%3C/svg%3E";
  }
},true);
