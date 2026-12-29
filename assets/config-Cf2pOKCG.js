(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const r of t.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function n(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function a(e){if(e.ep)return;e.ep=!0;const t=n(e);fetch(e.href,t)}})();const s="Prayer Beads",i="Sri Lanka",l="Authentic natural crystal prayer beads imported directly from China for meditation, mindfulness, and sacred offerings across Sri Lanka.",c="94773685462",u="LKR",d=108,y="8mm",f=2500,m="hero-malas.jpg",p="collection-showcase.jpg",b=`Ayubowan {storeName}! I would like to place an order:

Product: {productName}
Bead Size: {size} ({beadCount} beads)
Unit Price: {unitPrice}
Quantity: {qty}
Subtotal: {subtotal}
Delivery ({deliveryZone}): {deliveryFee}
Grand Total: {grandTotal}{customerDetails}

Please confirm availability and payment option (Cash on Delivery / Bank Transfer). Thank you!`,g="Ayubowan {storeName}! I would like to inquire about your natural crystal {beadCount}-bead prayer malas.",h="Ayubowan {storeName}! I would like to inquire about bulk / temple orders for your natural crystal prayer beads.",w=[{id:"colombo",label:"Colombo & Suburbs",fee:350,eta:"1–2 working days"},{id:"outstation",label:"Outstation / Islandwide",fee:450,eta:"2–4 working days"}],L={storeName:s,countryLabel:i,tagline:l,whatsappNumber:c,currencySymbol:u,beadCount:d,defaultSize:y,preloaderMaxMs:f,heroImage:m,showcaseImage:p,defaultMessageTemplate:b,generalInquiryTemplate:g,bulkInquiryTemplate:h,deliveryZones:w};export{L as c};
