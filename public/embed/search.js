"use strict";var ContextRocketSearchBundle=(()=>{var H;(K=>{let v={en:{label:"Search this site",placeholder:"Search this site",searching:"Searching\u2026",noResults:"No results",unavailable:"Search unavailable"},es:{label:"Buscar en este sitio",placeholder:"Buscar en este sitio",searching:"Buscando\u2026",noResults:"Sin resultados",unavailable:"B\xFAsqueda no disponible"},de:{label:"Diese Website durchsuchen",placeholder:"Diese Website durchsuchen",searching:"Suche l\xE4uft\u2026",noResults:"Keine Ergebnisse",unavailable:"Suche nicht verf\xFCgbar"},fr:{label:"Rechercher sur ce site",placeholder:"Rechercher sur ce site",searching:"Recherche en cours\u2026",noResults:"Aucun r\xE9sultat",unavailable:"Recherche indisponible"},it:{label:"Cerca in questo sito",placeholder:"Cerca in questo sito",searching:"Ricerca in corso\u2026",noResults:"Nessun risultato",unavailable:"Ricerca non disponibile"},nl:{label:"Zoek op deze site",placeholder:"Zoek op deze site",searching:"Zoeken\u2026",noResults:"Geen resultaten",unavailable:"Zoeken niet beschikbaar"},pt:{label:"Pesquisar neste site",placeholder:"Pesquisar neste site",searching:"A pesquisar\u2026",noResults:"Sem resultados",unavailable:"Pesquisa indispon\xEDvel"}},z=`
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
  `,D=0;function B(n){let e=n.getAttribute("lang")?.trim(),t=document.documentElement.lang.trim(),l=e||t,c;try{c=Intl.getCanonicalLocales(l)[0]}catch{c=void 0}if(!c)return v.en;let y=c.split("-")[0].toLowerCase();return v[c]??v[y]??v.en}function w(n,e){return typeof n=="string"&&n.length<=e}function N(n){if(!n||typeof n!="object")return null;let e=n;if(!w(e.url,2048)||!w(e.title,240)||!w(e.snippet,1200))return null;try{let t=new URL(e.url,window.location.href);return t.protocol!=="https:"&&t.protocol!=="http:"||t.origin!==window.location.origin||t.username||t.password?null:{url:t.href,title:e.title,snippet:e.snippet}}catch{return null}}function $(n){if(!n||typeof n!="object")return null;let e=n;if(!["ready","no_results","unavailable"].includes(String(e.status))||!Array.isArray(e.suggestions)||e.suggestions.length>8)return null;let t=e.suggestions.map(N).filter(c=>c!==null);if(t.length!==e.suggestions.length)return null;let l=e.status;return l==="ready"&&t.length===0||l!=="ready"&&t.length!==0?null:{status:l,suggestions:t}}function I(n){if(!n?.trim())return null;try{let e=new URL(n.trim()),t=e.hostname==="localhost"||e.hostname==="127.0.0.1"||e.hostname==="[::1]";return e.protocol!=="https:"&&!(t&&e.protocol==="http:")||e.username||e.password||e.search||e.hash?null:new URL("/public/search/suggestions",e.origin)}catch{return null}}function d(n,e){n.textContent=e}function A(n){if(n.shadowRoot)return;let e=n.attachShadow({mode:"open"}),t=B(n),l=`cr-search-${++D}`,c=`${l}-results`;e.innerHTML=`
      <style>${z}</style>
      <div class="search" role="search">
        <label class="label" for="${l}-input"></label>
        <input id="${l}-input" type="search" role="combobox"
          autocomplete="off" autocapitalize="off" spellcheck="false"
          aria-autocomplete="list" aria-expanded="false"
          aria-controls="${c}" aria-haspopup="listbox" maxlength="160">
        <p class="status" role="status" aria-live="polite" aria-atomic="true"></p>
        <ul class="results" id="${c}" role="listbox" hidden></ul>
      </div>
    `;let y=e.querySelector("input"),C=e.querySelector("label"),F=e.querySelector(".status"),T=e.querySelector(".results");if(!y||!C||!F||!T)return;let h=y,O=C,p=F,f=T;O.textContent=t.label,h.placeholder=t.placeholder;let q=I(n.getAttribute("data-contextrocket-api-base")),M=n.getAttribute("data-contextrocket-api-key")?.trim(),u=-1,m=0,S,E,o=[];function b(){u=-1,o=[],f.replaceChildren(),f.hidden=!0,h.setAttribute("aria-expanded","false"),h.removeAttribute("aria-activedescendant")}function k(r){if(o.length===0)return;u=(r+o.length)%o.length,o.forEach((a,i)=>{a.setAttribute("aria-selected",i===u?"true":"false")});let s=o[u];h.setAttribute("aria-activedescendant",s.id),s.scrollIntoView({block:"nearest"})}function U(r){b(),r.forEach((s,a)=>{let i=document.createElement("li");i.setAttribute("role","presentation");let g=document.createElement("a");g.id=`${l}-option-${a}`,g.href=s.url,g.setAttribute("role","option"),g.setAttribute("aria-selected","false"),g.tabIndex=-1;let x=document.createElement("span");x.className="title",x.textContent=s.title;let R=document.createElement("span");R.className="snippet",R.textContent=s.snippet,g.append(x,R),i.append(g),f.append(i),o.push(g)}),o.length&&(f.hidden=!1,h.setAttribute("aria-expanded","true"))}async function j(r,s){if(!q||!M){s===m&&d(p,t.unavailable);return}E=new AbortController;try{let a=await fetch(q,{method:"POST",headers:{"Content-Type":"application/json","X-Api-Key":M},body:JSON.stringify({query:r}),signal:E.signal});if(s!==m)return;if(a.status===503||a.status===403||!a.ok){b(),d(p,t.unavailable);return}let i=$(await a.json());if(s!==m)return;!i||i.status==="unavailable"?(b(),d(p,t.unavailable)):i.status==="no_results"?(b(),d(p,t.noResults)):(U(i.suggestions),d(p,""))}catch(a){if(s!==m||a.name==="AbortError")return;b(),d(p,t.unavailable)}}h.addEventListener("input",()=>{m+=1;let r=m;S!==void 0&&window.clearTimeout(S),E?.abort(),E=void 0,b();let s=h.value.replace(/\s+/g," ").trim().slice(0,160);if(s.length<2){d(p,s?t.noResults:"");return}d(p,t.searching),S=window.setTimeout(()=>{j(s,r)},180)}),h.addEventListener("keydown",r=>{r.key==="ArrowDown"&&o.length?(r.preventDefault(),k(u+1)):r.key==="ArrowUp"&&o.length?(r.preventDefault(),k(u<=0?o.length-1:u-1)):r.key==="Enter"&&u>=0?(r.preventDefault(),o[u]?.click()):r.key==="Escape"&&!f.hidden&&(r.preventDefault(),b())}),f.addEventListener("pointermove",r=>{let s=r.target;if(!(s instanceof Element))return;let a=s.closest("a[role=option]"),i=a?o.indexOf(a):-1;i>=0&&i!==u&&k(i)}),n.setAttribute("data-contextrocket-search-mounted","true")}function L(){document.querySelectorAll("[data-contextrocket-search]").forEach(A)}let P=window;P.ContextRocketSearch=Object.freeze({mount:A}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",L,{once:!0}):L()})(H||(H={}));})();
