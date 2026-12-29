import{c as r}from"./config-DAto43xD.js";const R="/prayer-beads/assets/amethyst-DQaBMj5H.jpg",Z="/prayer-beads/assets/black-obsidian-z_rsaAZw.jpg",K="/prayer-beads/assets/citrine-C6RpaZL5.jpg",W="/prayer-beads/assets/clear-quartz-D9LbH_0R.jpg",U="/prayer-beads/assets/collection-showcase-MoUmgNCP.jpg",Q="/prayer-beads/assets/hero-malas-CWqhFW3K.jpg",G="/prayer-beads/assets/logo-BULh4pf4.svg",J="/prayer-beads/assets/rose-quartz-DAMumdWJ.jpg",X="/prayer-beads/assets/tigers-eye-DZ-CXrDs.jpg",f=[{id:"amethyst",name:"Amethyst Crystal Prayer Beads",category:"Meditation",price:1750,currency:"LKR",size:"8mm",sizePrices:{"8mm":1750,"10mm":2750},material:"Natural Amethyst Crystal",beadCount:108,description:"Calmness, intuition & deep meditation",image:"src/assets/images/amethyst.jpg",swatch:"#6E6D8C",inStock:!0},{id:"clear-quartz",name:"Clear Quartz Prayer Beads",category:"Temple Offering",price:1750,currency:"LKR",size:"8mm",sizePrices:{"8mm":1750,"10mm":2750},material:"Natural Clear Quartz Crystal",beadCount:108,description:"Amplification, clarity & temple offerings",image:"src/assets/images/clear-quartz.jpg",swatch:"#DCE2E4",inStock:!0},{id:"rose-quartz",name:"Rose Quartz Prayer Beads",category:"Compassion",price:1750,currency:"LKR",size:"8mm",sizePrices:{"8mm":1750,"10mm":2750},material:"Natural Rose Quartz Crystal",beadCount:108,description:"Compassion, harmony & emotional balance",image:"src/assets/images/rose-quartz.jpg",swatch:"#A8242F",inStock:!0},{id:"tigers-eye",name:"Tiger’s Eye Prayer Beads",category:"Focus",price:1750,currency:"LKR",size:"8mm",sizePrices:{"8mm":1750,"10mm":2750},material:"Natural Tiger’s Eye Stone",beadCount:108,description:"Grounding, focus & protective energy",image:"src/assets/images/tigers-eye.jpg",swatch:"#3D6A45",inStock:!0},{id:"citrine",name:"Citrine Crystal Prayer Beads",category:"Positivity",price:1750,currency:"LKR",size:"8mm",sizePrices:{"8mm":1750,"10mm":2750},material:"Natural Citrine Crystal",beadCount:108,description:"Abundance, positivity & mental clarity",image:"src/assets/images/citrine.jpg",swatch:"#C68A2C",inStock:!0},{id:"black-obsidian",name:"Black Obsidian Prayer Beads",category:"Protection",price:1750,currency:"LKR",size:"8mm",sizePrices:{"8mm":1750,"10mm":2750},material:"Natural Black Obsidian",beadCount:108,description:"Shielding, grounding & releasing negativity",image:"src/assets/images/black-obsidian.jpg",swatch:"#3B6C82",inStock:!0}],Y=Object.assign({"../assets/images/amethyst.jpg":R,"../assets/images/black-obsidian.jpg":Z,"../assets/images/citrine.jpg":K,"../assets/images/clear-quartz.jpg":W,"../assets/images/collection-showcase.jpg":U,"../assets/images/hero-malas.jpg":Q,"../assets/images/logo.svg":G,"../assets/images/rose-quartz.jpg":J,"../assets/images/tigers-eye.jpg":X}),V=Object.entries(Y).reduce((e,[t,a])=>{const s=t.split("/").pop();return e[s]=a,e},{});function C(e){if(!e)return"";if(/^https?:\/\//i.test(e)||e.startsWith("data:"))return e;const t=e.split("/").pop();return V[t]||e}const ee=`
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.82 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.14.11-1.83-.11-.42-.14-.97-.32-1.66-.62-2.93-1.26-4.84-4.21-4.98-4.4-.15-.2-1.19-1.58-1.19-3.02 0-1.43.75-2.14 1.02-2.43.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.25.6.85 2.06.92 2.21.08.15.13.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.15.2-.3.39-.25.66-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.08.13.08.72-.16 1.4Z"/>
  </svg>
`,l=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),g=(e,t=r.currencySymbol)=>`${t} ${Number(e).toLocaleString("en-LK")}`,$=e=>`https://wa.me/${r.whatsappNumber}?text=${encodeURIComponent(e)}`,A=(e,t)=>e.replace(/\{(\w+)\}/g,(a,s)=>t[s]!==void 0?String(t[s]):""),p=e=>e.sizePrices&&Object.keys(e.sizePrices).length>0?e.sizePrices:{[e.size||r.defaultSize]:e.price},L=(e,t)=>p(e)[t]??e.price,b={};f.forEach(e=>{const t=Object.keys(p(e));b[e.id]=t.includes(e.size)?e.size:t[0]});const y={category:"All",size:"All"};var M;const d={productId:null,size:r.defaultSize,qty:1,zoneId:((M=r.deliveryZones[0])==null?void 0:M.id)??"",lastFocusedEl:null};function te(){const e=document.getElementById("mobile-menu-btn"),t=document.getElementById("mobile-nav-panel");if(!e||!t)return;const a=s=>{t.hidden=!s,e.setAttribute("aria-expanded",String(s))};e.addEventListener("click",()=>{a(t.hidden)}),t.querySelectorAll("a").forEach(s=>{s.addEventListener("click",()=>a(!1))}),document.addEventListener("keydown",s=>{s.key==="Escape"&&!t.hidden&&a(!1)})}function j(e){e.classList.add("is-visible");const t=e.closest(".img-skeleton");t&&t.classList.add("is-loaded")}function P(e,t,a,s=r.beadCount){const n=e.closest(".img-skeleton");if(!n||n.dataset.fallbackApplied==="true")return;n.dataset.fallbackApplied="true",n.classList.add("is-fallback"),e.style.display="none";const i=document.createElement("div");i.className="img-fallback-content",i.innerHTML=`
    <svg width="52" height="52" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="29" r="19" stroke="${l(a||"#4A5D4E")}" stroke-width="4.5" stroke-dasharray="1 6.5" stroke-linecap="round"/>
      <circle cx="32" cy="49" r="3" fill="#C5A059"/>
      <path d="M30 52L27 60H37L34 52" stroke="#C5A059" stroke-width="1.4" stroke-linejoin="round"/>
    </svg>
    <p class="img-fallback-title">${l(t||r.storeName)}</p>
    <p class="img-fallback-sub">${l(s)} Natural Crystal Beads</p>
  `,n.appendChild(i)}function I(e,t,a,s){e&&(e.complete?e.naturalWidth>0?j(e):P(e,t,a,s):(e.addEventListener("load",()=>j(e),{once:!0}),e.addEventListener("error",()=>P(e,t,a,s),{once:!0})))}function se(){document.querySelectorAll("[data-store-name]").forEach(c=>{c.textContent=r.storeName}),document.querySelectorAll("[data-country-label]").forEach(c=>{c.textContent=r.countryLabel}),document.querySelectorAll("[data-store-tagline]").forEach(c=>{c.textContent=r.tagline});const e=document.getElementById("current-year");e&&(e.textContent=String(new Date().getFullYear()));const t=document.getElementById("catalog-footnote");if(t&&r.deliveryZones.length>0){const c=r.deliveryZones.map(u=>`${u.label} +${g(u.fee)}`).join(" / ");t.textContent=`Orders are placed only via WhatsApp · No card payment needed · Delivery fee applies (${c})`}const a=A(r.generalInquiryTemplate,{storeName:r.storeName,beadCount:r.beadCount}),s=A(r.bulkInquiryTemplate,{storeName:r.storeName,beadCount:r.beadCount}),n=$(a);["header-whatsapp-btn","footer-whatsapp-link","floating-whatsapp-btn"].forEach(c=>{const u=document.getElementById(c);u&&(u.href=n)});const i=document.getElementById("craft-whatsapp-link");i&&(i.href=$(s));const o=document.getElementById("hero-image");if(o){const c=C(r.heroImage);c&&(o.src=c),I(o,"Authentic Crystal Prayer Beads","#4A5D4E")}const m=document.getElementById("showcase-image");if(m){const c=C(r.showcaseImage);c&&(m.src=c),I(m,"Natural Crystal Mala Collection","#4A5D4E")}}function ae(){return["All",...[...new Set(f.map(t=>t.category).filter(Boolean))]]}function ne(){const e=new Set;return f.forEach(t=>{Object.keys(p(t)).forEach(a=>e.add(a))}),["All",...e]}function re(){return f.filter(e=>{const t=y.category==="All"||e.category===y.category,a=y.size==="All"||Object.prototype.hasOwnProperty.call(p(e),y.size);return t&&a})}function ie(){const e=document.getElementById("category-filters"),t=document.getElementById("size-filters"),a=document.getElementById("filter-reset-btn");e&&(e.innerHTML=ae().map(s=>{const n=s===y.category;return`
          <button
            type="button"
            class="filter-pill tap-press${n?" is-active":""}"
            data-filter-category="${l(s)}"
            aria-pressed="${n}"
          >
            ${l(s)}
          </button>
        `}).join("")),t&&(t.innerHTML=ne().map(s=>{const n=s===y.size,i=s==="All"?"All Sizes":s;return`
          <button
            type="button"
            class="filter-pill tap-press${n?" is-active":""}"
            data-filter-size="${l(s)}"
            aria-pressed="${n}"
          >
            ${l(i)}
          </button>
        `}).join("")),e&&e.addEventListener("click",s=>{const n=s.target.closest("[data-filter-category]");n&&(y.category=n.dataset.filterCategory,E(),v())}),t&&t.addEventListener("click",s=>{const n=s.target.closest("[data-filter-size]");if(!n)return;const i=n.dataset.filterSize;y.size=i,i!=="All"&&f.forEach(o=>{Object.prototype.hasOwnProperty.call(p(o),i)&&(b[o.id]=i)}),E(),v()}),a&&a.addEventListener("click",()=>{y.category="All",y.size="All",E(),v()})}function E(){document.querySelectorAll("[data-filter-category]").forEach(t=>{const a=t.dataset.filterCategory===y.category;t.classList.toggle("is-active",a),t.setAttribute("aria-pressed",String(a))}),document.querySelectorAll("[data-filter-size]").forEach(t=>{const a=t.dataset.filterSize===y.size;t.classList.toggle("is-active",a),t.setAttribute("aria-pressed",String(a))});const e=document.getElementById("filter-reset-btn");e&&(e.hidden=y.category==="All"&&y.size==="All")}function v(){const e=document.getElementById("product-grid"),t=document.getElementById("filter-count");if(!e)return;const a=re();if(t&&(t.textContent=`Showing ${a.length} of ${f.length} malas`),a.length===0){e.innerHTML=`
      <div class="empty-state">
        <p class="empty-state-title">No matching crystal malas</p>
        <p class="empty-state-desc">Try selecting a different category or bead size.</p>
        <button type="button" class="btn btn-outline tap-press" data-empty-reset>Show all malas</button>
      </div>
    `;const s=e.querySelector("[data-empty-reset]");s&&s.addEventListener("click",()=>{y.category="All",y.size="All",E(),v()});return}e.innerHTML=a.map(s=>{const n=p(s),i=Object.keys(n),o=n[b[s.id]]!==void 0?b[s.id]:i[0];b[s.id]=o;const m=s.currency||r.currencySymbol,c=L(s,o),u=s.beadCount||r.beadCount,z=l(s.name),N=l(s.description),T=l(s.category),D=l(s.material),_=l(s.swatch||"#4A5D4E"),H=C(s.image),S=s.inStock!==!1,F=i.map(k=>{const q=k===o;return`
            <button
              type="button"
              data-product-id="${l(s.id)}"
              data-size="${l(k)}"
              aria-pressed="${q}"
              class="size-toggle-btn tap-press${q?" is-active":""}"
            >
              ${l(k)}
            </button>
          `}).join("");return`
        <article class="product-card" data-card-id="${l(s.id)}">
          <div class="img-skeleton product-media">
            <img
              src="${l(H)}"
              alt="${z} — ${l(u)} beads"
              width="640"
              height="640"
              loading="lazy"
              decoding="async"
              data-product-title="${z}"
              data-product-swatch="${_}"
              data-product-beads="${l(u)}"
              class="product-img"
            />
            <span class="product-badge product-badge-left">
              <span class="swatch-dot" style="background-color: ${_};" aria-hidden="true"></span>
              <span>${l(u)} Beads</span>
            </span>
            <span class="product-badge product-badge-right">${T}</span>
            ${S?"":'<span class="product-badge product-badge-stock">Out of Stock</span>'}
          </div>

          <div class="product-body">
            <div class="product-info">
              <h3 class="product-name">${z}</h3>
              ${s.material?`<p class="product-material">${D}</p>`:""}
              <p class="product-desc">${N}</p>
            </div>

            <div class="product-controls">
              <div class="size-row">
                <span class="size-row-label">Size</span>
                <div class="size-toggle-group" role="group" aria-label="Select bead size for ${z}">
                  ${F}
                </div>
              </div>

              <div class="price-row">
                <span class="price-label">Price (<span class="card-size-label">${l(o)}</span>)</span>
                <p class="card-price tabular-nums">${g(c,m)}</p>
              </div>

              <button
                type="button"
                data-order-product="${l(s.id)}"
                class="btn btn-primary btn-block order-open-btn tap-press"
                ${S?"":"disabled"}
              >
                ${S?`${ee}<span>Order via WhatsApp</span>`:"<span>Currently Out of Stock</span>"}
              </button>
            </div>
          </div>
        </article>
      `}).join(""),e.querySelectorAll("img.product-img").forEach(s=>{I(s,s.dataset.productTitle,s.dataset.productSwatch,s.dataset.productBeads)})}function oe(){const e=document.getElementById("product-grid");e&&e.addEventListener("click",t=>{const a=t.target.closest(".size-toggle-btn");if(a){x(a.dataset.productId,a.dataset.size);return}const s=t.target.closest(".order-open-btn");s&&!s.disabled&&de(s.dataset.orderProduct,s)})}function x(e,t){const a=f.find(c=>c.id===e);if(!a)return;const s=p(a);if(s[t]===void 0)return;b[e]=t;const n=document.querySelector(`[data-card-id="${CSS.escape(e)}"]`);if(!n)return;n.querySelectorAll(".size-toggle-btn").forEach(c=>{const u=c.dataset.size===t;c.setAttribute("aria-pressed",String(u)),c.classList.toggle("is-active",u)});const i=a.currency||r.currencySymbol,o=n.querySelector(".card-price"),m=n.querySelector(".card-size-label");o&&(o.textContent=g(s[t],i)),m&&(m.textContent=t)}function ce(){const e=document.getElementById("delivery-options");e&&(e.innerHTML=r.deliveryZones.map((t,a)=>`
      <label class="delivery-option">
        <input
          type="radio"
          name="delivery-zone"
          value="${l(t.id)}"
          class="sr-only"
          ${a===0?"checked":""}
        />
        <div class="delivery-card">
          <div class="delivery-info">
            <span class="radio-dot" aria-hidden="true"></span>
            <div>
              <span class="delivery-label">${l(t.label)}</span>
              <span class="delivery-eta">${l(t.eta)}</span>
            </div>
          </div>
          <span class="delivery-fee tabular-nums">+ ${g(t.fee)}</span>
        </div>
      </label>
    `).join(""),e.addEventListener("change",t=>{t.target&&t.target.name==="delivery-zone"&&(d.zoneId=t.target.value,h())}))}function w(){return f.find(e=>e.id===d.productId)}function O(){return r.deliveryZones.find(e=>e.id===d.zoneId)||r.deliveryZones[0]}function le(e){const t=document.getElementById("modal-size-options");if(!t||!e)return;const a=p(e),s=e.currency||r.currencySymbol;t.innerHTML=Object.entries(a).map(([n,i])=>{const o=n===d.size;return`
        <button
          type="button"
          data-modal-size="${l(n)}"
          aria-pressed="${o}"
          class="modal-size-btn tap-press tabular-nums${o?" is-active":""}"
        >
          ${l(n)} · ${g(i,s)}
        </button>
      `}).join("")}function h(){const e=w();if(!e)return;const t=O(),a=e.currency||r.currencySymbol,s=L(e,d.size),n=s*d.qty,i=t?t.fee:0,o=n+i;document.getElementById("modal-bead-size").textContent=d.size,document.getElementById("modal-bead-count").textContent=String(e.beadCount||r.beadCount),document.getElementById("modal-unit-price").textContent=g(s,a),document.getElementById("qty-value").textContent=String(d.qty),document.getElementById("summary-subtotal-label").textContent=`Subtotal (${d.qty} × ${d.size})`,document.getElementById("summary-subtotal").textContent=g(n,a),document.getElementById("summary-delivery-label").textContent=`Delivery (${t?t.label:"Standard"})`,document.getElementById("summary-delivery").textContent=g(i,a),document.getElementById("summary-total").textContent=g(o,a);const m=document.getElementById("qty-minus");m&&(m.disabled=d.qty<=1),le(e)}function de(e,t){const a=f.find(u=>u.id===e);if(!a||a.inStock===!1)return;const s=p(a),n=Object.keys(s);d.productId=a.id,d.size=s[b[a.id]]!==void 0?b[a.id]:n[0],d.qty=1,d.lastFocusedEl=t||document.activeElement,document.getElementById("modal-product-name").textContent=a.name;const i=document.getElementById("modal-img-wrap");i.innerHTML="";const o=document.createElement("img");o.id="modal-product-img",o.src=C(a.image),o.alt=a.name,o.onerror=()=>{i.innerHTML=`
      <div class="modal-thumb-fallback">
        <svg width="28" height="28" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="30" r="18" stroke="${l(a.swatch||"#4A5D4E")}" stroke-width="5" stroke-dasharray="1 7" stroke-linecap="round"/>
          <circle cx="32" cy="49" r="3" fill="#C5A059"/>
        </svg>
      </div>
    `},i.appendChild(o);const m=document.querySelector(`input[name="delivery-zone"][value="${d.zoneId}"]`);m&&(m.checked=!0),h();const c=document.getElementById("order-modal");c.classList.add("is-open"),c.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden",window.setTimeout(()=>{const u=document.getElementById("order-close-btn");u&&u.focus()},60)}function B(){const e=document.getElementById("order-modal");e.classList.remove("is-open"),e.setAttribute("aria-hidden","true"),document.body.style.overflow="",d.lastFocusedEl&&typeof d.lastFocusedEl.focus=="function"&&d.lastFocusedEl.focus()}function ue(e,t,a,s){const n=e.currency||r.currencySymbol,i=L(e,d.size),o=i*d.qty,m=t?t.fee:0,c=o+m,u=[];return a&&u.push(`Name: ${a}`),s&&u.push(`Address / City: ${s}`),A(r.defaultMessageTemplate,{storeName:r.storeName,productName:e.name,size:d.size,beadCount:e.beadCount||r.beadCount,unitPrice:g(i,n),qty:d.qty,subtotal:g(o,n),deliveryZone:t?t.label:"Standard",deliveryFee:g(m,n),grandTotal:g(c,n),customerDetails:u.length>0?`
${u.join(`
`)}`:""})}function me(){const e=w();if(!e)return;const t=O(),a=document.getElementById("customer-name").value.trim(),s=document.getElementById("customer-address").value.trim(),n=ue(e,t,a,s);window.open($(n),"_blank","noopener,noreferrer")}function ye(){document.getElementById("order-close-btn").addEventListener("click",B),document.getElementById("order-backdrop").addEventListener("click",B),document.getElementById("qty-minus").addEventListener("click",()=>{d.qty>1&&(d.qty-=1,h())}),document.getElementById("qty-plus").addEventListener("click",()=>{d.qty<99&&(d.qty+=1,h())}),document.getElementById("modal-size-options").addEventListener("click",e=>{const t=e.target.closest(".modal-size-btn");if(!t)return;const a=t.dataset.modalSize,s=w();!s||p(s)[a]===void 0||(d.size=a,x(s.id,a),h())}),document.getElementById("confirm-whatsapp-btn").addEventListener("click",me),document.addEventListener("keydown",e=>{if(e.key==="Escape"){const t=document.getElementById("order-modal");t&&t.classList.contains("is-open")&&B()}})}te();se();ie();oe();v();ce();ye();
