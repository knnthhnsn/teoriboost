function d(t=new Date){let e=new Intl.DateTimeFormat("da-DK",{timeZone:"Europe/Copenhagen",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(t),r=n=>Number(e.find(i=>i.type===n)?.value);return{h:r("hour"),m:r("minute")}}var o=({h:t})=>t>=5&&t<20,l=Object.freeze(["Ledsageren er fyldt 24 \xE5r.","Ledsageren har haft k\xF8rekort til bil i de seneste 5 \xE5r, taget og udstedt i Danmark eller p\xE5 F\xE6r\xF8erne.","Ledsageren har ikke f\xE5et frakendt k\xF8rekortet, betinget eller ubetinget, i de seneste 5 \xE5r.","Ledsageren sidder p\xE5 fors\xE6det ved siden af dig.","Ledsageren har sit k\xF8rekort med.","I har udfyldt og underskrevet ledsagerblanketten, og den er med i bilen."]),a=t=>String(t).padStart(2,"0");function s(t=new Date){let e=d(t),r=o(e);return`<div class="sytten-clock ${r?"is-solo":"is-companion"}" data-sytten-clock><b>${a(e.h)}.${a(e.m)}</b><span>${r?"Du m\xE5 k\xF8re alene lige nu. Fra kl. 20 skal du have en ledsager med.":"Nu skal du have en ledsager med. Fra kl. 05 m\xE5 du k\xF8re alene igen."}</span></div>`}function k(){return`<section class="sytten" data-sytten>
    <div class="screen-head"><a class="back-btn" href="#profil" aria-label="Tilbage til profilen"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5 8 12l7 7"/></svg></a><div><div class="eyebrow">EFTER K\xD8REPR\xD8VEN</div><h1>K\xF8rekort som 17-\xE5rig</h1></div></div>
    <p class="sytten-lead">Har du best\xE5et k\xF8repr\xF8ven, f\xF8r du fylder 18, g\xE6lder der s\xE6rlige regler, indtil du fylder 18.</p>
    ${s()}
    <div class="panel"><h2>Reglerne</h2><ul class="sytten-rules">
      <li>Fra kl. 05 til kl. 20 m\xE5 du k\xF8re alene.</li>
      <li>Fra kl. 20 til kl. 05 skal du have en ledsager med.</li>
      <li>Du m\xE5 kun k\xF8re i Danmark.</li>
      <li>K\xF8rer du uden ledsager, n\xE5r du skal have en, er b\xF8den mindst 3.000 kr., og det er dig, der f\xE5r den.</li>
      <li>Det er dig, der skal fort\xE6lle ledsageren om kravene.</li>
    </ul></div>
    <div class="panel"><h2>Tjek din ledsager</h2><p class="sytten-small">Kryds af, f\xF8r I k\xF8rer. Det er dit eget tjek, ikke en godkendelse, og vi gemmer ingenting.</p>
      <ul class="sytten-check">${l.map((t,e)=>`<li><label><input type="checkbox" data-sytten-check="${e}"><span>${t}</span></label></li>`).join("")}</ul>
      <p class="sytten-result" data-sytten-result aria-live="polite">${l.length} punkter mangler.</p>
      <p class="sytten-small"><a href="https://www.borger.dk/transport-trafik-rejser/Biler-og-koerekort/koerekort/typer-af-koerekort/koerekort-til-bil-som-17-aarig" target="_blank" rel="noopener">Find ledsagerblanketten og hele reglen p\xE5 borger.dk</a></p>
    </div>
    <a class="set-row set-row--link" href="#learn:sytten"><span>\xD8v reglerne for 17-\xE5rige</span></a>
    <p class="sytten-small">Tjekket 25. nov. 2026 hos borger.dk og FDM. Reglerne kan \xE6ndre sig, s\xE5 sp\xF8rg din k\xF8rel\xE6rer, hvis du er i tvivl.</p>
  </section>`}function c(t){let e=t.querySelector("[data-sytten]");if(!e)return;let r=setInterval(()=>{if(!e.isConnected){clearInterval(r);return}e.querySelector("[data-sytten-clock]")?.replaceWith(Object.assign(document.createElement("div"),{innerHTML:s()}).firstElementChild)},3e4);e.addEventListener("change",()=>{let n=l.length-e.querySelectorAll("[data-sytten-check]:checked").length;e.querySelector("[data-sytten-result]").textContent=n===0?"Alt er tjekket. God tur.":`${n} ${n===1?"punkt mangler":"punkter mangler"}.`})}export{l as COMPANION,d as copenhagenTime,o as mayDriveAlone,c as mountSytten,k as renderSytten};
