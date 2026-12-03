"use strict";var ContextRocketSearchBundle=(()=>{var z;(P=>{let S={en:{label:"Search this site",placeholder:"Search this site",searching:"Searching\u2026",noResults:"No results",unavailable:"Search unavailable"},es:{label:"Buscar en este sitio",placeholder:"Buscar en este sitio",searching:"Buscando\u2026",noResults:"Sin resultados",unavailable:"B\xFAsqueda no disponible"},de:{label:"Diese Website durchsuchen",placeholder:"Diese Website durchsuchen",searching:"Suche l\xE4uft\u2026",noResults:"Keine Ergebnisse",unavailable:"Suche nicht verf\xFCgbar"},fr:{label:"Rechercher sur ce site",placeholder:"Rechercher sur ce site",searching:"Recherche en cours\u2026",noResults:"Aucun r\xE9sultat",unavailable:"Recherche indisponible"},it:{label:"Cerca in questo sito",placeholder:"Cerca in questo sito",searching:"Ricerca in corso\u2026",noResults:"Nessun risultato",unavailable:"Ricerca non disponibile"},nl:{label:"Zoek op deze site",placeholder:"Zoek op deze site",searching:"Zoeken\u2026",noResults:"Geen resultaten",unavailable:"Zoeken niet beschikbaar"}},D=`
    :host {
      display: block;
      color: var(--cr-search-foreground, #0E0F13);
      font: inherit;
    }
    * { box-sizing: border-box; }
    .search { position: relative; width: 100%; }
    .label {
      display: block;
      margin: 0 0 0.4rem;
      color: var(--cr-search-muted, #5E616B);
      font-size: 0.875rem;
      line-height: 1.35;
    }
    input {
      display: block;
      width: 100%;
      min-height: 48px;
      padding: 0.75rem 1rem;
      border: 1px solid var(--cr-search-border, #BFC1C8);
      border-radius: var(--cr-search-radius, 0.5rem);
      background: var(--cr-search-surface, #FFFFFF);
      color: inherit;
      font: inherit;
      font-size: 1rem;
    }
    input:focus-visible, a:focus-visible {
      outline: 3px solid var(--cr-search-focus, #FF2B67);
      outline-offset: 2px;
    }
    .status {
      min-height: 1.4em;
      margin: 0.5rem 0 0;
      color: var(--cr-search-muted, #5E616B);
      font-size: 0.875rem;
      line-height: 1.4;
    }
    .results {
      position: absolute;
      z-index: 20;
      inset: calc(100% + 0.35rem) 0 auto;
      max-height: min(24rem, 65vh);
      margin: 0;
      padding: 0;
      overflow: auto;
      list-style: none;
      border: 1px solid var(--cr-search-border, #D8DAE0);
      border-radius: var(--cr-search-radius, 0.5rem);
      background: var(--cr-search-surface, #FFFFFF);
      box-shadow: 0 0.5rem 1.5rem rgb(14 15 19 / 14%);
    }
    .results[hidden] { display: none; }
    .results a {
      display: block;
      min-height: 48px;
      padding: 0.75rem 1rem;
      color: inherit;
      text-decoration: none;
    }
    .results li + li { border-top: 1px solid var(--cr-search-border, #E3E4E8); }
    .results a:hover, .results a[aria-selected="true"] {
      background: var(--cr-search-hover, #F5F5F7);
    }
    .title {
      display: block;
      font-weight: 600;
      line-height: 1.4;
    }
    .snippet {
      display: block;
      margin-top: 0.2rem;
      color: var(--cr-search-muted, #5E616B);
      font-size: 0.875rem;
      line-height: 1.4;
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { scroll-behavior: auto !important; }
    }
  `,q=0;function B(n){let e=n.getAttribute("lang")?.toLowerCase().split("-")[0],t=document.documentElement.lang.toLowerCase().split("-")[0];return S[e||t]??S.en}function y(n,e){return typeof n=="string"&&n.length<=e}function N(n){if(!n||typeof n!="object")return null;let e=n;if(!y(e.url,2048)||!y(e.title,240)||!y(e.snippet,1200))return null;try{let t=new URL(e.url,window.location.href);return t.protocol!=="https:"&&t.protocol!=="http:"||t.origin!==window.location.origin||t.username||t.password?null:{url:t.href,title:e.title,snippet:e.snippet}}catch{return null}}function $(n){if(!n||typeof n!="object")return null;let e=n;if(!["ready","no_results","unavailable"].includes(String(e.status))||!Array.isArray(e.suggestions)||e.suggestions.length>8)return null;let t=e.suggestions.map(N).filter(m=>m!==null);if(t.length!==e.suggestions.length)return null;let c=e.status;return c==="ready"&&t.length===0||c!=="ready"&&t.length!==0?null:{status:c,suggestions:t}}function I(n){if(!n?.trim())return null;try{let e=new URL(n.trim()),t=e.hostname==="localhost"||e.hostname==="127.0.0.1"||e.hostname==="[::1]";return e.protocol!=="https:"&&!(t&&e.protocol==="http:")||e.username||e.password||e.search||e.hash?null:new URL("/public/search/suggestions",e.origin)}catch{return null}}function u(n,e){n.textContent=e}function R(n){if(n.shadowRoot)return;let e=n.attachShadow({mode:"open"}),t=B(n),c=`cr-search-${++q}`,m=`${c}-results`;e.innerHTML=`
      <style>${D}</style>
      <div class="search" role="search">
        <label class="label" for="${c}-input"></label>
        <input id="${c}-input" type="search" role="combobox"
          autocomplete="off" autocapitalize="off" spellcheck="false"
          aria-autocomplete="list" aria-expanded="false"
          aria-controls="${m}" aria-haspopup="listbox" maxlength="160">
        <p class="status" role="status" aria-live="polite" aria-atomic="true"></p>
        <ul class="results" id="${m}" role="listbox" hidden></ul>
      </div>
    `;let L=e.querySelector("input"),C=e.querySelector("label"),F=e.querySelector(".status"),T=e.querySelector(".results");if(!L||!C||!F||!T)return;let d=L,U=C,h=F,b=T;U.textContent=t.label,d.placeholder=t.placeholder;let M=I(n.getAttribute("data-contextrocket-api-base")),H=n.getAttribute("data-contextrocket-api-key")?.trim(),l=-1,f=0,E,v,i=[];function g(){l=-1,i=[],b.replaceChildren(),b.hidden=!0,d.setAttribute("aria-expanded","false"),d.removeAttribute("aria-activedescendant")}function w(r){if(i.length===0)return;l=(r+i.length)%i.length,i.forEach((a,o)=>{a.setAttribute("aria-selected",o===l?"true":"false")});let s=i[l];d.setAttribute("aria-activedescendant",s.id),s.scrollIntoView({block:"nearest"})}function j(r){g(),r.forEach((s,a)=>{let o=document.createElement("li");o.setAttribute("role","presentation");let p=document.createElement("a");p.id=`${c}-option-${a}`,p.href=s.url,p.setAttribute("role","option"),p.setAttribute("aria-selected","false"),p.tabIndex=-1;let k=document.createElement("span");k.className="title",k.textContent=s.title;let x=document.createElement("span");x.className="snippet",x.textContent=s.snippet,p.append(k,x),o.append(p),b.append(o),i.push(p)}),i.length&&(b.hidden=!1,d.setAttribute("aria-expanded","true"))}async function K(r,s){if(!M||!H){s===f&&u(h,t.unavailable);return}v=new AbortController;try{let a=await fetch(M,{method:"POST",headers:{"Content-Type":"application/json","X-Api-Key":H},body:JSON.stringify({query:r}),signal:v.signal});if(s!==f)return;if(a.status===503||a.status===403||!a.ok){g(),u(h,t.unavailable);return}let o=$(await a.json());if(s!==f)return;!o||o.status==="unavailable"?(g(),u(h,t.unavailable)):o.status==="no_results"?(g(),u(h,t.noResults)):(j(o.suggestions),u(h,""))}catch(a){if(s!==f||a.name==="AbortError")return;g(),u(h,t.unavailable)}}d.addEventListener("input",()=>{f+=1;let r=f;E!==void 0&&window.clearTimeout(E),v?.abort(),v=void 0,g();let s=d.value.replace(/\s+/g," ").trim().slice(0,160);if(s.length<2){u(h,s?t.noResults:"");return}u(h,t.searching),E=window.setTimeout(()=>{K(s,r)},180)}),d.addEventListener("keydown",r=>{r.key==="ArrowDown"&&i.length?(r.preventDefault(),w(l+1)):r.key==="ArrowUp"&&i.length?(r.preventDefault(),w(l<=0?i.length-1:l-1)):r.key==="Enter"&&l>=0?(r.preventDefault(),i[l]?.click()):r.key==="Escape"&&!b.hidden&&(r.preventDefault(),g())}),b.addEventListener("pointermove",r=>{let s=r.target;if(!(s instanceof Element))return;let a=s.closest("a[role=option]"),o=a?i.indexOf(a):-1;o>=0&&o!==l&&w(o)}),n.setAttribute("data-contextrocket-search-mounted","true")}function A(){document.querySelectorAll("[data-contextrocket-search]").forEach(R)}let O=window;O.ContextRocketSearch=Object.freeze({mount:R}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",A,{once:!0}):A()})(z||(z={}));})();
