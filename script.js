const $=s=>document.querySelector(s);
$("#year").textContent=new Date().getFullYear();
const nav=$("#navLinks"),menu=$("#menuToggle");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderPackages(){
 const grid=$("#packageGrid"),items=window.AVENTRA_PACKAGES||[];
 if(!items.length){grid.innerHTML='<p>No destinations added yet. Edit public/packages.js.</p>';return;}
 grid.innerHTML=items.map(p=>`<article class="destination-card" data-tilt>
  <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">
  <span class="card-tag">${esc(p.tag||"Explore")}</span>
  <div class="card-content"><div class="region">${esc(p.region||"INDIA")}</div><h3>${esc(p.name)}</h3><p>${esc(p.description||"A journey made around you.")}</p>
  <div class="card-meta"><span>${esc(p.duration||"Flexible dates")}</span><b>${esc(p.price||"Custom quote")}</b></div>
  <a class="card-action" href="#enquiry" data-package="${esc(p.name)}">Explore this journey <span>↗</span></a></div></article>`).join("");
}
renderPackages();
document.addEventListener("click",e=>{
 const p=e.target.closest("[data-package]");if(p){$("#enquiryType").value="Tour package";document.querySelector('#quickForm [name="package"]').value=p.dataset.package;}
 const t=e.target.closest("[data-enquiry-type]");if(t)$("#enquiryType").value=t.dataset.enquiryType;
});

async function send(form,msg,extra={}){
 const btn=form.querySelector('button[type="submit"]'),original=btn.innerHTML;
 btn.disabled=true;btn.textContent="Sending...";msg.classList.remove("error");msg.textContent="";
 try{
  const payload={...Object.fromEntries(new FormData(form).entries()),...extra};
  const res=await fetch("/api/enquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
  const data=await res.json();if(!res.ok||!data.ok)throw new Error(data.message||"Unable to send enquiry.");
  msg.textContent=data.message;form.reset();
 }catch(err){msg.textContent=err.message||"Please try again.";msg.classList.add("error");}
 finally{btn.disabled=false;btn.innerHTML=original;}
}
// Submit customer enquiries directly to Netlify Forms

async function submitNetlifyForm(form, messageElement) {
    const button = form.querySelector('button[type="submit"]');
    const originalText = button.textContent;

    button.disabled = true;
    button.textContent = "Submitting...";
    messageElement.textContent = "";
    messageElement.classList.remove("error");

    try {
        const formData = new FormData(form);

        const response = await fetch("/", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams(formData).toString()
        });

        if (!response.ok) {
            throw new Error("Submission failed");
        }

        messageElement.textContent =
            "Thank you! Your enquiry has been submitted successfully. Our team will contact you soon.";

        form.reset();

    } catch (error) {
        messageElement.textContent =
            "Something went wrong. Please try again later.";

        messageElement.classList.add("error");

    } finally {
        button.disabled = false;
        button.textContent = originalText;
    }
}


// Custom itinerary form
$("#customForm").addEventListener("submit", function(e) {
    e.preventDefault();

    submitNetlifyForm(
        this,
        $("#customMessage")
    );
});


// Quick enquiry form
$("#quickForm").addEventListener("submit", function(e) {
    e.preventDefault();

    submitNetlifyForm(
        this,
        $("#quickMessage")
    );
});

// Multi-layer parallax: subtle mouse movement on desktop.
if(matchMedia("(hover:hover) and (pointer:fine)").matches){
 document.addEventListener("mousemove",e=>{
  const x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);
  document.querySelectorAll("[data-depth]").forEach(el=>{
   const d=Number(el.dataset.depth||.02);
   el.style.transform=`translate3d(${x*35*d*20}px,${y*35*d*20}px,0)`;
  });
 });
 // Interactive 3D destination cards.
 document.querySelectorAll("[data-tilt]").forEach(card=>{
  card.addEventListener("mousemove",e=>{
   const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   card.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*6}deg) translateY(-5px)`;
  });
  card.addEventListener("mouseleave",()=>card.style.transform="");
 });
}
// Reveal sections as they enter the viewport.
const revealTargets=document.querySelectorAll(".intro-row,.promise-row,.destination-card,.manifesto-copy,.rental-copy,.rental-visual,.custom-heading,.trip-form,.contact-copy,.quick-form");
revealTargets.forEach(el=>el.classList.add("reveal"));
if("IntersectionObserver"in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}
 }),{threshold:.12});
 revealTargets.forEach(el=>observer.observe(el));
}else revealTargets.forEach(el=>el.classList.add("visible"));
