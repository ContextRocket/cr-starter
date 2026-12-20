"use strict";var ContextRocketWidget=(()=>{var ot=Object.defineProperty;var R0=Object.getOwnPropertyDescriptor;var I0=Object.getOwnPropertyNames;var W0=Object.prototype.hasOwnProperty;var Vt=t=>{throw TypeError(t)};var F0=(t,n,r)=>n in t?ot(t,n,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[n]=r;var P0=(t,n)=>{for(var r in n)ot(t,r,{get:n[r],enumerable:!0})},H0=(t,n,r,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let s of I0(n))!W0.call(t,s)&&s!==r&&ot(t,s,{get:()=>n[s],enumerable:!(a=R0(n,s))||a.enumerable});return t};var B0=t=>H0(ot({},"__esModule",{value:!0}),t);var Gt=(t,n,r)=>F0(t,typeof n!="symbol"?n+"":n,r),Lt=(t,n,r)=>n.has(t)||Vt("Cannot "+r);var e=(t,n,r)=>(Lt(t,n,"read from private field"),r?r.call(t):n.get(t)),f=(t,n,r)=>n.has(t)?Vt("Cannot add the same private member more than once"):n instanceof WeakSet?n.add(t):n.set(t,r),l=(t,n,r,a)=>(Lt(t,n,"write to private field"),a?a.call(t,r):n.set(t,r),r),p=(t,n,r)=>(Lt(t,n,"access private method"),r);var kt=(t,n,r,a)=>({set _(s){l(t,n,s,r)},get _(){return e(t,n,a)}});var vr={};P0(vr,{ContextRocketChatElement:()=>Ye,applyTransportEvent:()=>ut,beginSend:()=>lt,buildPoweredByHref:()=>Ue,canSend:()=>_e,collectEmbedA2aSubscribe:()=>s0,createInitialChatState:()=>Pe,mountFromScriptTag:()=>rt,parseWidgetConfig:()=>ye,registerContextRocketChatElement:()=>tt,renderMarkdown:()=>gt,resetMessageIdCounter:()=>i0,streamEmbedA2aSubscribe:()=>Ne});function Et(t,n=typeof document>"u"?"":document.documentElement.lang){if(t==="en"||t==="es"||t==="de"||t==="zh")return t;let r=n.trim().toLowerCase().split(/[-_]/)[0];return r==="es"||r==="de"||r==="zh"?r:"en"}var z0={en:{answerFeedback:{group:"Rate this answer",helpful:"Helpful",notHelpful:"Not helpful",question:"What was wrong or missing?",placeholder:"Optional",send:"Send feedback",skip:"Skip",addDetails:"Add details",editDetails:"Edit details",saved:"Feedback saved",failed:"Feedback not saved. Try again."},defaultTitle:"ContextRocket",poweredBy:"Powered by ContextRocket",poweredByLabel:"Powered by",generic:"Something went wrong. Try again.",demoResponse:"This preview uses sample content to show the structured response cards this chat can render. Configure live mode to connect an organization\u2019s agent.",demoProgress:"Preview only \xB7 reviewing sample sources",demoEvidenceTitle:"Example source",demoEvidenceExcerpt:"Sample evidence demonstrates how an answer can cite its source.",demoEvidenceTitleTwo:"A second source",demoEvidenceExcerptTwo:"Each card uses a typed JSON Render component.",demoQuestion:"Which topic would you like to explore next?",demoProposal:"A sample proposal shows how an idea can be summarized.",demoProposalTwo:"Related proposals can be grouped together.",demoSuggestions:["Can you tell me more?","What should I explore next?","Show me an example."],open:"Open chat",close:"Close chat",expand:"Expand chat",collapse:"Exit full screen",send:"Send",stop:"Stop response",retry:"Try again",placeholder:"Ask anything\u2026",chatDisclosure:"I agree to save this chat so I can continue later. Members of this organization can read it.",working:"Thinking\u2026",submitted:"Connecting\u2026",inputRequired:"A response is needed to continue.",canceled:"Response stopped. You can try again.",interrupted:"The connection ended before the answer was complete. Please try again.",unsupported:"This content is not available in this chat. Please try again.",sources:"Sources",suggestions:"Suggested follow-ups",unavailable:"This response card is unavailable.",evidence:"Evidence",question:"Question",proposals:"Proposals",representation:"Representation",emptyTitle:"Start a conversation",emptyDescription:"Ask a question to explore what I can help you find.",suggestionPrompts:"Suggestions",suggestionCards:"Response cards",suggestionGroup:"Opening suggestions",defaultSuggestions:["What can you help me find?","How do your answers use sources?","What can I ask about?"],componentSuggestions:[{label:"Preview all response cards"},{component:"Evidence",label:"Show an evidence card"},{component:"Progress",label:"Show a progress card"},{component:"Question",label:"Preview a question card"},{component:"ProposalBatch",label:"Show a proposal card"},{component:"Representation",label:"Show a representation card"}]},es:{answerFeedback:{group:"Valora esta respuesta",helpful:"\xDAtil",notHelpful:"No es \xFAtil",question:"\xBFQu\xE9 estaba mal o faltaba?",placeholder:"Opcional",send:"Enviar comentario",skip:"Omitir",addDetails:"A\xF1adir detalles",editDetails:"Editar detalles",saved:"Comentario guardado",failed:"No se guard\xF3 el comentario. Int\xE9ntalo de nuevo."},defaultTitle:"ContextRocket",poweredBy:"Con tecnolog\xEDa de ContextRocket",poweredByLabel:"Con tecnolog\xEDa de",generic:"Algo sali\xF3 mal. Int\xE9ntalo de nuevo.",demoResponse:"Esta vista previa usa contenido de ejemplo para mostrar las tarjetas estructuradas del chat. Configura el modo en vivo para conectar el agente de una organizaci\xF3n.",demoProgress:"Vista previa \xB7 revisando fuentes de ejemplo",demoEvidenceTitle:"Fuente de ejemplo",demoEvidenceExcerpt:"La evidencia de ejemplo muestra c\xF3mo una respuesta puede citar su fuente.",demoEvidenceTitleTwo:"Otra fuente",demoEvidenceExcerptTwo:"Cada tarjeta utiliza un componente JSON Render tipado.",demoQuestion:"\xBFQu\xE9 tema te gustar\xEDa explorar ahora?",demoProposal:"Una propuesta de ejemplo muestra c\xF3mo resumir una idea.",demoProposalTwo:"Las propuestas relacionadas se pueden agrupar.",demoSuggestions:["\xBFPuedes contarme m\xE1s?","\xBFQu\xE9 puedo explorar ahora?","Mu\xE9strame un ejemplo."],open:"Abrir chat",close:"Cerrar chat",expand:"Expandir chat",collapse:"Salir de pantalla completa",send:"Enviar",stop:"Detener respuesta",retry:"Intentar de nuevo",placeholder:"Preg\xFAntame lo que quieras\u2026",chatDisclosure:"Acepto guardar este chat para retomarlo despu\xE9s. Los miembros de esta organizaci\xF3n pueden leerlo.",working:"Pensando\u2026",submitted:"Conectando\u2026",inputRequired:"Se necesita una respuesta para continuar.",canceled:"Respuesta detenida. Puedes intentarlo de nuevo.",interrupted:"La conexi\xF3n termin\xF3 antes de completar la respuesta. Int\xE9ntalo de nuevo.",unsupported:"Este contenido no est\xE1 disponible en este chat. Int\xE9ntalo de nuevo.",sources:"Fuentes",suggestions:"Sugerencias",unavailable:"Esta tarjeta de respuesta no est\xE1 disponible.",evidence:"Evidencias",question:"Pregunta",proposals:"Propuestas",representation:"Representaci\xF3n",emptyTitle:"Inicia una conversaci\xF3n",emptyDescription:"Haz una pregunta para descubrir qu\xE9 puedo ayudarte a encontrar.",suggestionPrompts:"Sugerencias",suggestionCards:"Tarjetas de respuesta",suggestionGroup:"Sugerencias iniciales",defaultSuggestions:["\xBFQu\xE9 puedes ayudarme a encontrar?","\xBFC\xF3mo usas fuentes en tus respuestas?","\xBFSobre qu\xE9 puedo preguntar?"],componentSuggestions:[{label:"Ver todas las tarjetas de respuesta"},{component:"Evidence",label:"Mu\xE9strame una tarjeta de evidencia"},{component:"Progress",label:"Mu\xE9strame una tarjeta de progreso"},{component:"Question",label:"Ver una tarjeta de pregunta"},{component:"ProposalBatch",label:"Mu\xE9strame una tarjeta de propuesta"},{component:"Representation",label:"Mu\xE9strame una tarjeta de representaci\xF3n"}]},de:{answerFeedback:{group:"Diese Antwort bewerten",helpful:"Hilfreich",notHelpful:"Nicht hilfreich",question:"Was war falsch oder hat gefehlt?",placeholder:"Optional",send:"Feedback senden",skip:"\xDCberspringen",addDetails:"Details hinzuf\xFCgen",editDetails:"Details bearbeiten",saved:"Feedback gespeichert",failed:"Feedback nicht gespeichert. Versuch es noch einmal."},defaultTitle:"ContextRocket",poweredBy:"Mit ContextRocket",poweredByLabel:"Mit",generic:"Etwas ist schiefgelaufen. Versuch es erneut.",demoResponse:"Diese Vorschau verwendet Beispieldaten f\xFCr die strukturierten Antwortkarten. Richte den Live-Modus ein, um den Agenten einer Organisation zu verbinden.",demoProgress:"Vorschau \xB7 Beispielquellen werden gepr\xFCft",demoEvidenceTitle:"Beispielquelle",demoEvidenceExcerpt:"Beispielbelege zeigen, wie eine Antwort ihre Quelle zitieren kann.",demoEvidenceTitleTwo:"Eine weitere Quelle",demoEvidenceExcerptTwo:"Jede Karte verwendet eine typisierte JSON-Render-Komponente.",demoQuestion:"Welches Thema m\xF6chtest du als N\xE4chstes erkunden?",demoProposal:"Ein Beispielvorschlag zeigt, wie sich eine Idee zusammenfassen l\xE4sst.",demoProposalTwo:"Verwandte Vorschl\xE4ge lassen sich gruppieren.",demoSuggestions:["Kannst du mehr dazu sagen?","Was kann ich als N\xE4chstes erkunden?","Zeig mir ein Beispiel."],open:"Chat \xF6ffnen",close:"Chat schlie\xDFen",expand:"Chat maximieren",collapse:"Vollbild verlassen",send:"Senden",stop:"Antwort stoppen",retry:"Erneut versuchen",placeholder:"Frag mich alles\u2026",chatDisclosure:"Ich stimme zu, diesen Chat zur Fortsetzung zu speichern. Mitglieder dieser Organisation k\xF6nnen ihn lesen.",working:"Denkt nach\u2026",submitted:"Verbindung wird hergestellt\u2026",inputRequired:"F\xFCr die Fortsetzung ist eine Antwort erforderlich.",canceled:"Antwort gestoppt. Du kannst es erneut versuchen.",interrupted:"Die Verbindung endete vor Abschluss der Antwort. Bitte erneut versuchen.",unsupported:"Dieser Inhalt ist in diesem Chat nicht verf\xFCgbar. Bitte erneut versuchen.",sources:"Quellen",suggestions:"Vorschl\xE4ge",unavailable:"Diese Antwortkarte ist nicht verf\xFCgbar.",evidence:"Belege",question:"Frage",proposals:"Vorschl\xE4ge",representation:"Darstellung",emptyTitle:"Gespr\xE4ch beginnen",emptyDescription:"Stelle eine Frage und entdecke, wobei ich dir helfen kann.",suggestionPrompts:"Vorschl\xE4ge",suggestionCards:"Antwortkarten",suggestionGroup:"Einstiegsvorschl\xE4ge",defaultSuggestions:["Wobei kannst du mir helfen?","Wie belegst du deine Antworten?","Was kann ich fragen?"],componentSuggestions:[{label:"Alle Antwortkarten ansehen"},{component:"Evidence",label:"Zeig mir eine Quellenkarte"},{component:"Progress",label:"Zeig mir eine Fortschrittskarte"},{component:"Question",label:"Eine Fragekarte ansehen"},{component:"ProposalBatch",label:"Zeig mir eine Vorschlagskarte"},{component:"Representation",label:"Zeig mir eine Repr\xE4sentationskarte"}]},zh:{answerFeedback:{group:"\u8BC4\u4EF7\u6B64\u56DE\u7B54",helpful:"\u6709\u5E2E\u52A9",notHelpful:"\u6CA1\u6709\u5E2E\u52A9",question:"\u54EA\u91CC\u6709\u8BEF\u6216\u9057\u6F0F\uFF1F",placeholder:"\u9009\u586B",send:"\u53D1\u9001\u53CD\u9988",skip:"\u8DF3\u8FC7",addDetails:"\u6DFB\u52A0\u8BE6\u60C5",editDetails:"\u7F16\u8F91\u8BE6\u60C5",saved:"\u53CD\u9988\u5DF2\u4FDD\u5B58",failed:"\u53CD\u9988\u672A\u4FDD\u5B58\uFF0C\u8BF7\u91CD\u8BD5\u3002"},defaultTitle:"ContextRocket",poweredBy:"\u7531 ContextRocket \u63D0\u4F9B\u652F\u6301",poweredByLabel:"\u7531\u4EE5\u4E0B\u63D0\u4F9B\u652F\u6301",generic:"\u51FA\u4E86\u70B9\u95EE\u9898\uFF0C\u8BF7\u91CD\u8BD5\u3002",demoResponse:"\u6B64\u9884\u89C8\u4F7F\u7528\u793A\u4F8B\u5185\u5BB9\u5C55\u793A\u804A\u5929\u53EF\u5448\u73B0\u7684\u7ED3\u6784\u5316\u56DE\u590D\u5361\u7247\u3002\u914D\u7F6E\u5B9E\u65F6\u6A21\u5F0F\u5373\u53EF\u8FDE\u63A5\u7EC4\u7EC7\u4EE3\u7406\u3002",demoProgress:"\u9884\u89C8 \xB7 \u6B63\u5728\u68C0\u67E5\u793A\u4F8B\u6765\u6E90",demoEvidenceTitle:"\u793A\u4F8B\u6765\u6E90",demoEvidenceExcerpt:"\u793A\u4F8B\u8BC1\u636E\u5C55\u793A\u4E86\u56DE\u590D\u5982\u4F55\u5F15\u7528\u6765\u6E90\u3002",demoEvidenceTitleTwo:"\u53E6\u4E00\u4E2A\u6765\u6E90",demoEvidenceExcerptTwo:"\u6BCF\u5F20\u5361\u7247\u90FD\u4F7F\u7528\u7C7B\u578B\u5316\u7684 JSON Render \u7EC4\u4EF6\u3002",demoQuestion:"\u63A5\u4E0B\u6765\u60F3\u4E86\u89E3\u54EA\u4E2A\u4E3B\u9898\uFF1F",demoProposal:"\u793A\u4F8B\u65B9\u6848\u5C55\u793A\u4E86\u5982\u4F55\u603B\u7ED3\u4E00\u4E2A\u60F3\u6CD5\u3002",demoProposalTwo:"\u76F8\u5173\u65B9\u6848\u53EF\u4EE5\u7EC4\u5408\u5C55\u793A\u3002",demoSuggestions:["\u53EF\u4EE5\u518D\u8BE6\u7EC6\u4ECB\u7ECD\u5417\uFF1F","\u63A5\u4E0B\u6765\u53EF\u4EE5\u4E86\u89E3\u4EC0\u4E48\uFF1F","\u7ED9\u6211\u770B\u4E00\u4E2A\u793A\u4F8B\u3002"],open:"\u6253\u5F00\u804A\u5929",close:"\u5173\u95ED\u804A\u5929",expand:"\u5C55\u5F00\u804A\u5929",collapse:"\u9000\u51FA\u5168\u5C4F",send:"\u53D1\u9001",stop:"\u505C\u6B62\u56DE\u590D",retry:"\u91CD\u8BD5",placeholder:"\u60F3\u95EE\u4EC0\u4E48\u90FD\u53EF\u4EE5\u2026",chatDisclosure:"\u6211\u540C\u610F\u4FDD\u5B58\u8FD9\u6BB5\u804A\u5929\u4EE5\u4FBF\u7A0D\u540E\u7EE7\u7EED\u3002\u6B64\u7EC4\u7EC7\u7684\u6210\u5458\u53EF\u4EE5\u9605\u8BFB\u3002",working:"\u6B63\u5728\u601D\u8003\u2026",submitted:"\u6B63\u5728\u8FDE\u63A5\u2026",inputRequired:"\u8BF7\u586B\u5199\u56DE\u590D\u540E\u7EE7\u7EED\u3002",canceled:"\u56DE\u590D\u5DF2\u505C\u6B62\uFF0C\u60A8\u53EF\u4EE5\u91CD\u8BD5\u3002",interrupted:"\u8FDE\u63A5\u5728\u56DE\u590D\u5B8C\u6210\u524D\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002",unsupported:"\u6B64\u804A\u5929\u6682\u4E0D\u652F\u6301\u8BE5\u5185\u5BB9\uFF0C\u8BF7\u91CD\u8BD5\u3002",sources:"\u6765\u6E90",suggestions:"\u540E\u7EED\u5EFA\u8BAE",unavailable:"\u6B64\u56DE\u590D\u5361\u7247\u6682\u4E0D\u53EF\u7528\u3002",evidence:"\u4F9D\u636E",question:"\u95EE\u9898",proposals:"\u65B9\u6848",representation:"\u8868\u793A\u65B9\u5F0F",emptyTitle:"\u5F00\u59CB\u5BF9\u8BDD",emptyDescription:"\u63D0\u51FA\u95EE\u9898\uFF0C\u770B\u770B\u6211\u80FD\u4E3A\u60A8\u67E5\u627E\u4EC0\u4E48\u3002",suggestionPrompts:"\u5EFA\u8BAE",suggestionCards:"\u56DE\u590D\u5361\u7247",suggestionGroup:"\u5F00\u573A\u5EFA\u8BAE",defaultSuggestions:["\u60A8\u80FD\u5E2E\u6211\u67E5\u627E\u4EC0\u4E48\uFF1F","\u60A8\u7684\u56DE\u7B54\u5982\u4F55\u5F15\u7528\u6765\u6E90\uFF1F","\u6211\u53EF\u4EE5\u8BE2\u95EE\u54EA\u4E9B\u5185\u5BB9\uFF1F"],componentSuggestions:[{label:"\u9884\u89C8\u6240\u6709\u56DE\u590D\u5361\u7247"},{component:"Evidence",label:"\u663E\u793A\u8BC1\u636E\u5361\u7247"},{component:"Progress",label:"\u663E\u793A\u8FDB\u5EA6\u5361\u7247"},{component:"Question",label:"\u9884\u89C8\u95EE\u9898\u5361\u7247"},{component:"ProposalBatch",label:"\u663E\u793A\u65B9\u6848\u5361\u7247"},{component:"Representation",label:"\u663E\u793A\u8868\u793A\u5361\u7247"}]}};function q(t){return z0[Et(t.locale)]}var O0="contextrocket.agent.response.v2",$0=/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,179}$/,q0=new Set(["__proto__","prototype","constructor"]),D=t=>typeof t=="object"&&t!==null&&!Array.isArray(t),Y=t=>typeof t=="string"&&$0.test(t)&&!q0.has(t),De=(t,n,r=!1)=>typeof t=="string"&&t.length<=n&&(r||!!t.trim());function D0(t,n){if(!D(n))return!1;let r=Object.keys(n).sort().join(",");return t==="Evidence"?r==="refs"&&Array.isArray(n.refs)&&n.refs.length>0&&n.refs.length<=20&&n.refs.every(a=>D(a)&&Object.keys(a).every(s=>s==="title"||s==="excerpt")&&De(a.title,160)&&(a.excerpt===void 0||De(a.excerpt,500,!0))):t==="Progress"?r==="completed,stage,total"&&De(n.stage,240)&&(n.completed===null&&n.total===null||Number.isInteger(n.completed)&&Number.isInteger(n.total)&&n.completed>=0&&n.total>0&&n.completed<=n.total):t==="Question"?["id,interactionId,question,questionId","id,inputRef,interactionId,question,questionId"].includes(r)&&Y(n.id)&&Y(n.interactionId)&&Y(n.questionId)&&De(n.question,1e3)&&(n.inputRef===void 0||D(n.inputRef)):t==="ProposalBatch"?r==="views"&&Array.isArray(n.views)&&n.views.length>0&&n.views.length<=10&&n.views.every(a=>D(a)&&Object.keys(a).sort().join(",")==="id,summary,workItemId"&&Y(a.id)&&Y(a.workItemId)&&De(a.summary,280,!0))&&new Set(n.views.map(a=>a.id)).size===n.views.length:t==="Representation"?r==="id,organizationId,representationId"&&Y(n.id)&&Y(n.organizationId)&&Y(n.representationId):!1}function St(t){if(!D(t)||!D(t.metadata)||!Object.prototype.hasOwnProperty.call(t,"data")||Object.prototype.hasOwnProperty.call(t,"kind"))return;let n=["text","url","raw","data"].filter(d=>Object.prototype.hasOwnProperty.call(t,d));if(n.length!==1||n[0]!=="data"||t.metadata["cr.catalog"]!==O0||t.metadata["cr.component"]!=="agent_ui")return;let r=t.data;if(!D(r)||Object.keys(r).sort().join(",")!=="component,spec"||r.component!=="agent_ui")return null;try{if(new TextEncoder().encode(JSON.stringify(r)).length>65536)return null}catch{return null}let a=r.spec;if(!D(a)||Object.keys(a).sort().join(",")!=="elements,root"||a.root!=="response"||!D(a.elements))return null;let s=a.elements,o=Object.keys(s);if(o.length<2||o.length>33||!o.every(Y))return null;let i=s.response;if(!D(i)||Object.keys(i).sort().join(",")!=="children,props,type"||i.type!=="Response"||!D(i.props)||Object.keys(i.props).length!==0||!Array.isArray(i.children))return null;let c=[];for(let d of i.children){if(!Y(d))return null;c.push(d)}if(new Set(c).size!==c.length||c.length!==o.length-1||c.some(d=>!Object.prototype.hasOwnProperty.call(s,d))||o.some(d=>d!=="response"&&!c.includes(d)))return null;for(let d of c){let m=s[d];if(!D(m)||Object.keys(m).sort().join(",")!=="children,props,type"||!Array.isArray(m.children)||m.children.length!==0||typeof m.type!="string"||!D0(m.type,m.props))return null}return a}async function*Qt(t,n){let r=new TextDecoder,a="",s="message",o=[],i=()=>{t.cancel()};n?.addEventListener("abort",i,{once:!0});try{for(;!n?.aborted;){let{done:c,value:d}=await t.read();if(c)break;a+=r.decode(d,{stream:!0});let m=a.split(`
`);a=m.pop()??"";for(let g of m)g.startsWith("event:")?s=g.slice(6).trim():g.startsWith("data:")?o.push(g.slice(5).trim()):g===""&&o.length>0&&(yield{type:s,data:o.join(`
`)},s="message",o.length=0)}}finally{n?.removeEventListener("abort",i);try{await t.cancel()}finally{t.releaseLock()}}}var y="contextrocket",it=120,Xt=400,Yt=100,j0="#FF2B67",je="#0E0F13",Ie="#FFFFFF",U0=2048;function x(t,...n){for(let r of n){let a=t.getAttribute(r)?.trim();if(a)return a}}function ct(t,n){return["true","1","yes"].includes(t.getAttribute(n)?.trim().toLowerCase()??"")}function J(t,n){if(!t)return;let r=t.replace(/[\u0000-\u001f\u007f]/g,"").trim();return r?r.slice(0,n):void 0}function We(t,n){if(!(!t||t.length>U0))try{let r=new URL(t,n);return r.protocol!=="https:"&&r.protocol!=="http:"?void 0:t}catch{return}}function W(t){if(t)return/^(#[0-9a-f]{3,8}|rgb(a)?\([^)]{1,80}\)|hsl(a)?\([^)]{1,80}\))$/i.test(t)?t:void 0}function N0(t){let n=t.trim();if(/^#[0-9a-f]{3}$/i.test(n))return`#${n.slice(1).split("").map(r=>r+r).join("").toUpperCase()}`;if(/^#[0-9a-f]{6}$/i.test(n))return n.toUpperCase()}function Jt(t){let n=[1,3,5].map(r=>{let a=Number.parseInt(t.slice(r,r+2),16)/255;return a<=.04045?a/12.92:((a+.055)/1.055)**2.4});return n[0]*.2126+n[1]*.7152+n[2]*.0722}function Zt(t,n){let r=[Jt(t),Jt(n)].sort((a,s)=>s-a);return(r[0]+.05)/(r[1]+.05)}function _0(t){let n=t?.trim();if(!n||n.toLowerCase()==="pink")return{background:j0,foreground:Ie};if(n.toLowerCase()==="ink")return{background:je,foreground:Ie};let r=N0(n);return r?Zt(r,Ie)>=3?{background:r,foreground:Ie}:Zt(r,je)>=3?{background:r,foreground:je}:{background:je,foreground:Ie}:{background:je,foreground:Ie}}function ye(t){let n=x(t,`data-${y}-api-key`),r=x(t,`data-${y}-handle`),s=x(t,`data-${y}-subject-kind`)==="person"?"person":"company",o=x(t,`data-${y}-api-base`),c=x(t,`data-${y}-mode`)==="live"?"live":"demo";if(c==="live"&&!o)return null;let d=x(t,`data-${y}-accent`),m=_0(x(t,`data-${y}-launcher-color`)),g=x(t,`data-${y}-greeting`),h=x(t,`data-${y}-title`),k=x(t,`data-${y}-header-logo`),L=x(t,`data-${y}-header-background`),E=x(t,`data-${y}-header-foreground`),v=x(t,`data-${y}-subtitle`),T=x(t,`data-${y}-title-badge`),we=x(t,`data-${y}-launcher-appearance`),V=x(t,`data-${y}-agent-avatar-style`),nt=x(t,`data-${y}-agent-identity`),de=x(t,`data-${y}-agent-header-start`),at=x(t,`data-${y}-agent-header-end`),ne=x(t,`data-${y}-launcher-avatar-background`),Ut=x(t,`data-${y}-agent-avatar`),Nt=x(t,`data-${y}-launcher-avatar`),_t=x(t,`data-${y}-ref`),vt=x(t,`data-${y}-position`),T0=x(t,`data-${y}-locale`),wt=x(t,`data-${y}-powered-by-logo`),A0=ct(t,`data-${y}-consent-gate`),Kt=x(t,`data-${y}-suggestions`),yt;if(Kt)try{let st=JSON.parse(Kt);if(Array.isArray(st)){let qe=st.filter(xt=>typeof xt=="string").map(xt=>xt.trim().slice(0,200)).filter(Boolean).slice(0,5);qe.length&&(yt=qe)}}catch{}let M0={backgroundColor:x(t,`data-${y}-background`),foregroundColor:x(t,`data-${y}-foreground`),surfaceColor:x(t,`data-${y}-surface`),mutedColor:x(t,`data-${y}-muted`),borderColor:x(t,`data-${y}-border`)};return{...o?{apiBaseUrl:o.replace(/\/$/,"")}:{},mode:c,...x(t,`data-${y}-feedback-surface`)==="starter"?{feedbackSurface:"starter"}:{},...n?{apiKey:n}:{},...r?{handle:r}:{},subjectKind:s,...W(d)?{accentColor:W(d)}:{},launcherColor:m.background,launcherForeground:m.foreground,...J(g,Xt)?{greeting:J(g,Xt)}:{},...J(h,it)?{title:J(h,it)}:{},...We(k,t.ownerDocument.baseURI)?{headerLogoUrl:We(k,t.ownerDocument.baseURI)}:{},...W(L)?{headerBackgroundColor:W(L)}:{},...W(E)?{headerForegroundColor:W(E)}:{},...J(v,it)?{subtitle:J(v,it)}:{},...J(T,24)?{titleBadge:J(T,24)}:{},...we==="portrait"?{launcherAppearance:"portrait"}:{},...W(ne)||ne?.toLowerCase()==="transparent"?{launcherAvatarBackground:ne.toLowerCase()==="transparent"?"transparent":W(ne)}:{},...V==="cutout"?{agentAvatarStyle:"cutout"}:{},agentIdentity:nt==="probe"?"probe":"contextrocket",...W(de)?{agentHeaderStartColor:W(de)}:{},...W(at)?{agentHeaderEndColor:W(at)}:{},...We(Ut,t.ownerDocument.baseURI)?{agentAvatarUrl:We(Ut,t.ownerDocument.baseURI)}:{},...We(Nt,t.ownerDocument.baseURI)?{launcherAvatarUrl:We(Nt,t.ownerDocument.baseURI)}:{},...J(_t,Yt)?{ref:J(_t,Yt)}:{},...Object.fromEntries(Object.entries(M0).flatMap(([st,qe])=>W(qe)?[[st,W(qe)]]:[])),...wt==="ink"||wt==="white"?{poweredByLogo:wt}:{},...A0?{consentGate:!0}:{},...yt?{suggestions:yt}:{},...vt==="bottom-right"||vt==="bottom-left"?{position:vt}:{},...ct(t,`data-${y}-fullscreen`)?{fullscreen:!0}:{},...ct(t,`data-${y}-fullscreen-on-open`)?{fullscreenOnOpen:!0}:{},...ct(t,`data-${y}-fullscreen-on-load`)?{fullscreenOnLoad:!0}:{},locale:Et(T0,t.ownerDocument.documentElement.lang)}}function le(t){if(!t.apiBaseUrl)return null;let n=t.apiBaseUrl.replace(/\/$/,"");if(!t.handle)return`${n}/a2a`;let r=t.subjectKind??"company";return`${n}/${r}/${encodeURIComponent(t.handle)}/a2a`}function e0(t,n,r){return`${t.replace(/\/$/,"")}/${n}/${encodeURIComponent(r)}/agent-card.json`}function Ue(t){let n="https://contextrocket.com",r=t.ref??t.handle??"widget";return`${n}?ref=${encodeURIComponent(r)}`}function K0(t=fetch){return{request:(n,r)=>t(n,r)}}var Tt=K0();async function n0(t,n,r,a=Tt){if(t.mode!=="live"||!t.apiBaseUrl||!t.apiKey)throw new Error("Website feedback is unavailable");let s=`${t.apiBaseUrl.replace(/\/$/,"")}/a2a/feedback`;if((await a.request(s,{method:"PUT",credentials:"omit",headers:{"content-type":"application/json","x-api-key":t.apiKey},body:JSON.stringify({task_id:n.taskId,guest_session_id:n.guestSessionId,surface:t.feedbackSurface??"widget",feedback:r})})).status!==204)throw new Error("Website feedback was not saved")}var V0=new Set(["submitted","working","input-required","completed","canceled","failed"]),G0="1.0",At="chat-history-org-read-v1";function Q0(t,n){let r=q(t),a={progress:{type:"Progress",props:{stage:r.demoProgress,completed:2,total:4},children:[]},evidence:{type:"Evidence",props:{refs:[{title:r.demoEvidenceTitle,excerpt:r.demoEvidenceExcerpt},{title:r.demoEvidenceTitleTwo,excerpt:r.demoEvidenceExcerptTwo}]},children:[]},question:{type:"Question",props:{id:"demo-question",question:r.demoQuestion,interactionId:"demo-interaction",questionId:"demo-question-1"},children:[]},proposals:{type:"ProposalBatch",props:{views:[{id:"demo-proposal-1",workItemId:"demo-work-1",summary:r.demoProposal},{id:"demo-proposal-2",workItemId:"demo-work-2",summary:r.demoProposalTwo}]},children:[]},representation:{type:"Representation",props:{id:"demo-representation",organizationId:"demo-organization",representationId:"demo-artifact"},children:[]}},o=n?{Evidence:"evidence",Progress:"progress",Question:"question",ProposalBatch:"proposals",Representation:"representation"}[n]:null,i=o?[o]:["progress","evidence","question","proposals","representation"],c=Object.fromEntries(i.map(d=>[d,a[d]]));return c.response={type:"Response",props:{},children:i},{root:"response",elements:c}}function X0(t){if(typeof t!="string"||!t)return null;let n=t.replace(/^TASK_STATE_/,"").toLowerCase().replace(/_/g,"-");return a0(n)?n:null}var Y0=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function Fe(t){return typeof t=="string"&&Y0.test(t)}var xe="Something went wrong. Please try again.",J0="The connection ended before the answer was complete. Please try again.",t0="This content is not available in this chat. Please try again.";function F(t){return typeof t=="object"&&t!==null}function a0(t){return typeof t=="string"&&V0.has(t)}function Z0(t){return!F(t)||!Array.isArray(t.parts)?[]:t.parts.flatMap(n=>!F(n)||typeof n.text!="string"||!n.text?[]:[n.text])}function Mt(t){return F(t)?F(t.metadata)?t.metadata:{}:{}}function er(...t){for(let n of t){let r=Mt(n).source_refs;if(!Array.isArray(r))continue;return r.flatMap(s=>!F(s)||typeof s.sourceRefId!="string"?[]:[{sourceRefId:s.sourceRefId.slice(0,200),...typeof s.title=="string"?{title:s.title.slice(0,160)}:{},...typeof s.excerpt=="string"?{excerpt:s.excerpt.slice(0,600)}:{},...typeof s.url=="string"?{url:s.url.slice(0,2e3)}:{}}]).slice(0,8)}}function tr(...t){for(let n of t){let r=Mt(n).suggestions;if(Array.isArray(r))return r.filter(a=>typeof a=="string").map(a=>a.trim().slice(0,200)).filter(Boolean).slice(0,5)}}function dt(t,n,...r){let a=er(...r),s=tr(...r),o=rr(...r);return{type:"meta",state:t,terminal:n,...a?{sourceRefs:a}:{},...s?{suggestions:s}:{},...o.spec?{responseSpec:o.spec}:{},...o.unavailable?{unavailable:!0}:{}}}function rr(...t){for(let n of t)if(!(!F(n)||!Array.isArray(n.parts)))for(let r of n.parts){let a=St(r);if(a!==void 0)return a?{spec:a}:{unavailable:!0}}return{}}function nr(t){let n=F(t.status)?t.status:void 0,r=X0(n?.state);if(!a0(r))return[];let a=typeof t.taskId=="string"?t.taskId:void 0,s=[t,n,n?.message];if(r==="failed"||r==="canceled")return[dt(r,!0,...s),{type:"error",message:xe,reason:"generic"}];let o=or(...s);if(r==="completed"||r==="input-required"){let i=Mt(t),c=i.sessionId,d=dt(r,!0,...s);return i.disclosureAccepted===!0&&Fe(c)&&(d.guestSessionId=c),[d,...o,{type:"done",taskId:a,...r==="completed"&&a&&d.guestSessionId&&i.feedbackAvailable===!0?{feedbackTarget:{taskId:a,guestSessionId:d.guestSessionId}}:{}}]}return[dt(r,!1,...s),...o]}function ar(t){let n=F(t.artifact)?t.artifact:void 0,r=Z0(n).map(a=>({type:"delta",text:a}));return r.push(dt("working",!1,t,n)),r}function sr(t){if(!F(t)||t.jsonrpc!=="2.0")return[{type:"unsupported",message:t0}];if(t.error!==void 0&&t.error!==null)return[{type:"error",message:xe,reason:"generic"}];let n=t.result;return F(n)?F(n.statusUpdate)?nr(n.statusUpdate):F(n.artifactUpdate)?ar(n.artifactUpdate):[{type:"unsupported",message:t0}]:[]}function or(...t){for(let n of t){if(!F(n))continue;let r=F(n.metadata)?n.metadata:n,a=typeof n.contextId=="string"&&n.contextId||typeof r.thread_id=="string"&&r.thread_id||typeof r.threadId=="string"&&r.threadId||void 0;if(Fe(a))return[{type:"session",threadId:a}]}return[]}function ir(t){try{return sr(JSON.parse(t))}catch{return[{type:"error",message:xe,reason:"generic"}]}}async function*cr(t,n){if(t)for await(let r of Qt(t.getReader(),n))for(let a of ir(r.data))yield a}async function*dr(t,n,r){let a=n.threadId??"demo-thread";yield{type:"meta",state:"working"};for(let s of q(t).demoResponse.split(/(\s+)/)){if(r?.aborted)return;s&&(yield{type:"delta",text:s}),await new Promise(o=>setTimeout(o,s.trim()?18:4))}yield{type:"meta",state:"working",responseSpec:Q0(t,n.demoCard),suggestions:[...q(t).demoSuggestions]},!r?.aborted&&(yield{type:"session",threadId:a},yield{type:"done",taskId:"demo-task"})}var r0=new WeakMap;async function*Ne(t,n,r=Tt,a){if(a?.aborted)return;if(t.mode==="demo"){yield*dr(t,n,a);return}let s=n.messageId??r0.get(n)??crypto.randomUUID();n.messageId==null&&r0.set(n,s);let o={messageId:s,role:"ROLE_USER",parts:[{text:n.message}]};Fe(n.threadId)&&(o.contextId=n.threadId);let i={};n.acknowledgeChat===!0&&(i.cr={chatConsent:{accepted:!0,copyVersion:At}}),t.handle&&(i.handle=t.handle);let c=t.locale?.trim().toLowerCase().split(/[-_]/,1)[0];(c==="en"||c==="es"||c==="de")&&(i.scope={answer_locale:c});let d={jsonrpc:"2.0",id:`embed-chat-${crypto.randomUUID()}`,method:"SendStreamingMessage",params:{message:o,metadata:i,...Fe(n.guestSessionId)?{sessionId:n.guestSessionId}:{}}},m=le(t);if(!m){yield{type:"error",message:xe,reason:"generic"};return}let g={"content-type":"application/json",accept:"text/event-stream","a2a-version":G0};t.locale&&(g["accept-language"]=t.locale),t.apiKey&&(g["x-api-key"]=t.apiKey);let h;try{h=await r.request(m,{method:"POST",headers:g,body:JSON.stringify(d),signal:a})}catch{if(a?.aborted)return;yield{type:"error",message:xe,reason:"generic"};return}if(!h.ok){yield{type:"error",message:xe,reason:"generic"};return}if(!(h.headers.get("content-type")??"").includes("text/event-stream")){yield{type:"error",message:xe,reason:"generic"};return}let L=!1;for await(let E of cr(h.body,a))(E.type==="done"||E.type==="error"||E.type==="unsupported"||E.type==="meta"&&E.terminal)&&(L=!0),yield E;!a?.aborted&&!L&&(yield{type:"error",message:J0,reason:"interrupted"})}async function s0(t,n,r=Tt,a){let s=[];for await(let o of Ne(t,n,r,a))s.push(o);return s}function Pe(t){return{status:"idle",messages:t?[{id:"greeting",role:"assistant",content:t}]:[],errorMessage:null,errorReason:null,threadId:null,transportState:null}}var Rt=0;function o0(t){return Rt+=1,`${t}-${Rt}`}function i0(){Rt=0}function lt(t,n){let r=o0("user"),a=o0("assistant");return{assistantMessageId:a,state:{...t,status:"streaming",errorMessage:null,errorReason:null,messages:[...t.messages,{id:r,role:"user",content:n},{id:a,role:"assistant",content:""}]}}}function ut(t,n,r){switch(n.type){case"delta":return n.text?{...t,messages:t.messages.map(a=>a.id===r&&a.role==="assistant"?{...a,content:a.content+n.text}:a)}:t;case"session":return{...t,threadId:n.threadId};case"error":return{...t,status:"error",errorMessage:n.message,errorReason:n.reason??"generic"};case"unsupported":return{...t,status:"error",errorMessage:n.message,errorReason:"unsupported"};case"done":return{...t,status:"complete",messages:n.feedbackTarget?t.messages.map(a=>a.id===r?{...a,feedbackTarget:n.feedbackTarget}:a):t.messages};case"meta":{let a=n.sourceRefs||n.suggestions||n.responseSpec||n.unavailable?t.messages.map(s=>s.id===r&&s.role==="assistant"?{...s,...n.sourceRefs?{sourceRefs:n.sourceRefs}:{},...n.suggestions?{suggestions:n.suggestions}:{},...n.responseSpec?{responseSpec:n.responseSpec}:{},...n.unavailable?{responseSpec:void 0}:{},...n.unavailable?{responseUnavailable:!0}:{}}:s):t.messages;return{...t,messages:a,transportState:n.state,status:n.terminal&&n.state==="input-required"?"input-required":n.terminal&&n.state==="canceled"?"canceled":t.status}}default:return t}}function _e(t){return t.status!=="streaming"}function pt(t){if(t)try{let n=new URL(t);return n.protocol!=="http:"&&n.protocol!=="https:"?void 0:n.href}catch{return}}function B(t){return t.replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n])}function gt(t,n){let r=n.split(/\r?\n/),a=!1,s=[],o=(i,c)=>{let d=document.createElement("p");c&&(d.className=c),It(d,i),t.appendChild(d)};for(let i of r){if(i.trim().startsWith("```")){if(a){let g=document.createElement("pre"),h=document.createElement("code");h.textContent=s.join(`
`),g.appendChild(h),t.appendChild(g),s=[]}a=!a;continue}if(a){s.push(i);continue}let c=i.match(/^#{1,6}\s+(.+)$/);if(c){let g=document.createElement("p");g.className="cr-markdown-heading";let h=document.createElement("strong");h.textContent=c[1],g.appendChild(h),t.appendChild(g);continue}let d=i.match(/^\s*[-*+]\s+(.+)$/);if(d){let g=document.createElement("ul"),h=document.createElement("li");It(h,d[1]),g.appendChild(h),t.appendChild(g);continue}let m=i.match(/^\s*\d+[.)]\s+(.+)$/);if(m){let g=document.createElement("ol"),h=document.createElement("li");It(h,m[1]),g.appendChild(h),t.appendChild(g);continue}i.trim()&&o(i)}if(a&&s.length>0){let i=document.createElement("pre"),c=document.createElement("code");c.textContent=s.join(`
`),i.appendChild(c),t.appendChild(i)}}function It(t,n){let r=/(\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|__([^_]+)__|`([^`]+)`|\*([^*]+)\*|_([^_]+)_)/g,a=0;for(let s of n.matchAll(r)){let o=s.index??0;if(o>a&&t.appendChild(document.createTextNode(n.slice(a,o))),s[2]&&s[3]){let i=pt(s[3]);if(i){let c=document.createElement("a");c.href=i,c.target="_blank",c.rel="noopener noreferrer",c.textContent=s[2],t.appendChild(c)}else t.appendChild(document.createTextNode(s[2]))}else if(s[4]||s[5]||s[7]||s[8]){let i=document.createElement(s[4]||s[5]?"strong":"em");i.textContent=s[4]||s[5]||s[7]||s[8]||"",t.appendChild(i)}else if(s[6]){let i=document.createElement("code");i.textContent=s[6],t.appendChild(i)}a=o+s[0].length}a<n.length&&t.appendChild(document.createTextNode(n.slice(a)))}function c0(t="#0e0f13"){return`
:host {
  all: initial;
  /* font-sans */
  font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji";
  /* text-base \u2014 let children use the Tailwind type scale */
  font-size: 1rem;
  line-height: 1.5rem;
  color: #111827; /* gray-900 */
  -webkit-font-smoothing: antialiased;

  --cr-accent: ${t};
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

.cr-feedback {
  display: grid;
  gap: var(--tw-space-1);
  margin-top: var(--tw-space-2);
  white-space: normal;
  color: var(--cr-muted);
  font-size: var(--tw-text-xs);
}
.cr-feedback [hidden] { display: none; }
.cr-feedback-group, .cr-feedback-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--tw-space-1);
}
.cr-feedback button {
  appearance: none;
  background: transparent;
  color: inherit;
  border: 0;
  border-radius: var(--tw-radius-md);
  font: inherit;
  padding: .5rem;
  min-height: 44px;
  min-width: 44px;
  cursor: pointer;
}
.cr-feedback button:focus-visible, .cr-feedback textarea:focus-visible {
  outline: 2px solid var(--cr-focus);
  outline-offset: 2px;
}
.cr-feedback button:disabled { opacity: .6; cursor: default; }
.cr-feedback-thumb { width: 44px; display: grid; place-items: center; }
.cr-feedback-thumb svg { width: 18px; height: 18px; }
.cr-feedback-thumb[aria-pressed="true"] { background: var(--cr-secondary); color: var(--cr-text); }
.cr-feedback-thumb[aria-pressed="true"] svg { fill: currentColor; }
.cr-feedback-form { display: grid; gap: var(--tw-space-2); }
.cr-feedback-form label { font-size: var(--tw-text-sm); color: var(--cr-text); }
.cr-feedback textarea {
  display: block;
  margin-top: var(--tw-space-1);
  width: 100%;
  min-height: 4rem;
  resize: vertical;
  padding: var(--tw-space-2);
  background: var(--cr-card);
  color: var(--cr-text);
  border: 1px solid var(--cr-border-strong);
  border-radius: var(--tw-radius-md);
  font: inherit;
}
.cr-feedback button.cr-feedback-send { background: #D1134D; color: #FFFFFF; font-weight: 600; }
.cr-feedback > button { justify-self: end; }
.cr-feedback > [role="status"]:empty { display: none; }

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
`.trim()}function He(){let t=document.createElement("button");return t.type="button",t}function d0(t){let n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("aria-hidden","true"),n.setAttribute("fill","none"),n.setAttribute("stroke","currentColor"),n.setAttribute("stroke-width","1.7"),n.setAttribute("stroke-linejoin","round"),n.setAttribute("stroke-linecap","round");let r=document.createElementNS(n.namespaceURI,"path");return r.setAttribute("d","M7 10v12H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h3l4-9a3 3 0 0 1 3 3v5h5.65a2 2 0 0 1 1.98 2.3l-1.38 9a2 2 0 0 1-1.98 1.7H7"),t==="down"&&r.setAttribute("transform","rotate(180 12 12)"),n.append(r),n}var ue,se,oe,Z,pe,Ke,Ve,I,Le,ge,Be,he,G,j,ee,ie,Q,M,Wt,ht,ae,mt=class{constructor(n,r){this.copy=n;this.write=r;f(this,M);Gt(this,"element",document.createElement("div"));f(this,ue,document.createElement("div"));f(this,se,He());f(this,oe,He());f(this,Z,He());f(this,pe,document.createElement("form"));f(this,Ke,document.createElement("label"));f(this,Ve,document.createTextNode(""));f(this,I,document.createElement("textarea"));f(this,Le,He());f(this,ge,He());f(this,Be,document.createElement("span"));f(this,he,He());f(this,G,null);f(this,j,!1);f(this,ee,!1);f(this,ie,!1);f(this,Q,null);this.element.className="cr-feedback",e(this,ue).className="cr-feedback-group",e(this,ue).setAttribute("role","group"),e(this,se).className=e(this,oe).className="cr-feedback-thumb",e(this,se).append(d0("up")),e(this,oe).append(d0("down")),e(this,se).addEventListener("click",()=>void p(this,M,Wt).call(this,"up")),e(this,oe).addEventListener("click",()=>void p(this,M,Wt).call(this,"down")),e(this,Z).addEventListener("click",()=>{e(this,I).value=e(this,G)?.comment??"",l(this,ie,!1),l(this,Q,null),l(this,ee,!0),p(this,M,ae).call(this),e(this,I).focus()}),e(this,ue).append(e(this,Z),e(this,se),e(this,oe)),e(this,pe).className="cr-feedback-form",e(this,I).rows=2,e(this,I).maxLength=2e3,e(this,Ke).append(e(this,Ve),e(this,I)),e(this,I).addEventListener("input",()=>{l(this,Q,null),l(this,ie,!1),p(this,M,ae).call(this)}),e(this,Le).addEventListener("click",()=>{l(this,Q,null),e(this,I).value=e(this,G)?.comment??"",l(this,ee,!1),p(this,M,ae).call(this),e(this,Z).focus()}),e(this,ge).type="submit",e(this,ge).className="cr-feedback-send",e(this,pe).addEventListener("submit",s=>{s.preventDefault();let o=e(this,I).value.trim();o&&p(this,M,ht).call(this,{rating:"down",comment:o},()=>{l(this,ee,!1)})});let a=document.createElement("div");a.className="cr-feedback-actions",a.append(e(this,Le),e(this,ge)),e(this,pe).append(e(this,Ke),a),e(this,Be).setAttribute("role","status"),e(this,he).addEventListener("click",()=>{var s;return void((s=e(this,Q))==null?void 0:s.call(this))}),this.element.append(e(this,ue),e(this,pe),e(this,Be),e(this,he)),p(this,M,ae).call(this)}setCopy(n){this.copy!==n&&(this.copy=n,p(this,M,ae).call(this))}};ue=new WeakMap,se=new WeakMap,oe=new WeakMap,Z=new WeakMap,pe=new WeakMap,Ke=new WeakMap,Ve=new WeakMap,I=new WeakMap,Le=new WeakMap,ge=new WeakMap,Be=new WeakMap,he=new WeakMap,G=new WeakMap,j=new WeakMap,ee=new WeakMap,ie=new WeakMap,Q=new WeakMap,M=new WeakSet,Wt=async function(n){let r=e(this,G)?.rating===n?null:{rating:n,comment:null};await p(this,M,ht).call(this,r,()=>{e(this,I).value="",l(this,ee,r?.rating==="down")})},ht=async function(n,r){if(!e(this,j)){l(this,j,!0),l(this,Q,null),l(this,ie,!1),p(this,M,ae).call(this);try{await this.write(n),l(this,G,n),l(this,ie,!0)}catch{l(this,Q,()=>p(this,M,ht).call(this,n,r))}finally{l(this,j,!1),p(this,M,ae).call(this)}e(this,ie)&&(r(),p(this,M,ae).call(this),e(this,ee)?e(this,I).focus():e(this,G)?.comment?e(this,Z).focus():(n?.rating==="down"?e(this,oe):e(this,se)).focus())}},ae=function(){let n=this.copy.answerFeedback;e(this,ue).setAttribute("aria-label",n.group);for(let[r,a,s]of[[e(this,se),"up",n.helpful],[e(this,oe),"down",n.notHelpful]])r.setAttribute("aria-label",s),r.title=s,r.setAttribute("aria-pressed",String(e(this,G)?.rating===a)),r.disabled=e(this,j);e(this,Z).hidden=e(this,G)?.rating!=="down"||e(this,ee),e(this,Z).textContent=e(this,G)?.comment?n.editDetails:n.addDetails,e(this,Z).disabled=e(this,j),e(this,pe).hidden=!e(this,ee),e(this,Ve).textContent=n.question,e(this,I).placeholder=n.placeholder,e(this,I).disabled=e(this,j),e(this,Le).textContent=n.skip,e(this,Le).disabled=e(this,j),e(this,ge).textContent=n.send,e(this,ge).disabled=e(this,j)||!e(this,I).value.trim(),e(this,Be).textContent=e(this,Q)?n.failed:e(this,ie)?n.saved:"",e(this,he).hidden=!e(this,Q),e(this,he).textContent=this.copy.retry,e(this,he).disabled=e(this,j)};function lr(t){return t.some(n=>n==="fixed"||n==="sticky")}function l0(t,n,r){if(lr(r))return!0;let a=t.toLowerCase();return a==="input"||a==="select"||a==="textarea"||n&&a==="button"}function u0(t,n,r=12){if(t.bottom<=t.top||t.right<=t.left)return 0;let a=t.bottom-t.top,s=t.top;for(let o=0;o<=n.length;o+=1){let i=n.filter(d=>d.bottom>d.top&&d.right>t.left&&d.left<t.right&&d.bottom>s&&d.top<s+a);if(!i.length)break;let c=Math.min(...i.map(d=>d.top-a-r));if(c>=s)break;s=c}return Math.ceil(t.top-s)}var p0=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3630 3475">
<path fill="currentColor" fill-rule="evenodd" d="M674 1643c6,-8 11,-16 16,-23l1 -1c8,-11 17,-22 25,-34 32,-42 65,-83 99,-121 34,-39 68,-76 103,-111l0 0c112,-112 232,-209 359,-292 130,-85 267,-155 407,-209 142,-55 288,-93 434,-115 147,-22 294,-27 437,-14l154 13c10,1 17,8 18,18l13 154c12,144 7,291 -14,437 -22,146 -60,291 -115,434 -54,140 -124,277 -209,407 -83,127 -180,247 -292,359 -35,35 -72,70 -111,104 -39,34 -80,67 -122,99 -12,9 -24,18 -35,26 -8,6 -16,11 -23,17 20,57 38,114 52,172 16,63 28,126 38,190 1,8 -2,15 -8,19l-404 301c-9,6 -21,5 -27,-4 -3,-3 -4,-7 -4,-11 -1,-105 -13,-211 -38,-315 -25,-103 -61,-205 -109,-303l-90 -183c-5,-9 -1,-20 8,-25l0 0 197 -110c33,-19 66,-39 99,-60 33,-22 65,-44 95,-67 29,-22 59,-46 88,-72 29,-25 58,-53 88,-83 85,-85 159,-177 222,-272 65,-99 117,-201 158,-306 31,-81 56,-164 73,-247 16,-77 25,-154 29,-230 -76,3 -153,13 -230,29 -83,17 -166,41 -247,73 -105,40 -208,93 -306,158 -96,63 -187,137 -272,222l-1 1c-29,29 -56,57 -81,87 -26,30 -50,59 -72,88 -24,31 -46,63 -67,95 -21,32 -41,65 -60,98l-111 197c-5,9 -17,13 -26,8l-182 -91c-96,-48 -196,-84 -297,-109 -103,-25 -206,-39 -309,-41 -11,0 -19,-9 -19,-20 0,-4 1,-8 4,-11l300 -403c4,-6 12,-9 18,-8l0 0c62,9 124,22 185,38 56,15 112,32 167,52zm800 349c99,-220 99,-158 0,-379 220,99 158,99 379,0 -99,220 -99,158 0,379 -220,-99 -158,-99 -379,0zm1252 -1238l0 0m-1824 1810l0 0c52,52 78,121 78,189l0 0c0,69 -26,137 -79,190 -54,54 -154,109 -262,155 -129,55 -271,97 -360,110 -11,1 -20,-6 -22,-17 0,-2 0,-4 0,-6 13,-89 55,-231 109,-360 46,-108 101,-208 155,-262l1 -1c52,-52 121,-78 189,-78l0 0c69,0 137,26 190,79l0 0zm-644 622c1,-8 8,-15 17,-16m249 -607c8,-7 19,-6 26,1"/><path fill="currentColor" d="M3416 641c69,180 34,145 214,214 -180,69 -145,34 -214,214 -69,-180 -34,-145 -214,-214 180,-69 145,-34 214,-214z"/><path fill="currentColor" d="M3079 0c93,243 45,196 288,288 -243,93 -196,45 -288,288 -93,-243 -45,-196 -288,-288 243,-93 196,-45 288,-288z"/>
</svg>
`;var g0=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9193 1236">
<path fill="#14151A" fill-rule="evenodd" d="M 240.0,584.0 C 242.0,581.0 244.0,578.0 246.0,576.0 L 246.0,576.0 C 249.0,572.0 252.0,568.0 255.0,564.0 C 266.0,549.0 278.0,535.0 290.0,521.0 C 302.0,507.0 314.0,494.0 327.0,482.0 L 327.0,482.0 C 367.0,442.0 410.0,408.0 455.0,378.0 C 501.0,348.0 550.0,323.0 600.0,304.0 C 651.0,284.0 702.0,271.0 754.0,263.0 C 806.0,255.0 858.0,254.0 909.0,258.0 L 964.0,263.0 C 967.0,263.0 970.0,266.0 970.0,269.0 L 975.0,324.0 C 979.0,375.0 978.0,427.0 970.0,479.0 C 962.0,531.0 949.0,583.0 929.0,633.0 C 910.0,683.0 885.0,731.0 855.0,778.0 C 826.0,823.0 791.0,866.0 751.0,906.0 C 739.0,918.0 725.0,931.0 711.0,943.0 C 697.0,955.0 683.0,967.0 668.0,978.0 C 664.0,981.0 660.0,984.0 655.0,987.0 C 652.0,989.0 649.0,991.0 647.0,993.0 C 654.0,1013.0 660.0,1033.0 666.0,1054.0 C 672.0,1076.0 676.0,1099.0 679.0,1122.0 C 679.0,1125.0 678.0,1127.0 676.0,1129.0 L 532.0,1236.0 C 529.0,1238.0 525.0,1238.0 522.0,1235.0 C 521.0,1234.0 521.0,1232.0 521.0,1231.0 C 521.0,1194.0 516.0,1156.0 507.0,1119.0 C 498.0,1082.0 485.0,1046.0 468.0,1011.0 L 436.0,946.0 C 434.0,943.0 436.0,939.0 439.0,937.0 L 439.0,937.0 L 509.0,898.0 C 521.0,891.0 533.0,884.0 544.0,877.0 C 556.0,869.0 567.0,861.0 578.0,853.0 C 588.0,845.0 599.0,837.0 609.0,827.0 C 619.0,818.0 630.0,808.0 640.0,798.0 C 670.0,768.0 697.0,735.0 719.0,701.0 C 742.0,666.0 761.0,629.0 775.0,592.0 C 786.0,563.0 795.0,534.0 801.0,504.0 C 807.0,477.0 810.0,449.0 811.0,422.0 C 784.0,423.0 756.0,427.0 729.0,432.0 C 699.0,438.0 670.0,447.0 641.0,458.0 C 604.0,472.0 567.0,491.0 532.0,514.0 C 498.0,536.0 465.0,563.0 435.0,593.0 L 435.0,593.0 C 425.0,603.0 415.0,613.0 406.0,624.0 C 397.0,635.0 388.0,645.0 380.0,655.0 C 372.0,666.0 364.0,677.0 356.0,689.0 C 349.0,700.0 341.0,712.0 335.0,724.0 L 296.0,794.0 C 294.0,797.0 290.0,799.0 287.0,797.0 L 222.0,765.0 C 188.0,748.0 152.0,735.0 116.0,726.0 C 80.0,717.0 43.0,712.0 6.0,711.0 C 2.0,711.0 -1.0,708.0 -1.0,704.0 C -1.0,702.0 0.0,701.0 0.0,700.0 L 107.0,557.0 C 109.0,555.0 111.0,554.0 114.0,554.0 L 114.0,554.0 C 136.0,557.0 158.0,562.0 180.0,568.0 C 200.0,573.0 220.0,579.0 239.0,586.0 L 240.0,584.0 M 525.0,708.0 C 560.0,630.0 560.0,652.0 525.0,573.0 C 603.0,608.0 581.0,608.0 660.0,573.0 C 625.0,651.0 625.0,629.0 660.0,708.0 C 582.0,673.0 604.0,673.0 525.0,708.0 M 970.0,268.0 L 970.0,268.0 M 322.0,912.0 L 322.0,912.0 C 341.0,931.0 350.0,955.0 350.0,979.0 L 350.0,979.0 C 350.0,1003.0 341.0,1028.0 322.0,1046.0 C 303.0,1065.0 267.0,1085.0 229.0,1101.0 C 183.0,1120.0 133.0,1135.0 101.0,1140.0 C 97.0,1141.0 94.0,1138.0 93.0,1134.0 C 93.0,1133.0 93.0,1133.0 93.0,1132.0 C 98.0,1100.0 112.0,1050.0 132.0,1004.0 C 148.0,966.0 168.0,930.0 187.0,911.0 L 187.0,911.0 C 206.0,893.0 230.0,883.0 254.0,883.0 L 254.0,883.0 C 278.0,883.0 303.0,892.0 321.0,911.0 L 321.0,911.0 L 322.0,912.0 M 93.0,1133.0 C 93.0,1130.0 96.0,1128.0 99.0,1127.0 M 188.0,911.0 C 191.0,909.0 195.0,909.0 197.0,911.0"/>
<path fill="#FF2B67" d="M 1095.0,0.0 C 1128.0,86.0 1111.0,70.0 1198.0,103.0 C 1112.0,136.0 1128.0,119.0 1095.0,206.0 C 1062.0,120.0 1079.0,136.0 992.0,103.0 C 1078.0,70.0 1062.0,87.0 1095.0,0.0"/>
<path fill="#FF2B67" d="M 1215.0,228.0 C 1239.0,292.0 1227.0,280.0 1291.0,304.0 C 1227.0,328.0 1239.0,316.0 1215.0,380.0 C 1191.0,316.0 1203.0,328.0 1139.0,304.0 C 1203.0,280.0 1191.0,292.0 1215.0,228.0"/>
<path fill="#14151A" fill-rule="evenodd" d="M 1705.0,1134.0 C 1641.0,1134.0 1582.0,1118.0 1529.0,1087.0 C 1476.0,1056.0 1434.0,1014.0 1404.0,961.0 C 1374.0,908.0 1358.0,850.0 1358.0,787.0 C 1358.0,724.0 1373.0,666.0 1404.0,613.0 C 1435.0,560.0 1476.0,518.0 1529.0,488.0 C 1582.0,457.0 1641.0,442.0 1705.0,442.0 C 1744.0,442.0 1782.0,448.0 1818.0,460.0 C 1854.0,472.0 1886.0,489.0 1916.0,511.0 C 1921.0,515.0 1924.0,520.0 1924.0,525.0 C 1924.0,529.0 1922.0,533.0 1919.0,537.0 L 1842.0,638.0 C 1838.0,643.0 1833.0,646.0 1828.0,646.0 C 1824.0,646.0 1820.0,645.0 1816.0,642.0 C 1800.0,631.0 1782.0,622.0 1763.0,616.0 C 1744.0,610.0 1725.0,606.0 1706.0,606.0 C 1675.0,606.0 1647.0,614.0 1620.0,630.0 C 1593.0,646.0 1572.0,668.0 1556.0,696.0 C 1540.0,724.0 1532.0,755.0 1532.0,788.0 C 1532.0,822.0 1540.0,852.0 1556.0,880.0 C 1572.0,908.0 1593.0,930.0 1620.0,946.0 C 1647.0,962.0 1675.0,970.0 1706.0,970.0 C 1728.0,970.0 1747.0,967.0 1764.0,962.0 C 1781.0,957.0 1798.0,947.0 1817.0,933.0 C 1821.0,930.0 1826.0,929.0 1830.0,929.0 C 1835.0,929.0 1840.0,932.0 1844.0,937.0 L 1919.0,1038.0 C 1923.0,1043.0 1924.0,1048.0 1924.0,1051.0 C 1924.0,1055.0 1922.0,1060.0 1917.0,1063.0 C 1888.0,1086.0 1855.0,1103.0 1819.0,1115.0 C 1783.0,1127.0 1745.0,1133.0 1706.0,1133.0 L 1705.0,1134.0 M 2306.0,1136.0 C 2250.0,1136.0 2199.0,1123.0 2153.0,1096.0 C 2107.0,1069.0 2070.0,1033.0 2043.0,988.0 C 2016.0,943.0 2003.0,893.0 2003.0,839.0 C 2003.0,784.0 2017.0,734.0 2044.0,688.0 C 2071.0,642.0 2108.0,606.0 2155.0,579.0 C 2202.0,552.0 2253.0,539.0 2309.0,539.0 C 2365.0,539.0 2416.0,552.0 2463.0,579.0 C 2510.0,606.0 2547.0,642.0 2574.0,688.0 C 2601.0,734.0 2615.0,784.0 2615.0,839.0 C 2615.0,893.0 2601.0,943.0 2574.0,988.0 C 2547.0,1034.0 2509.0,1070.0 2462.0,1096.0 C 2415.0,1122.0 2364.0,1136.0 2308.0,1136.0 L 2306.0,1136.0 M 2308.0,982.0 C 2334.0,982.0 2358.0,976.0 2380.0,963.0 C 2402.0,950.0 2419.0,933.0 2432.0,911.0 C 2445.0,889.0 2451.0,865.0 2451.0,838.0 C 2451.0,811.0 2445.0,786.0 2432.0,764.0 C 2419.0,742.0 2402.0,724.0 2380.0,712.0 C 2358.0,699.0 2334.0,693.0 2308.0,693.0 C 2281.0,693.0 2257.0,699.0 2235.0,712.0 C 2213.0,725.0 2196.0,742.0 2183.0,764.0 C 2170.0,786.0 2164.0,811.0 2164.0,838.0 C 2164.0,865.0 2170.0,889.0 2183.0,911.0 C 2196.0,933.0 2213.0,950.0 2235.0,963.0 C 2257.0,976.0 2281.0,982.0 2308.0,982.0 M 3087.0,538.0 C 3133.0,538.0 3174.0,549.0 3209.0,570.0 C 3244.0,591.0 3271.0,621.0 3291.0,660.0 C 3310.0,699.0 3320.0,744.0 3320.0,794.0 L 3320.0,1103.0 C 3320.0,1116.0 3314.0,1122.0 3301.0,1122.0 L 3178.0,1122.0 C 3165.0,1122.0 3159.0,1116.0 3159.0,1103.0 L 3159.0,813.0 C 3159.0,774.0 3149.0,744.0 3130.0,721.0 C 3111.0,698.0 3085.0,687.0 3051.0,687.0 C 3027.0,687.0 3005.0,693.0 2985.0,704.0 C 2965.0,715.0 2948.0,730.0 2936.0,749.0 C 2924.0,768.0 2918.0,787.0 2918.0,807.0 L 2918.0,1105.0 C 2918.0,1118.0 2912.0,1124.0 2899.0,1124.0 L 2776.0,1124.0 C 2763.0,1124.0 2757.0,1118.0 2757.0,1105.0 L 2757.0,569.0 C 2757.0,556.0 2763.0,550.0 2776.0,550.0 L 2870.0,550.0 C 2880.0,550.0 2888.0,555.0 2892.0,565.0 L 2912.0,614.0 C 2934.0,593.0 2961.0,575.0 2994.0,562.0 C 3027.0,548.0 3058.0,541.0 3087.0,541.0 L 3087.0,538.0 M 3653.0,1103.0 C 3653.0,1116.0 3647.0,1122.0 3634.0,1122.0 L 3511.0,1122.0 C 3498.0,1122.0 3492.0,1116.0 3492.0,1103.0 L 3492.0,697.0 L 3444.0,697.0 C 3431.0,697.0 3425.0,691.0 3425.0,678.0 L 3425.0,566.0 C 3425.0,553.0 3431.0,547.0 3444.0,547.0 L 3490.0,547.0 L 3490.0,444.0 C 3490.0,432.0 3496.0,425.0 3507.0,423.0 L 3632.0,399.0 C 3633.0,399.0 3635.0,399.0 3637.0,399.0 C 3642.0,399.0 3646.0,401.0 3649.0,404.0 C 3652.0,407.0 3653.0,411.0 3653.0,417.0 L 3653.0,549.0 L 3742.0,549.0 C 3755.0,549.0 3761.0,555.0 3761.0,568.0 L 3761.0,680.0 C 3761.0,693.0 3755.0,699.0 3742.0,699.0 L 3652.0,699.0 L 3652.0,1105.0 L 3653.0,1103.0 M 4136.0,1136.0 C 4079.0,1136.0 4027.0,1122.0 3982.0,1096.0 C 3937.0,1069.0 3901.0,1033.0 3875.0,987.0 C 3850.0,941.0 3837.0,892.0 3837.0,838.0 C 3837.0,784.0 3849.0,734.0 3873.0,688.0 C 3897.0,642.0 3931.0,606.0 3974.0,579.0 C 4017.0,552.0 4067.0,538.0 4122.0,538.0 C 4182.0,538.0 4233.0,551.0 4277.0,577.0 C 4321.0,603.0 4354.0,638.0 4377.0,683.0 C 4400.0,728.0 4411.0,780.0 4411.0,837.0 C 4411.0,850.0 4410.0,862.0 4409.0,874.0 C 4408.0,886.0 4401.0,892.0 4389.0,892.0 L 4002.0,892.0 C 4012.0,924.0 4030.0,948.0 4056.0,966.0 C 4081.0,984.0 4110.0,993.0 4142.0,993.0 C 4163.0,993.0 4181.0,990.0 4198.0,984.0 C 4215.0,978.0 4231.0,970.0 4247.0,959.0 C 4251.0,956.0 4255.0,954.0 4259.0,954.0 C 4264.0,954.0 4269.0,957.0 4273.0,963.0 L 4331.0,1046.0 C 4334.0,1050.0 4335.0,1054.0 4335.0,1058.0 C 4335.0,1063.0 4332.0,1068.0 4327.0,1072.0 C 4301.0,1093.0 4271.0,1108.0 4239.0,1120.0 C 4206.0,1131.0 4172.0,1137.0 4135.0,1137.0 L 4136.0,1136.0 M 4252.0,773.0 C 4243.0,742.0 4228.0,718.0 4206.0,701.0 C 4185.0,684.0 4158.0,676.0 4127.0,676.0 C 4097.0,676.0 4070.0,685.0 4048.0,702.0 C 4026.0,719.0 4010.0,743.0 4001.0,774.0 L 4252.0,774.0 L 4252.0,773.0 M 4694.0,1109.0 C 4689.0,1118.0 4681.0,1122.0 4671.0,1122.0 L 4521.0,1122.0 C 4516.0,1122.0 4512.0,1121.0 4509.0,1119.0 C 4506.0,1117.0 4504.0,1114.0 4504.0,1110.0 C 4504.0,1107.0 4505.0,1103.0 4508.0,1099.0 L 4694.0,829.0 L 4520.0,571.0 C 4517.0,566.0 4516.0,563.0 4516.0,560.0 C 4516.0,557.0 4517.0,554.0 4520.0,552.0 C 4523.0,550.0 4527.0,549.0 4532.0,549.0 L 4684.0,549.0 C 4694.0,549.0 4702.0,553.0 4707.0,562.0 L 4792.0,715.0 L 4877.0,562.0 C 4880.0,557.0 4882.0,554.0 4886.0,552.0 C 4890.0,550.0 4894.0,549.0 4899.0,549.0 L 5052.0,549.0 C 5057.0,549.0 5061.0,550.0 5064.0,552.0 C 5067.0,554.0 5068.0,557.0 5068.0,560.0 C 5068.0,564.0 5067.0,568.0 5064.0,571.0 L 4895.0,829.0 L 5076.0,1100.0 C 5079.0,1104.0 5080.0,1108.0 5080.0,1111.0 C 5080.0,1115.0 5079.0,1117.0 5076.0,1120.0 C 5073.0,1122.0 5069.0,1123.0 5064.0,1123.0 L 4913.0,1123.0 C 4903.0,1123.0 4895.0,1119.0 4890.0,1110.0 L 4791.0,942.0 L 4693.0,1110.0 L 4694.0,1109.0 M 5377.0,1103.0 C 5377.0,1116.0 5371.0,1122.0 5358.0,1122.0 L 5235.0,1122.0 C 5222.0,1122.0 5216.0,1116.0 5216.0,1103.0 L 5216.0,697.0 L 5168.0,697.0 C 5155.0,697.0 5149.0,691.0 5149.0,678.0 L 5149.0,566.0 C 5149.0,553.0 5155.0,547.0 5168.0,547.0 L 5214.0,547.0 L 5214.0,444.0 C 5214.0,432.0 5220.0,425.0 5231.0,423.0 L 5356.0,399.0 C 5357.0,399.0 5359.0,399.0 5361.0,399.0 C 5366.0,399.0 5370.0,401.0 5373.0,404.0 C 5376.0,407.0 5377.0,411.0 5377.0,417.0 L 5377.0,549.0 L 5466.0,549.0 C 5479.0,549.0 5485.0,555.0 5485.0,568.0 L 5485.0,680.0 C 5485.0,693.0 5479.0,699.0 5466.0,699.0 L 5376.0,699.0 L 5376.0,1105.0 L 5377.0,1103.0 M 5618.0,1122.0 C 5605.0,1122.0 5599.0,1116.0 5599.0,1103.0 L 5599.0,474.0 C 5599.0,461.0 5605.0,455.0 5618.0,455.0 L 5887.0,455.0 C 5933.0,455.0 5973.0,465.0 6009.0,484.0 C 6044.0,503.0 6072.0,530.0 6092.0,564.0 C 6112.0,598.0 6122.0,638.0 6122.0,682.0 C 6122.0,724.0 6113.0,761.0 6096.0,791.0 C 6079.0,821.0 6054.0,846.0 6023.0,865.0 L 6141.0,1100.0 C 6143.0,1104.0 6144.0,1107.0 6144.0,1110.0 C 6144.0,1114.0 6143.0,1117.0 6140.0,1119.0 C 6137.0,1121.0 6133.0,1122.0 6128.0,1122.0 L 5976.0,1122.0 C 5966.0,1122.0 5958.0,1117.0 5954.0,1108.0 L 5861.0,909.0 C 5856.0,909.0 5850.0,909.0 5841.0,909.0 L 5772.0,909.0 L 5772.0,1103.0 C 5772.0,1116.0 5766.0,1122.0 5753.0,1122.0 L 5620.0,1122.0 L 5618.0,1122.0 M 5871.0,765.0 C 5886.0,765.0 5899.0,761.0 5910.0,754.0 C 5922.0,746.0 5931.0,736.0 5938.0,724.0 C 5945.0,711.0 5948.0,698.0 5948.0,684.0 C 5948.0,659.0 5941.0,640.0 5926.0,626.0 C 5911.0,613.0 5894.0,606.0 5872.0,606.0 L 5769.0,606.0 L 5769.0,766.0 L 5871.0,766.0 L 5871.0,765.0 M 6530.0,1137.0 C 6474.0,1137.0 6423.0,1124.0 6377.0,1097.0 C 6331.0,1070.0 6294.0,1034.0 6267.0,989.0 C 6240.0,944.0 6227.0,894.0 6227.0,840.0 C 6227.0,785.0 6241.0,735.0 6268.0,689.0 C 6295.0,643.0 6332.0,607.0 6379.0,580.0 C 6426.0,553.0 6477.0,540.0 6533.0,540.0 C 6589.0,540.0 6640.0,553.0 6687.0,580.0 C 6734.0,607.0 6771.0,643.0 6798.0,689.0 C 6825.0,735.0 6839.0,785.0 6839.0,840.0 C 6839.0,894.0 6825.0,944.0 6798.0,989.0 C 6771.0,1035.0 6733.0,1071.0 6686.0,1097.0 C 6639.0,1123.0 6588.0,1137.0 6532.0,1137.0 L 6530.0,1137.0 M 6532.0,983.0 C 6558.0,983.0 6582.0,977.0 6604.0,964.0 C 6626.0,951.0 6643.0,934.0 6656.0,912.0 C 6669.0,890.0 6675.0,866.0 6675.0,839.0 C 6675.0,812.0 6669.0,787.0 6656.0,765.0 C 6643.0,743.0 6626.0,725.0 6604.0,713.0 C 6582.0,700.0 6558.0,694.0 6532.0,694.0 C 6505.0,694.0 6481.0,700.0 6459.0,713.0 C 6437.0,726.0 6420.0,743.0 6407.0,765.0 C 6394.0,787.0 6388.0,812.0 6388.0,839.0 C 6388.0,866.0 6394.0,890.0 6407.0,912.0 C 6420.0,934.0 6437.0,951.0 6459.0,964.0 C 6481.0,977.0 6505.0,983.0 6532.0,983.0 M 7238.0,1137.0 C 7182.0,1137.0 7131.0,1124.0 7086.0,1097.0 C 7041.0,1070.0 7006.0,1034.0 6980.0,989.0 C 6955.0,943.0 6942.0,894.0 6942.0,840.0 C 6942.0,785.0 6955.0,735.0 6980.0,689.0 C 7005.0,643.0 7040.0,607.0 7086.0,580.0 C 7131.0,553.0 7182.0,540.0 7239.0,540.0 C 7276.0,540.0 7311.0,546.0 7344.0,557.0 C 7377.0,568.0 7406.0,584.0 7432.0,604.0 C 7437.0,609.0 7440.0,613.0 7440.0,618.0 C 7440.0,622.0 7439.0,626.0 7436.0,630.0 L 7376.0,716.0 C 7372.0,722.0 7367.0,725.0 7362.0,725.0 C 7359.0,725.0 7355.0,724.0 7350.0,720.0 C 7334.0,709.0 7318.0,701.0 7302.0,695.0 C 7286.0,689.0 7267.0,686.0 7247.0,686.0 C 7221.0,686.0 7198.0,693.0 7176.0,706.0 C 7154.0,719.0 7137.0,737.0 7124.0,761.0 C 7111.0,784.0 7105.0,810.0 7105.0,840.0 C 7105.0,868.0 7112.0,894.0 7125.0,917.0 C 7138.0,940.0 7156.0,958.0 7178.0,971.0 C 7200.0,984.0 7224.0,991.0 7249.0,991.0 C 7270.0,991.0 7288.0,988.0 7304.0,983.0 C 7320.0,977.0 7336.0,969.0 7352.0,958.0 C 7357.0,955.0 7361.0,953.0 7364.0,953.0 C 7369.0,953.0 7374.0,956.0 7378.0,962.0 L 7438.0,1048.0 C 7441.0,1052.0 7443.0,1057.0 7443.0,1061.0 C 7443.0,1065.0 7441.0,1069.0 7437.0,1072.0 C 7411.0,1093.0 7381.0,1109.0 7348.0,1120.0 C 7315.0,1131.0 7279.0,1137.0 7240.0,1137.0 L 7238.0,1137.0 M 8135.0,1100.0 C 8137.0,1104.0 8139.0,1108.0 8139.0,1111.0 C 8139.0,1114.0 8138.0,1117.0 8135.0,1119.0 C 8132.0,1121.0 8128.0,1122.0 8123.0,1122.0 L 7976.0,1122.0 C 7966.0,1122.0 7958.0,1118.0 7953.0,1110.0 L 7815.0,899.0 L 7750.0,970.0 L 7750.0,1104.0 C 7750.0,1117.0 7744.0,1123.0 7731.0,1123.0 L 7608.0,1123.0 C 7595.0,1123.0 7589.0,1117.0 7589.0,1104.0 L 7589.0,400.0 C 7589.0,387.0 7595.0,381.0 7608.0,381.0 L 7731.0,381.0 C 7744.0,381.0 7750.0,387.0 7750.0,400.0 L 7750.0,760.0 L 7915.0,560.0 C 7921.0,553.0 7929.0,549.0 7938.0,549.0 L 8105.0,549.0 C 8110.0,549.0 8114.0,550.0 8117.0,552.0 C 8120.0,554.0 8121.0,557.0 8121.0,560.0 C 8121.0,564.0 8119.0,568.0 8115.0,572.0 L 7924.0,780.0 L 8134.0,1100.0 L 8135.0,1100.0 M 8500.0,1137.0 C 8443.0,1137.0 8391.0,1123.0 8346.0,1097.0 C 8301.0,1070.0 8265.0,1034.0 8239.0,988.0 C 8214.0,942.0 8201.0,893.0 8201.0,839.0 C 8201.0,785.0 8213.0,735.0 8237.0,689.0 C 8261.0,643.0 8295.0,607.0 8338.0,580.0 C 8381.0,553.0 8431.0,539.0 8486.0,539.0 C 8546.0,539.0 8597.0,552.0 8641.0,578.0 C 8685.0,604.0 8718.0,639.0 8741.0,684.0 C 8764.0,729.0 8775.0,781.0 8775.0,838.0 C 8775.0,851.0 8774.0,863.0 8773.0,875.0 C 8772.0,887.0 8765.0,893.0 8753.0,893.0 L 8366.0,893.0 C 8376.0,925.0 8394.0,949.0 8420.0,967.0 C 8445.0,985.0 8474.0,994.0 8506.0,994.0 C 8527.0,994.0 8545.0,991.0 8562.0,985.0 C 8579.0,979.0 8595.0,971.0 8611.0,960.0 C 8615.0,957.0 8619.0,955.0 8623.0,955.0 C 8628.0,955.0 8633.0,958.0 8637.0,964.0 L 8695.0,1047.0 C 8698.0,1051.0 8699.0,1055.0 8699.0,1059.0 C 8699.0,1064.0 8696.0,1069.0 8691.0,1073.0 C 8665.0,1094.0 8635.0,1109.0 8603.0,1121.0 C 8570.0,1132.0 8536.0,1138.0 8499.0,1138.0 L 8500.0,1137.0 M 8616.0,774.0 C 8607.0,743.0 8592.0,719.0 8570.0,702.0 C 8549.0,685.0 8522.0,677.0 8491.0,677.0 C 8461.0,677.0 8434.0,686.0 8412.0,703.0 C 8390.0,720.0 8374.0,744.0 8365.0,775.0 L 8616.0,775.0 L 8616.0,774.0 M 9084.0,1103.0 C 9084.0,1116.0 9078.0,1122.0 9065.0,1122.0 L 8942.0,1122.0 C 8929.0,1122.0 8923.0,1116.0 8923.0,1103.0 L 8923.0,697.0 L 8875.0,697.0 C 8862.0,697.0 8856.0,691.0 8856.0,678.0 L 8856.0,566.0 C 8856.0,553.0 8862.0,547.0 8875.0,547.0 L 8921.0,547.0 L 8921.0,444.0 C 8921.0,432.0 8927.0,425.0 8938.0,423.0 L 9063.0,399.0 C 9064.0,399.0 9066.0,399.0 9068.0,399.0 C 9073.0,399.0 9077.0,401.0 9080.0,404.0 C 9083.0,407.0 9084.0,411.0 9084.0,417.0 L 9084.0,549.0 L 9173.0,549.0 C 9186.0,549.0 9192.0,555.0 9192.0,568.0 L 9192.0,680.0 C 9192.0,693.0 9186.0,699.0 9173.0,699.0 L 9083.0,699.0 L 9083.0,1105.0 L 9084.0,1103.0"/>
</svg>
`;var h0=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44288 5953">
<path fill="#FFFFFF" fill-rule="evenodd" d="M 1155.0,2814.0 C 1165.0,2800.0 1174.0,2787.0 1183.0,2775.0 L 1184.0,2773.0 C 1198.0,2754.0 1212.0,2735.0 1227.0,2716.0 C 1282.0,2644.0 1338.0,2574.0 1396.0,2508.0 C 1454.0,2442.0 1512.0,2378.0 1573.0,2318.0 L 1573.0,2318.0 C 1764.0,2127.0 1971.0,1960.0 2188.0,1818.0 C 2411.0,1672.0 2645.0,1553.0 2885.0,1460.0 C 3129.0,1366.0 3378.0,1300.0 3628.0,1263.0 C 3879.0,1226.0 4131.0,1217.0 4377.0,1238.0 L 4640.0,1260.0 C 4656.0,1261.0 4669.0,1275.0 4670.0,1291.0 L 4692.0,1554.0 C 4713.0,1800.0 4704.0,2052.0 4667.0,2303.0 C 4630.0,2553.0 4564.0,2802.0 4470.0,3046.0 C 4377.0,3286.0 4258.0,3520.0 4112.0,3743.0 C 3970.0,3960.0 3803.0,4166.0 3612.0,4358.0 C 3552.0,4418.0 3488.0,4477.0 3421.0,4535.0 C 3354.0,4593.0 3285.0,4650.0 3212.0,4704.0 C 3192.0,4719.0 3172.0,4734.0 3152.0,4749.0 C 3138.0,4759.0 3125.0,4769.0 3112.0,4778.0 C 3147.0,4875.0 3177.0,4973.0 3202.0,5072.0 C 3229.0,5179.0 3251.0,5288.0 3266.0,5398.0 C 3268.0,5411.0 3262.0,5424.0 3251.0,5430.0 L 2558.0,5945.0 C 2543.0,5956.0 2522.0,5953.0 2512.0,5938.0 C 2508.0,5932.0 2505.0,5925.0 2505.0,5918.0 C 2504.0,5738.0 2482.0,5557.0 2439.0,5378.0 C 2397.0,5201.0 2334.0,5027.0 2251.0,4858.0 L 2097.0,4544.0 C 2089.0,4528.0 2095.0,4509.0 2111.0,4500.0 L 2111.0,4500.0 L 2448.0,4311.0 C 2505.0,4279.0 2562.0,4245.0 2618.0,4208.0 C 2674.0,4171.0 2729.0,4133.0 2781.0,4093.0 C 2831.0,4055.0 2881.0,4014.0 2932.0,3969.0 C 2981.0,3926.0 3031.0,3879.0 3083.0,3828.0 C 3229.0,3682.0 3356.0,3525.0 3464.0,3361.0 C 3575.0,3192.0 3665.0,3016.0 3734.0,2836.0 C 3788.0,2697.0 3829.0,2555.0 3859.0,2412.0 C 3886.0,2280.0 3903.0,2149.0 3909.0,2018.0 C 3778.0,2024.0 3646.0,2040.0 3515.0,2067.0 C 3373.0,2096.0 3231.0,2138.0 3091.0,2192.0 C 2911.0,2261.0 2735.0,2352.0 2566.0,2462.0 C 2402.0,2569.0 2246.0,2696.0 2099.0,2843.0 L 2097.0,2845.0 C 2048.0,2894.0 2002.0,2944.0 1958.0,2993.0 C 1913.0,3044.0 1872.0,3095.0 1835.0,3143.0 C 1795.0,3196.0 1756.0,3250.0 1720.0,3305.0 C 1684.0,3360.0 1650.0,3416.0 1617.0,3474.0 L 1427.0,3812.0 C 1418.0,3828.0 1398.0,3834.0 1382.0,3825.0 L 1070.0,3670.0 C 905.0,3588.0 734.0,3525.0 561.0,3482.0 C 385.0,3438.0 207.0,3415.0 31.0,3412.0 C 13.0,3412.0 -2.0,3397.0 -2.0,3378.0 C -2.0,3371.0 0.0,3364.0 4.0,3359.0 L 517.0,2669.0 C 524.0,2659.0 537.0,2654.0 549.0,2656.0 L 549.0,2656.0 C 655.0,2672.0 761.0,2694.0 867.0,2721.0 C 963.0,2746.0 1059.0,2776.0 1153.0,2810.0 L 1155.0,2814.0 M 2526.0,3412.0 C 2695.0,3035.0 2695.0,3141.0 2526.0,2763.0 C 2904.0,2932.0 2797.0,2932.0 3175.0,2763.0 C 3006.0,3140.0 3006.0,3034.0 3175.0,3412.0 C 2797.0,3243.0 2904.0,3243.0 2526.0,3412.0 M 4670.0,1291.0 L 4670.0,1291.0 M 1546.0,4392.0 L 1547.0,4393.0 C 1636.0,4483.0 1681.0,4600.0 1681.0,4718.0 L 1681.0,4718.0 C 1681.0,4836.0 1636.0,4954.0 1546.0,5043.0 C 1453.0,5136.0 1282.0,5230.0 1097.0,5308.0 C 876.0,5402.0 633.0,5474.0 480.0,5496.0 C 462.0,5499.0 445.0,5486.0 443.0,5468.0 C 443.0,5465.0 443.0,5461.0 443.0,5458.0 C 465.0,5305.0 537.0,5063.0 631.0,4842.0 C 710.0,4657.0 804.0,4486.0 897.0,4393.0 L 899.0,4391.0 C 989.0,4302.0 1105.0,4258.0 1222.0,4258.0 L 1222.0,4258.0 C 1340.0,4258.0 1457.0,4303.0 1547.0,4392.0 L 1547.0,4392.0 L 1546.0,4392.0 M 442.0,5457.0 C 444.0,5443.0 455.0,5431.0 470.0,5429.0 M 897.0,4390.0 C 910.0,4379.0 930.0,4379.0 942.0,4392.0"/>
<path fill="#FF2B67" d="M 5274.0,0.0 C 5433.0,416.0 5352.0,335.0 5768.0,494.0 C 5352.0,653.0 5433.0,572.0 5274.0,988.0 C 5115.0,572.0 5196.0,653.0 4780.0,494.0 C 5196.0,335.0 5115.0,416.0 5274.0,0.0"/>
<path fill="#FF2B67" d="M 5851.0,1098.0 C 5969.0,1406.0 5909.0,1346.0 6217.0,1464.0 C 5909.0,1582.0 5969.0,1522.0 5851.0,1830.0 C 5733.0,1522.0 5793.0,1582.0 5485.0,1464.0 C 5793.0,1346.0 5733.0,1406.0 5851.0,1098.0"/>
<path fill="#FFFFFF" fill-rule="evenodd" d="M 8213.0,5464.0 C 7903.0,5464.0 7621.0,5389.0 7366.0,5239.0 C 7110.0,5090.0 6910.0,4888.0 6762.0,4634.0 C 6615.0,4380.0 6542.0,4100.0 6542.0,3795.0 C 6542.0,3490.0 6616.0,3210.0 6762.0,2956.0 C 6909.0,2702.0 7110.0,2500.0 7364.0,2354.0 C 7619.0,2207.0 7901.0,2134.0 8212.0,2134.0 C 8401.0,2134.0 8582.0,2163.0 8755.0,2220.0 C 8928.0,2278.0 9085.0,2360.0 9225.0,2465.0 C 9250.0,2485.0 9264.0,2508.0 9264.0,2534.0 C 9264.0,2554.0 9256.0,2574.0 9241.0,2594.0 L 8871.0,3079.0 C 8850.0,3104.0 8827.0,3118.0 8802.0,3118.0 C 8782.0,3118.0 8762.0,3111.0 8742.0,3097.0 C 8665.0,3043.0 8580.0,3001.0 8488.0,2970.0 C 8397.0,2939.0 8305.0,2923.0 8212.0,2923.0 C 8064.0,2923.0 7926.0,2961.0 7798.0,3038.0 C 7670.0,3115.0 7568.0,3221.0 7490.0,3355.0 C 7413.0,3489.0 7375.0,3637.0 7375.0,3799.0 C 7375.0,3961.0 7414.0,4109.0 7490.0,4243.0 C 7567.0,4377.0 7670.0,4483.0 7799.0,4560.0 C 7927.0,4638.0 8065.0,4677.0 8212.0,4677.0 C 8317.0,4677.0 8410.0,4664.0 8490.0,4637.0 C 8570.0,4611.0 8656.0,4565.0 8747.0,4499.0 C 8768.0,4486.0 8789.0,4478.0 8809.0,4478.0 C 8835.0,4478.0 8858.0,4491.0 8878.0,4517.0 L 9241.0,5004.0 C 9258.0,5028.0 9266.0,5050.0 9266.0,5068.0 C 9266.0,5089.0 9255.0,5109.0 9232.0,5128.0 C 9090.0,5236.0 8932.0,5320.0 8759.0,5378.0 C 8585.0,5437.0 8403.0,5467.0 8213.0,5467.0 L 8213.0,5464.0 M 11109.0,5475.0 C 10841.0,5475.0 10595.0,5410.0 10372.0,5283.0 C 10149.0,5155.0 9971.0,4981.0 9841.0,4761.0 C 9711.0,4542.0 9646.0,4302.0 9646.0,4041.0 C 9646.0,3776.0 9711.0,3533.0 9842.0,3312.0 C 9973.0,3091.0 10151.0,2917.0 10376.0,2788.0 C 10601.0,2659.0 10847.0,2594.0 11116.0,2594.0 C 11385.0,2594.0 11633.0,2659.0 11858.0,2788.0 C 12083.0,2917.0 12261.0,3091.0 12392.0,3312.0 C 12523.0,3533.0 12588.0,3776.0 12588.0,4041.0 C 12588.0,4302.0 12522.0,4542.0 12390.0,4761.0 C 12258.0,4981.0 12079.0,5154.0 11853.0,5283.0 C 11627.0,5411.0 11379.0,5475.0 11109.0,5475.0 M 11118.0,4732.0 C 11245.0,4732.0 11360.0,4702.0 11467.0,4641.0 C 11573.0,4580.0 11657.0,4497.0 11719.0,4391.0 C 11781.0,4285.0 11811.0,4168.0 11811.0,4038.0 C 11811.0,3907.0 11781.0,3788.0 11719.0,3681.0 C 11657.0,3574.0 11573.0,3490.0 11467.0,3429.0 C 11361.0,3368.0 11245.0,3338.0 11118.0,3338.0 C 10990.0,3338.0 10873.0,3368.0 10767.0,3429.0 C 10661.0,3490.0 10577.0,3574.0 10515.0,3681.0 C 10453.0,3787.0 10422.0,3906.0 10422.0,4038.0 C 10422.0,4168.0 10453.0,4285.0 10515.0,4391.0 C 10577.0,4497.0 10660.0,4580.0 10767.0,4641.0 C 10873.0,4702.0 10990.0,4732.0 11118.0,4732.0 M 14870.0,2594.0 C 15094.0,2594.0 15291.0,2645.0 15460.0,2747.0 C 15629.0,2849.0 15761.0,2994.0 15853.0,3181.0 C 15946.0,3367.0 15993.0,3584.0 15993.0,3829.0 L 15993.0,5315.0 C 15993.0,5376.0 15963.0,5406.0 15902.0,5406.0 L 15307.0,5406.0 C 15246.0,5406.0 15216.0,5376.0 15216.0,5315.0 L 15216.0,3916.0 C 15216.0,3730.0 15170.0,3581.0 15078.0,3471.0 C 14986.0,3360.0 14859.0,3305.0 14697.0,3305.0 C 14583.0,3305.0 14476.0,3333.0 14377.0,3386.0 C 14278.0,3440.0 14199.0,3511.0 14141.0,3601.0 C 14082.0,3690.0 14052.0,3784.0 14052.0,3881.0 L 14052.0,5315.0 C 14052.0,5376.0 14022.0,5406.0 13961.0,5406.0 L 13367.0,5406.0 C 13306.0,5406.0 13276.0,5376.0 13276.0,5315.0 L 13276.0,2732.0 C 13276.0,2671.0 13306.0,2641.0 13367.0,2641.0 L 13822.0,2641.0 C 13872.0,2641.0 13907.0,2664.0 13927.0,2712.0 L 14026.0,2947.0 C 14132.0,2845.0 14264.0,2761.0 14421.0,2695.0 C 14578.0,2628.0 14728.0,2595.0 14871.0,2595.0 L 14870.0,2594.0 M 17598.0,5315.0 C 17598.0,5376.0 17568.0,5406.0 17507.0,5406.0 L 16912.0,5406.0 C 16851.0,5406.0 16821.0,5376.0 16821.0,5315.0 L 16821.0,3360.0 L 16592.0,3360.0 C 16531.0,3360.0 16501.0,3330.0 16501.0,3269.0 L 16501.0,2732.0 C 16501.0,2671.0 16531.0,2641.0 16592.0,2641.0 L 16816.0,2641.0 L 16816.0,2143.0 C 16816.0,2086.0 16844.0,2053.0 16899.0,2042.0 L 17500.0,1925.0 C 17506.0,1924.0 17513.0,1923.0 17523.0,1923.0 C 17548.0,1923.0 17566.0,1931.0 17580.0,1946.0 C 17594.0,1962.0 17601.0,1982.0 17601.0,2008.0 L 17601.0,2642.0 L 18030.0,2642.0 C 18091.0,2642.0 18121.0,2672.0 18121.0,2733.0 L 18121.0,3270.0 C 18121.0,3331.0 18091.0,3361.0 18030.0,3361.0 L 17598.0,3361.0 L 17598.0,5316.0 L 17598.0,5315.0 M 19925.0,5475.0 C 19649.0,5475.0 19401.0,5410.0 19182.0,5281.0 C 18963.0,5151.0 18791.0,4977.0 18669.0,4757.0 C 18546.0,4537.0 18485.0,4298.0 18485.0,4039.0 C 18485.0,3777.0 18543.0,3536.0 18659.0,3315.0 C 18776.0,3095.0 18938.0,2920.0 19147.0,2789.0 C 19356.0,2659.0 19593.0,2593.0 19858.0,2593.0 C 20145.0,2593.0 20393.0,2655.0 20604.0,2779.0 C 20814.0,2902.0 20975.0,3073.0 21085.0,3291.0 C 21196.0,3509.0 21251.0,3757.0 21251.0,4034.0 C 21251.0,4095.0 21247.0,4154.0 21242.0,4214.0 C 21236.0,4271.0 21204.0,4299.0 21146.0,4299.0 L 19283.0,4299.0 C 19333.0,4451.0 19420.0,4570.0 19542.0,4655.0 C 19664.0,4740.0 19803.0,4783.0 19958.0,4783.0 C 20057.0,4783.0 20147.0,4769.0 20227.0,4740.0 C 20307.0,4712.0 20385.0,4671.0 20462.0,4617.0 C 20482.0,4602.0 20502.0,4594.0 20522.0,4594.0 C 20546.0,4594.0 20568.0,4607.0 20588.0,4635.0 L 20869.0,5035.0 C 20883.0,5055.0 20890.0,5073.0 20890.0,5092.0 C 20890.0,5118.0 20878.0,5141.0 20853.0,5161.0 C 20727.0,5260.0 20585.0,5337.0 20429.0,5391.0 C 20272.0,5446.0 20105.0,5472.0 19927.0,5472.0 L 19925.0,5475.0 M 20483.0,3728.0 C 20440.0,3577.0 20367.0,3461.0 20263.0,3381.0 C 20159.0,3300.0 20033.0,3260.0 19884.0,3260.0 C 19737.0,3260.0 19610.0,3301.0 19503.0,3383.0 C 19395.0,3465.0 19319.0,3581.0 19276.0,3728.0 L 20483.0,3728.0 M 22611.0,5345.0 C 22587.0,5386.0 22550.0,5407.0 22501.0,5407.0 L 21777.0,5407.0 C 21752.0,5407.0 21733.0,5401.0 21719.0,5391.0 C 21704.0,5380.0 21697.0,5367.0 21697.0,5350.0 C 21697.0,5334.0 21704.0,5315.0 21718.0,5295.0 L 22614.0,3994.0 L 21776.0,2751.0 C 21762.0,2729.0 21755.0,2711.0 21755.0,2696.0 C 21755.0,2680.0 21762.0,2666.0 21776.0,2656.0 C 21791.0,2646.0 21810.0,2641.0 21834.0,2641.0 L 22566.0,2641.0 C 22616.0,2641.0 22653.0,2662.0 22676.0,2705.0 L 23087.0,3444.0 L 23497.0,2705.0 C 23509.0,2682.0 23523.0,2666.0 23540.0,2656.0 C 23557.0,2646.0 23578.0,2641.0 23604.0,2641.0 L 24340.0,2641.0 C 24364.0,2641.0 24383.0,2646.0 24397.0,2656.0 C 24410.0,2666.0 24418.0,2679.0 24418.0,2696.0 C 24418.0,2714.0 24412.0,2733.0 24400.0,2751.0 L 23583.0,3994.0 L 24456.0,5297.0 C 24469.0,5315.0 24474.0,5333.0 24474.0,5350.0 C 24474.0,5367.0 24468.0,5380.0 24453.0,5391.0 C 24439.0,5402.0 24420.0,5407.0 24396.0,5407.0 L 23669.0,5407.0 C 23620.0,5407.0 23583.0,5386.0 23559.0,5345.0 L 23081.0,4534.0 L 22610.0,5345.0 L 22611.0,5345.0 M 25904.0,5315.0 C 25904.0,5376.0 25874.0,5406.0 25813.0,5406.0 L 25218.0,5406.0 C 25157.0,5406.0 25127.0,5376.0 25127.0,5315.0 L 25127.0,3360.0 L 24898.0,3360.0 C 24837.0,3360.0 24807.0,3330.0 24807.0,3269.0 L 24807.0,2732.0 C 24807.0,2671.0 24837.0,2641.0 24898.0,2641.0 L 25122.0,2641.0 L 25122.0,2143.0 C 25122.0,2086.0 25150.0,2053.0 25205.0,2042.0 L 25806.0,1925.0 C 25812.0,1924.0 25819.0,1923.0 25829.0,1923.0 C 25854.0,1923.0 25872.0,1931.0 25886.0,1946.0 C 25900.0,1962.0 25907.0,1982.0 25907.0,2008.0 L 25907.0,2642.0 L 26336.0,2642.0 C 26397.0,2642.0 26427.0,2672.0 26427.0,2733.0 L 26427.0,3270.0 C 26427.0,3331.0 26397.0,3361.0 26336.0,3361.0 L 25904.0,3361.0 L 25904.0,5316.0 L 25904.0,5315.0 M 27067.0,5406.0 C 27006.0,5406.0 26976.0,5376.0 26976.0,5315.0 L 26976.0,2286.0 C 26976.0,2225.0 27006.0,2195.0 27067.0,2195.0 L 28363.0,2195.0 C 28583.0,2195.0 28780.0,2241.0 28951.0,2333.0 C 29122.0,2425.0 29254.0,2554.0 29350.0,2719.0 C 29445.0,2884.0 29493.0,3074.0 29493.0,3287.0 C 29493.0,3491.0 29451.0,3666.0 29368.0,3811.0 C 29284.0,3956.0 29167.0,4075.0 29016.0,4167.0 L 29583.0,5298.0 C 29592.0,5316.0 29596.0,5333.0 29596.0,5346.0 C 29596.0,5364.0 29589.0,5379.0 29575.0,5389.0 C 29560.0,5400.0 29541.0,5405.0 29516.0,5405.0 L 28785.0,5405.0 C 28735.0,5405.0 28699.0,5382.0 28678.0,5336.0 L 28229.0,4378.0 C 28206.0,4379.0 28174.0,4380.0 28131.0,4380.0 L 27799.0,4380.0 L 27799.0,5313.0 C 27799.0,5374.0 27769.0,5404.0 27708.0,5404.0 L 27068.0,5404.0 L 27067.0,5406.0 M 28288.0,3684.0 C 28358.0,3684.0 28421.0,3666.0 28478.0,3629.0 C 28535.0,3592.0 28579.0,3543.0 28611.0,3482.0 C 28643.0,3421.0 28659.0,3357.0 28659.0,3288.0 C 28659.0,3168.0 28624.0,3075.0 28553.0,3010.0 C 28483.0,2946.0 28397.0,2913.0 28295.0,2913.0 L 27799.0,2913.0 L 27799.0,3683.0 L 28288.0,3683.0 L 28288.0,3684.0 M 31464.0,5474.0 C 31196.0,5474.0 30950.0,5409.0 30727.0,5282.0 C 30504.0,5154.0 30326.0,4980.0 30196.0,4760.0 C 30066.0,4541.0 30001.0,4301.0 30001.0,4040.0 C 30001.0,3775.0 30066.0,3532.0 30197.0,3311.0 C 30328.0,3090.0 30506.0,2916.0 30731.0,2787.0 C 30956.0,2658.0 31202.0,2593.0 31471.0,2593.0 C 31740.0,2593.0 31988.0,2658.0 32213.0,2787.0 C 32438.0,2916.0 32616.0,3090.0 32747.0,3311.0 C 32878.0,3532.0 32943.0,3775.0 32943.0,4040.0 C 32943.0,4301.0 32877.0,4541.0 32745.0,4760.0 C 32613.0,4980.0 32434.0,5153.0 32208.0,5282.0 C 31982.0,5410.0 31734.0,5474.0 31464.0,5474.0 M 31473.0,4731.0 C 31600.0,4731.0 31715.0,4701.0 31822.0,4640.0 C 31928.0,4579.0 32012.0,4496.0 32074.0,4390.0 C 32136.0,4284.0 32166.0,4167.0 32166.0,4037.0 C 32166.0,3906.0 32136.0,3787.0 32074.0,3680.0 C 32012.0,3573.0 31928.0,3489.0 31822.0,3428.0 C 31716.0,3367.0 31600.0,3337.0 31473.0,3337.0 C 31345.0,3337.0 31228.0,3367.0 31122.0,3428.0 C 31016.0,3489.0 30932.0,3573.0 30870.0,3680.0 C 30808.0,3786.0 30777.0,3905.0 30777.0,4037.0 C 30777.0,4167.0 30808.0,4284.0 30870.0,4390.0 C 30932.0,4496.0 31015.0,4579.0 31122.0,4640.0 C 31228.0,4701.0 31345.0,4731.0 31473.0,4731.0 M 34873.0,5474.0 C 34602.0,5474.0 34358.0,5409.0 34141.0,5280.0 C 33923.0,5151.0 33753.0,4977.0 33631.0,4758.0 C 33508.0,4538.0 33447.0,4299.0 33447.0,4038.0 C 33447.0,3774.0 33508.0,3533.0 33630.0,3312.0 C 33752.0,3092.0 33921.0,2917.0 34140.0,2787.0 C 34358.0,2658.0 34604.0,2593.0 34879.0,2593.0 C 35059.0,2593.0 35228.0,2620.0 35385.0,2673.0 C 35543.0,2726.0 35684.0,2802.0 35810.0,2899.0 C 35836.0,2921.0 35849.0,2944.0 35849.0,2968.0 C 35849.0,2986.0 35842.0,3006.0 35828.0,3028.0 L 35537.0,3442.0 C 35517.0,3471.0 35494.0,3485.0 35468.0,3485.0 C 35452.0,3485.0 35432.0,3478.0 35408.0,3462.0 C 35331.0,3409.0 35253.0,3368.0 35175.0,3341.0 C 35098.0,3313.0 35008.0,3300.0 34908.0,3300.0 C 34785.0,3300.0 34670.0,3332.0 34565.0,3396.0 C 34460.0,3460.0 34376.0,3548.0 34313.0,3660.0 C 34251.0,3772.0 34220.0,3898.0 34220.0,4038.0 C 34220.0,4175.0 34252.0,4300.0 34315.0,4411.0 C 34378.0,4522.0 34462.0,4609.0 34569.0,4673.0 C 34675.0,4736.0 34789.0,4768.0 34911.0,4768.0 C 35010.0,4768.0 35099.0,4754.0 35177.0,4728.0 C 35256.0,4701.0 35333.0,4661.0 35409.0,4608.0 C 35432.0,4593.0 35452.0,4585.0 35469.0,4585.0 C 35495.0,4585.0 35518.0,4599.0 35538.0,4628.0 L 35829.0,5042.0 C 35844.0,5063.0 35852.0,5084.0 35852.0,5104.0 C 35852.0,5124.0 35843.0,5142.0 35824.0,5159.0 C 35698.0,5260.0 35555.0,5337.0 35395.0,5392.0 C 35235.0,5447.0 35062.0,5474.0 34875.0,5474.0 L 34873.0,5474.0 M 39195.0,5295.0 C 39207.0,5313.0 39213.0,5332.0 39213.0,5350.0 C 39213.0,5366.0 39207.0,5380.0 39192.0,5390.0 C 39179.0,5400.0 39159.0,5405.0 39135.0,5405.0 L 38428.0,5405.0 C 38379.0,5405.0 38342.0,5385.0 38318.0,5345.0 L 37652.0,4328.0 L 37339.0,4668.0 L 37339.0,5313.0 C 37339.0,5374.0 37309.0,5404.0 37248.0,5404.0 L 36654.0,5404.0 C 36593.0,5404.0 36563.0,5374.0 36563.0,5313.0 L 36563.0,1922.0 C 36563.0,1861.0 36593.0,1831.0 36654.0,1831.0 L 37248.0,1831.0 C 37309.0,1831.0 37339.0,1861.0 37339.0,1922.0 L 37339.0,3655.0 L 38135.0,2690.0 C 38164.0,2655.0 38202.0,2638.0 38247.0,2638.0 L 39049.0,2638.0 C 39074.0,2638.0 39093.0,2642.0 39108.0,2651.0 C 39122.0,2660.0 39129.0,2673.0 39129.0,2690.0 C 39129.0,2710.0 39119.0,2730.0 39099.0,2750.0 L 38180.0,3752.0 L 39194.0,5295.0 L 39195.0,5295.0 M 40953.0,5474.0 C 40677.0,5474.0 40429.0,5409.0 40210.0,5280.0 C 39991.0,5150.0 39819.0,4976.0 39697.0,4756.0 C 39574.0,4536.0 39513.0,4297.0 39513.0,4038.0 C 39513.0,3776.0 39571.0,3535.0 39687.0,3314.0 C 39804.0,3094.0 39966.0,2919.0 40175.0,2788.0 C 40384.0,2658.0 40621.0,2592.0 40886.0,2592.0 C 41173.0,2592.0 41421.0,2654.0 41632.0,2778.0 C 41842.0,2901.0 42003.0,3072.0 42113.0,3290.0 C 42224.0,3508.0 42279.0,3756.0 42279.0,4033.0 C 42279.0,4094.0 42275.0,4153.0 42270.0,4213.0 C 42264.0,4270.0 42232.0,4298.0 42174.0,4298.0 L 40311.0,4298.0 C 40361.0,4450.0 40448.0,4569.0 40570.0,4654.0 C 40692.0,4739.0 40831.0,4782.0 40986.0,4782.0 C 41085.0,4782.0 41175.0,4768.0 41255.0,4739.0 C 41335.0,4711.0 41413.0,4670.0 41490.0,4616.0 C 41510.0,4601.0 41530.0,4593.0 41550.0,4593.0 C 41574.0,4593.0 41596.0,4606.0 41616.0,4634.0 L 41897.0,5034.0 C 41911.0,5054.0 41918.0,5072.0 41918.0,5091.0 C 41918.0,5117.0 41906.0,5140.0 41881.0,5160.0 C 41755.0,5259.0 41613.0,5336.0 41457.0,5390.0 C 41300.0,5445.0 41133.0,5471.0 40955.0,5471.0 L 40953.0,5474.0 M 41511.0,3727.0 C 41468.0,3576.0 41395.0,3460.0 41291.0,3380.0 C 41187.0,3299.0 41061.0,3259.0 40912.0,3259.0 C 40765.0,3259.0 40638.0,3300.0 40531.0,3382.0 C 40423.0,3464.0 40347.0,3580.0 40304.0,3727.0 L 41511.0,3727.0 M 43765.0,5314.0 C 43765.0,5375.0 43735.0,5405.0 43674.0,5405.0 L 43079.0,5405.0 C 43018.0,5405.0 42988.0,5375.0 42988.0,5314.0 L 42988.0,3359.0 L 42759.0,3359.0 C 42698.0,3359.0 42668.0,3329.0 42668.0,3268.0 L 42668.0,2731.0 C 42668.0,2670.0 42698.0,2640.0 42759.0,2640.0 L 42983.0,2640.0 L 42983.0,2142.0 C 42983.0,2085.0 43011.0,2052.0 43066.0,2041.0 L 43667.0,1924.0 C 43673.0,1923.0 43680.0,1922.0 43690.0,1922.0 C 43715.0,1922.0 43733.0,1930.0 43747.0,1945.0 C 43761.0,1961.0 43768.0,1981.0 43768.0,2007.0 L 43768.0,2641.0 L 44197.0,2641.0 C 44258.0,2641.0 44288.0,2671.0 44288.0,2732.0 L 44288.0,3269.0 C 44288.0,3330.0 44258.0,3360.0 44197.0,3360.0 L 43765.0,3360.0 L 43765.0,5315.0 L 43765.0,5314.0"/>
</svg>
`;var Ft=(t="#FFFFFF")=>`data:image/svg+xml,${encodeURIComponent(p0.replaceAll("currentColor",t))}`,m0=t=>`data:image/svg+xml,${encodeURIComponent(t)}`,Ht={ink:m0(g0),white:m0(h0)};function f0(t){return t.headerLogoUrl??(t.title?void 0:Ht.ink)}function Pt(t){return t?.mode==="live"&&!!t.handle}var hr=48,mr=new Set(["Evidence","Progress","Question","ProposalBatch","Representation"]);function fr(t){return t!==void 0&&mr.has(t)}var Bt="contextrocket-chat",br="cr_cookie_consent",b0="cr:consent-change",C,w,b,X,Ee,ce,Se,Te,z,N,me,te,fe,O,ze,be,Ae,P,Ce,H,$,A,R,_,Me,K,Je,re,Oe,$e,Re,ve,Ze,u,C0,ft,et,S,v0,w0,zt,Ge,bt,y0,Qe,ke,Ot,$t,qt,Dt,x0,Ct,L0,U,Xe,jt,k0,E0,S0,Ye=class extends HTMLElement{constructor(){super();f(this,u);f(this,C,null);f(this,w,Pe());f(this,b);f(this,X,0);f(this,Ee,null);f(this,ce,"");f(this,Se);f(this,Te);f(this,z,null);f(this,N,[]);f(this,me,"questions");f(this,te,null);f(this,fe,0);f(this,O,!1);f(this,ze,!1);f(this,be,0);f(this,Ae,!1);f(this,P,null);f(this,Ce,new Map);f(this,H);f(this,$);f(this,A);f(this,R);f(this,_);f(this,Me);f(this,K);f(this,Je);f(this,re);f(this,Oe);f(this,$e);f(this,Re);f(this,ve);f(this,Ze);f(this,et,()=>{if(!e(this,C)?.consentGate)return;l(this,Ae,!0);let r=e(this,b).querySelector(".cr-root");r&&(r.hidden=!1,r.style.removeProperty("display"))});f(this,S,()=>{e(this,be)||l(this,be,window.requestAnimationFrame(()=>{l(this,be,0),p(this,u,v0).call(this)}))});l(this,b,this.attachShadow({mode:"open"}))}static get observedAttributes(){return["data-contextrocket-api-key","data-contextrocket-feedback-surface","data-contextrocket-handle","data-contextrocket-subject-kind","data-contextrocket-mode","data-contextrocket-api-base","data-contextrocket-accent","data-contextrocket-launcher-color","data-contextrocket-greeting","data-contextrocket-title","data-contextrocket-header-logo","data-contextrocket-header-background","data-contextrocket-header-foreground","data-contextrocket-subtitle","data-contextrocket-title-badge","data-contextrocket-launcher-appearance","data-contextrocket-launcher-avatar-background","data-contextrocket-agent-avatar-style","data-contextrocket-agent-header-start","data-contextrocket-agent-header-end","data-contextrocket-agent-avatar","data-contextrocket-launcher-avatar","data-contextrocket-ref","data-contextrocket-background","data-contextrocket-foreground","data-contextrocket-surface","data-contextrocket-muted","data-contextrocket-border","data-contextrocket-powered-by-logo","data-contextrocket-suggestions","data-contextrocket-position","data-contextrocket-fullscreen","data-contextrocket-fullscreen-on-open","data-contextrocket-fullscreen-on-load","data-contextrocket-locale"]}connectedCallback(){l(this,C,ye(this)),e(this,C)&&(this.lang=e(this,C).locale,l(this,w,Pe(e(this,C).greeting)),e(this,Ce).clear(),p(this,u,qt).call(this,e(this,C)),p(this,u,w0).call(this),p(this,u,ft).call(this),p(this,u,y0).call(this),p(this,u,U).call(this),e(this,S).call(this),window.addEventListener("scroll",e(this,S),!0),window.addEventListener(b0,e(this,et)),window.addEventListener("resize",e(this,S)),window.visualViewport?.addEventListener("scroll",e(this,S)),window.visualViewport?.addEventListener("resize",e(this,S)),document.addEventListener("input",e(this,S),!0),document.addEventListener("change",e(this,S),!0),document.addEventListener("toggle",e(this,S),!0),p(this,u,ke).call(this,e(this,C).fullscreenOnLoad===!0),p(this,u,Qe).call(this,e(this,C).fullscreenOnLoad===!0),p(this,u,bt).call(this))}disconnectedCallback(){e(this,z)?.abort(),l(this,X,e(this,X)+1),l(this,z,null),window.removeEventListener(b0,e(this,et)),window.removeEventListener("scroll",e(this,S),!0),window.removeEventListener("resize",e(this,S)),window.visualViewport?.removeEventListener("scroll",e(this,S)),window.visualViewport?.removeEventListener("resize",e(this,S)),document.removeEventListener("input",e(this,S),!0),document.removeEventListener("change",e(this,S),!0),document.removeEventListener("toggle",e(this,S),!0),e(this,be)&&window.cancelAnimationFrame(e(this,be))}attributeChangedCallback(){if(!this.isConnected)return;let r=e(this,C),a=ye(this);if(l(this,C,a),!a){e(this,z)?.abort(),l(this,X,e(this,X)+1),l(this,z,null),p(this,u,ft).call(this);return}if(this.lang=a.locale,!e(this,ve))return;let s=r&&le(r),o=le(a);(!r||r.mode!==a.mode||s!==o||r.apiKey!==a.apiKey)&&(e(this,z)?.abort(),l(this,X,e(this,X)+1),l(this,z,null),l(this,ce,""),l(this,Se,void 0),l(this,Te,void 0),l(this,w,Pe(a.greeting)),e(this,Ce).clear(),l(this,N,[]),e(this,_).value="",e(this,K).checked=!1,r&&s===o&&r.apiKey!==a.apiKey?p(this,u,Dt).call(this,a,null):p(this,u,qt).call(this,a));let i=q(a),c=e(this,b).querySelector(".cr-root");c.lang=this.lang;let d=a.title??i.defaultTitle,m=e(this,b).querySelector(".cr-title-text");m&&(m.textContent=d);let g=e(this,b).querySelector(".cr-title");g&&(g.querySelector(".cr-title-brand-logo")?g.setAttribute("aria-label",d):g.removeAttribute("aria-label"));let h=e(this,b).querySelector(".cr-title-subtitle");h&&(h.textContent=a.subtitle??"",h.hidden=!a.subtitle);let k=e(this,b).querySelector(".cr-title-badge");k&&(k.textContent=a.titleBadge??"",k.hidden=!a.titleBadge),e(this,A).setAttribute("aria-label",d),e(this,b).querySelector(".cr-close").setAttribute("aria-label",i.close),e(this,$).hidden=!(a.fullscreen||a.fullscreenOnOpen||a.fullscreenOnLoad),e(this,$).setAttribute("aria-label",e(this,O)?i.collapse:i.expand),!a.fullscreen&&!a.fullscreenOnOpen&&!a.fullscreenOnLoad&&p(this,u,ke).call(this,!1),e(this,H).setAttribute("aria-label",e(this,A).dataset.open==="true"?i.close:i.open),e(this,_).placeholder=i.placeholder,e(this,_).setAttribute("aria-label",i.placeholder),e(this,Re).textContent=i.retry,e(this,Je).textContent=i.chatDisclosure,e(this,ve).setAttribute("aria-label",i.poweredBy),e(this,ve).querySelector(".powered-by-label").textContent=i.poweredByLabel,e(this,Ze).src=Ht[a.poweredByLogo??"ink"],e(this,b).querySelector(".cr-launcher-icon-open").src=Ft(a.launcherForeground);let L=e(this,b).querySelector(".cr-launcher-icon-open"),E=e(this,b).querySelector(".cr-launcher-avatar");L.hidden=!!a.launcherAvatarUrl,E&&(E.hidden=!a.launcherAvatarUrl,a.launcherAvatarUrl&&(E.src=a.launcherAvatarUrl)),c.dataset.launcherAppearance=a.launcherAppearance??"brand",c.dataset.agentAvatarStyle=a.agentAvatarStyle??"circle",r||p(this,u,ft).call(this),p(this,u,U).call(this),e(this,ve).href=Ue(a),this.style.setProperty("--cr-accent",a.accentColor??"#0e0f13"),p(this,u,zt).call(this,a),e(this,b).querySelector(".cr-root")?.setAttribute("data-position",a.position??"bottom-right"),e(this,S).call(this),a.suggestions&&l(this,N,a.suggestions),p(this,u,bt).call(this)}};C=new WeakMap,w=new WeakMap,b=new WeakMap,X=new WeakMap,Ee=new WeakMap,ce=new WeakMap,Se=new WeakMap,Te=new WeakMap,z=new WeakMap,N=new WeakMap,me=new WeakMap,te=new WeakMap,fe=new WeakMap,O=new WeakMap,ze=new WeakMap,be=new WeakMap,Ae=new WeakMap,P=new WeakMap,Ce=new WeakMap,H=new WeakMap,$=new WeakMap,A=new WeakMap,R=new WeakMap,_=new WeakMap,Me=new WeakMap,K=new WeakMap,Je=new WeakMap,re=new WeakMap,Oe=new WeakMap,$e=new WeakMap,Re=new WeakMap,ve=new WeakMap,Ze=new WeakMap,u=new WeakSet,C0=function(){try{let r=JSON.parse(localStorage.getItem(br)||"null");if(!r||typeof r!="object")return!1;let a=r;return a.version===2&&!!a.preferences&&typeof a.preferences=="object"||a.version===1&&typeof a.choice=="string"}catch{return!1}},ft=function(){l(this,Ae,!!(e(this,C)&&(!e(this,C).consentGate||p(this,u,C0).call(this))));let r=e(this,b).querySelector(".cr-root");r&&(r.hidden=!e(this,Ae),r.style.display=e(this,Ae)?"":"none")},et=new WeakMap,S=new WeakMap,v0=function(){let r=e(this,b).querySelector(".cr-root");if(!r||!e(this,H))return;if(e(this,H).hidden){r.style.removeProperty("--cr-fab-lift");return}if(!window.matchMedia("(max-width: 30rem)").matches){r.style.removeProperty("--cr-fab-lift");return}r.style.removeProperty("--cr-fab-lift");let a=e(this,H).getBoundingClientRect(),s=Array.from(document.querySelectorAll('input:not([type="hidden"]), select, textarea, button, a[href], [role="button"], [tabindex="0"]')).flatMap(i=>{let c=window.getComputedStyle(i);if(c.display==="none"||c.visibility==="hidden")return[];let d=i,m=[];for(;d&&d!==document.body;)m.push(window.getComputedStyle(d).position),d=d.parentElement;if(!l0(i.tagName,i.closest("form")!==null,m))return[];let g=i.getBoundingClientRect(),h=i.closest("label"),k=i.parentElement,L=k?.getBoundingClientRect(),E=h?.getBoundingClientRect()??(k&&k!==document.body&&L&&L.height<=g.height+64&&L.width>=g.width?L:g);return E.width>0&&E.height>0?[{top:E.top,right:E.right,bottom:E.bottom,left:E.left}]:[]}),o=u0({top:a.top,right:a.right,bottom:a.bottom,left:a.left},s);o>0?r.style.setProperty("--cr-fab-lift",`${o}px`):r.style.removeProperty("--cr-fab-lift")},w0=function(){let r=e(this,C),a=q(r),s=document.createElement("style");s.textContent=c0(r.accentColor);let o=document.createElement("div");o.className="cr-root",o.lang=this.lang,o.dataset.position=r.position??"bottom-right";let i=f0(r);o.dataset.headerLogo=String(!!i),o.innerHTML=`
      <div class="cr-panel" data-open="false" data-position="${B(r.position??"bottom-right")}" part="panel" role="dialog" aria-modal="true" aria-hidden="true" aria-label="${B(r.title??a.defaultTitle)}" inert>
        <header class="cr-header">
          <h2 class="cr-title"${i?` aria-label="${B(r.title??a.defaultTitle)}"`:""}>${i?`<img class="cr-title-brand-logo" src="${B(i)}" alt="" aria-hidden="true">`:`<span class="cr-title-probe"></span><span class="cr-title-copy"><span class="cr-title-heading"><span class="cr-title-text">${B(r.title??a.defaultTitle)}</span><span class="cr-title-badge"${r.titleBadge?"":" hidden"}>${B(r.titleBadge??"")}</span></span><span class="cr-title-subtitle"${r.subtitle?"":" hidden"}>${B(r.subtitle??"")}</span></span>`}</h2>
          <div class="cr-header-actions">
            <button type="button" class="cr-fullscreen-toggle" aria-label="${a.expand}" aria-pressed="false"${r.fullscreen||r.fullscreenOnOpen||r.fullscreenOnLoad?"":" hidden"}>
              <svg class="cr-fullscreen-expand-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M16 3h3a2 2 0 0 1 2 2v3"/><path d="M21 16v3a2 2 0 0 1-2 2h-3"/><path d="M8 21H5a2 2 0 0 1-2-2v-3"/></svg>
              <svg class="cr-fullscreen-collapse-icon" hidden xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8V5"/><path d="M8 8H5"/><path d="M16 8h3"/><path d="M16 8V5"/><path d="M16 16v3"/><path d="M16 16h3"/><path d="M8 16H5"/><path d="M8 16v3"/></svg>
            </button>
            <button type="button" class="cr-close" aria-label="${a.close}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
          </div>
        </header>
        <div class="cr-messages" part="messages" role="log" aria-live="polite"></div>
        <label class="cr-chat-disclosure" hidden>
          <input type="checkbox" />
          <span>${B(a.chatDisclosure)}</span>
        </label>
        <p class="cr-status" role="status" aria-live="polite" hidden></p>
        <p class="cr-error" role="alert" hidden part="error"></p>
        <button type="button" class="cr-retry" hidden>${a.retry}</button>
        <form class="cr-composer" part="composer">
          <input class="cr-input" type="text" autocomplete="off" placeholder="${a.placeholder}" aria-label="${a.placeholder}" />
          <button class="cr-send" type="submit" data-state="send" aria-label="${a.send}"></button>
        </form>
        <footer class="cr-footer" part="footer">
          <a class="powered-by-badge" href="${B(Ue(r))}" target="_blank" rel="noopener noreferrer" aria-label="${B(a.poweredBy)}">
            <span class="powered-by-label">${B(a.poweredByLabel)}</span>
            <img class="powered-by-logo" src="${Ht[r.poweredByLogo??"ink"]}" alt="ContextRocket" width="149" height="20">
          </a>
        </footer>
      </div>
      <button type="button" class="cr-launcher" aria-label="${a.open}" aria-expanded="false" aria-controls="contextrocket-chat-panel" part="launcher">
        <img class="cr-launcher-icon-open" src="${Ft(r.launcherForeground)}" alt="" width="28" height="28" aria-hidden="true"${r.launcherAvatarUrl?" hidden":""}>
        <img class="cr-launcher-avatar"${r.launcherAvatarUrl?` src="${B(r.launcherAvatarUrl)}"`:""} alt="" width="44" height="44" aria-hidden="true"${r.launcherAvatarUrl?"":" hidden"}>
      </button>
    `,e(this,b).replaceChildren(s,o),l(this,A,e(this,b).querySelector(".cr-panel")),e(this,A).id="contextrocket-chat-panel";let c=e(this,b).querySelector(".cr-title-probe");if(c){let g=p(this,u,Ge).call(this,!1);g.classList.add("cr-title-probe"),c.replaceWith(g)}e(this,b).querySelector(".cr-title-brand-logo")?.addEventListener("error",g=>{let h=g.currentTarget,k=p(this,u,Ge).call(this,!1);k.classList.add("cr-title-probe");let L=document.createElement("span");L.className="cr-title-text",L.textContent=r.title??a.defaultTitle,h.replaceWith(k,L),o.dataset.headerLogo="false"}),o.dataset.launcherAppearance=r.launcherAppearance??"brand",o.dataset.agentAvatarStyle=r.agentAvatarStyle??"circle";let d=e(this,b).querySelector(".cr-title-text");d&&(d.textContent=r.title??a.defaultTitle),l(this,H,e(this,b).querySelector(".cr-launcher"));let m=e(this,b).querySelector(".cr-launcher-avatar");m?.addEventListener("error",()=>{m.getAttribute("src")===e(this,C)?.launcherAvatarUrl&&(m.hidden=!0,e(this,b).querySelector(".cr-launcher-icon-open").hidden=!1)}),l(this,$,e(this,b).querySelector(".cr-fullscreen-toggle")),l(this,R,e(this,b).querySelector(".cr-messages")),l(this,_,e(this,b).querySelector(".cr-input")),l(this,Me,e(this,b).querySelector(".cr-chat-disclosure")),l(this,K,e(this,Me).querySelector("input")),l(this,Je,e(this,Me).querySelector("span")),l(this,re,e(this,b).querySelector(".cr-send")),l(this,Oe,e(this,b).querySelector(".cr-error")),l(this,$e,e(this,b).querySelector(".cr-status")),l(this,Re,e(this,b).querySelector(".cr-retry")),l(this,ve,e(this,b).querySelector(".cr-footer a")),l(this,Ze,e(this,b).querySelector(".powered-by-logo")),p(this,u,zt).call(this,r)},zt=function(r){let a=!r.title&&!r.headerLogoUrl,s=[["--cr-launcher-bg",r.launcherColor??"#FF2B67"],["--cr-launcher-fg",r.launcherForeground??"#FFFFFF"],["--cr-launcher-avatar-bg",r.launcherAvatarBackground],["--cr-agent-header-start",r.agentHeaderStartColor],["--cr-agent-header-end",r.agentHeaderEndColor],["--cr-header-bg",r.headerBackgroundColor??(a?"#FAF9F6":void 0)],["--cr-header-fg",r.headerForegroundColor??(a?"#0E0F13":void 0)],["--cr-theme-background",r.backgroundColor],["--cr-theme-foreground",r.foregroundColor],["--cr-theme-surface",r.surfaceColor],["--cr-theme-muted",r.mutedColor],["--cr-theme-border",r.borderColor]];for(let[i,c]of s)c?this.style.setProperty(i,c):this.style.removeProperty(i);let o=e(this,b).querySelector(".cr-root");o&&(o.dataset.headerLogo=String(!!f0(r)))},Ge=function(r){let a=document.createElement("span");a.className="cr-probe",a.dataset.working=String(r);let s=e(this,C)?.agentIdentity??"contextrocket";if(a.dataset.identity=e(this,C)?.agentAvatarUrl?"custom":s,a.setAttribute("aria-hidden","true"),e(this,C)?.agentAvatarUrl){let o=document.createElement("img");o.className="cr-agent-avatar",o.src=e(this,C).agentAvatarUrl,o.alt="",o.loading="lazy",o.decoding="async",a.appendChild(o)}else if(s==="probe")a.innerHTML='<svg viewBox="0 0 64 64" focusable="false"><path d="M32 6c11 0 18 7.5 18 18v17c0 7-5.5 12-12.5 12h-11C19.5 53 14 48 14 41V24C14 13.5 21 6 32 6z"/><rect x="17" y="21" width="30" height="10" rx="5" class="cr-probe-visor"/><rect x="34.5" y="23" width="4" height="6" rx=".8" class="cr-probe-eye"/><rect x="22" y="54.5" width="6" height="3.5" rx="1.75" class="cr-probe-foot"/><rect x="36" y="54.5" width="6" height="3.5" rx="1.75" class="cr-probe-foot"/></svg>';else{let o=document.createElement("img");o.className="cr-agent-mark",o.src=Ft("#FFFFFF"),o.alt="",o.decoding="async",a.appendChild(o)}return a},bt=async function(){let r=e(this,C);if(!r||r.mode!=="live"||r.suggestions?.length||!r.apiBaseUrl||!r.handle){l(this,fe,e(this,fe)+1),l(this,te,null);let m=e(this,N).length>0;l(this,N,[]),m&&!p(this,u,Xe).call(this)&&p(this,u,U).call(this);return}let a=r.handle,s=r.apiBaseUrl,o=r.subjectKind??"company",i=`${s}
${o}
${a}`;if(e(this,te)===i)return;l(this,te,i);let c=++kt(this,fe)._,d=e(this,N).length>0;l(this,N,[]),d&&!p(this,u,Xe).call(this)&&p(this,u,U).call(this);try{let m=await fetch(e0(s,o,a),{method:"GET",mode:"cors",credentials:"omit",headers:{accept:"application/json"}});if(c!==e(this,fe))return;if(!m.ok){l(this,te,null);return}let g=await m.json();if(c!==e(this,fe))return;if(!g||typeof g!="object"){l(this,te,null);return}let h=g.skills;if(!Array.isArray(h)){l(this,te,null);return}let k=h.flatMap(L=>{if(!L||typeof L!="object")return[];let E=L.examples;return Array.isArray(E)?E:[]}).filter(L=>typeof L=="string").map(L=>L.trim().slice(0,200)).filter(Boolean).slice(0,5);k.length&&!p(this,u,Xe).call(this)&&(l(this,N,k),p(this,u,U).call(this))}catch{c===e(this,fe)&&l(this,te,null)}},y0=function(){e(this,K).addEventListener("change",()=>p(this,u,U).call(this)),e(this,H).addEventListener("click",()=>{let r=e(this,A).dataset.open==="true";r||p(this,u,ke).call(this,e(this,C)?.fullscreenOnOpen===!0),p(this,u,Qe).call(this,!r)}),e(this,b).querySelector(".cr-close")?.addEventListener("click",()=>p(this,u,Qe).call(this,!1)),e(this,$).addEventListener("click",()=>p(this,u,ke).call(this,!e(this,O))),e(this,Re).addEventListener("click",()=>void p(this,u,Ct).call(this,e(this,ce),e(this,Se),e(this,Te))),e(this,R).addEventListener("click",r=>{let a=r.target,s=a.closest("[data-suggestion-tab]");if(s?.dataset.suggestionTab==="questions"||s?.dataset.suggestionTab==="cards"){let i=s.dataset.suggestionTab;l(this,me,i),p(this,u,U).call(this),e(this,R).querySelector(`[data-suggestion-tab="${i}"]`)?.focus({preventScroll:!0});return}let o=a.closest("[data-suggestion]");if(o?.dataset.suggestion){let i=fr(o.dataset.demoCard)?o.dataset.demoCard:void 0;p(this,u,Ct).call(this,o.dataset.suggestion,void 0,i)}}),e(this,b).querySelector(".cr-composer")?.addEventListener("submit",r=>{r.preventDefault(),e(this,w).status==="streaming"?p(this,u,L0).call(this):p(this,u,x0).call(this)}),e(this,b).addEventListener("keydown",r=>{if(!(r instanceof KeyboardEvent)||!e(this,A)||e(this,A).dataset.open!=="true")return;if(r.key==="Escape"){r.preventDefault(),e(this,O)?(p(this,u,ke).call(this,!1),e(this,$).focus()):p(this,u,Qe).call(this,!1);return}if(r.key!=="Tab")return;let a=Array.from(e(this,A).querySelectorAll(["button:not([disabled]):not([hidden])","input:not([disabled]):not([hidden])","a[href]:not([hidden])",'[tabindex]:not([tabindex="-1"]):not([hidden])'].join(", "))).filter(c=>!c.closest("[hidden], [inert]"));if(!a.length)return;let s=a[0],o=a[a.length-1],i=e(this,b).activeElement;!i||!a.includes(i)?(r.preventDefault(),(r.shiftKey?o:s).focus()):r.shiftKey&&i===s?(r.preventDefault(),o.focus()):!r.shiftKey&&i===o&&(r.preventDefault(),s.focus())})},Qe=function(r){if(!e(this,A))return;let a=e(this,A).dataset.open==="true";r||p(this,u,ke).call(this,!1),e(this,A).dataset.open=r?"true":"false",e(this,A).setAttribute("aria-hidden",String(!r));let s=q(e(this,C));if(e(this,H).setAttribute("aria-label",r?s.close:s.open),r){e(this,b).querySelector(".cr-root")?.style.removeProperty("--cr-fab-lift"),p(this,u,bt).call(this),e(this,A).removeAttribute("inert"),e(this,H).setAttribute("aria-expanded","true");let o=e(this,_).disabled?e(this,re):e(this,_);(p(this,u,Ot).call(this)?e(this,K):o).focus()}else e(this,A).setAttribute("inert",""),e(this,H).setAttribute("aria-expanded","false"),e(this,S).call(this),a&&e(this,H).focus()},ke=function(r){if(!e(this,A))return;let a=e(this,C)?.fullscreen||e(this,C)?.fullscreenOnOpen||e(this,C)?.fullscreenOnLoad;l(this,O,!!(r&&a));let s=e(this,b).querySelector(".cr-root");if(s&&(s.dataset.fullscreen=String(e(this,O))),e(this,A).dataset.fullscreen=String(e(this,O)),!e(this,$))return;let o=q(e(this,C));e(this,$).setAttribute("aria-label",e(this,O)?o.collapse:o.expand),e(this,$).setAttribute("aria-pressed",String(e(this,O)));let i=e(this,$).querySelector(".cr-fullscreen-expand-icon"),c=e(this,$).querySelector(".cr-fullscreen-collapse-icon");e(this,O)?(i?.setAttribute("hidden",""),c?.removeAttribute("hidden")):(i?.removeAttribute("hidden"),c?.setAttribute("hidden","")),e(this,H).hidden=e(this,O),e(this,S).call(this)},Ot=function(){return Pt(e(this,C))&&!e(this,P)},$t=function(r){let a=le(r);return Pt(r)&&a?`cr_chat_session:${At}:${a}`:null},qt=function(r){let a=p(this,u,$t).call(this,r);if(l(this,P,null),!!a)try{let s=localStorage.getItem(a);Fe(s)&&l(this,P,s)}catch{}},Dt=function(r,a){a!==e(this,P)&&(e(this,Ce).clear(),l(this,w,{...e(this,w),messages:e(this,w).messages.map(o=>o.feedbackTarget&&o.feedbackTarget.guestSessionId!==a?{...o,feedbackTarget:void 0}:o)})),l(this,P,a);let s=p(this,u,$t).call(this,r);if(s)try{a?localStorage.setItem(s,a):localStorage.removeItem(s)}catch{}},x0=async function(){let r=e(this,_).value.trim();r&&(e(this,_).value="",await p(this,u,Ct).call(this,r))},Ct=async function(r,a,s){let o=e(this,C);if(!o||!r.trim()||!_e(e(this,w)))return;let i=Pt(o),c=i&&!e(this,P);if(c&&!e(this,K).checked){e(this,K).focus();return}l(this,ce,r.trim()),l(this,Se,a??crypto.randomUUID()),l(this,Te,s);let d=lt(e(this,w),e(this,ce));l(this,w,d.state),l(this,Ee,d.assistantMessageId),l(this,ze,!0);let m=++kt(this,X)._,g=new AbortController;l(this,z,g),p(this,u,U).call(this),e(this,re).focus();try{for await(let h of Ne(o,{message:e(this,ce),messageId:e(this,Se),threadId:e(this,w).threadId??void 0,guestSessionId:e(this,P)??void 0,acknowledgeChat:c,demoCard:e(this,Te)},void 0,g.signal)){if(m!==e(this,X))return;if(i&&h.type==="meta"&&h.terminal&&(h.state==="completed"||h.state==="input-required")&&(p(this,u,Dt).call(this,o,h.guestSessionId??null),e(this,K).checked=!1,e(this,P)||l(this,w,{...e(this,w),threadId:null})),!(h.type==="session"&&i&&!e(this,P))&&(l(this,w,ut(e(this,w),h,d.assistantMessageId)),p(this,u,U).call(this),h.type==="error"||h.type==="unsupported"||h.type==="done"))break}}catch{m===e(this,X)&&(l(this,w,{...e(this,w),status:"error",errorMessage:null,errorReason:"generic"}),p(this,u,U).call(this))}finally{m===e(this,X)&&l(this,z,null)}},L0=function(){e(this,z)?.abort(),l(this,X,e(this,X)+1),l(this,z,null),l(this,w,{...e(this,w),status:"canceled",errorMessage:q(e(this,C)).canceled,errorReason:null}),p(this,u,U).call(this)},U=function(){if(!e(this,C))return;let r=q(e(this,C)),a=e(this,R).scrollTop,s=e(this,R).scrollHeight-e(this,R).clientHeight-a,o=e(this,ze)||s<=hr,i=e(this,b).querySelector(".cr-title-probe");i&&(i.dataset.working=String(e(this,w).status==="streaming")),l(this,ze,!1),e(this,R).replaceChildren();let c=p(this,u,Xe).call(this);if(e(this,R).dataset.welcome=String(!c),e(this,w).messages.length===0){let v=document.createElement("div");v.className="cr-empty",v.dataset.suggestionsView=e(this,me);let T=p(this,u,Ge).call(this,!1);T.classList.add("cr-probe-large");let we=document.createElement("h3");we.textContent=r.emptyTitle;let V=document.createElement("p");V.textContent=r.emptyDescription,(e(this,C).agentAvatarUrl||e(this,C).agentIdentity==="probe")&&v.appendChild(T),v.append(we,V,p(this,u,jt).call(this,r)),e(this,R).appendChild(v)}let d=c?void 0:e(this,w).messages.find(v=>v.role==="assistant"&&v.content.trim())?.id;for(let v of e(this,w).messages){if(v.role==="assistant"&&!v.content.trim()&&!v.sourceRefs?.length&&!v.suggestions?.length&&!v.responseSpec&&!v.responseUnavailable&&!(e(this,w).status==="streaming"&&v.id===e(this,Ee)))continue;let T=document.createElement("div");T.className="cr-message",T.dataset.role=v.role;let we=v.role==="assistant"&&v.id===d;if(we&&(T.dataset.welcome="true"),v.role==="assistant"){if(we||T.appendChild(p(this,u,Ge).call(this,e(this,w).status==="streaming"&&v.id===e(this,Ee))),gt(T,v.content),v.responseSpec&&p(this,u,k0).call(this,T,v.responseSpec),v.responseUnavailable){let V=document.createElement("p");V.className="cr-unavailable",V.textContent=r.unavailable,T.appendChild(V)}if(v.sourceRefs?.length&&p(this,u,E0).call(this,T,v.sourceRefs,r),v.suggestions?.length&&e(this,w).status!=="streaming"&&p(this,u,S0).call(this,T,v.suggestions,r),v.feedbackTarget&&v.feedbackTarget.guestSessionId===e(this,P)&&e(this,C).apiKey&&e(this,C).mode==="live"){let V=v.feedbackTarget,nt=e(this,C),de=e(this,Ce).get(v.id);de?de.setCopy(r):(de=new mt(r,async at=>{let ne=e(this,C);if(!ne||ne.apiKey!==nt.apiKey||le(ne)!==le(nt)||e(this,P)!==V.guestSessionId)throw new Error("Website feedback is unavailable");await n0(ne,V,at)}),e(this,Ce).set(v.id,de)),T.append(de.element)}}else T.textContent=v.content;v.role==="assistant"&&e(this,w).status==="streaming"&&v.id===e(this,Ee)&&(T.dataset.streaming="true"),e(this,R).appendChild(T)}c===!1&&e(this,w).messages.length>0&&e(this,R).appendChild(p(this,u,jt).call(this,r)),e(this,R).scrollTop=o?e(this,R).scrollHeight:a;let m=e(this,w).status==="error"?e(this,w).errorReason==="interrupted"?r.interrupted:e(this,w).errorReason==="unsupported"?r.unsupported:r.generic:e(this,w).status==="canceled"?r.canceled:"",g=!!m;e(this,Oe).hidden=!g,e(this,Oe).textContent=m,e(this,Re).hidden=!g||!e(this,ce);let h="";e(this,w).status==="streaming"?h=e(this,w).transportState==="submitted"?r.submitted:r.working:e(this,w).status==="input-required"&&(h=r.inputRequired),e(this,$e).hidden=!h,e(this,$e).textContent=h;let k=e(this,w).status==="streaming",L=p(this,u,Ot).call(this);e(this,Me).hidden=!L,e(this,K).disabled=k;let E=L&&!e(this,K).checked;e(this,R).setAttribute("aria-busy",String(k)),e(this,_).disabled=k||E,e(this,re).disabled=!k&&(E||!_e(e(this,w))),e(this,re).textContent="",e(this,re).dataset.state=k?"stop":"send",e(this,re).setAttribute("aria-label",k?r.stop:r.send)},Xe=function(){return e(this,w).messages.some(r=>r.role==="user")},jt=function(r){let a=document.createElement("div");a.className="cr-opening-suggestions";let s=document.createElement("div");s.className="cr-suggestion-tabs",s.setAttribute("role","group"),s.setAttribute("aria-label",r.suggestionGroup);let o=[{id:"questions",label:r.suggestionPrompts},{id:"cards",label:r.suggestionCards}];for(let g of o){let h=document.createElement("button");h.type="button",h.className="cr-suggestion-tab",h.dataset.suggestionTab=g.id,h.setAttribute("aria-pressed",String(e(this,me)===g.id)),h.textContent=g.label,s.appendChild(h)}let i=e(this,C)?.suggestions,c=i?.length?i:e(this,N).length?e(this,N):r.defaultSuggestions,d=e(this,me)==="questions"?c.map(g=>({label:g})):r.componentSuggestions,m=document.createElement("div");m.className="cr-suggestion-items",m.dataset.view=e(this,me);for(let g of d){let h=document.createElement("button");h.type="button",h.className="cr-suggestion",h.dataset.suggestion=g.label,"component"in g&&g.component&&(h.dataset.demoCard=g.component),h.textContent=g.label,m.appendChild(h)}return a.append(s,m),a},k0=function(r,a){let s=q(e(this,C)),o=document.createElement("section");o.className="cr-agent-response";for(let i of a.elements.response.children){let c=a.elements[i],d=document.createElement("article");if(d.className=`cr-agent-card cr-agent-card-${c.type.toLowerCase()}`,c.type==="Progress"){let m=document.createElement("strong");if(m.textContent=c.props.stage,d.appendChild(m),typeof c.props.total=="number"){let g=document.createElement("span");g.textContent=`${c.props.completed} / ${c.props.total}`,d.appendChild(g)}}else if(c.type==="Evidence"){let m=document.createElement("strong");m.textContent=s.evidence,d.appendChild(m);for(let g of c.props.refs){let h=document.createElement("div");h.className="cr-agent-evidence";let k=document.createElement("strong");if(k.textContent=g.title,h.appendChild(k),g.excerpt){let L=document.createElement("p");L.textContent=g.excerpt,h.appendChild(L)}d.appendChild(h)}}else if(c.type==="Question"){let m=document.createElement("strong");m.textContent=s.question,d.append(m,document.createTextNode(c.props.question))}else if(c.type==="ProposalBatch"){let m=document.createElement("strong");m.textContent=s.proposals,d.appendChild(m);for(let g of c.props.views){let h=document.createElement("p");h.textContent=g.summary,d.appendChild(h)}}else if(c.type==="Representation"){let m=document.createElement("strong");m.textContent=s.representation,d.appendChild(m)}o.appendChild(d)}r.appendChild(o)},E0=function(r,a,s){let o=document.createElement("div");o.className="cr-sources",o.setAttribute("aria-label",s.sources);for(let i of a){let c=pt(i.url),d=c?document.createElement("a"):document.createElement("span");d.className="cr-source",d.textContent=i.title??i.sourceRefId,c&&d instanceof HTMLAnchorElement&&(d.href=c,d.target="_blank",d.rel="noopener noreferrer"),o.appendChild(d)}r.appendChild(o)},S0=function(r,a,s){let o=document.createElement("div");o.className="cr-suggestions",o.setAttribute("aria-label",s.suggestions);let i=document.createElement("span");i.className="cr-suggestions-label",i.setAttribute("aria-hidden","true"),i.textContent=s.suggestions,o.appendChild(i);for(let c of a){let d=document.createElement("button");d.type="button",d.className="cr-suggestion",d.dataset.suggestion=c,d.textContent=c,o.appendChild(d)}r.appendChild(o)};function tt(t=customElements){t.get(Bt)||t.define(Bt,Ye)}function Cr(t=document.currentScript){if(t)return t;let n=document.querySelectorAll('script[src*="embed/widget.js"], script[data-contextrocket-api-key], script[data-contextrocket-handle]');for(let r=n.length-1;r>=0;r-=1){let a=n.item(r);if(a&&ye(a))return a}return null}function rt(t=Cr()){if(!t)return null;if(!ye(t))return console.warn("[ContextRocket] live embed requires data-contextrocket-api-base; omit data-contextrocket-mode for a canned demo"),null;tt();let r=document.createElement(Bt);for(let a of t.attributes)a.name.startsWith("data-")&&r.setAttribute(a.name,a.value);return document.body.appendChild(r),r}tt();typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>rt()):rt());return B0(vr);})();
