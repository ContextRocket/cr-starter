"use strict";var ContextRocketWidget=(()=>{var Ye=Object.defineProperty;var n0=Object.getOwnPropertyDescriptor;var a0=Object.getOwnPropertyNames;var o0=Object.prototype.hasOwnProperty;var yt=e=>{throw TypeError(e)};var s0=(e,a)=>{for(var t in a)Ye(e,t,{get:a[t],enumerable:!0})},i0=(e,a,t,n)=>{if(a&&typeof a=="object"||typeof a=="function")for(let o of a0(a))!o0.call(e,o)&&o!==t&&Ye(e,o,{get:()=>a[o],enumerable:!(n=n0(a,o))||n.enumerable});return e};var c0=e=>i0(Ye({},"__esModule",{value:!0}),e);var Je=(e,a,t)=>a.has(e)||yt("Cannot "+t);var r=(e,a,t)=>(Je(e,a,"read from private field"),t?t.call(e):a.get(e)),v=(e,a,t)=>a.has(e)?yt("Cannot add the same private member more than once"):a instanceof WeakSet?a.add(e):a.set(e,t),g=(e,a,t,n)=>(Je(e,a,"write to private field"),n?n.call(e,t):a.set(e,t),t),h=(e,a,t)=>(Je(e,a,"access private method"),t);var Xe=(e,a,t,n)=>({set _(o){g(e,a,o,t)},get _(){return r(e,a,n)}});var N0={};s0(N0,{ContextRocketChatElement:()=>Ae,applyTransportEvent:()=>qe,beginSend:()=>Oe,buildPoweredByHref:()=>xe,canSend:()=>Ee,collectEmbedA2aSubscribe:()=>Wt,createInitialChatState:()=>he,mountFromScriptTag:()=>Pe,parseWidgetConfig:()=>re,registerContextRocketChatElement:()=>We,renderMarkdown:()=>Ue,resetMessageIdCounter:()=>Ft,streamEmbedA2aSubscribe:()=>Le});function Ze(e,a=typeof document>"u"?"":document.documentElement.lang){if(e==="en"||e==="es"||e==="de"||e==="zh")return e;let t=a.trim().toLowerCase().split(/[-_]/)[0];return t==="es"||t==="de"||t==="zh"?t:"en"}var d0={en:{defaultTitle:"ContextRocket",poweredBy:"Powered by ContextRocket",poweredByLabel:"Powered by",generic:"Something went wrong. Try again.",demoResponse:"This preview uses sample content to show the structured response cards this chat can render. Configure live mode to connect an organization\u2019s agent.",demoProgress:"Preview only \xB7 reviewing sample sources",demoEvidenceTitle:"Example source",demoEvidenceExcerpt:"Sample evidence demonstrates how an answer can cite its source.",demoEvidenceTitleTwo:"A second source",demoEvidenceExcerptTwo:"Each card uses a typed JSON Render component.",demoQuestion:"Which topic would you like to explore next?",demoProposal:"A sample proposal shows how an idea can be summarized.",demoProposalTwo:"Related proposals can be grouped together.",demoSuggestions:["Can you tell me more?","What should I explore next?","Show me an example."],open:"Open chat",close:"Close chat",expand:"Expand chat",collapse:"Exit full screen",send:"Send",stop:"Stop response",retry:"Try again",placeholder:"Ask anything\u2026",chatDisclosure:"I agree to save this chat so I can continue later. Members of this organization can read it.",working:"Thinking\u2026",submitted:"Connecting\u2026",inputRequired:"A response is needed to continue.",canceled:"Response stopped. You can try again.",interrupted:"The connection ended before the answer was complete. Please try again.",unsupported:"This content is not available in this chat. Please try again.",sources:"Sources",suggestions:"Suggested follow-ups",unavailable:"This response card is unavailable.",evidence:"Evidence",question:"Question",proposals:"Proposals",representation:"Representation",emptyTitle:"Start a conversation",emptyDescription:"Ask a question to explore what I can help you find.",suggestionPrompts:"Suggestions",suggestionCards:"Response cards",suggestionGroup:"Opening suggestions",defaultSuggestions:["What can you help me find?","How do your answers use sources?","What can I ask about?"],componentSuggestions:[{label:"Preview all response cards"},{component:"Evidence",label:"Show an evidence card"},{component:"Progress",label:"Show a progress card"},{component:"Question",label:"Preview a question card"},{component:"ProposalBatch",label:"Show a proposal card"},{component:"Representation",label:"Show a representation card"}]},es:{defaultTitle:"ContextRocket",poweredBy:"Con tecnolog\xEDa de ContextRocket",poweredByLabel:"Con tecnolog\xEDa de",generic:"Algo sali\xF3 mal. Int\xE9ntalo de nuevo.",demoResponse:"Esta vista previa usa contenido de ejemplo para mostrar las tarjetas estructuradas del chat. Configura el modo en vivo para conectar el agente de una organizaci\xF3n.",demoProgress:"Vista previa \xB7 revisando fuentes de ejemplo",demoEvidenceTitle:"Fuente de ejemplo",demoEvidenceExcerpt:"La evidencia de ejemplo muestra c\xF3mo una respuesta puede citar su fuente.",demoEvidenceTitleTwo:"Otra fuente",demoEvidenceExcerptTwo:"Cada tarjeta utiliza un componente JSON Render tipado.",demoQuestion:"\xBFQu\xE9 tema te gustar\xEDa explorar ahora?",demoProposal:"Una propuesta de ejemplo muestra c\xF3mo resumir una idea.",demoProposalTwo:"Las propuestas relacionadas se pueden agrupar.",demoSuggestions:["\xBFPuedes contarme m\xE1s?","\xBFQu\xE9 puedo explorar ahora?","Mu\xE9strame un ejemplo."],open:"Abrir chat",close:"Cerrar chat",expand:"Expandir chat",collapse:"Salir de pantalla completa",send:"Enviar",stop:"Detener respuesta",retry:"Intentar de nuevo",placeholder:"Preg\xFAntame lo que quieras\u2026",chatDisclosure:"Acepto guardar este chat para retomarlo despu\xE9s. Los miembros de esta organizaci\xF3n pueden leerlo.",working:"Pensando\u2026",submitted:"Conectando\u2026",inputRequired:"Se necesita una respuesta para continuar.",canceled:"Respuesta detenida. Puedes intentarlo de nuevo.",interrupted:"La conexi\xF3n termin\xF3 antes de completar la respuesta. Int\xE9ntalo de nuevo.",unsupported:"Este contenido no est\xE1 disponible en este chat. Int\xE9ntalo de nuevo.",sources:"Fuentes",suggestions:"Sugerencias",unavailable:"Esta tarjeta de respuesta no est\xE1 disponible.",evidence:"Evidencias",question:"Pregunta",proposals:"Propuestas",representation:"Representaci\xF3n",emptyTitle:"Inicia una conversaci\xF3n",emptyDescription:"Haz una pregunta para descubrir qu\xE9 puedo ayudarte a encontrar.",suggestionPrompts:"Sugerencias",suggestionCards:"Tarjetas de respuesta",suggestionGroup:"Sugerencias iniciales",defaultSuggestions:["\xBFQu\xE9 puedes ayudarme a encontrar?","\xBFC\xF3mo usas fuentes en tus respuestas?","\xBFSobre qu\xE9 puedo preguntar?"],componentSuggestions:[{label:"Ver todas las tarjetas de respuesta"},{component:"Evidence",label:"Mu\xE9strame una tarjeta de evidencia"},{component:"Progress",label:"Mu\xE9strame una tarjeta de progreso"},{component:"Question",label:"Ver una tarjeta de pregunta"},{component:"ProposalBatch",label:"Mu\xE9strame una tarjeta de propuesta"},{component:"Representation",label:"Mu\xE9strame una tarjeta de representaci\xF3n"}]},de:{defaultTitle:"ContextRocket",poweredBy:"Mit ContextRocket",poweredByLabel:"Mit",generic:"Etwas ist schiefgelaufen. Versuch es erneut.",demoResponse:"Diese Vorschau verwendet Beispieldaten f\xFCr die strukturierten Antwortkarten. Richte den Live-Modus ein, um den Agenten einer Organisation zu verbinden.",demoProgress:"Vorschau \xB7 Beispielquellen werden gepr\xFCft",demoEvidenceTitle:"Beispielquelle",demoEvidenceExcerpt:"Beispielbelege zeigen, wie eine Antwort ihre Quelle zitieren kann.",demoEvidenceTitleTwo:"Eine weitere Quelle",demoEvidenceExcerptTwo:"Jede Karte verwendet eine typisierte JSON-Render-Komponente.",demoQuestion:"Welches Thema m\xF6chtest du als N\xE4chstes erkunden?",demoProposal:"Ein Beispielvorschlag zeigt, wie sich eine Idee zusammenfassen l\xE4sst.",demoProposalTwo:"Verwandte Vorschl\xE4ge lassen sich gruppieren.",demoSuggestions:["Kannst du mehr dazu sagen?","Was kann ich als N\xE4chstes erkunden?","Zeig mir ein Beispiel."],open:"Chat \xF6ffnen",close:"Chat schlie\xDFen",expand:"Chat maximieren",collapse:"Vollbild verlassen",send:"Senden",stop:"Antwort stoppen",retry:"Erneut versuchen",placeholder:"Frag mich alles\u2026",chatDisclosure:"Ich stimme zu, diesen Chat zur Fortsetzung zu speichern. Mitglieder dieser Organisation k\xF6nnen ihn lesen.",working:"Denkt nach\u2026",submitted:"Verbindung wird hergestellt\u2026",inputRequired:"F\xFCr die Fortsetzung ist eine Antwort erforderlich.",canceled:"Antwort gestoppt. Du kannst es erneut versuchen.",interrupted:"Die Verbindung endete vor Abschluss der Antwort. Bitte erneut versuchen.",unsupported:"Dieser Inhalt ist in diesem Chat nicht verf\xFCgbar. Bitte erneut versuchen.",sources:"Quellen",suggestions:"Vorschl\xE4ge",unavailable:"Diese Antwortkarte ist nicht verf\xFCgbar.",evidence:"Belege",question:"Frage",proposals:"Vorschl\xE4ge",representation:"Darstellung",emptyTitle:"Gespr\xE4ch beginnen",emptyDescription:"Stelle eine Frage und entdecke, wobei ich dir helfen kann.",suggestionPrompts:"Vorschl\xE4ge",suggestionCards:"Antwortkarten",suggestionGroup:"Einstiegsvorschl\xE4ge",defaultSuggestions:["Wobei kannst du mir helfen?","Wie belegst du deine Antworten?","Was kann ich fragen?"],componentSuggestions:[{label:"Alle Antwortkarten ansehen"},{component:"Evidence",label:"Zeig mir eine Quellenkarte"},{component:"Progress",label:"Zeig mir eine Fortschrittskarte"},{component:"Question",label:"Eine Fragekarte ansehen"},{component:"ProposalBatch",label:"Zeig mir eine Vorschlagskarte"},{component:"Representation",label:"Zeig mir eine Repr\xE4sentationskarte"}]},zh:{defaultTitle:"ContextRocket",poweredBy:"\u7531 ContextRocket \u63D0\u4F9B\u652F\u6301",poweredByLabel:"\u7531\u4EE5\u4E0B\u63D0\u4F9B\u652F\u6301",generic:"\u51FA\u4E86\u70B9\u95EE\u9898\uFF0C\u8BF7\u91CD\u8BD5\u3002",demoResponse:"\u6B64\u9884\u89C8\u4F7F\u7528\u793A\u4F8B\u5185\u5BB9\u5C55\u793A\u804A\u5929\u53EF\u5448\u73B0\u7684\u7ED3\u6784\u5316\u56DE\u590D\u5361\u7247\u3002\u914D\u7F6E\u5B9E\u65F6\u6A21\u5F0F\u5373\u53EF\u8FDE\u63A5\u7EC4\u7EC7\u4EE3\u7406\u3002",demoProgress:"\u9884\u89C8 \xB7 \u6B63\u5728\u68C0\u67E5\u793A\u4F8B\u6765\u6E90",demoEvidenceTitle:"\u793A\u4F8B\u6765\u6E90",demoEvidenceExcerpt:"\u793A\u4F8B\u8BC1\u636E\u5C55\u793A\u4E86\u56DE\u590D\u5982\u4F55\u5F15\u7528\u6765\u6E90\u3002",demoEvidenceTitleTwo:"\u53E6\u4E00\u4E2A\u6765\u6E90",demoEvidenceExcerptTwo:"\u6BCF\u5F20\u5361\u7247\u90FD\u4F7F\u7528\u7C7B\u578B\u5316\u7684 JSON Render \u7EC4\u4EF6\u3002",demoQuestion:"\u63A5\u4E0B\u6765\u60F3\u4E86\u89E3\u54EA\u4E2A\u4E3B\u9898\uFF1F",demoProposal:"\u793A\u4F8B\u65B9\u6848\u5C55\u793A\u4E86\u5982\u4F55\u603B\u7ED3\u4E00\u4E2A\u60F3\u6CD5\u3002",demoProposalTwo:"\u76F8\u5173\u65B9\u6848\u53EF\u4EE5\u7EC4\u5408\u5C55\u793A\u3002",demoSuggestions:["\u53EF\u4EE5\u518D\u8BE6\u7EC6\u4ECB\u7ECD\u5417\uFF1F","\u63A5\u4E0B\u6765\u53EF\u4EE5\u4E86\u89E3\u4EC0\u4E48\uFF1F","\u7ED9\u6211\u770B\u4E00\u4E2A\u793A\u4F8B\u3002"],open:"\u6253\u5F00\u804A\u5929",close:"\u5173\u95ED\u804A\u5929",expand:"\u5C55\u5F00\u804A\u5929",collapse:"\u9000\u51FA\u5168\u5C4F",send:"\u53D1\u9001",stop:"\u505C\u6B62\u56DE\u590D",retry:"\u91CD\u8BD5",placeholder:"\u60F3\u95EE\u4EC0\u4E48\u90FD\u53EF\u4EE5\u2026",chatDisclosure:"\u6211\u540C\u610F\u4FDD\u5B58\u8FD9\u6BB5\u804A\u5929\u4EE5\u4FBF\u7A0D\u540E\u7EE7\u7EED\u3002\u6B64\u7EC4\u7EC7\u7684\u6210\u5458\u53EF\u4EE5\u9605\u8BFB\u3002",working:"\u6B63\u5728\u601D\u8003\u2026",submitted:"\u6B63\u5728\u8FDE\u63A5\u2026",inputRequired:"\u8BF7\u586B\u5199\u56DE\u590D\u540E\u7EE7\u7EED\u3002",canceled:"\u56DE\u590D\u5DF2\u505C\u6B62\uFF0C\u60A8\u53EF\u4EE5\u91CD\u8BD5\u3002",interrupted:"\u8FDE\u63A5\u5728\u56DE\u590D\u5B8C\u6210\u524D\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002",unsupported:"\u6B64\u804A\u5929\u6682\u4E0D\u652F\u6301\u8BE5\u5185\u5BB9\uFF0C\u8BF7\u91CD\u8BD5\u3002",sources:"\u6765\u6E90",suggestions:"\u540E\u7EED\u5EFA\u8BAE",unavailable:"\u6B64\u56DE\u590D\u5361\u7247\u6682\u4E0D\u53EF\u7528\u3002",evidence:"\u4F9D\u636E",question:"\u95EE\u9898",proposals:"\u65B9\u6848",representation:"\u8868\u793A\u65B9\u5F0F",emptyTitle:"\u5F00\u59CB\u5BF9\u8BDD",emptyDescription:"\u63D0\u51FA\u95EE\u9898\uFF0C\u770B\u770B\u6211\u80FD\u4E3A\u60A8\u67E5\u627E\u4EC0\u4E48\u3002",suggestionPrompts:"\u5EFA\u8BAE",suggestionCards:"\u56DE\u590D\u5361\u7247",suggestionGroup:"\u5F00\u573A\u5EFA\u8BAE",defaultSuggestions:["\u60A8\u80FD\u5E2E\u6211\u67E5\u627E\u4EC0\u4E48\uFF1F","\u60A8\u7684\u56DE\u7B54\u5982\u4F55\u5F15\u7528\u6765\u6E90\uFF1F","\u6211\u53EF\u4EE5\u8BE2\u95EE\u54EA\u4E9B\u5185\u5BB9\uFF1F"],componentSuggestions:[{label:"\u9884\u89C8\u6240\u6709\u56DE\u590D\u5361\u7247"},{component:"Evidence",label:"\u663E\u793A\u8BC1\u636E\u5361\u7247"},{component:"Progress",label:"\u663E\u793A\u8FDB\u5EA6\u5361\u7247"},{component:"Question",label:"\u9884\u89C8\u95EE\u9898\u5361\u7247"},{component:"ProposalBatch",label:"\u663E\u793A\u65B9\u6848\u5361\u7247"},{component:"Representation",label:"\u663E\u793A\u8868\u793A\u5361\u7247"}]}};function z(e){return d0[Ze(e.locale)]}var l0="contextrocket.agent.response.v2",u0=/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,179}$/,p0=new Set(["__proto__","prototype","constructor"]),$=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),N=e=>typeof e=="string"&&u0.test(e)&&!p0.has(e),we=(e,a,t=!1)=>typeof e=="string"&&e.length<=a&&(t||!!e.trim());function g0(e,a){if(!$(a))return!1;let t=Object.keys(a).sort().join(",");return e==="Evidence"?t==="refs"&&Array.isArray(a.refs)&&a.refs.length>0&&a.refs.length<=20&&a.refs.every(n=>$(n)&&Object.keys(n).every(o=>o==="title"||o==="excerpt")&&we(n.title,160)&&(n.excerpt===void 0||we(n.excerpt,500,!0))):e==="Progress"?t==="completed,stage,total"&&we(a.stage,240)&&(a.completed===null&&a.total===null||Number.isInteger(a.completed)&&Number.isInteger(a.total)&&a.completed>=0&&a.total>0&&a.completed<=a.total):e==="Question"?["id,interactionId,question,questionId","id,inputRef,interactionId,question,questionId"].includes(t)&&N(a.id)&&N(a.interactionId)&&N(a.questionId)&&we(a.question,1e3)&&(a.inputRef===void 0||$(a.inputRef)):e==="ProposalBatch"?t==="views"&&Array.isArray(a.views)&&a.views.length>0&&a.views.length<=10&&a.views.every(n=>$(n)&&Object.keys(n).sort().join(",")==="id,summary,workItemId"&&N(n.id)&&N(n.workItemId)&&we(n.summary,280,!0))&&new Set(a.views.map(n=>n.id)).size===a.views.length:e==="Representation"?t==="id,organizationId,representationId"&&N(a.id)&&N(a.organizationId)&&N(a.representationId):!1}function et(e){if(!$(e)||!$(e.metadata)||!Object.prototype.hasOwnProperty.call(e,"data")||Object.prototype.hasOwnProperty.call(e,"kind"))return;let a=["text","url","raw","data"].filter(d=>Object.prototype.hasOwnProperty.call(e,d));if(a.length!==1||a[0]!=="data"||e.metadata["cr.catalog"]!==l0||e.metadata["cr.component"]!=="agent_ui")return;let t=e.data;if(!$(t)||Object.keys(t).sort().join(",")!=="component,spec"||t.component!=="agent_ui")return null;try{if(new TextEncoder().encode(JSON.stringify(t)).length>65536)return null}catch{return null}let n=t.spec;if(!$(n)||Object.keys(n).sort().join(",")!=="elements,root"||n.root!=="response"||!$(n.elements))return null;let o=n.elements,i=Object.keys(o);if(i.length<2||i.length>33||!i.every(N))return null;let s=o.response;if(!$(s)||Object.keys(s).sort().join(",")!=="children,props,type"||s.type!=="Response"||!$(s.props)||Object.keys(s.props).length!==0||!Array.isArray(s.children))return null;let c=[];for(let d of s.children){if(!N(d))return null;c.push(d)}if(new Set(c).size!==c.length||c.length!==i.length-1||c.some(d=>!Object.prototype.hasOwnProperty.call(o,d))||i.some(d=>d!=="response"&&!c.includes(d)))return null;for(let d of c){let m=o[d];if(!$(m)||Object.keys(m).sort().join(",")!=="children,props,type"||!Array.isArray(m.children)||m.children.length!==0||typeof m.type!="string"||!g0(m.type,m.props))return null}return n}async function*xt(e,a){let t=new TextDecoder,n="",o="message",i=[],s=()=>{e.cancel()};a?.addEventListener("abort",s,{once:!0});try{for(;!a?.aborted;){let{done:c,value:d}=await e.read();if(c)break;n+=t.decode(d,{stream:!0});let m=n.split(`
`);n=m.pop()??"";for(let u of m)u.startsWith("event:")?o=u.slice(6).trim():u.startsWith("data:")?i.push(u.slice(5).trim()):u===""&&i.length>0&&(yield{type:o,data:i.join(`
`)},o="message",i.length=0)}}finally{a?.removeEventListener("abort",s);try{await e.cancel()}finally{e.releaseLock()}}}var w="contextrocket",Be=120,Lt=400,Et=100,m0="#FF2B67",ye="#0E0F13",ue="#FFFFFF",h0=2048;function x(e,...a){for(let t of a){let n=e.getAttribute(t)?.trim();if(n)return n}}function ze(e,a){return["true","1","yes"].includes(e.getAttribute(a)?.trim().toLowerCase()??"")}function K(e,a){if(!e)return;let t=e.replace(/[\u0000-\u001f\u007f]/g,"").trim();return t?t.slice(0,a):void 0}function pe(e,a){if(!(!e||e.length>h0))try{let t=new URL(e,a);return t.protocol!=="https:"&&t.protocol!=="http:"?void 0:e}catch{return}}function R(e){if(e)return/^(#[0-9a-f]{3,8}|rgb(a)?\([^)]{1,80}\)|hsl(a)?\([^)]{1,80}\))$/i.test(e)?e:void 0}function f0(e){let a=e.trim();if(/^#[0-9a-f]{3}$/i.test(a))return`#${a.slice(1).split("").map(t=>t+t).join("").toUpperCase()}`;if(/^#[0-9a-f]{6}$/i.test(a))return a.toUpperCase()}function kt(e){let a=[1,3,5].map(t=>{let n=Number.parseInt(e.slice(t,t+2),16)/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4});return a[0]*.2126+a[1]*.7152+a[2]*.0722}function St(e,a){let t=[kt(e),kt(a)].sort((n,o)=>o-n);return(t[0]+.05)/(t[1]+.05)}function C0(e){let a=e?.trim();if(!a||a.toLowerCase()==="pink")return{background:m0,foreground:ue};if(a.toLowerCase()==="ink")return{background:ye,foreground:ue};let t=f0(a);return t?St(t,ue)>=3?{background:t,foreground:ue}:St(t,ye)>=3?{background:t,foreground:ye}:{background:ye,foreground:ue}:{background:ye,foreground:ue}}function re(e){let a=x(e,`data-${w}-api-key`),t=x(e,`data-${w}-handle`),o=x(e,`data-${w}-subject-kind`)==="person"?"person":"company",i=x(e,`data-${w}-api-base`),c=x(e,`data-${w}-mode`)==="live"?"live":"demo";if(c==="live"&&!i)return null;let d=x(e,`data-${w}-accent`),m=C0(x(e,`data-${w}-launcher-color`)),u=x(e,`data-${w}-greeting`),p=x(e,`data-${w}-title`),E=x(e,`data-${w}-header-logo`),L=x(e,`data-${w}-header-background`),k=x(e,`data-${w}-header-foreground`),y=x(e,`data-${w}-subtitle`),A=x(e,`data-${w}-title-badge`),te=x(e,`data-${w}-launcher-appearance`),Y=x(e,`data-${w}-agent-avatar-style`),Zt=x(e,`data-${w}-agent-identity`),ht=x(e,`data-${w}-agent-header-start`),ft=x(e,`data-${w}-agent-header-end`),Fe=x(e,`data-${w}-launcher-avatar-background`),Ct=x(e,`data-${w}-agent-avatar`),bt=x(e,`data-${w}-launcher-avatar`),vt=x(e,`data-${w}-ref`),Ke=x(e,`data-${w}-position`),e0=x(e,`data-${w}-locale`),Ve=x(e,`data-${w}-powered-by-logo`),t0=ze(e,`data-${w}-consent-gate`),wt=x(e,`data-${w}-suggestions`),Ge;if(wt)try{let He=JSON.parse(wt);if(Array.isArray(He)){let ve=He.filter(Qe=>typeof Qe=="string").map(Qe=>Qe.trim().slice(0,200)).filter(Boolean).slice(0,5);ve.length&&(Ge=ve)}}catch{}let r0={backgroundColor:x(e,`data-${w}-background`),foregroundColor:x(e,`data-${w}-foreground`),surfaceColor:x(e,`data-${w}-surface`),mutedColor:x(e,`data-${w}-muted`),borderColor:x(e,`data-${w}-border`)};return{...i?{apiBaseUrl:i.replace(/\/$/,"")}:{},mode:c,...a?{apiKey:a}:{},...t?{handle:t}:{},subjectKind:o,...R(d)?{accentColor:R(d)}:{},launcherColor:m.background,launcherForeground:m.foreground,...K(u,Lt)?{greeting:K(u,Lt)}:{},...K(p,Be)?{title:K(p,Be)}:{},...pe(E,e.ownerDocument.baseURI)?{headerLogoUrl:pe(E,e.ownerDocument.baseURI)}:{},...R(L)?{headerBackgroundColor:R(L)}:{},...R(k)?{headerForegroundColor:R(k)}:{},...K(y,Be)?{subtitle:K(y,Be)}:{},...K(A,24)?{titleBadge:K(A,24)}:{},...te==="portrait"?{launcherAppearance:"portrait"}:{},...R(Fe)||Fe?.toLowerCase()==="transparent"?{launcherAvatarBackground:Fe.toLowerCase()==="transparent"?"transparent":R(Fe)}:{},...Y==="cutout"?{agentAvatarStyle:"cutout"}:{},agentIdentity:Zt==="probe"?"probe":"contextrocket",...R(ht)?{agentHeaderStartColor:R(ht)}:{},...R(ft)?{agentHeaderEndColor:R(ft)}:{},...pe(Ct,e.ownerDocument.baseURI)?{agentAvatarUrl:pe(Ct,e.ownerDocument.baseURI)}:{},...pe(bt,e.ownerDocument.baseURI)?{launcherAvatarUrl:pe(bt,e.ownerDocument.baseURI)}:{},...K(vt,Et)?{ref:K(vt,Et)}:{},...Object.fromEntries(Object.entries(r0).flatMap(([He,ve])=>R(ve)?[[He,R(ve)]]:[])),...Ve==="ink"||Ve==="white"?{poweredByLogo:Ve}:{},...t0?{consentGate:!0}:{},...Ge?{suggestions:Ge}:{},...Ke==="bottom-right"||Ke==="bottom-left"?{position:Ke}:{},...ze(e,`data-${w}-fullscreen`)?{fullscreen:!0}:{},...ze(e,`data-${w}-fullscreen-on-open`)?{fullscreenOnOpen:!0}:{},...ze(e,`data-${w}-fullscreen-on-load`)?{fullscreenOnLoad:!0}:{},locale:Ze(e0,e.ownerDocument.documentElement.lang)}}function ge(e){if(!e.apiBaseUrl)return null;let a=e.apiBaseUrl.replace(/\/$/,"");if(!e.handle)return`${a}/a2a`;let t=e.subjectKind??"company";return`${a}/${t}/${encodeURIComponent(e.handle)}/a2a`}function Tt(e,a,t){return`${e.replace(/\/$/,"")}/${a}/${encodeURIComponent(t)}/agent-card.json`}function xe(e){let a="https://contextrocket.com",t=e.ref??e.handle??"widget";return`${a}?ref=${encodeURIComponent(t)}`}function b0(e=fetch){return{request:(a,t)=>e(a,t)}}var Rt=b0(),v0=new Set(["submitted","working","input-required","completed","canceled","failed"]),w0="1.0",tt="chat-history-org-read-v1";function y0(e,a){let t=z(e),n={progress:{type:"Progress",props:{stage:t.demoProgress,completed:2,total:4},children:[]},evidence:{type:"Evidence",props:{refs:[{title:t.demoEvidenceTitle,excerpt:t.demoEvidenceExcerpt},{title:t.demoEvidenceTitleTwo,excerpt:t.demoEvidenceExcerptTwo}]},children:[]},question:{type:"Question",props:{id:"demo-question",question:t.demoQuestion,interactionId:"demo-interaction",questionId:"demo-question-1"},children:[]},proposals:{type:"ProposalBatch",props:{views:[{id:"demo-proposal-1",workItemId:"demo-work-1",summary:t.demoProposal},{id:"demo-proposal-2",workItemId:"demo-work-2",summary:t.demoProposalTwo}]},children:[]},representation:{type:"Representation",props:{id:"demo-representation",organizationId:"demo-organization",representationId:"demo-artifact"},children:[]}},i=a?{Evidence:"evidence",Progress:"progress",Question:"question",ProposalBatch:"proposals",Representation:"representation"}[a]:null,s=i?[i]:["progress","evidence","question","proposals","representation"],c=Object.fromEntries(s.map(d=>[d,n[d]]));return c.response={type:"Response",props:{},children:s},{root:"response",elements:c}}function x0(e){if(typeof e!="string"||!e)return null;let a=e.replace(/^TASK_STATE_/,"").toLowerCase().replace(/_/g,"-");return It(a)?a:null}var L0=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function me(e){return typeof e=="string"&&L0.test(e)}var ne="Something went wrong. Please try again.",E0="The connection ended before the answer was complete. Please try again.",At="This content is not available in this chat. Please try again.";function I(e){return typeof e=="object"&&e!==null}function It(e){return typeof e=="string"&&v0.has(e)}function k0(e){return!I(e)||!Array.isArray(e.parts)?[]:e.parts.flatMap(a=>!I(a)||typeof a.text!="string"||!a.text?[]:[a.text])}function rt(e){return I(e)?I(e.metadata)?e.metadata:{}:{}}function S0(...e){for(let a of e){let t=rt(a).source_refs;if(!Array.isArray(t))continue;return t.flatMap(o=>!I(o)||typeof o.sourceRefId!="string"?[]:[{sourceRefId:o.sourceRefId.slice(0,200),...typeof o.title=="string"?{title:o.title.slice(0,160)}:{},...typeof o.excerpt=="string"?{excerpt:o.excerpt.slice(0,600)}:{},...typeof o.url=="string"?{url:o.url.slice(0,2e3)}:{}}]).slice(0,8)}}function T0(...e){for(let a of e){let t=rt(a).suggestions;if(Array.isArray(t))return t.filter(n=>typeof n=="string").map(n=>n.trim().slice(0,200)).filter(Boolean).slice(0,5)}}function $e(e,a,...t){let n=S0(...t),o=T0(...t),i=A0(...t);return{type:"meta",state:e,terminal:a,...n?{sourceRefs:n}:{},...o?{suggestions:o}:{},...i.spec?{responseSpec:i.spec}:{},...i.unavailable?{unavailable:!0}:{}}}function A0(...e){for(let a of e)if(!(!I(a)||!Array.isArray(a.parts)))for(let t of a.parts){let n=et(t);if(n!==void 0)return n?{spec:n}:{unavailable:!0}}return{}}function M0(e){let a=I(e.status)?e.status:void 0,t=x0(a?.state);if(!It(t))return[];let n=typeof e.taskId=="string"?e.taskId:void 0,o=[e,a,a?.message];if(t==="failed"||t==="canceled")return[$e(t,!0,...o),{type:"error",message:ne,reason:"generic"}];let i=W0(...o);if(t==="completed"||t==="input-required"){let s=rt(e),c=s.sessionId,d=$e(t,!0,...o);return s.disclosureAccepted===!0&&me(c)&&(d.guestSessionId=c),[d,...i,{type:"done",taskId:n}]}return[$e(t,!1,...o),...i]}function R0(e){let a=I(e.artifact)?e.artifact:void 0,t=k0(a).map(n=>({type:"delta",text:n}));return t.push($e("working",!1,e,a)),t}function I0(e){if(!I(e)||e.jsonrpc!=="2.0")return[{type:"unsupported",message:At}];if(e.error!==void 0&&e.error!==null)return[{type:"error",message:ne,reason:"generic"}];let a=e.result;return I(a)?I(a.statusUpdate)?M0(a.statusUpdate):I(a.artifactUpdate)?R0(a.artifactUpdate):[{type:"unsupported",message:At}]:[]}function W0(...e){for(let a of e){if(!I(a))continue;let t=I(a.metadata)?a.metadata:a,n=typeof a.contextId=="string"&&a.contextId||typeof t.thread_id=="string"&&t.thread_id||typeof t.threadId=="string"&&t.threadId||void 0;if(me(n))return[{type:"session",threadId:n}]}return[]}function P0(e){try{return I0(JSON.parse(e))}catch{return[{type:"error",message:ne,reason:"generic"}]}}async function*F0(e,a){if(e)for await(let t of xt(e.getReader(),a))for(let n of P0(t.data))yield n}async function*H0(e,a,t){let n=a.threadId??"demo-thread";yield{type:"meta",state:"working"};for(let o of z(e).demoResponse.split(/(\s+)/)){if(t?.aborted)return;o&&(yield{type:"delta",text:o}),await new Promise(i=>setTimeout(i,o.trim()?18:4))}yield{type:"meta",state:"working",responseSpec:y0(e,a.demoCard),suggestions:[...z(e).demoSuggestions]},!t?.aborted&&(yield{type:"session",threadId:n},yield{type:"done",taskId:"demo-task"})}var Mt=new WeakMap;async function*Le(e,a,t=Rt,n){if(n?.aborted)return;if(e.mode==="demo"){yield*H0(e,a,n);return}let o=a.messageId??Mt.get(a)??crypto.randomUUID();a.messageId==null&&Mt.set(a,o);let i={messageId:o,role:"ROLE_USER",parts:[{text:a.message}]};me(a.threadId)&&(i.contextId=a.threadId);let s={};a.acknowledgeChat===!0&&(s.cr={chatConsent:{accepted:!0,copyVersion:tt}}),e.handle&&(s.handle=e.handle);let c=e.locale?.trim().toLowerCase().split(/[-_]/,1)[0];(c==="en"||c==="es"||c==="de")&&(s.scope={answer_locale:c});let d={jsonrpc:"2.0",id:`embed-chat-${crypto.randomUUID()}`,method:"SendStreamingMessage",params:{message:i,metadata:s,...me(a.guestSessionId)?{sessionId:a.guestSessionId}:{}}},m=ge(e);if(!m){yield{type:"error",message:ne,reason:"generic"};return}let u={"content-type":"application/json",accept:"text/event-stream","a2a-version":w0};e.locale&&(u["accept-language"]=e.locale),e.apiKey&&(u["x-api-key"]=e.apiKey);let p;try{p=await t.request(m,{method:"POST",headers:u,body:JSON.stringify(d),signal:n})}catch{if(n?.aborted)return;yield{type:"error",message:ne,reason:"generic"};return}if(!p.ok){yield{type:"error",message:ne,reason:"generic"};return}if(!(p.headers.get("content-type")??"").includes("text/event-stream")){yield{type:"error",message:ne,reason:"generic"};return}let L=!1;for await(let k of F0(p.body,n))(k.type==="done"||k.type==="error"||k.type==="unsupported"||k.type==="meta"&&k.terminal)&&(L=!0),yield k;!n?.aborted&&!L&&(yield{type:"error",message:E0,reason:"interrupted"})}async function Wt(e,a,t=Rt,n){let o=[];for await(let i of Le(e,a,t,n))o.push(i);return o}function he(e){return{status:"idle",messages:e?[{id:"greeting",role:"assistant",content:e}]:[],errorMessage:null,errorReason:null,threadId:null,transportState:null}}var nt=0;function Pt(e){return nt+=1,`${e}-${nt}`}function Ft(){nt=0}function Oe(e,a){let t=Pt("user"),n=Pt("assistant");return{assistantMessageId:n,state:{...e,status:"streaming",errorMessage:null,errorReason:null,messages:[...e.messages,{id:t,role:"user",content:a},{id:n,role:"assistant",content:""}]}}}function qe(e,a,t){switch(a.type){case"delta":return a.text?{...e,messages:e.messages.map(n=>n.id===t&&n.role==="assistant"?{...n,content:n.content+a.text}:n)}:e;case"session":return{...e,threadId:a.threadId};case"error":return{...e,status:"error",errorMessage:a.message,errorReason:a.reason??"generic"};case"unsupported":return{...e,status:"error",errorMessage:a.message,errorReason:"unsupported"};case"done":return{...e,status:"complete"};case"meta":{let n=a.sourceRefs||a.suggestions||a.responseSpec||a.unavailable?e.messages.map(o=>o.id===t&&o.role==="assistant"?{...o,...a.sourceRefs?{sourceRefs:a.sourceRefs}:{},...a.suggestions?{suggestions:a.suggestions}:{},...a.responseSpec?{responseSpec:a.responseSpec}:{},...a.unavailable?{responseSpec:void 0}:{},...a.unavailable?{responseUnavailable:!0}:{}}:o):e.messages;return{...e,messages:n,transportState:a.state,status:a.terminal&&a.state==="input-required"?"input-required":a.terminal&&a.state==="canceled"?"canceled":e.status}}default:return e}}function Ee(e){return e.status!=="streaming"}function je(e){if(e)try{let a=new URL(e);return a.protocol!=="http:"&&a.protocol!=="https:"?void 0:a.href}catch{return}}function P(e){return e.replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}function Ue(e,a){let t=a.split(/\r?\n/),n=!1,o=[],i=(s,c)=>{let d=document.createElement("p");c&&(d.className=c),at(d,s),e.appendChild(d)};for(let s of t){if(s.trim().startsWith("```")){if(n){let u=document.createElement("pre"),p=document.createElement("code");p.textContent=o.join(`
`),u.appendChild(p),e.appendChild(u),o=[]}n=!n;continue}if(n){o.push(s);continue}let c=s.match(/^#{1,6}\s+(.+)$/);if(c){let u=document.createElement("p");u.className="cr-markdown-heading";let p=document.createElement("strong");p.textContent=c[1],u.appendChild(p),e.appendChild(u);continue}let d=s.match(/^\s*[-*+]\s+(.+)$/);if(d){let u=document.createElement("ul"),p=document.createElement("li");at(p,d[1]),u.appendChild(p),e.appendChild(u);continue}let m=s.match(/^\s*\d+[.)]\s+(.+)$/);if(m){let u=document.createElement("ol"),p=document.createElement("li");at(p,m[1]),u.appendChild(p),e.appendChild(u);continue}s.trim()&&i(s)}if(n&&o.length>0){let s=document.createElement("pre"),c=document.createElement("code");c.textContent=o.join(`
`),s.appendChild(c),e.appendChild(s)}}function at(e,a){let t=/(\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|__([^_]+)__|`([^`]+)`|\*([^*]+)\*|_([^_]+)_)/g,n=0;for(let o of a.matchAll(t)){let i=o.index??0;if(i>n&&e.appendChild(document.createTextNode(a.slice(n,i))),o[2]&&o[3]){let s=je(o[3]);if(s){let c=document.createElement("a");c.href=s,c.target="_blank",c.rel="noopener noreferrer",c.textContent=o[2],e.appendChild(c)}else e.appendChild(document.createTextNode(o[2]))}else if(o[4]||o[5]||o[7]||o[8]){let s=document.createElement(o[4]||o[5]?"strong":"em");s.textContent=o[4]||o[5]||o[7]||o[8]||"",e.appendChild(s)}else if(o[6]){let s=document.createElement("code");s.textContent=o[6],e.appendChild(s)}n=i+o[0].length}n<a.length&&e.appendChild(document.createTextNode(a.slice(n)))}function Ht(e="#0e0f13"){return`
:host {
  all: initial;
  /* font-sans */
  font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji";
  /* text-base \u2014 let children use the Tailwind type scale */
  font-size: 1rem;
  line-height: 1.5rem;
  color: #111827; /* gray-900 */
  -webkit-font-smoothing: antialiased;

  --cr-accent: ${e};
  --cr-launcher-bg: #FF2B67;
  --cr-launcher-fg: #FFFFFF;
  --cr-focus: var(--cr-theme-foreground, #0E0F13);
  --cr-accent-soft: color-mix(in srgb, var(--cr-accent) 9%, var(--cr-theme-background, #FAF9F6));
  --cr-border: color-mix(in srgb, var(--cr-theme-border, #E3E0D9) 65%, transparent);
  --cr-border-strong: var(--cr-theme-border, #E3E0D9);
  --cr-muted: var(--cr-theme-muted, #5E616B);
  --cr-bg: var(--cr-theme-background, #FAF9F6);
  --cr-card: var(--cr-theme-surface, #FFFFFF);
  --cr-text: var(--cr-theme-foreground, #0E0F13);
  --cr-secondary: color-mix(in srgb, var(--cr-theme-muted, #F4F2ED) 38%, var(--cr-theme-background, #FAF9F6));
  --cr-secondary-fg: var(--cr-theme-foreground, #0E0F13);

  /* Tailwind spacing scale */
  --tw-space-1: 0.25rem;
  --tw-space-1_5: 0.375rem;
  --tw-space-2: 0.5rem;
  --tw-space-2_5: 0.625rem;
  --tw-space-3: 0.75rem;
  --tw-space-3_5: 0.875rem;
  --tw-space-4: 1rem;
  --tw-space-5: 1.25rem;
  --tw-space-6: 1.5rem;
  --tw-space-8: 2rem;

  /* text-xs / text-sm / text-sm/6 / text-base */
  --tw-text-xs: 0.75rem;
  --tw-leading-xs: 1rem;
  --tw-text-sm: 0.875rem;
  --tw-leading-sm: 1.25rem;
  --tw-leading-6: 1.5rem;
  --tw-text-base: 1rem;
  --tw-leading-base: 1.5rem;

  /* rounded-md / xl / 2xl / 3xl */
  --tw-radius-md: 0.375rem;
  --tw-radius-lg: 0.5rem;
  --tw-radius-xl: 0.75rem;
  --tw-radius-2xl: 1rem;
  --tw-radius-3xl: 1.5rem;

  /* shadow-lg (Tailwind UI flyout panels) */
  --cr-panel-shadow:
    0 10px 15px -3px rgb(0 0 0 / 0.1),
    0 4px 6px -4px rgb(0 0 0 / 0.1);
  --cr-fab-shadow: 0 10px 28px -10px rgba(14,15,19,.55);
}

*, *::before, *::after {
  box-sizing: border-box;
}

/* fixed bottom-6 right-6 + gap-4 */
.cr-root {
  position: fixed;
  right: var(--tw-space-6);
  bottom: var(--tw-space-6);
  z-index: 2147483000;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--tw-space-4);
  /* The hidden panel's layout box must not block the page behind the widget. */
  pointer-events: none;
}

.cr-root[data-position="bottom-left"] {
  right: auto;
  left: var(--tw-space-6);
  align-items: flex-start;
}

@media (max-width: 30rem) {
  .cr-root {
    right: max(0.5rem, env(safe-area-inset-right, 0px));
    bottom: calc(max(0.5rem, env(safe-area-inset-bottom, 0px)) + var(--cr-fab-lift, 0px));
  }

  .cr-root .cr-panel {
    width: min(28rem, calc(100vw - 2rem));
    height: min(37.5rem, calc(100dvh - 2rem));
  }

  .cr-root[data-position="bottom-left"] {
    right: auto;
    left: max(1rem, env(safe-area-inset-left, 0px));
  }

  .cr-root .cr-launcher {
    width: 3rem;
    height: 3rem;
    border-radius: 0.875rem;
  }
}

.cr-root[data-fullscreen="true"] .cr-launcher {
  display: none;
}

.cr-panel[data-open="true"] ~ .cr-launcher {
  display: none;
}

/* 56px rounded-square Rocket launcher */
.cr-launcher {
  width: 3.5rem;
  height: 3.5rem;
  border: none;
  border-radius: 1rem;
  background: var(--cr-launcher-bg);
  color: var(--cr-launcher-fg);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  appearance: none;
  -webkit-appearance: none;
  outline: none;
  box-shadow: var(--cr-fab-shadow);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
  pointer-events: auto;
}

.cr-launcher:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 32px -10px rgba(14,15,19,.6);
}

.cr-root[data-launcher-appearance="portrait"] .cr-launcher {
  width: 4rem; height: 4rem; overflow: hidden; isolation: isolate;
  border: 2px solid rgba(255,255,255,.96); border-radius: 50%;
  background: var(--cr-launcher-avatar-bg, linear-gradient(145deg, #fff 4%, #e6e5f3 48%, #8b8fb8 100%));
  box-shadow: 0 8px 26px -8px rgba(49,48,78,.42), 0 0 0 1px rgba(108,115,168,.16);
}
@media (max-width: 30rem) {
  .cr-root[data-launcher-appearance="portrait"] .cr-launcher { width: 3rem; height: 3rem; }
}
.cr-root[data-launcher-appearance="portrait"] .cr-launcher:hover {
  box-shadow: 0 12px 30px -8px rgba(49,48,78,.5), 0 0 0 3px rgba(108,115,168,.18);
}
.cr-root[data-launcher-appearance="portrait"] .cr-launcher .cr-launcher-avatar {
  width: 100%; height: 100%; border: 0; border-radius: inherit;
  object-fit: contain; object-position: center bottom; box-shadow: none;
}
.cr-root[data-launcher-appearance="portrait"] .cr-launcher::after {
  content: ""; position: absolute; z-index: 2; inset: -20%;
  background: linear-gradient(110deg, transparent 38%, rgba(255,255,255,.58) 50%, transparent 62%);
  transform: translateX(-120%); pointer-events: none;
  animation: cr-launcher-sheen 8s ease-in-out infinite;
}
.cr-root[data-launcher-appearance="portrait"] .cr-launcher .cr-launcher-avatar { position: relative; z-index: 1; }
@keyframes cr-launcher-sheen {
  0%, 74%, 100% { transform: translateX(-120%); opacity: 0; }
  78% { opacity: .8; }
  88% { transform: translateX(120%); opacity: 0; }
}

.cr-launcher:focus-visible {
  outline: 2px solid var(--cr-focus);
  outline-offset: 3px;
}

/* size-6 icons */
.cr-launcher svg {
  width: 1.5rem;
  height: 1.5rem;
  display: block;
  flex-shrink: 0;
}

.cr-launcher img {
  width: 1.75rem;
  height: 1.75rem;
  display: block;
  object-fit: contain;
}

.cr-launcher .cr-launcher-avatar {
  width: calc(100% - .5rem);
  height: calc(100% - .5rem);
  border: 2px solid rgba(255,255,255,.96);
  border-radius: 9999px;
  object-fit: cover;
  box-shadow: 0 2px 8px rgba(14,15,19,.24);
}

.cr-launcher [hidden] {
  display: none !important;
}

/*
 * Panel \u2248 Tailwind UI flyout:
 * max-w-md overflow-hidden rounded-2xl bg-white shadow-lg outline-1 outline-gray-900/5
 * Height keeps ChatFab drawer proportion: min(600px, 100dvh - 10rem)
 */
.cr-panel {
  width: min(28rem, calc(100vw - 3rem)); /* max-w-md / px-6 gutters */
  height: min(37.5rem, calc(100dvh - 10rem));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: none;
  outline: 1px solid var(--cr-border);
  outline-offset: -1px;
  border-radius: var(--tw-radius-2xl);
  background: var(--cr-bg);
  color: var(--cr-text);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translateY(0.75rem) scale(0.985);
  transform-origin: bottom right;
  transition: opacity 180ms ease, transform 220ms cubic-bezier(.2,.8,.2,1), visibility 220ms;
  box-shadow: var(--cr-panel-shadow);
}

.cr-panel[data-open="true"] {
  opacity: 1;
  visibility: visible;
  /* Focus can enter immediately while opacity and transform animate. */
  transition-property: opacity, transform;
  pointer-events: auto;
  transform: translateY(0) scale(1);
}

.cr-panel[data-fullscreen="true"] {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  max-height: none;
  border-radius: 0;
  outline: none;
  transform: none;
  transform-origin: center;
}

.cr-root[data-position="bottom-left"] .cr-panel { transform-origin: bottom left; }

.cr-probe {
  display: inline-grid;
  place-items: center;
  position: relative;
  width: 1.5rem;
  height: 1.5rem;
  margin: 0 0.375rem 0 0;
  vertical-align: middle;
  color: var(--cr-text);
}
.cr-probe svg { position: relative; z-index: 1; width: 100%; height: 100%; overflow: visible; }
.cr-probe .cr-agent-avatar { position: relative; z-index: 1; display: block; width: 100%; height: 100%; object-fit: cover; border-radius: inherit; }
.cr-probe[data-identity="contextrocket"] { border-radius: 9999px; background: #0e0f13; color: #fff; }
.cr-probe .cr-agent-mark { position: relative; z-index: 1; display: block; width: 68%; height: 68%; object-fit: contain; }
.cr-probe[data-working="true"]::before {
  content: "";
  position: absolute;
  inset: -0.2rem;
  border: 1px solid color-mix(in srgb, var(--cr-accent) 38%, transparent);
  border-radius: 9999px;
  animation: cr-probe-pulse 1.8s ease-out infinite;
  pointer-events: none;
}
@keyframes cr-probe-pulse {
  0% { transform: scale(.78); opacity: .65; }
  100% { transform: scale(1.38); opacity: 0; }
}
.cr-probe-large { width: 4rem; height: 4rem; margin: 0 0 1rem; padding: .65rem; border-radius: 9999px; background: #0e0f13; color: #ecedf1; }
.cr-empty { display: flex; flex: 1; min-height: 12rem; flex-direction: column; align-items: center; justify-content: safe center; padding: 2rem; text-align: center; }
.cr-empty[data-suggestions-view="cards"] { justify-content: flex-start; padding: .75rem 1rem; }
.cr-empty[data-suggestions-view="cards"] .cr-probe-large { width: 2.5rem; height: 2.5rem; margin-bottom: .5rem; padding: .375rem; }
.cr-empty[data-suggestions-view="cards"] p { display: none; }
.cr-empty[data-suggestions-view="cards"] .cr-suggestion-tabs { flex-wrap: nowrap; gap: .375rem; }
.cr-empty[data-suggestions-view="cards"] .cr-suggestion-tab { min-width: 0; flex: 1; padding: .375rem .5rem; font-size: .6875rem; white-space: nowrap; }
.cr-empty h3 { margin: 0; color: var(--cr-text); font-size: 1rem; font-weight: 650; letter-spacing: -.02em; }
.cr-empty p { max-width: 18rem; margin: .4rem 0 0; color: var(--cr-muted); font-size: .875rem; line-height: 1.5; }
.cr-probe path, .cr-probe-foot { fill: currentColor; }
.cr-probe-visor { fill: #0e0f13; }
.cr-probe-eye { fill: #ff2b67; transform-origin: center; }
.cr-probe[data-working="true"] .cr-probe-eye { animation: cr-scan 1.4s ease-in-out infinite alternate; }
@keyframes cr-scan { from { transform: translateX(-6px); opacity: .45; } to { transform: translateX(5px); opacity: 1; } }
.cr-agent-response { display: grid; gap: .5rem; margin-top: .75rem; }
.cr-agent-card { display: grid; gap: .35rem; padding: .75rem; border: 1px solid var(--cr-border-strong); border-radius: .75rem; background: var(--cr-bg); font-size: .8125rem; }
.cr-agent-card > strong { color: var(--cr-accent); }
.cr-agent-card p { margin: 0; color: var(--cr-muted); }
.cr-agent-evidence { padding-top: .4rem; border-top: 1px solid var(--cr-border); }
.cr-agent-evidence p { margin-top: .2rem; }
.cr-unavailable { margin-top: .5rem !important; color: var(--cr-muted); font-size: .8rem; }

/* Header: min-h-12 px-4 py-3 border-b */
.cr-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--tw-space-2);
  min-height: 3rem;
  padding: var(--tw-space-3) var(--tw-space-4);
  border-bottom: 1px solid var(--cr-border);
  background: var(--cr-bg);
}
.cr-root[data-header-logo="true"] .cr-header {
  min-height: 4rem;
  background: var(--cr-header-bg, var(--cr-bg));
  color: var(--cr-header-fg, var(--cr-text));
  border-bottom-color: color-mix(in srgb, var(--cr-header-fg, var(--cr-text)) 14%, transparent);
}
.cr-title-brand-logo { display: block; width: auto; height: auto; max-width: 8rem; max-height: 2.5rem; object-fit: contain; }
.cr-root[data-header-logo="true"] .cr-close,
.cr-root[data-header-logo="true"] .cr-fullscreen-toggle { color: var(--cr-header-fg, var(--cr-text)); }
.cr-root[data-header-logo="true"] .cr-close:hover,
.cr-root[data-header-logo="true"] .cr-fullscreen-toggle:hover { background: color-mix(in srgb, var(--cr-header-fg, var(--cr-text)) 10%, transparent); color: var(--cr-header-fg, var(--cr-text)); }
.cr-root[data-header-logo="true"] .cr-close:focus-visible,
.cr-root[data-header-logo="true"] .cr-fullscreen-toggle:focus-visible { outline-color: var(--cr-header-fg, var(--cr-text)); }

.cr-title-copy { display: grid; min-width: 0; }
.cr-title-heading { display: flex; align-items: center; gap: .4rem; min-width: 0; }
.cr-title-subtitle { margin-top: .05rem; color: var(--cr-muted); font-size: .6875rem; font-weight: 500; line-height: 1.1rem; }
.cr-title-subtitle[hidden], .cr-title-badge[hidden] { display: none; }
.cr-title-badge { display: inline-flex; align-items: center; padding: .05rem .35rem; border-radius: .35rem; font-size: .68em; font-weight: 750; line-height: 1.2; }
.cr-root[data-agent-avatar-style="cutout"] .cr-panel { overflow: hidden; border-radius: 1.5rem; }
.cr-root[data-agent-avatar-style="cutout"] .cr-header {
  position: relative; z-index: 2; min-height: 5.75rem; padding: .75rem 1rem .75rem 7rem;
  overflow: visible; border: 0; border-radius: 1.5rem 1.5rem 0 0; color: #fff;
  background: linear-gradient(100deg, var(--cr-agent-header-start, #fff) 0%, #a2a7cd 15%, #7c83b4 34%, var(--cr-agent-header-end, #6c73a8) 100%);
}
.cr-root[data-agent-avatar-style="cutout"] .cr-title { color: #fff; z-index: 1; font-size: 1.2rem; font-weight: 750; line-height: 1.35; letter-spacing: -.015em; }
.cr-root[data-agent-avatar-style="cutout"] .cr-title-text { text-shadow: 0 1px 2px rgba(38,43,85,.2); }
.cr-root[data-agent-avatar-style="cutout"] .cr-title-subtitle { color: rgba(255,255,255,.94); font-size: .9rem; font-weight: 550; line-height: 1.35; text-shadow: 0 1px 2px rgba(38,43,85,.18); }
.cr-root[data-agent-avatar-style="cutout"] .cr-title-badge { background: #fff; color: #252b5c; font-size: .7rem; letter-spacing: -.01em; text-shadow: none; }
.cr-root[data-agent-avatar-style="cutout"] .cr-header-actions { z-index: 2; align-self: flex-start; gap: .45rem; }
.cr-root[data-agent-avatar-style="cutout"] .cr-close {
  width: 2.75rem; height: 2.75rem; min-width: 2.75rem; min-height: 2.75rem;
  border: 1px solid rgba(255,255,255,.88); border-radius: .875rem;
  background: rgba(255,255,255,.94); color: #172554;
  box-shadow: 0 2px 8px rgba(32,35,72,.12);
}
.cr-root[data-agent-avatar-style="cutout"] .cr-close:hover { background: #fff; color: #0e1745; box-shadow: 0 4px 12px rgba(32,35,72,.2); transform: translateY(-1px); }
.cr-root[data-agent-avatar-style="cutout"] .cr-fullscreen-toggle { color: rgba(255,255,255,.82); background: rgba(255,255,255,.08); border-radius: .875rem; }
.cr-root[data-agent-avatar-style="cutout"] .cr-fullscreen-toggle:hover { background: rgba(255,255,255,.2); color: #fff; }
.cr-root[data-agent-avatar-style="cutout"] .cr-close svg { display: block; width: 1.25rem; height: 1.25rem; }
.cr-root[data-agent-avatar-style="cutout"] .cr-title-probe {
  position: absolute; left: .75rem; bottom: 0; z-index: 3;
  width: 5rem; height: 5.75rem; margin: 0; overflow: visible;
}
.cr-root[data-agent-avatar-style="cutout"] .cr-title-probe .cr-agent-avatar {
  width: 100%; height: 100%; object-fit: contain; object-position: center bottom;
  border-radius: 0; filter: drop-shadow(0 4px 6px rgba(30,31,55,.16));
}
.cr-root[data-agent-avatar-style="cutout"] .cr-title-probe[data-working="true"] .cr-agent-avatar {
  animation: cr-avatar-breathe 2.8s ease-in-out infinite;
}
.cr-root[data-agent-avatar-style="cutout"] .cr-messages {
  position: relative; z-index: 1; margin-top: -.8rem; padding-top: 1.75rem;
  border-radius: 1.5rem 1.5rem 0 0; background: var(--cr-card);
}
.cr-root[data-agent-avatar-style="cutout"] .cr-message[data-welcome="true"] {
  max-width: 100%; padding: .35rem 1rem 1rem; border-radius: 0;
  background: transparent; color: #111b50; font-size: 1.12rem; line-height: 1.55;
  letter-spacing: -.012em;
}
.cr-root[data-agent-avatar-style="cutout"] .cr-message[data-welcome="true"] strong { font-weight: 750; color: #07194c; }
@keyframes cr-avatar-breathe { 50% { transform: translateY(-2px); filter: drop-shadow(0 7px 9px rgba(30,31,55,.2)); } }
.cr-header-actions {
  display: flex;
  align-items: center;
  gap: var(--tw-space-1);
  flex-shrink: 0;
}

.cr-fullscreen-toggle {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 0;
  border-radius: var(--tw-radius-md);
  background: transparent;
  color: var(--cr-muted);
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.cr-fullscreen-toggle [hidden] { display: none !important; }

.cr-fullscreen-toggle:hover {
  background: var(--cr-card);
  color: var(--cr-text);
}

.cr-fullscreen-toggle:focus-visible,
.cr-close:focus-visible {
  outline: 2px solid var(--cr-focus);
  outline-offset: 2px;
}

/* text-sm/6 font-semibold */
.cr-title {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  margin: 0;
  font-size: var(--tw-text-sm);
  line-height: var(--tw-leading-6);
  font-weight: 600;
  letter-spacing: normal;
  text-transform: none;
  color: var(--cr-text);
}

/* Rounded icon button with a 44px minimum touch target. */
.cr-close {
  border: none;
  background: transparent;
  color: var(--cr-muted);
  cursor: pointer;
  font-size: 1.125rem; /* text-lg */
  line-height: 1;
  width: 2rem;
  height: 2rem;
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
  border-radius: var(--tw-radius-md);
  display: grid;
  place-items: center;
  transition: background 0.15s ease, color 0.15s ease;
}

.cr-close:hover {
  background: var(--cr-card);
  color: var(--cr-text);
}

.cr-panel[data-fullscreen="true"] .cr-header {
  min-height: 3.5rem;
}

/* Full-screen chat uses the viewport as a composed experience, not a stretched drawer. */
.cr-panel[data-fullscreen="true"] {
  background: var(--cr-card);
}
.cr-panel[data-fullscreen="true"] .cr-header {
  min-height: 4.25rem;
  padding: max(1rem, env(safe-area-inset-top, 0px)) clamp(1.25rem, 4vw, 4rem) 1rem;
  border-radius: 0;
}
.cr-panel[data-fullscreen="true"] .cr-messages {
  width: 100%;
  max-width: 60rem;
  margin-inline: auto;
  padding: clamp(1.5rem, 5vh, 4rem) clamp(1rem, 4vw, 3rem);
}
.cr-panel[data-fullscreen="true"] .cr-messages[data-welcome="true"] {
  justify-content: center;
  gap: clamp(1.25rem, 3vh, 2rem);
}
.cr-panel[data-fullscreen="true"] .cr-message[data-welcome="true"] {
  width: 100%;
  max-width: 48rem;
  padding: 0;
  font-size: clamp(1.5rem, 2.5vw, 2.25rem);
  line-height: 1.4;
  letter-spacing: -.02em;
}
.cr-panel[data-fullscreen="true"] .cr-opening-suggestions {
  width: 100%;
  max-width: 48rem;
  margin: .5rem auto 0;
  gap: 1rem;
}
.cr-panel[data-fullscreen="true"] .cr-suggestion-tabs { gap: .75rem; }
.cr-panel[data-fullscreen="true"] .cr-suggestion-tab {
  min-height: 3rem;
  padding: .65rem 1.15rem;
  font-size: .875rem;
}
.cr-panel[data-fullscreen="true"] .cr-suggestion-items { gap: .75rem; }
.cr-panel[data-fullscreen="true"] .cr-suggestion-items:not([data-view="cards"]) {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
}
.cr-panel[data-fullscreen="true"] .cr-suggestion-items[data-view="cards"] {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
  gap: 1rem;
}
.cr-panel[data-fullscreen="true"] .cr-suggestion {
  min-height: 3.5rem;
  padding: .8rem 1rem;
  border-radius: 1rem;
  font-size: .9375rem;
  line-height: 1.45;
  text-align: left;
  white-space: normal;
  box-shadow: 0 1px 2px rgb(14 15 19 / .04);
}
.cr-panel[data-fullscreen="true"] .cr-composer {
  width: min(60rem, calc(100% - 2.5rem));
  margin: 0 auto .75rem;
  padding: 1rem 1.25rem;
}
.cr-panel[data-fullscreen="true"] .cr-input { min-height: 3rem; font-size: 1rem; }
.cr-panel[data-fullscreen="true"] .cr-send { width: 3.25rem; height: 3.25rem; }
.cr-panel[data-fullscreen="true"] .cr-footer {
  padding-bottom: max(.625rem, env(safe-area-inset-bottom, 0px));
}
.cr-panel[data-fullscreen="true"] .cr-empty { width: 100%; max-width: 48rem; margin-inline: auto; }

.cr-root[data-agent-avatar-style="cutout"] .cr-panel[data-fullscreen="true"] .cr-header {
  min-height: 7.5rem;
  padding: 1rem clamp(1.25rem, 4vw, 4rem) 1rem clamp(9rem, 12vw, 12rem);
}
.cr-root[data-agent-avatar-style="cutout"] .cr-panel[data-fullscreen="true"] .cr-title {
  font-size: clamp(1.35rem, 1.8vw, 1.75rem);
}
.cr-root[data-agent-avatar-style="cutout"] .cr-panel[data-fullscreen="true"] .cr-title-subtitle {
  font-size: clamp(.9rem, 1.2vw, 1.1rem);
}
.cr-root[data-agent-avatar-style="cutout"] .cr-panel[data-fullscreen="true"] .cr-title-probe {
  left: clamp(1.25rem, 4vw, 3rem);
  width: 6.25rem;
  height: 7.1rem;
}

@media (max-width: 30rem) {
  .cr-panel[data-fullscreen="true"] .cr-header { min-height: 4rem; padding-inline: .75rem; }
  .cr-panel[data-fullscreen="true"] .cr-messages { max-width: none; padding: 1.25rem; }
  .cr-panel[data-fullscreen="true"] .cr-messages[data-welcome="true"] { justify-content: center; }
  .cr-panel[data-fullscreen="true"] .cr-message[data-welcome="true"] { font-size: 1.4rem; }
  .cr-panel[data-fullscreen="true"] .cr-opening-suggestions { margin-top: 0; }
  .cr-panel[data-fullscreen="true"] .cr-suggestion-items:not([data-view="cards"]),
  .cr-panel[data-fullscreen="true"] .cr-suggestion-items[data-view="cards"] { grid-template-columns: 1fr; }
  .cr-panel[data-fullscreen="true"] .cr-composer { width: calc(100% - 1.5rem); padding: .75rem; }
  .cr-panel[data-fullscreen="true"] .cr-footer { padding-inline: .75rem; }
  .cr-root[data-agent-avatar-style="cutout"] .cr-panel[data-fullscreen="true"] .cr-header {
    min-height: 6.5rem;
    padding: .75rem .75rem .75rem 6.25rem;
  }
  .cr-root[data-agent-avatar-style="cutout"] .cr-panel[data-fullscreen="true"] .cr-title { font-size: 1.1rem; }
  .cr-root[data-agent-avatar-style="cutout"] .cr-panel[data-fullscreen="true"] .cr-title-subtitle { font-size: .78rem; }
  .cr-root[data-agent-avatar-style="cutout"] .cr-panel[data-fullscreen="true"] .cr-title-probe {
    left: .75rem; width: 4.75rem; height: 6.25rem;
  }
  .cr-root[data-agent-avatar-style="cutout"] .cr-panel[data-fullscreen="true"] .cr-close {
    width: 2.75rem; height: 2.75rem; min-width: 2.75rem; min-height: 2.75rem;
  }
}

/* Messages: p-4 gap-3 text-sm/6 */
.cr-messages {
  flex: 1;
  overflow-y: auto;
  padding: var(--tw-space-4);
  display: flex;
  flex-direction: column;
  gap: var(--tw-space-3);
}

.cr-message {
  max-width: 85%;
  padding: var(--tw-space-2) var(--tw-space-3);
  border: none;
  white-space: pre-wrap;
  word-break: break-word;
  font-size: var(--tw-text-sm);
  line-height: var(--tw-leading-6);
}

.cr-message[data-role="user"] {
  align-self: flex-end;
  border-radius: var(--tw-radius-xl) var(--tw-radius-xl) 0 var(--tw-radius-xl);
  background: var(--cr-secondary);
  color: var(--cr-secondary-fg);
}

.cr-message[data-role="assistant"] {
  align-self: flex-start;
  border-radius: var(--tw-radius-xl) var(--tw-radius-xl) var(--tw-radius-xl) 0;
  background: var(--cr-accent-soft);
  color: var(--cr-text);
}

.cr-message p,
.cr-message ul,
.cr-message ol,
.cr-message pre {
  margin: 0 0 var(--tw-space-2);
}

.cr-message p:last-child,
.cr-message ul:last-child,
.cr-message ol:last-child,
.cr-message pre:last-child {
  margin-bottom: 0;
}

.cr-message ul,
.cr-message ol {
  padding-left: var(--tw-space-5);
}

.cr-message a,
.cr-source {
  color: var(--cr-accent);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.cr-message pre {
  overflow-x: auto;
  padding: var(--tw-space-2);
  border-radius: var(--tw-radius-md);
  background: color-mix(in srgb, var(--cr-card) 72%, #000 28%);
  font-size: var(--tw-text-xs);
  line-height: var(--tw-leading-xs);
}

.cr-markdown-heading {
  font-weight: 600;
}

.cr-message[data-streaming="true"]::after {
  content: "\u258B";
  display: inline-block;
  margin-left: 2px;
  animation: cr-blink 1s step-end infinite;
  color: var(--cr-accent);
}

@keyframes cr-blink {
  50% { opacity: 0; }
}

@media (max-width: 26rem) {
  .cr-root[data-agent-avatar-style="cutout"] .cr-header { padding-left: 6.25rem; }
  .cr-root[data-agent-avatar-style="cutout"] .cr-title { font-size: 1.05rem; }
  .cr-root[data-agent-avatar-style="cutout"] .cr-title-subtitle { font-size: .78rem; }
  .cr-root[data-agent-avatar-style="cutout"] .cr-title-probe { width: 4.5rem; height: 5.8rem; }
  .cr-root[data-agent-avatar-style="cutout"] .cr-close { width: 2.5rem; height: 2.5rem; min-width: 2.5rem; min-height: 2.5rem; }
}

@media (prefers-reduced-motion: reduce) {
  .cr-launcher, .cr-root[data-agent-avatar-style="cutout"] .cr-title-probe .cr-agent-avatar { animation: none !important; }
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: .01ms !important; }
}

.cr-error {
  margin: 0 var(--tw-space-4);
  padding: var(--tw-space-2) var(--tw-space-2_5);
  border: 1px solid #fecaca; /* red-200 */
  border-radius: var(--tw-radius-md);
  background: #fef2f2; /* red-50 */
  color: #991b1b; /* red-800 */
  font-size: var(--tw-text-xs);
  line-height: var(--tw-leading-xs);
}

.cr-status {
  margin: 0 var(--tw-space-4) var(--tw-space-2);
  color: var(--cr-muted);
  font-size: var(--tw-text-xs);
  line-height: var(--tw-leading-xs);
}

.cr-status:not([hidden])::before {
  content: "";
  display: inline-block;
  width: .375rem;
  height: .375rem;
  margin: 0 .5rem .05rem 0;
  border-radius: 9999px;
  background: var(--cr-accent);
  animation: cr-status-pulse 1.4s ease-in-out infinite;
}

@keyframes cr-status-pulse {
  50% { opacity: .4; transform: scale(.82); }
}

/* rounded-full border px-3 py-1.5 text-sm font-semibold */
.cr-retry {
  align-self: flex-start;
  margin: 0 var(--tw-space-4) var(--tw-space-2);
  min-height: 2.75rem;
  border: 1px solid var(--cr-border-strong);
  border-radius: 9999px;
  background: var(--cr-bg);
  color: var(--cr-accent);
  padding: var(--tw-space-1_5) var(--tw-space-3);
  cursor: pointer;
  font: inherit;
  font-size: var(--tw-text-sm);
  line-height: var(--tw-leading-sm);
  font-weight: 600;
}

.cr-sources,
.cr-suggestions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--tw-space-1_5);
  margin-top: var(--tw-space-2);
}
.cr-suggestions-label { flex: 0 0 100%; color: var(--cr-muted); font-size: .6875rem; font-weight: 700; letter-spacing: .06em; line-height: 1rem; text-transform: uppercase; }

.cr-opening-suggestions {
  display: grid;
  gap: var(--tw-space-2);
  margin: var(--tw-space-3) var(--tw-space-4) 0;
}

.cr-suggestion-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--tw-space-2);
}

.cr-suggestion-tab {
  min-height: 2.25rem;
  border: 1px solid var(--cr-border-strong);
  border-radius: 9999px;
  background: var(--cr-bg);
  color: var(--cr-muted);
  padding: var(--tw-space-1_5) var(--tw-space-3);
  font: inherit;
  font-size: var(--tw-text-xs);
  cursor: pointer;
}

.cr-suggestion-tab[aria-pressed="true"] {
  border-color: var(--cr-text);
  background: var(--cr-text);
  color: var(--cr-bg);
}

.cr-suggestion-tab:focus-visible,
.cr-suggestion:focus-visible {
  outline: 2px solid var(--cr-focus);
  outline-offset: 2px;
}

.cr-suggestion-items {
  display: flex;
  flex-wrap: wrap;
  gap: var(--tw-space-2);
}

.cr-suggestion-items[data-view="cards"] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
}

.cr-suggestion-items[data-view="cards"] .cr-suggestion {
  min-width: 0;
  min-height: 2.25rem;
  border-radius: var(--tw-radius-lg);
  background: var(--cr-card);
  padding: var(--tw-space-1) var(--tw-space-2);
  text-align: left;
  white-space: normal;
  font-size: .6875rem;
  line-height: 1rem;
}

.cr-suggestion-items[data-view="cards"] .cr-suggestion:first-child {
  grid-column: 1 / -1;
  text-align: center;
}

.cr-suggestion-items[data-view="cards"] .cr-suggestion:last-child:nth-child(2n) {
  grid-column: 1 / -1;
  text-align: center;
}

@media (max-width: 30rem) {
  /* The centered empty state otherwise shrink-wraps this group on narrow phones. */
  .cr-empty {
    padding: 1.25rem;
  }

  .cr-empty .cr-probe-large {
    width: 3rem;
    height: 3rem;
    margin-bottom: 0.5rem;
    padding: 0.5rem;
  }

  .cr-empty .cr-opening-suggestions {
    width: 100%;
  }

  .cr-empty .cr-suggestion-tabs,
  .cr-empty .cr-suggestion-items {
    justify-content: center;
  }

  .cr-empty .cr-suggestion-tab {
    padding: var(--tw-space-1_5) var(--tw-space-2);
    font-size: var(--tw-text-xs);
  }

  .cr-empty .cr-suggestion-items[data-view="cards"] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* rounded-full border px-3 py-1 text-xs/sm */
.cr-source,
.cr-suggestion {
  min-height: 1.75rem;
  border: 1px solid var(--cr-border-strong);
  border-radius: 9999px;
  background: var(--cr-bg);
  padding: var(--tw-space-1) var(--tw-space-3);
  font-size: var(--tw-text-xs);
  line-height: var(--tw-leading-xs);
}

.cr-suggestion {
  color: var(--cr-text);
  cursor: pointer;
  font: inherit;
  font-size: var(--tw-text-sm);
  line-height: var(--tw-leading-sm);
  transition: background 0.15s ease, border-color 0.15s ease;
}

.cr-suggestion:hover {
  background: var(--cr-card);
}

.cr-chat-disclosure {
  display: flex;
  align-items: flex-start;
  gap: var(--tw-space-3);
  margin: 0 var(--tw-space-3) var(--tw-space-3);
  font-size: var(--tw-text-sm);
  line-height: 1.4;
}

.cr-chat-disclosure[hidden] { display: none; }

.cr-chat-disclosure input { accent-color: var(--cr-accent); }

/*
 * Composer: rounded-xl bg-gray-50 p-3 (ChatFab muted shell)
 * Input: text-sm/6 (Tailwind UI form fields use text-base sm:text-sm/6)
 */
.cr-composer {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: var(--tw-space-3);
  margin: 0 var(--tw-space-3) var(--tw-space-3);
  padding: var(--tw-space-3);
  border: none;
  border-radius: var(--tw-radius-xl);
  background: var(--cr-card);
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.05); /* shadow-xs */
}

.cr-input {
  flex: 1;
  min-width: 0;
  min-height: 2.75rem;
  width: auto;
  border: none;
  border-radius: 0;
  padding: 0;
  font: inherit;
  font-size: var(--tw-text-sm);
  line-height: var(--tw-leading-6);
  color: var(--cr-text);
  background: transparent;
}

.cr-input:focus {
  outline: none;
}

.cr-input:focus-visible {
  outline: 2px solid var(--cr-focus);
  outline-offset: 2px;
}

.cr-input::placeholder {
  color: var(--cr-muted); /* placeholder:text-gray-400-ish */
}

/* size-11 rounded-full send \u2014 matches ChatFab */
.cr-send {
  align-self: center;
  width: 2.75rem;
  height: 2.75rem;
  min-height: 2.75rem;
  border: none;
  border-radius: 9999px;
  background: var(--cr-text);
  color: var(--cr-bg);
  padding: 0;
  cursor: pointer;
  font: inherit;
  font-size: 0;
  line-height: 0;
  display: grid;
  place-items: center;
  transition: opacity 0.15s ease;
}

.cr-send::before {
  content: "";
  width: 1rem; /* size-4 */
  height: 1rem;
  background: currentColor;
  mask: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'><path d='m5 12 7-7 7 7'/><path d='M12 19V5'/></svg>") center / contain no-repeat;
  -webkit-mask: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'><path d='m5 12 7-7 7 7'/><path d='M12 19V5'/></svg>") center / contain no-repeat;
}

.cr-send[data-state="stop"]::before {
  width: 0.875rem;
  height: 0.875rem;
  border-radius: 0.125rem;
  mask: none;
  -webkit-mask: none;
}

.cr-send:hover:not(:disabled) {
  opacity: 0.8;
}

.cr-send:focus-visible {
  outline: 2px solid var(--cr-focus);
  outline-offset: 3px;
}

.cr-send:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* Footer: px-4 py-2 text-xs text-gray-500 */
.cr-footer {
  padding: var(--tw-space-2) var(--tw-space-4) var(--tw-space-2_5);
  border-top: 1px solid var(--cr-border);
  text-align: center;
  font-size: var(--tw-text-xs);
  line-height: var(--tw-leading-xs);
  color: var(--cr-muted);
}

.powered-by-badge {
  display: inline-flex;
  flex-direction: column;
  min-height: 2.75rem;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  color: var(--cr-muted);
  text-decoration: none;
  opacity: 0.85;
  transition: opacity 0.2s ease, color 0.2s ease;
}

.powered-by-badge .powered-by-label {
  color: var(--cr-muted);
  font-size: 0.5rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  line-height: 1;
  text-transform: uppercase;
}

.powered-by-badge .powered-by-logo {
  display: block;
  width: auto;
  height: 1.25rem;
}

.powered-by-badge:hover,
.powered-by-badge:focus-visible {
  color: var(--cr-text);
  opacity: 1;
}
`.trim()}function B0(e){return e.some(a=>a==="fixed"||a==="sticky")}function Bt(e,a,t){if(B0(t))return!0;let n=e.toLowerCase();return n==="input"||n==="select"||n==="textarea"||a&&n==="button"}function zt(e,a,t=12){if(e.bottom<=e.top||e.right<=e.left)return 0;let n=e.bottom-e.top,o=e.top;for(let i=0;i<=a.length;i+=1){let s=a.filter(d=>d.bottom>d.top&&d.right>e.left&&d.left<e.right&&d.bottom>o&&d.top<o+n);if(!s.length)break;let c=Math.min(...s.map(d=>d.top-n-t));if(c>=o)break;o=c}return Math.ceil(e.top-o)}var $t=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3630 3475">
<path fill="currentColor" fill-rule="evenodd" d="M674 1643c6,-8 11,-16 16,-23l1 -1c8,-11 17,-22 25,-34 32,-42 65,-83 99,-121 34,-39 68,-76 103,-111l0 0c112,-112 232,-209 359,-292 130,-85 267,-155 407,-209 142,-55 288,-93 434,-115 147,-22 294,-27 437,-14l154 13c10,1 17,8 18,18l13 154c12,144 7,291 -14,437 -22,146 -60,291 -115,434 -54,140 -124,277 -209,407 -83,127 -180,247 -292,359 -35,35 -72,70 -111,104 -39,34 -80,67 -122,99 -12,9 -24,18 -35,26 -8,6 -16,11 -23,17 20,57 38,114 52,172 16,63 28,126 38,190 1,8 -2,15 -8,19l-404 301c-9,6 -21,5 -27,-4 -3,-3 -4,-7 -4,-11 -1,-105 -13,-211 -38,-315 -25,-103 -61,-205 -109,-303l-90 -183c-5,-9 -1,-20 8,-25l0 0 197 -110c33,-19 66,-39 99,-60 33,-22 65,-44 95,-67 29,-22 59,-46 88,-72 29,-25 58,-53 88,-83 85,-85 159,-177 222,-272 65,-99 117,-201 158,-306 31,-81 56,-164 73,-247 16,-77 25,-154 29,-230 -76,3 -153,13 -230,29 -83,17 -166,41 -247,73 -105,40 -208,93 -306,158 -96,63 -187,137 -272,222l-1 1c-29,29 -56,57 -81,87 -26,30 -50,59 -72,88 -24,31 -46,63 -67,95 -21,32 -41,65 -60,98l-111 197c-5,9 -17,13 -26,8l-182 -91c-96,-48 -196,-84 -297,-109 -103,-25 -206,-39 -309,-41 -11,0 -19,-9 -19,-20 0,-4 1,-8 4,-11l300 -403c4,-6 12,-9 18,-8l0 0c62,9 124,22 185,38 56,15 112,32 167,52zm800 349c99,-220 99,-158 0,-379 220,99 158,99 379,0 -99,220 -99,158 0,379 -220,-99 -158,-99 -379,0zm1252 -1238l0 0m-1824 1810l0 0c52,52 78,121 78,189l0 0c0,69 -26,137 -79,190 -54,54 -154,109 -262,155 -129,55 -271,97 -360,110 -11,1 -20,-6 -22,-17 0,-2 0,-4 0,-6 13,-89 55,-231 109,-360 46,-108 101,-208 155,-262l1 -1c52,-52 121,-78 189,-78l0 0c69,0 137,26 190,79l0 0zm-644 622c1,-8 8,-15 17,-16m249 -607c8,-7 19,-6 26,1"/><path fill="currentColor" d="M3416 641c69,180 34,145 214,214 -180,69 -145,34 -214,214 -69,-180 -34,-145 -214,-214 180,-69 145,-34 214,-214z"/><path fill="currentColor" d="M3079 0c93,243 45,196 288,288 -243,93 -196,45 -288,288 -93,-243 -45,-196 -288,-288 243,-93 196,-45 288,-288z"/>
</svg>
`;var Ot=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9193 1236">
<path fill="#14151A" fill-rule="evenodd" d="M 240.0,584.0 C 242.0,581.0 244.0,578.0 246.0,576.0 L 246.0,576.0 C 249.0,572.0 252.0,568.0 255.0,564.0 C 266.0,549.0 278.0,535.0 290.0,521.0 C 302.0,507.0 314.0,494.0 327.0,482.0 L 327.0,482.0 C 367.0,442.0 410.0,408.0 455.0,378.0 C 501.0,348.0 550.0,323.0 600.0,304.0 C 651.0,284.0 702.0,271.0 754.0,263.0 C 806.0,255.0 858.0,254.0 909.0,258.0 L 964.0,263.0 C 967.0,263.0 970.0,266.0 970.0,269.0 L 975.0,324.0 C 979.0,375.0 978.0,427.0 970.0,479.0 C 962.0,531.0 949.0,583.0 929.0,633.0 C 910.0,683.0 885.0,731.0 855.0,778.0 C 826.0,823.0 791.0,866.0 751.0,906.0 C 739.0,918.0 725.0,931.0 711.0,943.0 C 697.0,955.0 683.0,967.0 668.0,978.0 C 664.0,981.0 660.0,984.0 655.0,987.0 C 652.0,989.0 649.0,991.0 647.0,993.0 C 654.0,1013.0 660.0,1033.0 666.0,1054.0 C 672.0,1076.0 676.0,1099.0 679.0,1122.0 C 679.0,1125.0 678.0,1127.0 676.0,1129.0 L 532.0,1236.0 C 529.0,1238.0 525.0,1238.0 522.0,1235.0 C 521.0,1234.0 521.0,1232.0 521.0,1231.0 C 521.0,1194.0 516.0,1156.0 507.0,1119.0 C 498.0,1082.0 485.0,1046.0 468.0,1011.0 L 436.0,946.0 C 434.0,943.0 436.0,939.0 439.0,937.0 L 439.0,937.0 L 509.0,898.0 C 521.0,891.0 533.0,884.0 544.0,877.0 C 556.0,869.0 567.0,861.0 578.0,853.0 C 588.0,845.0 599.0,837.0 609.0,827.0 C 619.0,818.0 630.0,808.0 640.0,798.0 C 670.0,768.0 697.0,735.0 719.0,701.0 C 742.0,666.0 761.0,629.0 775.0,592.0 C 786.0,563.0 795.0,534.0 801.0,504.0 C 807.0,477.0 810.0,449.0 811.0,422.0 C 784.0,423.0 756.0,427.0 729.0,432.0 C 699.0,438.0 670.0,447.0 641.0,458.0 C 604.0,472.0 567.0,491.0 532.0,514.0 C 498.0,536.0 465.0,563.0 435.0,593.0 L 435.0,593.0 C 425.0,603.0 415.0,613.0 406.0,624.0 C 397.0,635.0 388.0,645.0 380.0,655.0 C 372.0,666.0 364.0,677.0 356.0,689.0 C 349.0,700.0 341.0,712.0 335.0,724.0 L 296.0,794.0 C 294.0,797.0 290.0,799.0 287.0,797.0 L 222.0,765.0 C 188.0,748.0 152.0,735.0 116.0,726.0 C 80.0,717.0 43.0,712.0 6.0,711.0 C 2.0,711.0 -1.0,708.0 -1.0,704.0 C -1.0,702.0 0.0,701.0 0.0,700.0 L 107.0,557.0 C 109.0,555.0 111.0,554.0 114.0,554.0 L 114.0,554.0 C 136.0,557.0 158.0,562.0 180.0,568.0 C 200.0,573.0 220.0,579.0 239.0,586.0 L 240.0,584.0 M 525.0,708.0 C 560.0,630.0 560.0,652.0 525.0,573.0 C 603.0,608.0 581.0,608.0 660.0,573.0 C 625.0,651.0 625.0,629.0 660.0,708.0 C 582.0,673.0 604.0,673.0 525.0,708.0 M 970.0,268.0 L 970.0,268.0 M 322.0,912.0 L 322.0,912.0 C 341.0,931.0 350.0,955.0 350.0,979.0 L 350.0,979.0 C 350.0,1003.0 341.0,1028.0 322.0,1046.0 C 303.0,1065.0 267.0,1085.0 229.0,1101.0 C 183.0,1120.0 133.0,1135.0 101.0,1140.0 C 97.0,1141.0 94.0,1138.0 93.0,1134.0 C 93.0,1133.0 93.0,1133.0 93.0,1132.0 C 98.0,1100.0 112.0,1050.0 132.0,1004.0 C 148.0,966.0 168.0,930.0 187.0,911.0 L 187.0,911.0 C 206.0,893.0 230.0,883.0 254.0,883.0 L 254.0,883.0 C 278.0,883.0 303.0,892.0 321.0,911.0 L 321.0,911.0 L 322.0,912.0 M 93.0,1133.0 C 93.0,1130.0 96.0,1128.0 99.0,1127.0 M 188.0,911.0 C 191.0,909.0 195.0,909.0 197.0,911.0"/>
<path fill="#FF2B67" d="M 1095.0,0.0 C 1128.0,86.0 1111.0,70.0 1198.0,103.0 C 1112.0,136.0 1128.0,119.0 1095.0,206.0 C 1062.0,120.0 1079.0,136.0 992.0,103.0 C 1078.0,70.0 1062.0,87.0 1095.0,0.0"/>
<path fill="#FF2B67" d="M 1215.0,228.0 C 1239.0,292.0 1227.0,280.0 1291.0,304.0 C 1227.0,328.0 1239.0,316.0 1215.0,380.0 C 1191.0,316.0 1203.0,328.0 1139.0,304.0 C 1203.0,280.0 1191.0,292.0 1215.0,228.0"/>
<path fill="#14151A" fill-rule="evenodd" d="M 1705.0,1134.0 C 1641.0,1134.0 1582.0,1118.0 1529.0,1087.0 C 1476.0,1056.0 1434.0,1014.0 1404.0,961.0 C 1374.0,908.0 1358.0,850.0 1358.0,787.0 C 1358.0,724.0 1373.0,666.0 1404.0,613.0 C 1435.0,560.0 1476.0,518.0 1529.0,488.0 C 1582.0,457.0 1641.0,442.0 1705.0,442.0 C 1744.0,442.0 1782.0,448.0 1818.0,460.0 C 1854.0,472.0 1886.0,489.0 1916.0,511.0 C 1921.0,515.0 1924.0,520.0 1924.0,525.0 C 1924.0,529.0 1922.0,533.0 1919.0,537.0 L 1842.0,638.0 C 1838.0,643.0 1833.0,646.0 1828.0,646.0 C 1824.0,646.0 1820.0,645.0 1816.0,642.0 C 1800.0,631.0 1782.0,622.0 1763.0,616.0 C 1744.0,610.0 1725.0,606.0 1706.0,606.0 C 1675.0,606.0 1647.0,614.0 1620.0,630.0 C 1593.0,646.0 1572.0,668.0 1556.0,696.0 C 1540.0,724.0 1532.0,755.0 1532.0,788.0 C 1532.0,822.0 1540.0,852.0 1556.0,880.0 C 1572.0,908.0 1593.0,930.0 1620.0,946.0 C 1647.0,962.0 1675.0,970.0 1706.0,970.0 C 1728.0,970.0 1747.0,967.0 1764.0,962.0 C 1781.0,957.0 1798.0,947.0 1817.0,933.0 C 1821.0,930.0 1826.0,929.0 1830.0,929.0 C 1835.0,929.0 1840.0,932.0 1844.0,937.0 L 1919.0,1038.0 C 1923.0,1043.0 1924.0,1048.0 1924.0,1051.0 C 1924.0,1055.0 1922.0,1060.0 1917.0,1063.0 C 1888.0,1086.0 1855.0,1103.0 1819.0,1115.0 C 1783.0,1127.0 1745.0,1133.0 1706.0,1133.0 L 1705.0,1134.0 M 2306.0,1136.0 C 2250.0,1136.0 2199.0,1123.0 2153.0,1096.0 C 2107.0,1069.0 2070.0,1033.0 2043.0,988.0 C 2016.0,943.0 2003.0,893.0 2003.0,839.0 C 2003.0,784.0 2017.0,734.0 2044.0,688.0 C 2071.0,642.0 2108.0,606.0 2155.0,579.0 C 2202.0,552.0 2253.0,539.0 2309.0,539.0 C 2365.0,539.0 2416.0,552.0 2463.0,579.0 C 2510.0,606.0 2547.0,642.0 2574.0,688.0 C 2601.0,734.0 2615.0,784.0 2615.0,839.0 C 2615.0,893.0 2601.0,943.0 2574.0,988.0 C 2547.0,1034.0 2509.0,1070.0 2462.0,1096.0 C 2415.0,1122.0 2364.0,1136.0 2308.0,1136.0 L 2306.0,1136.0 M 2308.0,982.0 C 2334.0,982.0 2358.0,976.0 2380.0,963.0 C 2402.0,950.0 2419.0,933.0 2432.0,911.0 C 2445.0,889.0 2451.0,865.0 2451.0,838.0 C 2451.0,811.0 2445.0,786.0 2432.0,764.0 C 2419.0,742.0 2402.0,724.0 2380.0,712.0 C 2358.0,699.0 2334.0,693.0 2308.0,693.0 C 2281.0,693.0 2257.0,699.0 2235.0,712.0 C 2213.0,725.0 2196.0,742.0 2183.0,764.0 C 2170.0,786.0 2164.0,811.0 2164.0,838.0 C 2164.0,865.0 2170.0,889.0 2183.0,911.0 C 2196.0,933.0 2213.0,950.0 2235.0,963.0 C 2257.0,976.0 2281.0,982.0 2308.0,982.0 M 3087.0,538.0 C 3133.0,538.0 3174.0,549.0 3209.0,570.0 C 3244.0,591.0 3271.0,621.0 3291.0,660.0 C 3310.0,699.0 3320.0,744.0 3320.0,794.0 L 3320.0,1103.0 C 3320.0,1116.0 3314.0,1122.0 3301.0,1122.0 L 3178.0,1122.0 C 3165.0,1122.0 3159.0,1116.0 3159.0,1103.0 L 3159.0,813.0 C 3159.0,774.0 3149.0,744.0 3130.0,721.0 C 3111.0,698.0 3085.0,687.0 3051.0,687.0 C 3027.0,687.0 3005.0,693.0 2985.0,704.0 C 2965.0,715.0 2948.0,730.0 2936.0,749.0 C 2924.0,768.0 2918.0,787.0 2918.0,807.0 L 2918.0,1105.0 C 2918.0,1118.0 2912.0,1124.0 2899.0,1124.0 L 2776.0,1124.0 C 2763.0,1124.0 2757.0,1118.0 2757.0,1105.0 L 2757.0,569.0 C 2757.0,556.0 2763.0,550.0 2776.0,550.0 L 2870.0,550.0 C 2880.0,550.0 2888.0,555.0 2892.0,565.0 L 2912.0,614.0 C 2934.0,593.0 2961.0,575.0 2994.0,562.0 C 3027.0,548.0 3058.0,541.0 3087.0,541.0 L 3087.0,538.0 M 3653.0,1103.0 C 3653.0,1116.0 3647.0,1122.0 3634.0,1122.0 L 3511.0,1122.0 C 3498.0,1122.0 3492.0,1116.0 3492.0,1103.0 L 3492.0,697.0 L 3444.0,697.0 C 3431.0,697.0 3425.0,691.0 3425.0,678.0 L 3425.0,566.0 C 3425.0,553.0 3431.0,547.0 3444.0,547.0 L 3490.0,547.0 L 3490.0,444.0 C 3490.0,432.0 3496.0,425.0 3507.0,423.0 L 3632.0,399.0 C 3633.0,399.0 3635.0,399.0 3637.0,399.0 C 3642.0,399.0 3646.0,401.0 3649.0,404.0 C 3652.0,407.0 3653.0,411.0 3653.0,417.0 L 3653.0,549.0 L 3742.0,549.0 C 3755.0,549.0 3761.0,555.0 3761.0,568.0 L 3761.0,680.0 C 3761.0,693.0 3755.0,699.0 3742.0,699.0 L 3652.0,699.0 L 3652.0,1105.0 L 3653.0,1103.0 M 4136.0,1136.0 C 4079.0,1136.0 4027.0,1122.0 3982.0,1096.0 C 3937.0,1069.0 3901.0,1033.0 3875.0,987.0 C 3850.0,941.0 3837.0,892.0 3837.0,838.0 C 3837.0,784.0 3849.0,734.0 3873.0,688.0 C 3897.0,642.0 3931.0,606.0 3974.0,579.0 C 4017.0,552.0 4067.0,538.0 4122.0,538.0 C 4182.0,538.0 4233.0,551.0 4277.0,577.0 C 4321.0,603.0 4354.0,638.0 4377.0,683.0 C 4400.0,728.0 4411.0,780.0 4411.0,837.0 C 4411.0,850.0 4410.0,862.0 4409.0,874.0 C 4408.0,886.0 4401.0,892.0 4389.0,892.0 L 4002.0,892.0 C 4012.0,924.0 4030.0,948.0 4056.0,966.0 C 4081.0,984.0 4110.0,993.0 4142.0,993.0 C 4163.0,993.0 4181.0,990.0 4198.0,984.0 C 4215.0,978.0 4231.0,970.0 4247.0,959.0 C 4251.0,956.0 4255.0,954.0 4259.0,954.0 C 4264.0,954.0 4269.0,957.0 4273.0,963.0 L 4331.0,1046.0 C 4334.0,1050.0 4335.0,1054.0 4335.0,1058.0 C 4335.0,1063.0 4332.0,1068.0 4327.0,1072.0 C 4301.0,1093.0 4271.0,1108.0 4239.0,1120.0 C 4206.0,1131.0 4172.0,1137.0 4135.0,1137.0 L 4136.0,1136.0 M 4252.0,773.0 C 4243.0,742.0 4228.0,718.0 4206.0,701.0 C 4185.0,684.0 4158.0,676.0 4127.0,676.0 C 4097.0,676.0 4070.0,685.0 4048.0,702.0 C 4026.0,719.0 4010.0,743.0 4001.0,774.0 L 4252.0,774.0 L 4252.0,773.0 M 4694.0,1109.0 C 4689.0,1118.0 4681.0,1122.0 4671.0,1122.0 L 4521.0,1122.0 C 4516.0,1122.0 4512.0,1121.0 4509.0,1119.0 C 4506.0,1117.0 4504.0,1114.0 4504.0,1110.0 C 4504.0,1107.0 4505.0,1103.0 4508.0,1099.0 L 4694.0,829.0 L 4520.0,571.0 C 4517.0,566.0 4516.0,563.0 4516.0,560.0 C 4516.0,557.0 4517.0,554.0 4520.0,552.0 C 4523.0,550.0 4527.0,549.0 4532.0,549.0 L 4684.0,549.0 C 4694.0,549.0 4702.0,553.0 4707.0,562.0 L 4792.0,715.0 L 4877.0,562.0 C 4880.0,557.0 4882.0,554.0 4886.0,552.0 C 4890.0,550.0 4894.0,549.0 4899.0,549.0 L 5052.0,549.0 C 5057.0,549.0 5061.0,550.0 5064.0,552.0 C 5067.0,554.0 5068.0,557.0 5068.0,560.0 C 5068.0,564.0 5067.0,568.0 5064.0,571.0 L 4895.0,829.0 L 5076.0,1100.0 C 5079.0,1104.0 5080.0,1108.0 5080.0,1111.0 C 5080.0,1115.0 5079.0,1117.0 5076.0,1120.0 C 5073.0,1122.0 5069.0,1123.0 5064.0,1123.0 L 4913.0,1123.0 C 4903.0,1123.0 4895.0,1119.0 4890.0,1110.0 L 4791.0,942.0 L 4693.0,1110.0 L 4694.0,1109.0 M 5377.0,1103.0 C 5377.0,1116.0 5371.0,1122.0 5358.0,1122.0 L 5235.0,1122.0 C 5222.0,1122.0 5216.0,1116.0 5216.0,1103.0 L 5216.0,697.0 L 5168.0,697.0 C 5155.0,697.0 5149.0,691.0 5149.0,678.0 L 5149.0,566.0 C 5149.0,553.0 5155.0,547.0 5168.0,547.0 L 5214.0,547.0 L 5214.0,444.0 C 5214.0,432.0 5220.0,425.0 5231.0,423.0 L 5356.0,399.0 C 5357.0,399.0 5359.0,399.0 5361.0,399.0 C 5366.0,399.0 5370.0,401.0 5373.0,404.0 C 5376.0,407.0 5377.0,411.0 5377.0,417.0 L 5377.0,549.0 L 5466.0,549.0 C 5479.0,549.0 5485.0,555.0 5485.0,568.0 L 5485.0,680.0 C 5485.0,693.0 5479.0,699.0 5466.0,699.0 L 5376.0,699.0 L 5376.0,1105.0 L 5377.0,1103.0 M 5618.0,1122.0 C 5605.0,1122.0 5599.0,1116.0 5599.0,1103.0 L 5599.0,474.0 C 5599.0,461.0 5605.0,455.0 5618.0,455.0 L 5887.0,455.0 C 5933.0,455.0 5973.0,465.0 6009.0,484.0 C 6044.0,503.0 6072.0,530.0 6092.0,564.0 C 6112.0,598.0 6122.0,638.0 6122.0,682.0 C 6122.0,724.0 6113.0,761.0 6096.0,791.0 C 6079.0,821.0 6054.0,846.0 6023.0,865.0 L 6141.0,1100.0 C 6143.0,1104.0 6144.0,1107.0 6144.0,1110.0 C 6144.0,1114.0 6143.0,1117.0 6140.0,1119.0 C 6137.0,1121.0 6133.0,1122.0 6128.0,1122.0 L 5976.0,1122.0 C 5966.0,1122.0 5958.0,1117.0 5954.0,1108.0 L 5861.0,909.0 C 5856.0,909.0 5850.0,909.0 5841.0,909.0 L 5772.0,909.0 L 5772.0,1103.0 C 5772.0,1116.0 5766.0,1122.0 5753.0,1122.0 L 5620.0,1122.0 L 5618.0,1122.0 M 5871.0,765.0 C 5886.0,765.0 5899.0,761.0 5910.0,754.0 C 5922.0,746.0 5931.0,736.0 5938.0,724.0 C 5945.0,711.0 5948.0,698.0 5948.0,684.0 C 5948.0,659.0 5941.0,640.0 5926.0,626.0 C 5911.0,613.0 5894.0,606.0 5872.0,606.0 L 5769.0,606.0 L 5769.0,766.0 L 5871.0,766.0 L 5871.0,765.0 M 6530.0,1137.0 C 6474.0,1137.0 6423.0,1124.0 6377.0,1097.0 C 6331.0,1070.0 6294.0,1034.0 6267.0,989.0 C 6240.0,944.0 6227.0,894.0 6227.0,840.0 C 6227.0,785.0 6241.0,735.0 6268.0,689.0 C 6295.0,643.0 6332.0,607.0 6379.0,580.0 C 6426.0,553.0 6477.0,540.0 6533.0,540.0 C 6589.0,540.0 6640.0,553.0 6687.0,580.0 C 6734.0,607.0 6771.0,643.0 6798.0,689.0 C 6825.0,735.0 6839.0,785.0 6839.0,840.0 C 6839.0,894.0 6825.0,944.0 6798.0,989.0 C 6771.0,1035.0 6733.0,1071.0 6686.0,1097.0 C 6639.0,1123.0 6588.0,1137.0 6532.0,1137.0 L 6530.0,1137.0 M 6532.0,983.0 C 6558.0,983.0 6582.0,977.0 6604.0,964.0 C 6626.0,951.0 6643.0,934.0 6656.0,912.0 C 6669.0,890.0 6675.0,866.0 6675.0,839.0 C 6675.0,812.0 6669.0,787.0 6656.0,765.0 C 6643.0,743.0 6626.0,725.0 6604.0,713.0 C 6582.0,700.0 6558.0,694.0 6532.0,694.0 C 6505.0,694.0 6481.0,700.0 6459.0,713.0 C 6437.0,726.0 6420.0,743.0 6407.0,765.0 C 6394.0,787.0 6388.0,812.0 6388.0,839.0 C 6388.0,866.0 6394.0,890.0 6407.0,912.0 C 6420.0,934.0 6437.0,951.0 6459.0,964.0 C 6481.0,977.0 6505.0,983.0 6532.0,983.0 M 7238.0,1137.0 C 7182.0,1137.0 7131.0,1124.0 7086.0,1097.0 C 7041.0,1070.0 7006.0,1034.0 6980.0,989.0 C 6955.0,943.0 6942.0,894.0 6942.0,840.0 C 6942.0,785.0 6955.0,735.0 6980.0,689.0 C 7005.0,643.0 7040.0,607.0 7086.0,580.0 C 7131.0,553.0 7182.0,540.0 7239.0,540.0 C 7276.0,540.0 7311.0,546.0 7344.0,557.0 C 7377.0,568.0 7406.0,584.0 7432.0,604.0 C 7437.0,609.0 7440.0,613.0 7440.0,618.0 C 7440.0,622.0 7439.0,626.0 7436.0,630.0 L 7376.0,716.0 C 7372.0,722.0 7367.0,725.0 7362.0,725.0 C 7359.0,725.0 7355.0,724.0 7350.0,720.0 C 7334.0,709.0 7318.0,701.0 7302.0,695.0 C 7286.0,689.0 7267.0,686.0 7247.0,686.0 C 7221.0,686.0 7198.0,693.0 7176.0,706.0 C 7154.0,719.0 7137.0,737.0 7124.0,761.0 C 7111.0,784.0 7105.0,810.0 7105.0,840.0 C 7105.0,868.0 7112.0,894.0 7125.0,917.0 C 7138.0,940.0 7156.0,958.0 7178.0,971.0 C 7200.0,984.0 7224.0,991.0 7249.0,991.0 C 7270.0,991.0 7288.0,988.0 7304.0,983.0 C 7320.0,977.0 7336.0,969.0 7352.0,958.0 C 7357.0,955.0 7361.0,953.0 7364.0,953.0 C 7369.0,953.0 7374.0,956.0 7378.0,962.0 L 7438.0,1048.0 C 7441.0,1052.0 7443.0,1057.0 7443.0,1061.0 C 7443.0,1065.0 7441.0,1069.0 7437.0,1072.0 C 7411.0,1093.0 7381.0,1109.0 7348.0,1120.0 C 7315.0,1131.0 7279.0,1137.0 7240.0,1137.0 L 7238.0,1137.0 M 8135.0,1100.0 C 8137.0,1104.0 8139.0,1108.0 8139.0,1111.0 C 8139.0,1114.0 8138.0,1117.0 8135.0,1119.0 C 8132.0,1121.0 8128.0,1122.0 8123.0,1122.0 L 7976.0,1122.0 C 7966.0,1122.0 7958.0,1118.0 7953.0,1110.0 L 7815.0,899.0 L 7750.0,970.0 L 7750.0,1104.0 C 7750.0,1117.0 7744.0,1123.0 7731.0,1123.0 L 7608.0,1123.0 C 7595.0,1123.0 7589.0,1117.0 7589.0,1104.0 L 7589.0,400.0 C 7589.0,387.0 7595.0,381.0 7608.0,381.0 L 7731.0,381.0 C 7744.0,381.0 7750.0,387.0 7750.0,400.0 L 7750.0,760.0 L 7915.0,560.0 C 7921.0,553.0 7929.0,549.0 7938.0,549.0 L 8105.0,549.0 C 8110.0,549.0 8114.0,550.0 8117.0,552.0 C 8120.0,554.0 8121.0,557.0 8121.0,560.0 C 8121.0,564.0 8119.0,568.0 8115.0,572.0 L 7924.0,780.0 L 8134.0,1100.0 L 8135.0,1100.0 M 8500.0,1137.0 C 8443.0,1137.0 8391.0,1123.0 8346.0,1097.0 C 8301.0,1070.0 8265.0,1034.0 8239.0,988.0 C 8214.0,942.0 8201.0,893.0 8201.0,839.0 C 8201.0,785.0 8213.0,735.0 8237.0,689.0 C 8261.0,643.0 8295.0,607.0 8338.0,580.0 C 8381.0,553.0 8431.0,539.0 8486.0,539.0 C 8546.0,539.0 8597.0,552.0 8641.0,578.0 C 8685.0,604.0 8718.0,639.0 8741.0,684.0 C 8764.0,729.0 8775.0,781.0 8775.0,838.0 C 8775.0,851.0 8774.0,863.0 8773.0,875.0 C 8772.0,887.0 8765.0,893.0 8753.0,893.0 L 8366.0,893.0 C 8376.0,925.0 8394.0,949.0 8420.0,967.0 C 8445.0,985.0 8474.0,994.0 8506.0,994.0 C 8527.0,994.0 8545.0,991.0 8562.0,985.0 C 8579.0,979.0 8595.0,971.0 8611.0,960.0 C 8615.0,957.0 8619.0,955.0 8623.0,955.0 C 8628.0,955.0 8633.0,958.0 8637.0,964.0 L 8695.0,1047.0 C 8698.0,1051.0 8699.0,1055.0 8699.0,1059.0 C 8699.0,1064.0 8696.0,1069.0 8691.0,1073.0 C 8665.0,1094.0 8635.0,1109.0 8603.0,1121.0 C 8570.0,1132.0 8536.0,1138.0 8499.0,1138.0 L 8500.0,1137.0 M 8616.0,774.0 C 8607.0,743.0 8592.0,719.0 8570.0,702.0 C 8549.0,685.0 8522.0,677.0 8491.0,677.0 C 8461.0,677.0 8434.0,686.0 8412.0,703.0 C 8390.0,720.0 8374.0,744.0 8365.0,775.0 L 8616.0,775.0 L 8616.0,774.0 M 9084.0,1103.0 C 9084.0,1116.0 9078.0,1122.0 9065.0,1122.0 L 8942.0,1122.0 C 8929.0,1122.0 8923.0,1116.0 8923.0,1103.0 L 8923.0,697.0 L 8875.0,697.0 C 8862.0,697.0 8856.0,691.0 8856.0,678.0 L 8856.0,566.0 C 8856.0,553.0 8862.0,547.0 8875.0,547.0 L 8921.0,547.0 L 8921.0,444.0 C 8921.0,432.0 8927.0,425.0 8938.0,423.0 L 9063.0,399.0 C 9064.0,399.0 9066.0,399.0 9068.0,399.0 C 9073.0,399.0 9077.0,401.0 9080.0,404.0 C 9083.0,407.0 9084.0,411.0 9084.0,417.0 L 9084.0,549.0 L 9173.0,549.0 C 9186.0,549.0 9192.0,555.0 9192.0,568.0 L 9192.0,680.0 C 9192.0,693.0 9186.0,699.0 9173.0,699.0 L 9083.0,699.0 L 9083.0,1105.0 L 9084.0,1103.0"/>
</svg>
`;var qt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44288 5953">
<path fill="#FFFFFF" fill-rule="evenodd" d="M 1155.0,2814.0 C 1165.0,2800.0 1174.0,2787.0 1183.0,2775.0 L 1184.0,2773.0 C 1198.0,2754.0 1212.0,2735.0 1227.0,2716.0 C 1282.0,2644.0 1338.0,2574.0 1396.0,2508.0 C 1454.0,2442.0 1512.0,2378.0 1573.0,2318.0 L 1573.0,2318.0 C 1764.0,2127.0 1971.0,1960.0 2188.0,1818.0 C 2411.0,1672.0 2645.0,1553.0 2885.0,1460.0 C 3129.0,1366.0 3378.0,1300.0 3628.0,1263.0 C 3879.0,1226.0 4131.0,1217.0 4377.0,1238.0 L 4640.0,1260.0 C 4656.0,1261.0 4669.0,1275.0 4670.0,1291.0 L 4692.0,1554.0 C 4713.0,1800.0 4704.0,2052.0 4667.0,2303.0 C 4630.0,2553.0 4564.0,2802.0 4470.0,3046.0 C 4377.0,3286.0 4258.0,3520.0 4112.0,3743.0 C 3970.0,3960.0 3803.0,4166.0 3612.0,4358.0 C 3552.0,4418.0 3488.0,4477.0 3421.0,4535.0 C 3354.0,4593.0 3285.0,4650.0 3212.0,4704.0 C 3192.0,4719.0 3172.0,4734.0 3152.0,4749.0 C 3138.0,4759.0 3125.0,4769.0 3112.0,4778.0 C 3147.0,4875.0 3177.0,4973.0 3202.0,5072.0 C 3229.0,5179.0 3251.0,5288.0 3266.0,5398.0 C 3268.0,5411.0 3262.0,5424.0 3251.0,5430.0 L 2558.0,5945.0 C 2543.0,5956.0 2522.0,5953.0 2512.0,5938.0 C 2508.0,5932.0 2505.0,5925.0 2505.0,5918.0 C 2504.0,5738.0 2482.0,5557.0 2439.0,5378.0 C 2397.0,5201.0 2334.0,5027.0 2251.0,4858.0 L 2097.0,4544.0 C 2089.0,4528.0 2095.0,4509.0 2111.0,4500.0 L 2111.0,4500.0 L 2448.0,4311.0 C 2505.0,4279.0 2562.0,4245.0 2618.0,4208.0 C 2674.0,4171.0 2729.0,4133.0 2781.0,4093.0 C 2831.0,4055.0 2881.0,4014.0 2932.0,3969.0 C 2981.0,3926.0 3031.0,3879.0 3083.0,3828.0 C 3229.0,3682.0 3356.0,3525.0 3464.0,3361.0 C 3575.0,3192.0 3665.0,3016.0 3734.0,2836.0 C 3788.0,2697.0 3829.0,2555.0 3859.0,2412.0 C 3886.0,2280.0 3903.0,2149.0 3909.0,2018.0 C 3778.0,2024.0 3646.0,2040.0 3515.0,2067.0 C 3373.0,2096.0 3231.0,2138.0 3091.0,2192.0 C 2911.0,2261.0 2735.0,2352.0 2566.0,2462.0 C 2402.0,2569.0 2246.0,2696.0 2099.0,2843.0 L 2097.0,2845.0 C 2048.0,2894.0 2002.0,2944.0 1958.0,2993.0 C 1913.0,3044.0 1872.0,3095.0 1835.0,3143.0 C 1795.0,3196.0 1756.0,3250.0 1720.0,3305.0 C 1684.0,3360.0 1650.0,3416.0 1617.0,3474.0 L 1427.0,3812.0 C 1418.0,3828.0 1398.0,3834.0 1382.0,3825.0 L 1070.0,3670.0 C 905.0,3588.0 734.0,3525.0 561.0,3482.0 C 385.0,3438.0 207.0,3415.0 31.0,3412.0 C 13.0,3412.0 -2.0,3397.0 -2.0,3378.0 C -2.0,3371.0 0.0,3364.0 4.0,3359.0 L 517.0,2669.0 C 524.0,2659.0 537.0,2654.0 549.0,2656.0 L 549.0,2656.0 C 655.0,2672.0 761.0,2694.0 867.0,2721.0 C 963.0,2746.0 1059.0,2776.0 1153.0,2810.0 L 1155.0,2814.0 M 2526.0,3412.0 C 2695.0,3035.0 2695.0,3141.0 2526.0,2763.0 C 2904.0,2932.0 2797.0,2932.0 3175.0,2763.0 C 3006.0,3140.0 3006.0,3034.0 3175.0,3412.0 C 2797.0,3243.0 2904.0,3243.0 2526.0,3412.0 M 4670.0,1291.0 L 4670.0,1291.0 M 1546.0,4392.0 L 1547.0,4393.0 C 1636.0,4483.0 1681.0,4600.0 1681.0,4718.0 L 1681.0,4718.0 C 1681.0,4836.0 1636.0,4954.0 1546.0,5043.0 C 1453.0,5136.0 1282.0,5230.0 1097.0,5308.0 C 876.0,5402.0 633.0,5474.0 480.0,5496.0 C 462.0,5499.0 445.0,5486.0 443.0,5468.0 C 443.0,5465.0 443.0,5461.0 443.0,5458.0 C 465.0,5305.0 537.0,5063.0 631.0,4842.0 C 710.0,4657.0 804.0,4486.0 897.0,4393.0 L 899.0,4391.0 C 989.0,4302.0 1105.0,4258.0 1222.0,4258.0 L 1222.0,4258.0 C 1340.0,4258.0 1457.0,4303.0 1547.0,4392.0 L 1547.0,4392.0 L 1546.0,4392.0 M 442.0,5457.0 C 444.0,5443.0 455.0,5431.0 470.0,5429.0 M 897.0,4390.0 C 910.0,4379.0 930.0,4379.0 942.0,4392.0"/>
<path fill="#FF2B67" d="M 5274.0,0.0 C 5433.0,416.0 5352.0,335.0 5768.0,494.0 C 5352.0,653.0 5433.0,572.0 5274.0,988.0 C 5115.0,572.0 5196.0,653.0 4780.0,494.0 C 5196.0,335.0 5115.0,416.0 5274.0,0.0"/>
<path fill="#FF2B67" d="M 5851.0,1098.0 C 5969.0,1406.0 5909.0,1346.0 6217.0,1464.0 C 5909.0,1582.0 5969.0,1522.0 5851.0,1830.0 C 5733.0,1522.0 5793.0,1582.0 5485.0,1464.0 C 5793.0,1346.0 5733.0,1406.0 5851.0,1098.0"/>
<path fill="#FFFFFF" fill-rule="evenodd" d="M 8213.0,5464.0 C 7903.0,5464.0 7621.0,5389.0 7366.0,5239.0 C 7110.0,5090.0 6910.0,4888.0 6762.0,4634.0 C 6615.0,4380.0 6542.0,4100.0 6542.0,3795.0 C 6542.0,3490.0 6616.0,3210.0 6762.0,2956.0 C 6909.0,2702.0 7110.0,2500.0 7364.0,2354.0 C 7619.0,2207.0 7901.0,2134.0 8212.0,2134.0 C 8401.0,2134.0 8582.0,2163.0 8755.0,2220.0 C 8928.0,2278.0 9085.0,2360.0 9225.0,2465.0 C 9250.0,2485.0 9264.0,2508.0 9264.0,2534.0 C 9264.0,2554.0 9256.0,2574.0 9241.0,2594.0 L 8871.0,3079.0 C 8850.0,3104.0 8827.0,3118.0 8802.0,3118.0 C 8782.0,3118.0 8762.0,3111.0 8742.0,3097.0 C 8665.0,3043.0 8580.0,3001.0 8488.0,2970.0 C 8397.0,2939.0 8305.0,2923.0 8212.0,2923.0 C 8064.0,2923.0 7926.0,2961.0 7798.0,3038.0 C 7670.0,3115.0 7568.0,3221.0 7490.0,3355.0 C 7413.0,3489.0 7375.0,3637.0 7375.0,3799.0 C 7375.0,3961.0 7414.0,4109.0 7490.0,4243.0 C 7567.0,4377.0 7670.0,4483.0 7799.0,4560.0 C 7927.0,4638.0 8065.0,4677.0 8212.0,4677.0 C 8317.0,4677.0 8410.0,4664.0 8490.0,4637.0 C 8570.0,4611.0 8656.0,4565.0 8747.0,4499.0 C 8768.0,4486.0 8789.0,4478.0 8809.0,4478.0 C 8835.0,4478.0 8858.0,4491.0 8878.0,4517.0 L 9241.0,5004.0 C 9258.0,5028.0 9266.0,5050.0 9266.0,5068.0 C 9266.0,5089.0 9255.0,5109.0 9232.0,5128.0 C 9090.0,5236.0 8932.0,5320.0 8759.0,5378.0 C 8585.0,5437.0 8403.0,5467.0 8213.0,5467.0 L 8213.0,5464.0 M 11109.0,5475.0 C 10841.0,5475.0 10595.0,5410.0 10372.0,5283.0 C 10149.0,5155.0 9971.0,4981.0 9841.0,4761.0 C 9711.0,4542.0 9646.0,4302.0 9646.0,4041.0 C 9646.0,3776.0 9711.0,3533.0 9842.0,3312.0 C 9973.0,3091.0 10151.0,2917.0 10376.0,2788.0 C 10601.0,2659.0 10847.0,2594.0 11116.0,2594.0 C 11385.0,2594.0 11633.0,2659.0 11858.0,2788.0 C 12083.0,2917.0 12261.0,3091.0 12392.0,3312.0 C 12523.0,3533.0 12588.0,3776.0 12588.0,4041.0 C 12588.0,4302.0 12522.0,4542.0 12390.0,4761.0 C 12258.0,4981.0 12079.0,5154.0 11853.0,5283.0 C 11627.0,5411.0 11379.0,5475.0 11109.0,5475.0 M 11118.0,4732.0 C 11245.0,4732.0 11360.0,4702.0 11467.0,4641.0 C 11573.0,4580.0 11657.0,4497.0 11719.0,4391.0 C 11781.0,4285.0 11811.0,4168.0 11811.0,4038.0 C 11811.0,3907.0 11781.0,3788.0 11719.0,3681.0 C 11657.0,3574.0 11573.0,3490.0 11467.0,3429.0 C 11361.0,3368.0 11245.0,3338.0 11118.0,3338.0 C 10990.0,3338.0 10873.0,3368.0 10767.0,3429.0 C 10661.0,3490.0 10577.0,3574.0 10515.0,3681.0 C 10453.0,3787.0 10422.0,3906.0 10422.0,4038.0 C 10422.0,4168.0 10453.0,4285.0 10515.0,4391.0 C 10577.0,4497.0 10660.0,4580.0 10767.0,4641.0 C 10873.0,4702.0 10990.0,4732.0 11118.0,4732.0 M 14870.0,2594.0 C 15094.0,2594.0 15291.0,2645.0 15460.0,2747.0 C 15629.0,2849.0 15761.0,2994.0 15853.0,3181.0 C 15946.0,3367.0 15993.0,3584.0 15993.0,3829.0 L 15993.0,5315.0 C 15993.0,5376.0 15963.0,5406.0 15902.0,5406.0 L 15307.0,5406.0 C 15246.0,5406.0 15216.0,5376.0 15216.0,5315.0 L 15216.0,3916.0 C 15216.0,3730.0 15170.0,3581.0 15078.0,3471.0 C 14986.0,3360.0 14859.0,3305.0 14697.0,3305.0 C 14583.0,3305.0 14476.0,3333.0 14377.0,3386.0 C 14278.0,3440.0 14199.0,3511.0 14141.0,3601.0 C 14082.0,3690.0 14052.0,3784.0 14052.0,3881.0 L 14052.0,5315.0 C 14052.0,5376.0 14022.0,5406.0 13961.0,5406.0 L 13367.0,5406.0 C 13306.0,5406.0 13276.0,5376.0 13276.0,5315.0 L 13276.0,2732.0 C 13276.0,2671.0 13306.0,2641.0 13367.0,2641.0 L 13822.0,2641.0 C 13872.0,2641.0 13907.0,2664.0 13927.0,2712.0 L 14026.0,2947.0 C 14132.0,2845.0 14264.0,2761.0 14421.0,2695.0 C 14578.0,2628.0 14728.0,2595.0 14871.0,2595.0 L 14870.0,2594.0 M 17598.0,5315.0 C 17598.0,5376.0 17568.0,5406.0 17507.0,5406.0 L 16912.0,5406.0 C 16851.0,5406.0 16821.0,5376.0 16821.0,5315.0 L 16821.0,3360.0 L 16592.0,3360.0 C 16531.0,3360.0 16501.0,3330.0 16501.0,3269.0 L 16501.0,2732.0 C 16501.0,2671.0 16531.0,2641.0 16592.0,2641.0 L 16816.0,2641.0 L 16816.0,2143.0 C 16816.0,2086.0 16844.0,2053.0 16899.0,2042.0 L 17500.0,1925.0 C 17506.0,1924.0 17513.0,1923.0 17523.0,1923.0 C 17548.0,1923.0 17566.0,1931.0 17580.0,1946.0 C 17594.0,1962.0 17601.0,1982.0 17601.0,2008.0 L 17601.0,2642.0 L 18030.0,2642.0 C 18091.0,2642.0 18121.0,2672.0 18121.0,2733.0 L 18121.0,3270.0 C 18121.0,3331.0 18091.0,3361.0 18030.0,3361.0 L 17598.0,3361.0 L 17598.0,5316.0 L 17598.0,5315.0 M 19925.0,5475.0 C 19649.0,5475.0 19401.0,5410.0 19182.0,5281.0 C 18963.0,5151.0 18791.0,4977.0 18669.0,4757.0 C 18546.0,4537.0 18485.0,4298.0 18485.0,4039.0 C 18485.0,3777.0 18543.0,3536.0 18659.0,3315.0 C 18776.0,3095.0 18938.0,2920.0 19147.0,2789.0 C 19356.0,2659.0 19593.0,2593.0 19858.0,2593.0 C 20145.0,2593.0 20393.0,2655.0 20604.0,2779.0 C 20814.0,2902.0 20975.0,3073.0 21085.0,3291.0 C 21196.0,3509.0 21251.0,3757.0 21251.0,4034.0 C 21251.0,4095.0 21247.0,4154.0 21242.0,4214.0 C 21236.0,4271.0 21204.0,4299.0 21146.0,4299.0 L 19283.0,4299.0 C 19333.0,4451.0 19420.0,4570.0 19542.0,4655.0 C 19664.0,4740.0 19803.0,4783.0 19958.0,4783.0 C 20057.0,4783.0 20147.0,4769.0 20227.0,4740.0 C 20307.0,4712.0 20385.0,4671.0 20462.0,4617.0 C 20482.0,4602.0 20502.0,4594.0 20522.0,4594.0 C 20546.0,4594.0 20568.0,4607.0 20588.0,4635.0 L 20869.0,5035.0 C 20883.0,5055.0 20890.0,5073.0 20890.0,5092.0 C 20890.0,5118.0 20878.0,5141.0 20853.0,5161.0 C 20727.0,5260.0 20585.0,5337.0 20429.0,5391.0 C 20272.0,5446.0 20105.0,5472.0 19927.0,5472.0 L 19925.0,5475.0 M 20483.0,3728.0 C 20440.0,3577.0 20367.0,3461.0 20263.0,3381.0 C 20159.0,3300.0 20033.0,3260.0 19884.0,3260.0 C 19737.0,3260.0 19610.0,3301.0 19503.0,3383.0 C 19395.0,3465.0 19319.0,3581.0 19276.0,3728.0 L 20483.0,3728.0 M 22611.0,5345.0 C 22587.0,5386.0 22550.0,5407.0 22501.0,5407.0 L 21777.0,5407.0 C 21752.0,5407.0 21733.0,5401.0 21719.0,5391.0 C 21704.0,5380.0 21697.0,5367.0 21697.0,5350.0 C 21697.0,5334.0 21704.0,5315.0 21718.0,5295.0 L 22614.0,3994.0 L 21776.0,2751.0 C 21762.0,2729.0 21755.0,2711.0 21755.0,2696.0 C 21755.0,2680.0 21762.0,2666.0 21776.0,2656.0 C 21791.0,2646.0 21810.0,2641.0 21834.0,2641.0 L 22566.0,2641.0 C 22616.0,2641.0 22653.0,2662.0 22676.0,2705.0 L 23087.0,3444.0 L 23497.0,2705.0 C 23509.0,2682.0 23523.0,2666.0 23540.0,2656.0 C 23557.0,2646.0 23578.0,2641.0 23604.0,2641.0 L 24340.0,2641.0 C 24364.0,2641.0 24383.0,2646.0 24397.0,2656.0 C 24410.0,2666.0 24418.0,2679.0 24418.0,2696.0 C 24418.0,2714.0 24412.0,2733.0 24400.0,2751.0 L 23583.0,3994.0 L 24456.0,5297.0 C 24469.0,5315.0 24474.0,5333.0 24474.0,5350.0 C 24474.0,5367.0 24468.0,5380.0 24453.0,5391.0 C 24439.0,5402.0 24420.0,5407.0 24396.0,5407.0 L 23669.0,5407.0 C 23620.0,5407.0 23583.0,5386.0 23559.0,5345.0 L 23081.0,4534.0 L 22610.0,5345.0 L 22611.0,5345.0 M 25904.0,5315.0 C 25904.0,5376.0 25874.0,5406.0 25813.0,5406.0 L 25218.0,5406.0 C 25157.0,5406.0 25127.0,5376.0 25127.0,5315.0 L 25127.0,3360.0 L 24898.0,3360.0 C 24837.0,3360.0 24807.0,3330.0 24807.0,3269.0 L 24807.0,2732.0 C 24807.0,2671.0 24837.0,2641.0 24898.0,2641.0 L 25122.0,2641.0 L 25122.0,2143.0 C 25122.0,2086.0 25150.0,2053.0 25205.0,2042.0 L 25806.0,1925.0 C 25812.0,1924.0 25819.0,1923.0 25829.0,1923.0 C 25854.0,1923.0 25872.0,1931.0 25886.0,1946.0 C 25900.0,1962.0 25907.0,1982.0 25907.0,2008.0 L 25907.0,2642.0 L 26336.0,2642.0 C 26397.0,2642.0 26427.0,2672.0 26427.0,2733.0 L 26427.0,3270.0 C 26427.0,3331.0 26397.0,3361.0 26336.0,3361.0 L 25904.0,3361.0 L 25904.0,5316.0 L 25904.0,5315.0 M 27067.0,5406.0 C 27006.0,5406.0 26976.0,5376.0 26976.0,5315.0 L 26976.0,2286.0 C 26976.0,2225.0 27006.0,2195.0 27067.0,2195.0 L 28363.0,2195.0 C 28583.0,2195.0 28780.0,2241.0 28951.0,2333.0 C 29122.0,2425.0 29254.0,2554.0 29350.0,2719.0 C 29445.0,2884.0 29493.0,3074.0 29493.0,3287.0 C 29493.0,3491.0 29451.0,3666.0 29368.0,3811.0 C 29284.0,3956.0 29167.0,4075.0 29016.0,4167.0 L 29583.0,5298.0 C 29592.0,5316.0 29596.0,5333.0 29596.0,5346.0 C 29596.0,5364.0 29589.0,5379.0 29575.0,5389.0 C 29560.0,5400.0 29541.0,5405.0 29516.0,5405.0 L 28785.0,5405.0 C 28735.0,5405.0 28699.0,5382.0 28678.0,5336.0 L 28229.0,4378.0 C 28206.0,4379.0 28174.0,4380.0 28131.0,4380.0 L 27799.0,4380.0 L 27799.0,5313.0 C 27799.0,5374.0 27769.0,5404.0 27708.0,5404.0 L 27068.0,5404.0 L 27067.0,5406.0 M 28288.0,3684.0 C 28358.0,3684.0 28421.0,3666.0 28478.0,3629.0 C 28535.0,3592.0 28579.0,3543.0 28611.0,3482.0 C 28643.0,3421.0 28659.0,3357.0 28659.0,3288.0 C 28659.0,3168.0 28624.0,3075.0 28553.0,3010.0 C 28483.0,2946.0 28397.0,2913.0 28295.0,2913.0 L 27799.0,2913.0 L 27799.0,3683.0 L 28288.0,3683.0 L 28288.0,3684.0 M 31464.0,5474.0 C 31196.0,5474.0 30950.0,5409.0 30727.0,5282.0 C 30504.0,5154.0 30326.0,4980.0 30196.0,4760.0 C 30066.0,4541.0 30001.0,4301.0 30001.0,4040.0 C 30001.0,3775.0 30066.0,3532.0 30197.0,3311.0 C 30328.0,3090.0 30506.0,2916.0 30731.0,2787.0 C 30956.0,2658.0 31202.0,2593.0 31471.0,2593.0 C 31740.0,2593.0 31988.0,2658.0 32213.0,2787.0 C 32438.0,2916.0 32616.0,3090.0 32747.0,3311.0 C 32878.0,3532.0 32943.0,3775.0 32943.0,4040.0 C 32943.0,4301.0 32877.0,4541.0 32745.0,4760.0 C 32613.0,4980.0 32434.0,5153.0 32208.0,5282.0 C 31982.0,5410.0 31734.0,5474.0 31464.0,5474.0 M 31473.0,4731.0 C 31600.0,4731.0 31715.0,4701.0 31822.0,4640.0 C 31928.0,4579.0 32012.0,4496.0 32074.0,4390.0 C 32136.0,4284.0 32166.0,4167.0 32166.0,4037.0 C 32166.0,3906.0 32136.0,3787.0 32074.0,3680.0 C 32012.0,3573.0 31928.0,3489.0 31822.0,3428.0 C 31716.0,3367.0 31600.0,3337.0 31473.0,3337.0 C 31345.0,3337.0 31228.0,3367.0 31122.0,3428.0 C 31016.0,3489.0 30932.0,3573.0 30870.0,3680.0 C 30808.0,3786.0 30777.0,3905.0 30777.0,4037.0 C 30777.0,4167.0 30808.0,4284.0 30870.0,4390.0 C 30932.0,4496.0 31015.0,4579.0 31122.0,4640.0 C 31228.0,4701.0 31345.0,4731.0 31473.0,4731.0 M 34873.0,5474.0 C 34602.0,5474.0 34358.0,5409.0 34141.0,5280.0 C 33923.0,5151.0 33753.0,4977.0 33631.0,4758.0 C 33508.0,4538.0 33447.0,4299.0 33447.0,4038.0 C 33447.0,3774.0 33508.0,3533.0 33630.0,3312.0 C 33752.0,3092.0 33921.0,2917.0 34140.0,2787.0 C 34358.0,2658.0 34604.0,2593.0 34879.0,2593.0 C 35059.0,2593.0 35228.0,2620.0 35385.0,2673.0 C 35543.0,2726.0 35684.0,2802.0 35810.0,2899.0 C 35836.0,2921.0 35849.0,2944.0 35849.0,2968.0 C 35849.0,2986.0 35842.0,3006.0 35828.0,3028.0 L 35537.0,3442.0 C 35517.0,3471.0 35494.0,3485.0 35468.0,3485.0 C 35452.0,3485.0 35432.0,3478.0 35408.0,3462.0 C 35331.0,3409.0 35253.0,3368.0 35175.0,3341.0 C 35098.0,3313.0 35008.0,3300.0 34908.0,3300.0 C 34785.0,3300.0 34670.0,3332.0 34565.0,3396.0 C 34460.0,3460.0 34376.0,3548.0 34313.0,3660.0 C 34251.0,3772.0 34220.0,3898.0 34220.0,4038.0 C 34220.0,4175.0 34252.0,4300.0 34315.0,4411.0 C 34378.0,4522.0 34462.0,4609.0 34569.0,4673.0 C 34675.0,4736.0 34789.0,4768.0 34911.0,4768.0 C 35010.0,4768.0 35099.0,4754.0 35177.0,4728.0 C 35256.0,4701.0 35333.0,4661.0 35409.0,4608.0 C 35432.0,4593.0 35452.0,4585.0 35469.0,4585.0 C 35495.0,4585.0 35518.0,4599.0 35538.0,4628.0 L 35829.0,5042.0 C 35844.0,5063.0 35852.0,5084.0 35852.0,5104.0 C 35852.0,5124.0 35843.0,5142.0 35824.0,5159.0 C 35698.0,5260.0 35555.0,5337.0 35395.0,5392.0 C 35235.0,5447.0 35062.0,5474.0 34875.0,5474.0 L 34873.0,5474.0 M 39195.0,5295.0 C 39207.0,5313.0 39213.0,5332.0 39213.0,5350.0 C 39213.0,5366.0 39207.0,5380.0 39192.0,5390.0 C 39179.0,5400.0 39159.0,5405.0 39135.0,5405.0 L 38428.0,5405.0 C 38379.0,5405.0 38342.0,5385.0 38318.0,5345.0 L 37652.0,4328.0 L 37339.0,4668.0 L 37339.0,5313.0 C 37339.0,5374.0 37309.0,5404.0 37248.0,5404.0 L 36654.0,5404.0 C 36593.0,5404.0 36563.0,5374.0 36563.0,5313.0 L 36563.0,1922.0 C 36563.0,1861.0 36593.0,1831.0 36654.0,1831.0 L 37248.0,1831.0 C 37309.0,1831.0 37339.0,1861.0 37339.0,1922.0 L 37339.0,3655.0 L 38135.0,2690.0 C 38164.0,2655.0 38202.0,2638.0 38247.0,2638.0 L 39049.0,2638.0 C 39074.0,2638.0 39093.0,2642.0 39108.0,2651.0 C 39122.0,2660.0 39129.0,2673.0 39129.0,2690.0 C 39129.0,2710.0 39119.0,2730.0 39099.0,2750.0 L 38180.0,3752.0 L 39194.0,5295.0 L 39195.0,5295.0 M 40953.0,5474.0 C 40677.0,5474.0 40429.0,5409.0 40210.0,5280.0 C 39991.0,5150.0 39819.0,4976.0 39697.0,4756.0 C 39574.0,4536.0 39513.0,4297.0 39513.0,4038.0 C 39513.0,3776.0 39571.0,3535.0 39687.0,3314.0 C 39804.0,3094.0 39966.0,2919.0 40175.0,2788.0 C 40384.0,2658.0 40621.0,2592.0 40886.0,2592.0 C 41173.0,2592.0 41421.0,2654.0 41632.0,2778.0 C 41842.0,2901.0 42003.0,3072.0 42113.0,3290.0 C 42224.0,3508.0 42279.0,3756.0 42279.0,4033.0 C 42279.0,4094.0 42275.0,4153.0 42270.0,4213.0 C 42264.0,4270.0 42232.0,4298.0 42174.0,4298.0 L 40311.0,4298.0 C 40361.0,4450.0 40448.0,4569.0 40570.0,4654.0 C 40692.0,4739.0 40831.0,4782.0 40986.0,4782.0 C 41085.0,4782.0 41175.0,4768.0 41255.0,4739.0 C 41335.0,4711.0 41413.0,4670.0 41490.0,4616.0 C 41510.0,4601.0 41530.0,4593.0 41550.0,4593.0 C 41574.0,4593.0 41596.0,4606.0 41616.0,4634.0 L 41897.0,5034.0 C 41911.0,5054.0 41918.0,5072.0 41918.0,5091.0 C 41918.0,5117.0 41906.0,5140.0 41881.0,5160.0 C 41755.0,5259.0 41613.0,5336.0 41457.0,5390.0 C 41300.0,5445.0 41133.0,5471.0 40955.0,5471.0 L 40953.0,5474.0 M 41511.0,3727.0 C 41468.0,3576.0 41395.0,3460.0 41291.0,3380.0 C 41187.0,3299.0 41061.0,3259.0 40912.0,3259.0 C 40765.0,3259.0 40638.0,3300.0 40531.0,3382.0 C 40423.0,3464.0 40347.0,3580.0 40304.0,3727.0 L 41511.0,3727.0 M 43765.0,5314.0 C 43765.0,5375.0 43735.0,5405.0 43674.0,5405.0 L 43079.0,5405.0 C 43018.0,5405.0 42988.0,5375.0 42988.0,5314.0 L 42988.0,3359.0 L 42759.0,3359.0 C 42698.0,3359.0 42668.0,3329.0 42668.0,3268.0 L 42668.0,2731.0 C 42668.0,2670.0 42698.0,2640.0 42759.0,2640.0 L 42983.0,2640.0 L 42983.0,2142.0 C 42983.0,2085.0 43011.0,2052.0 43066.0,2041.0 L 43667.0,1924.0 C 43673.0,1923.0 43680.0,1922.0 43690.0,1922.0 C 43715.0,1922.0 43733.0,1930.0 43747.0,1945.0 C 43761.0,1961.0 43768.0,1981.0 43768.0,2007.0 L 43768.0,2641.0 L 44197.0,2641.0 C 44258.0,2641.0 44288.0,2671.0 44288.0,2732.0 L 44288.0,3269.0 C 44288.0,3330.0 44258.0,3360.0 44197.0,3360.0 L 43765.0,3360.0 L 43765.0,5315.0 L 43765.0,5314.0"/>
</svg>
`;var ot=(e="#FFFFFF")=>`data:image/svg+xml,${encodeURIComponent($t.replaceAll("currentColor",e))}`,jt=e=>`data:image/svg+xml,${encodeURIComponent(e)}`,it={ink:jt(Ot),white:jt(qt)};function Ut(e){return e.headerLogoUrl??(e.title?void 0:it.ink)}function st(e){return e?.mode==="live"&&!!e.handle}var q0=48,j0=new Set(["Evidence","Progress","Question","ProposalBatch","Representation"]);function U0(e){return e!==void 0&&j0.has(e)}var ct="contextrocket-chat",D0="cr_cookie_consent",Dt="cr:consent-change",C,b,f,D,oe,Q,se,ie,F,q,J,V,X,H,fe,Z,ce,_,W,B,T,M,j,de,U,Me,G,Ce,be,le,ee,Re,l,_t,De,Ie,S,Nt,Kt,dt,ke,_e,Vt,Se,ae,lt,ut,pt,gt,Gt,Ne,Qt,O,Te,mt,Yt,Jt,Xt,Ae=class extends HTMLElement{constructor(){super();v(this,l);v(this,C,null);v(this,b,he());v(this,f);v(this,D,0);v(this,oe,null);v(this,Q,"");v(this,se);v(this,ie);v(this,F,null);v(this,q,[]);v(this,J,"questions");v(this,V,null);v(this,X,0);v(this,H,!1);v(this,fe,!1);v(this,Z,0);v(this,ce,!1);v(this,_,null);v(this,W);v(this,B);v(this,T);v(this,M);v(this,j);v(this,de);v(this,U);v(this,Me);v(this,G);v(this,Ce);v(this,be);v(this,le);v(this,ee);v(this,Re);v(this,Ie,()=>{if(!r(this,C)?.consentGate)return;g(this,ce,!0);let t=r(this,f).querySelector(".cr-root");t&&(t.hidden=!1,t.style.removeProperty("display"))});v(this,S,()=>{r(this,Z)||g(this,Z,window.requestAnimationFrame(()=>{g(this,Z,0),h(this,l,Nt).call(this)}))});g(this,f,this.attachShadow({mode:"open"}))}static get observedAttributes(){return["data-contextrocket-api-key","data-contextrocket-handle","data-contextrocket-subject-kind","data-contextrocket-mode","data-contextrocket-api-base","data-contextrocket-accent","data-contextrocket-launcher-color","data-contextrocket-greeting","data-contextrocket-title","data-contextrocket-header-logo","data-contextrocket-header-background","data-contextrocket-header-foreground","data-contextrocket-subtitle","data-contextrocket-title-badge","data-contextrocket-launcher-appearance","data-contextrocket-launcher-avatar-background","data-contextrocket-agent-avatar-style","data-contextrocket-agent-header-start","data-contextrocket-agent-header-end","data-contextrocket-agent-avatar","data-contextrocket-launcher-avatar","data-contextrocket-ref","data-contextrocket-background","data-contextrocket-foreground","data-contextrocket-surface","data-contextrocket-muted","data-contextrocket-border","data-contextrocket-powered-by-logo","data-contextrocket-suggestions","data-contextrocket-position","data-contextrocket-fullscreen","data-contextrocket-fullscreen-on-open","data-contextrocket-fullscreen-on-load","data-contextrocket-locale"]}connectedCallback(){g(this,C,re(this)),r(this,C)&&(this.lang=r(this,C).locale,g(this,b,he(r(this,C).greeting)),h(this,l,pt).call(this,r(this,C)),h(this,l,Kt).call(this),h(this,l,De).call(this),h(this,l,Vt).call(this),h(this,l,O).call(this),r(this,S).call(this),window.addEventListener("scroll",r(this,S),!0),window.addEventListener(Dt,r(this,Ie)),window.addEventListener("resize",r(this,S)),window.visualViewport?.addEventListener("scroll",r(this,S)),window.visualViewport?.addEventListener("resize",r(this,S)),document.addEventListener("input",r(this,S),!0),document.addEventListener("change",r(this,S),!0),document.addEventListener("toggle",r(this,S),!0),h(this,l,ae).call(this,r(this,C).fullscreenOnLoad===!0),h(this,l,Se).call(this,r(this,C).fullscreenOnLoad===!0),h(this,l,_e).call(this))}disconnectedCallback(){r(this,F)?.abort(),g(this,D,r(this,D)+1),g(this,F,null),window.removeEventListener(Dt,r(this,Ie)),window.removeEventListener("scroll",r(this,S),!0),window.removeEventListener("resize",r(this,S)),window.visualViewport?.removeEventListener("scroll",r(this,S)),window.visualViewport?.removeEventListener("resize",r(this,S)),document.removeEventListener("input",r(this,S),!0),document.removeEventListener("change",r(this,S),!0),document.removeEventListener("toggle",r(this,S),!0),r(this,Z)&&window.cancelAnimationFrame(r(this,Z))}attributeChangedCallback(){if(!this.isConnected)return;let t=r(this,C),n=re(this);if(g(this,C,n),!n){r(this,F)?.abort(),g(this,D,r(this,D)+1),g(this,F,null),h(this,l,De).call(this);return}if(this.lang=n.locale,!r(this,ee))return;let o=t&&ge(t),i=ge(n);(!t||t.mode!==n.mode||o!==i||t.apiKey!==n.apiKey)&&(r(this,F)?.abort(),g(this,D,r(this,D)+1),g(this,F,null),g(this,Q,""),g(this,se,void 0),g(this,ie,void 0),g(this,b,he(n.greeting)),g(this,q,[]),r(this,j).value="",r(this,U).checked=!1,t&&o===i&&t.apiKey!==n.apiKey?h(this,l,gt).call(this,n,null):h(this,l,pt).call(this,n));let s=z(n),c=r(this,f).querySelector(".cr-root");c.lang=this.lang;let d=n.title??s.defaultTitle,m=r(this,f).querySelector(".cr-title-text");m&&(m.textContent=d);let u=r(this,f).querySelector(".cr-title");u&&(u.querySelector(".cr-title-brand-logo")?u.setAttribute("aria-label",d):u.removeAttribute("aria-label"));let p=r(this,f).querySelector(".cr-title-subtitle");p&&(p.textContent=n.subtitle??"",p.hidden=!n.subtitle);let E=r(this,f).querySelector(".cr-title-badge");E&&(E.textContent=n.titleBadge??"",E.hidden=!n.titleBadge),r(this,T).setAttribute("aria-label",d),r(this,f).querySelector(".cr-close").setAttribute("aria-label",s.close),r(this,B).hidden=!(n.fullscreen||n.fullscreenOnOpen||n.fullscreenOnLoad),r(this,B).setAttribute("aria-label",r(this,H)?s.collapse:s.expand),!n.fullscreen&&!n.fullscreenOnOpen&&!n.fullscreenOnLoad&&h(this,l,ae).call(this,!1),r(this,W).setAttribute("aria-label",r(this,T).dataset.open==="true"?s.close:s.open),r(this,j).placeholder=s.placeholder,r(this,j).setAttribute("aria-label",s.placeholder),r(this,le).textContent=s.retry,r(this,Me).textContent=s.chatDisclosure,r(this,ee).setAttribute("aria-label",s.poweredBy),r(this,ee).querySelector(".powered-by-label").textContent=s.poweredByLabel,r(this,Re).src=it[n.poweredByLogo??"ink"],r(this,f).querySelector(".cr-launcher-icon-open").src=ot(n.launcherForeground);let L=r(this,f).querySelector(".cr-launcher-icon-open"),k=r(this,f).querySelector(".cr-launcher-avatar");L.hidden=!!n.launcherAvatarUrl,k&&(k.hidden=!n.launcherAvatarUrl,n.launcherAvatarUrl&&(k.src=n.launcherAvatarUrl)),c.dataset.launcherAppearance=n.launcherAppearance??"brand",c.dataset.agentAvatarStyle=n.agentAvatarStyle??"circle",t||h(this,l,De).call(this),h(this,l,O).call(this),r(this,ee).href=xe(n),this.style.setProperty("--cr-accent",n.accentColor??"#0e0f13"),h(this,l,dt).call(this,n),r(this,f).querySelector(".cr-root")?.setAttribute("data-position",n.position??"bottom-right"),r(this,S).call(this),n.suggestions&&g(this,q,n.suggestions),h(this,l,_e).call(this)}};C=new WeakMap,b=new WeakMap,f=new WeakMap,D=new WeakMap,oe=new WeakMap,Q=new WeakMap,se=new WeakMap,ie=new WeakMap,F=new WeakMap,q=new WeakMap,J=new WeakMap,V=new WeakMap,X=new WeakMap,H=new WeakMap,fe=new WeakMap,Z=new WeakMap,ce=new WeakMap,_=new WeakMap,W=new WeakMap,B=new WeakMap,T=new WeakMap,M=new WeakMap,j=new WeakMap,de=new WeakMap,U=new WeakMap,Me=new WeakMap,G=new WeakMap,Ce=new WeakMap,be=new WeakMap,le=new WeakMap,ee=new WeakMap,Re=new WeakMap,l=new WeakSet,_t=function(){try{let t=JSON.parse(localStorage.getItem(D0)||"null");if(!t||typeof t!="object")return!1;let n=t;return n.version===2&&!!n.preferences&&typeof n.preferences=="object"||n.version===1&&typeof n.choice=="string"}catch{return!1}},De=function(){g(this,ce,!!(r(this,C)&&(!r(this,C).consentGate||h(this,l,_t).call(this))));let t=r(this,f).querySelector(".cr-root");t&&(t.hidden=!r(this,ce),t.style.display=r(this,ce)?"":"none")},Ie=new WeakMap,S=new WeakMap,Nt=function(){let t=r(this,f).querySelector(".cr-root");if(!t||!r(this,W))return;if(r(this,W).hidden){t.style.removeProperty("--cr-fab-lift");return}if(!window.matchMedia("(max-width: 30rem)").matches){t.style.removeProperty("--cr-fab-lift");return}t.style.removeProperty("--cr-fab-lift");let n=r(this,W).getBoundingClientRect(),o=Array.from(document.querySelectorAll('input:not([type="hidden"]), select, textarea, button, a[href], [role="button"], [tabindex="0"]')).flatMap(s=>{let c=window.getComputedStyle(s);if(c.display==="none"||c.visibility==="hidden")return[];let d=s,m=[];for(;d&&d!==document.body;)m.push(window.getComputedStyle(d).position),d=d.parentElement;if(!Bt(s.tagName,s.closest("form")!==null,m))return[];let u=s.getBoundingClientRect(),p=s.closest("label"),E=s.parentElement,L=E?.getBoundingClientRect(),k=p?.getBoundingClientRect()??(E&&E!==document.body&&L&&L.height<=u.height+64&&L.width>=u.width?L:u);return k.width>0&&k.height>0?[{top:k.top,right:k.right,bottom:k.bottom,left:k.left}]:[]}),i=zt({top:n.top,right:n.right,bottom:n.bottom,left:n.left},o);i>0?t.style.setProperty("--cr-fab-lift",`${i}px`):t.style.removeProperty("--cr-fab-lift")},Kt=function(){let t=r(this,C),n=z(t),o=document.createElement("style");o.textContent=Ht(t.accentColor);let i=document.createElement("div");i.className="cr-root",i.lang=this.lang,i.dataset.position=t.position??"bottom-right";let s=Ut(t);i.dataset.headerLogo=String(!!s),i.innerHTML=`
      <div class="cr-panel" data-open="false" data-position="${P(t.position??"bottom-right")}" part="panel" role="dialog" aria-modal="true" aria-hidden="true" aria-label="${P(t.title??n.defaultTitle)}" inert>
        <header class="cr-header">
          <h2 class="cr-title"${s?` aria-label="${P(t.title??n.defaultTitle)}"`:""}>${s?`<img class="cr-title-brand-logo" src="${P(s)}" alt="" aria-hidden="true">`:`<span class="cr-title-probe"></span><span class="cr-title-copy"><span class="cr-title-heading"><span class="cr-title-text">${P(t.title??n.defaultTitle)}</span><span class="cr-title-badge"${t.titleBadge?"":" hidden"}>${P(t.titleBadge??"")}</span></span><span class="cr-title-subtitle"${t.subtitle?"":" hidden"}>${P(t.subtitle??"")}</span></span>`}</h2>
          <div class="cr-header-actions">
            <button type="button" class="cr-fullscreen-toggle" aria-label="${n.expand}" aria-pressed="false"${t.fullscreen||t.fullscreenOnOpen||t.fullscreenOnLoad?"":" hidden"}>
              <svg class="cr-fullscreen-expand-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M16 3h3a2 2 0 0 1 2 2v3"/><path d="M21 16v3a2 2 0 0 1-2 2h-3"/><path d="M8 21H5a2 2 0 0 1-2-2v-3"/></svg>
              <svg class="cr-fullscreen-collapse-icon" hidden xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8V5"/><path d="M8 8H5"/><path d="M16 8h3"/><path d="M16 8V5"/><path d="M16 16v3"/><path d="M16 16h3"/><path d="M8 16H5"/><path d="M8 16v3"/></svg>
            </button>
            <button type="button" class="cr-close" aria-label="${n.close}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
          </div>
        </header>
        <div class="cr-messages" part="messages" role="log" aria-live="polite"></div>
        <label class="cr-chat-disclosure" hidden>
          <input type="checkbox" />
          <span>${P(n.chatDisclosure)}</span>
        </label>
        <p class="cr-status" role="status" aria-live="polite" hidden></p>
        <p class="cr-error" role="alert" hidden part="error"></p>
        <button type="button" class="cr-retry" hidden>${n.retry}</button>
        <form class="cr-composer" part="composer">
          <input class="cr-input" type="text" autocomplete="off" placeholder="${n.placeholder}" aria-label="${n.placeholder}" />
          <button class="cr-send" type="submit" data-state="send" aria-label="${n.send}"></button>
        </form>
        <footer class="cr-footer" part="footer">
          <a class="powered-by-badge" href="${P(xe(t))}" target="_blank" rel="noopener noreferrer" aria-label="${P(n.poweredBy)}">
            <span class="powered-by-label">${P(n.poweredByLabel)}</span>
            <img class="powered-by-logo" src="${it[t.poweredByLogo??"ink"]}" alt="ContextRocket" width="149" height="20">
          </a>
        </footer>
      </div>
      <button type="button" class="cr-launcher" aria-label="${n.open}" aria-expanded="false" aria-controls="contextrocket-chat-panel" part="launcher">
        <img class="cr-launcher-icon-open" src="${ot(t.launcherForeground)}" alt="" width="28" height="28" aria-hidden="true"${t.launcherAvatarUrl?" hidden":""}>
        <img class="cr-launcher-avatar"${t.launcherAvatarUrl?` src="${P(t.launcherAvatarUrl)}"`:""} alt="" width="44" height="44" aria-hidden="true"${t.launcherAvatarUrl?"":" hidden"}>
      </button>
    `,r(this,f).replaceChildren(o,i),g(this,T,r(this,f).querySelector(".cr-panel")),r(this,T).id="contextrocket-chat-panel";let c=r(this,f).querySelector(".cr-title-probe");if(c){let u=h(this,l,ke).call(this,!1);u.classList.add("cr-title-probe"),c.replaceWith(u)}r(this,f).querySelector(".cr-title-brand-logo")?.addEventListener("error",u=>{let p=u.currentTarget,E=h(this,l,ke).call(this,!1);E.classList.add("cr-title-probe");let L=document.createElement("span");L.className="cr-title-text",L.textContent=t.title??n.defaultTitle,p.replaceWith(E,L),i.dataset.headerLogo="false"}),i.dataset.launcherAppearance=t.launcherAppearance??"brand",i.dataset.agentAvatarStyle=t.agentAvatarStyle??"circle";let d=r(this,f).querySelector(".cr-title-text");d&&(d.textContent=t.title??n.defaultTitle),g(this,W,r(this,f).querySelector(".cr-launcher"));let m=r(this,f).querySelector(".cr-launcher-avatar");m?.addEventListener("error",()=>{m.getAttribute("src")===r(this,C)?.launcherAvatarUrl&&(m.hidden=!0,r(this,f).querySelector(".cr-launcher-icon-open").hidden=!1)}),g(this,B,r(this,f).querySelector(".cr-fullscreen-toggle")),g(this,M,r(this,f).querySelector(".cr-messages")),g(this,j,r(this,f).querySelector(".cr-input")),g(this,de,r(this,f).querySelector(".cr-chat-disclosure")),g(this,U,r(this,de).querySelector("input")),g(this,Me,r(this,de).querySelector("span")),g(this,G,r(this,f).querySelector(".cr-send")),g(this,Ce,r(this,f).querySelector(".cr-error")),g(this,be,r(this,f).querySelector(".cr-status")),g(this,le,r(this,f).querySelector(".cr-retry")),g(this,ee,r(this,f).querySelector(".cr-footer a")),g(this,Re,r(this,f).querySelector(".powered-by-logo")),h(this,l,dt).call(this,t)},dt=function(t){let n=!t.title&&!t.headerLogoUrl,o=[["--cr-launcher-bg",t.launcherColor??"#FF2B67"],["--cr-launcher-fg",t.launcherForeground??"#FFFFFF"],["--cr-launcher-avatar-bg",t.launcherAvatarBackground],["--cr-agent-header-start",t.agentHeaderStartColor],["--cr-agent-header-end",t.agentHeaderEndColor],["--cr-header-bg",t.headerBackgroundColor??(n?"#FAF9F6":void 0)],["--cr-header-fg",t.headerForegroundColor??(n?"#0E0F13":void 0)],["--cr-theme-background",t.backgroundColor],["--cr-theme-foreground",t.foregroundColor],["--cr-theme-surface",t.surfaceColor],["--cr-theme-muted",t.mutedColor],["--cr-theme-border",t.borderColor]];for(let[s,c]of o)c?this.style.setProperty(s,c):this.style.removeProperty(s);let i=r(this,f).querySelector(".cr-root");i&&(i.dataset.headerLogo=String(!!Ut(t)))},ke=function(t){let n=document.createElement("span");n.className="cr-probe",n.dataset.working=String(t);let o=r(this,C)?.agentIdentity??"contextrocket";if(n.dataset.identity=r(this,C)?.agentAvatarUrl?"custom":o,n.setAttribute("aria-hidden","true"),r(this,C)?.agentAvatarUrl){let i=document.createElement("img");i.className="cr-agent-avatar",i.src=r(this,C).agentAvatarUrl,i.alt="",i.loading="lazy",i.decoding="async",n.appendChild(i)}else if(o==="probe")n.innerHTML='<svg viewBox="0 0 64 64" focusable="false"><path d="M32 6c11 0 18 7.5 18 18v17c0 7-5.5 12-12.5 12h-11C19.5 53 14 48 14 41V24C14 13.5 21 6 32 6z"/><rect x="17" y="21" width="30" height="10" rx="5" class="cr-probe-visor"/><rect x="34.5" y="23" width="4" height="6" rx=".8" class="cr-probe-eye"/><rect x="22" y="54.5" width="6" height="3.5" rx="1.75" class="cr-probe-foot"/><rect x="36" y="54.5" width="6" height="3.5" rx="1.75" class="cr-probe-foot"/></svg>';else{let i=document.createElement("img");i.className="cr-agent-mark",i.src=ot("#FFFFFF"),i.alt="",i.decoding="async",n.appendChild(i)}return n},_e=async function(){let t=r(this,C);if(!t||t.mode!=="live"||t.suggestions?.length||!t.apiBaseUrl||!t.handle){g(this,X,r(this,X)+1),g(this,V,null);let m=r(this,q).length>0;g(this,q,[]),m&&!h(this,l,Te).call(this)&&h(this,l,O).call(this);return}let n=t.handle,o=t.apiBaseUrl,i=t.subjectKind??"company",s=`${o}
${i}
${n}`;if(r(this,V)===s)return;g(this,V,s);let c=++Xe(this,X)._,d=r(this,q).length>0;g(this,q,[]),d&&!h(this,l,Te).call(this)&&h(this,l,O).call(this);try{let m=await fetch(Tt(o,i,n),{method:"GET",mode:"cors",credentials:"omit",headers:{accept:"application/json"}});if(c!==r(this,X))return;if(!m.ok){g(this,V,null);return}let u=await m.json();if(c!==r(this,X))return;if(!u||typeof u!="object"){g(this,V,null);return}let p=u.skills;if(!Array.isArray(p)){g(this,V,null);return}let E=p.flatMap(L=>{if(!L||typeof L!="object")return[];let k=L.examples;return Array.isArray(k)?k:[]}).filter(L=>typeof L=="string").map(L=>L.trim().slice(0,200)).filter(Boolean).slice(0,5);E.length&&!h(this,l,Te).call(this)&&(g(this,q,E),h(this,l,O).call(this))}catch{c===r(this,X)&&g(this,V,null)}},Vt=function(){r(this,U).addEventListener("change",()=>h(this,l,O).call(this)),r(this,W).addEventListener("click",()=>{let t=r(this,T).dataset.open==="true";t||h(this,l,ae).call(this,r(this,C)?.fullscreenOnOpen===!0),h(this,l,Se).call(this,!t)}),r(this,f).querySelector(".cr-close")?.addEventListener("click",()=>h(this,l,Se).call(this,!1)),r(this,B).addEventListener("click",()=>h(this,l,ae).call(this,!r(this,H))),r(this,le).addEventListener("click",()=>void h(this,l,Ne).call(this,r(this,Q),r(this,se),r(this,ie))),r(this,M).addEventListener("click",t=>{let n=t.target,o=n.closest("[data-suggestion-tab]");if(o?.dataset.suggestionTab==="questions"||o?.dataset.suggestionTab==="cards"){let s=o.dataset.suggestionTab;g(this,J,s),h(this,l,O).call(this),r(this,M).querySelector(`[data-suggestion-tab="${s}"]`)?.focus({preventScroll:!0});return}let i=n.closest("[data-suggestion]");if(i?.dataset.suggestion){let s=U0(i.dataset.demoCard)?i.dataset.demoCard:void 0;h(this,l,Ne).call(this,i.dataset.suggestion,void 0,s)}}),r(this,f).querySelector(".cr-composer")?.addEventListener("submit",t=>{t.preventDefault(),r(this,b).status==="streaming"?h(this,l,Qt).call(this):h(this,l,Gt).call(this)}),r(this,f).addEventListener("keydown",t=>{if(!(t instanceof KeyboardEvent)||!r(this,T)||r(this,T).dataset.open!=="true")return;if(t.key==="Escape"){t.preventDefault(),r(this,H)?(h(this,l,ae).call(this,!1),r(this,B).focus()):h(this,l,Se).call(this,!1);return}if(t.key!=="Tab")return;let n=Array.from(r(this,T).querySelectorAll(["button:not([disabled]):not([hidden])","input:not([disabled]):not([hidden])","a[href]:not([hidden])",'[tabindex]:not([tabindex="-1"]):not([hidden])'].join(", "))).filter(c=>!c.closest("[hidden], [inert]"));if(!n.length)return;let o=n[0],i=n[n.length-1],s=r(this,f).activeElement;!s||!n.includes(s)?(t.preventDefault(),(t.shiftKey?i:o).focus()):t.shiftKey&&s===o?(t.preventDefault(),i.focus()):!t.shiftKey&&s===i&&(t.preventDefault(),o.focus())})},Se=function(t){if(!r(this,T))return;let n=r(this,T).dataset.open==="true";t||h(this,l,ae).call(this,!1),r(this,T).dataset.open=t?"true":"false",r(this,T).setAttribute("aria-hidden",String(!t));let o=z(r(this,C));if(r(this,W).setAttribute("aria-label",t?o.close:o.open),t){r(this,f).querySelector(".cr-root")?.style.removeProperty("--cr-fab-lift"),h(this,l,_e).call(this),r(this,T).removeAttribute("inert"),r(this,W).setAttribute("aria-expanded","true");let i=r(this,j).disabled?r(this,G):r(this,j);(h(this,l,lt).call(this)?r(this,U):i).focus()}else r(this,T).setAttribute("inert",""),r(this,W).setAttribute("aria-expanded","false"),r(this,S).call(this),n&&r(this,W).focus()},ae=function(t){if(!r(this,T))return;let n=r(this,C)?.fullscreen||r(this,C)?.fullscreenOnOpen||r(this,C)?.fullscreenOnLoad;g(this,H,!!(t&&n));let o=r(this,f).querySelector(".cr-root");if(o&&(o.dataset.fullscreen=String(r(this,H))),r(this,T).dataset.fullscreen=String(r(this,H)),!r(this,B))return;let i=z(r(this,C));r(this,B).setAttribute("aria-label",r(this,H)?i.collapse:i.expand),r(this,B).setAttribute("aria-pressed",String(r(this,H)));let s=r(this,B).querySelector(".cr-fullscreen-expand-icon"),c=r(this,B).querySelector(".cr-fullscreen-collapse-icon");r(this,H)?(s?.setAttribute("hidden",""),c?.removeAttribute("hidden")):(s?.removeAttribute("hidden"),c?.setAttribute("hidden","")),r(this,W).hidden=r(this,H),r(this,S).call(this)},lt=function(){return st(r(this,C))&&!r(this,_)},ut=function(t){let n=ge(t);return st(t)&&n?`cr_chat_session:${tt}:${n}`:null},pt=function(t){let n=h(this,l,ut).call(this,t);if(g(this,_,null),!!n)try{let o=localStorage.getItem(n);me(o)&&g(this,_,o)}catch{}},gt=function(t,n){g(this,_,n);let o=h(this,l,ut).call(this,t);if(o)try{n?localStorage.setItem(o,n):localStorage.removeItem(o)}catch{}},Gt=async function(){let t=r(this,j).value.trim();t&&(r(this,j).value="",await h(this,l,Ne).call(this,t))},Ne=async function(t,n,o){let i=r(this,C);if(!i||!t.trim()||!Ee(r(this,b)))return;let s=st(i),c=s&&!r(this,_);if(c&&!r(this,U).checked){r(this,U).focus();return}g(this,Q,t.trim()),g(this,se,n??crypto.randomUUID()),g(this,ie,o);let d=Oe(r(this,b),r(this,Q));g(this,b,d.state),g(this,oe,d.assistantMessageId),g(this,fe,!0);let m=++Xe(this,D)._,u=new AbortController;g(this,F,u),h(this,l,O).call(this),r(this,G).focus();try{for await(let p of Le(i,{message:r(this,Q),messageId:r(this,se),threadId:r(this,b).threadId??void 0,guestSessionId:r(this,_)??void 0,acknowledgeChat:c,demoCard:r(this,ie)},void 0,u.signal)){if(m!==r(this,D))return;if(s&&p.type==="meta"&&p.terminal&&(p.state==="completed"||p.state==="input-required")&&(h(this,l,gt).call(this,i,p.guestSessionId??null),r(this,U).checked=!1,r(this,_)||g(this,b,{...r(this,b),threadId:null})),!(p.type==="session"&&s&&!r(this,_))&&(g(this,b,qe(r(this,b),p,d.assistantMessageId)),h(this,l,O).call(this),p.type==="error"||p.type==="unsupported"||p.type==="done"))break}}catch{m===r(this,D)&&(g(this,b,{...r(this,b),status:"error",errorMessage:null,errorReason:"generic"}),h(this,l,O).call(this))}finally{m===r(this,D)&&g(this,F,null)}},Qt=function(){r(this,F)?.abort(),g(this,D,r(this,D)+1),g(this,F,null),g(this,b,{...r(this,b),status:"canceled",errorMessage:z(r(this,C)).canceled,errorReason:null}),h(this,l,O).call(this)},O=function(){if(!r(this,C))return;let t=z(r(this,C)),n=r(this,M).scrollTop,o=r(this,M).scrollHeight-r(this,M).clientHeight-n,i=r(this,fe)||o<=q0,s=r(this,f).querySelector(".cr-title-probe");s&&(s.dataset.working=String(r(this,b).status==="streaming")),g(this,fe,!1),r(this,M).replaceChildren();let c=h(this,l,Te).call(this);if(r(this,M).dataset.welcome=String(!c),r(this,b).messages.length===0){let y=document.createElement("div");y.className="cr-empty",y.dataset.suggestionsView=r(this,J);let A=h(this,l,ke).call(this,!1);A.classList.add("cr-probe-large");let te=document.createElement("h3");te.textContent=t.emptyTitle;let Y=document.createElement("p");Y.textContent=t.emptyDescription,(r(this,C).agentAvatarUrl||r(this,C).agentIdentity==="probe")&&y.appendChild(A),y.append(te,Y,h(this,l,mt).call(this,t)),r(this,M).appendChild(y)}let d=c?void 0:r(this,b).messages.find(y=>y.role==="assistant"&&y.content.trim())?.id;for(let y of r(this,b).messages){if(y.role==="assistant"&&!y.content.trim()&&!y.sourceRefs?.length&&!y.suggestions?.length&&!y.responseSpec&&!y.responseUnavailable&&!(r(this,b).status==="streaming"&&y.id===r(this,oe)))continue;let A=document.createElement("div");A.className="cr-message",A.dataset.role=y.role;let te=y.role==="assistant"&&y.id===d;if(te&&(A.dataset.welcome="true"),y.role==="assistant"){if(te||A.appendChild(h(this,l,ke).call(this,r(this,b).status==="streaming"&&y.id===r(this,oe))),Ue(A,y.content),y.responseSpec&&h(this,l,Yt).call(this,A,y.responseSpec),y.responseUnavailable){let Y=document.createElement("p");Y.className="cr-unavailable",Y.textContent=t.unavailable,A.appendChild(Y)}y.sourceRefs?.length&&h(this,l,Jt).call(this,A,y.sourceRefs,t),y.suggestions?.length&&r(this,b).status!=="streaming"&&h(this,l,Xt).call(this,A,y.suggestions,t)}else A.textContent=y.content;y.role==="assistant"&&r(this,b).status==="streaming"&&y.id===r(this,oe)&&(A.dataset.streaming="true"),r(this,M).appendChild(A)}c===!1&&r(this,b).messages.length>0&&r(this,M).appendChild(h(this,l,mt).call(this,t)),r(this,M).scrollTop=i?r(this,M).scrollHeight:n;let m=r(this,b).status==="error"?r(this,b).errorReason==="interrupted"?t.interrupted:r(this,b).errorReason==="unsupported"?t.unsupported:t.generic:r(this,b).status==="canceled"?t.canceled:"",u=!!m;r(this,Ce).hidden=!u,r(this,Ce).textContent=m,r(this,le).hidden=!u||!r(this,Q);let p="";r(this,b).status==="streaming"?p=r(this,b).transportState==="submitted"?t.submitted:t.working:r(this,b).status==="input-required"&&(p=t.inputRequired),r(this,be).hidden=!p,r(this,be).textContent=p;let E=r(this,b).status==="streaming",L=h(this,l,lt).call(this);r(this,de).hidden=!L,r(this,U).disabled=E;let k=L&&!r(this,U).checked;r(this,M).setAttribute("aria-busy",String(E)),r(this,j).disabled=E||k,r(this,G).disabled=!E&&(k||!Ee(r(this,b))),r(this,G).textContent="",r(this,G).dataset.state=E?"stop":"send",r(this,G).setAttribute("aria-label",E?t.stop:t.send)},Te=function(){return r(this,b).messages.some(t=>t.role==="user")},mt=function(t){let n=document.createElement("div");n.className="cr-opening-suggestions";let o=document.createElement("div");o.className="cr-suggestion-tabs",o.setAttribute("role","group"),o.setAttribute("aria-label",t.suggestionGroup);let i=[{id:"questions",label:t.suggestionPrompts},{id:"cards",label:t.suggestionCards}];for(let u of i){let p=document.createElement("button");p.type="button",p.className="cr-suggestion-tab",p.dataset.suggestionTab=u.id,p.setAttribute("aria-pressed",String(r(this,J)===u.id)),p.textContent=u.label,o.appendChild(p)}let s=r(this,C)?.suggestions,c=s?.length?s:r(this,q).length?r(this,q):t.defaultSuggestions,d=r(this,J)==="questions"?c.map(u=>({label:u})):t.componentSuggestions,m=document.createElement("div");m.className="cr-suggestion-items",m.dataset.view=r(this,J);for(let u of d){let p=document.createElement("button");p.type="button",p.className="cr-suggestion",p.dataset.suggestion=u.label,"component"in u&&u.component&&(p.dataset.demoCard=u.component),p.textContent=u.label,m.appendChild(p)}return n.append(o,m),n},Yt=function(t,n){let o=z(r(this,C)),i=document.createElement("section");i.className="cr-agent-response";for(let s of n.elements.response.children){let c=n.elements[s],d=document.createElement("article");if(d.className=`cr-agent-card cr-agent-card-${c.type.toLowerCase()}`,c.type==="Progress"){let m=document.createElement("strong");if(m.textContent=c.props.stage,d.appendChild(m),typeof c.props.total=="number"){let u=document.createElement("span");u.textContent=`${c.props.completed} / ${c.props.total}`,d.appendChild(u)}}else if(c.type==="Evidence"){let m=document.createElement("strong");m.textContent=o.evidence,d.appendChild(m);for(let u of c.props.refs){let p=document.createElement("div");p.className="cr-agent-evidence";let E=document.createElement("strong");if(E.textContent=u.title,p.appendChild(E),u.excerpt){let L=document.createElement("p");L.textContent=u.excerpt,p.appendChild(L)}d.appendChild(p)}}else if(c.type==="Question"){let m=document.createElement("strong");m.textContent=o.question,d.append(m,document.createTextNode(c.props.question))}else if(c.type==="ProposalBatch"){let m=document.createElement("strong");m.textContent=o.proposals,d.appendChild(m);for(let u of c.props.views){let p=document.createElement("p");p.textContent=u.summary,d.appendChild(p)}}else if(c.type==="Representation"){let m=document.createElement("strong");m.textContent=o.representation,d.appendChild(m)}i.appendChild(d)}t.appendChild(i)},Jt=function(t,n,o){let i=document.createElement("div");i.className="cr-sources",i.setAttribute("aria-label",o.sources);for(let s of n){let c=je(s.url),d=c?document.createElement("a"):document.createElement("span");d.className="cr-source",d.textContent=s.title??s.sourceRefId,c&&d instanceof HTMLAnchorElement&&(d.href=c,d.target="_blank",d.rel="noopener noreferrer"),i.appendChild(d)}t.appendChild(i)},Xt=function(t,n,o){let i=document.createElement("div");i.className="cr-suggestions",i.setAttribute("aria-label",o.suggestions);let s=document.createElement("span");s.className="cr-suggestions-label",s.setAttribute("aria-hidden","true"),s.textContent=o.suggestions,i.appendChild(s);for(let c of n){let d=document.createElement("button");d.type="button",d.className="cr-suggestion",d.dataset.suggestion=c,d.textContent=c,i.appendChild(d)}t.appendChild(i)};function We(e=customElements){e.get(ct)||e.define(ct,Ae)}function _0(e=document.currentScript){if(e)return e;let a=document.querySelectorAll('script[src*="embed/widget.js"], script[data-contextrocket-api-key], script[data-contextrocket-handle]');for(let t=a.length-1;t>=0;t-=1){let n=a.item(t);if(n&&re(n))return n}return null}function Pe(e=_0()){if(!e)return null;if(!re(e))return console.warn("[ContextRocket] live embed requires data-contextrocket-api-base; omit data-contextrocket-mode for a canned demo"),null;We();let t=document.createElement(ct);for(let n of e.attributes)n.name.startsWith("data-")&&t.setAttribute(n.name,n.value);return document.body.appendChild(t),t}We();typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>Pe()):Pe());return c0(N0);})();
