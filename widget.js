/*! @license DOMPurify 3.0.6 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.0.6/LICENSE */
!function(e,t){"object"==typeof exports&&"undefined"!=typeof module?module.exports=t():"function"==typeof define&&define.amd?define(t):(e="undefined"!=typeof globalThis?globalThis:e||self).DOMPurify=t()}(this,(function(){"use strict";const{entries:e,setPrototypeOf:t,isFrozen:n,getPrototypeOf:o,getOwnPropertyDescriptor:r}=Object;let{freeze:i,seal:a,create:l}=Object,{apply:c,construct:s}="undefined"!=typeof Reflect&&Reflect;i||(i=function(e){return e}),a||(a=function(e){return e}),c||(c=function(e,t,n){return e.apply(t,n)}),s||(s=function(e,t){return new e(...t)});const u=N(Array.prototype.forEach),m=N(Array.prototype.pop),f=N(Array.prototype.push),p=N(String.prototype.toLowerCase),d=N(String.prototype.toString),h=N(String.prototype.match),g=N(String.prototype.replace),T=N(String.prototype.indexOf),y=N(String.prototype.trim),E=N(RegExp.prototype.test),A=(_=TypeError,function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return s(_,t)});var _;function N(e){return function(t){for(var n=arguments.length,o=new Array(n>1?n-1:0),r=1;r<n;r++)o[r-1]=arguments[r];return c(e,t,o)}}function b(e,o){let r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:p;t&&t(e,null);let i=o.length;for(;i--;){let t=o[i];if("string"==typeof t){const e=r(t);e!==t&&(n(o)||(o[i]=e),t=e)}e[t]=!0}return e}function S(t){const n=l(null);for(const[o,i]of e(t))void 0!==r(t,o)&&(n[o]=i);return n}function R(e,t){for(;null!==e;){const n=r(e,t);if(n){if(n.get)return N(n.get);if("function"==typeof n.value)return N(n.value)}e=o(e)}return function(e){return console.warn("fallback value for",e),null}}const w=i(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","section","select","shadow","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),D=i(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),L=i(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),v=i(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),x=i(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),k=i(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),C=i(["#text"]),O=i(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","face","for","headers","height","hidden","high","href","hreflang","id","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","pattern","placeholder","playsinline","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","xmlns","slot"]),I=i(["accent-height","accumulate","additive","alignment-baseline","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dur","edgemode","elevation","end","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-rendering","textlength","type","u1","u2","unicode","values","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),M=i(["accent","accentunder","align","bevelled","close","columnsalign","columnlines","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lspace","lquote","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),U=i(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),P=a(/\{\{[\w\W]*|[\w\W]*\}\}/gm),F=a(/<%[\w\W]*|[\w\W]*%>/gm),H=a(/\${[\w\W]*}/gm),z=a(/^data-[\-\w.\u00B7-\uFFFF]/),B=a(/^aria-[\-\w]+$/),W=a(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),G=a(/^(?:\w+script|data):/i),Y=a(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),j=a(/^html$/i);var q=Object.freeze({__proto__:null,MUSTACHE_EXPR:P,ERB_EXPR:F,TMPLIT_EXPR:H,DATA_ATTR:z,ARIA_ATTR:B,IS_ALLOWED_URI:W,IS_SCRIPT_OR_DATA:G,ATTR_WHITESPACE:Y,DOCTYPE_NAME:j});const X=function(){return"undefined"==typeof window?null:window},K=function(e,t){if("object"!=typeof e||"function"!=typeof e.createPolicy)return null;let n=null;const o="data-tt-policy-suffix";t&&t.hasAttribute(o)&&(n=t.getAttribute(o));const r="dompurify"+(n?"#"+n:"");try{return e.createPolicy(r,{createHTML:e=>e,createScriptURL:e=>e})}catch(e){return console.warn("TrustedTypes policy "+r+" could not be created."),null}};var V=function t(){let n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:X();const o=e=>t(e);if(o.version="3.0.6",o.removed=[],!n||!n.document||9!==n.document.nodeType)return o.isSupported=!1,o;let{document:r}=n;const a=r,c=a.currentScript,{DocumentFragment:s,HTMLTemplateElement:_,Node:N,Element:P,NodeFilter:F,NamedNodeMap:H=n.NamedNodeMap||n.MozNamedAttrMap,HTMLFormElement:z,DOMParser:B,trustedTypes:G}=n,Y=P.prototype,V=R(Y,"cloneNode"),$=R(Y,"nextSibling"),Z=R(Y,"childNodes"),J=R(Y,"parentNode");if("function"==typeof _){const e=r.createElement("template");e.content&&e.content.ownerDocument&&(r=e.content.ownerDocument)}let Q,ee="";const{implementation:te,createNodeIterator:ne,createDocumentFragment:oe,getElementsByTagName:re}=r,{importNode:ie}=a;let ae={};o.isSupported="function"==typeof e&&"function"==typeof J&&te&&void 0!==te.createHTMLDocument;const{MUSTACHE_EXPR:le,ERB_EXPR:ce,TMPLIT_EXPR:se,DATA_ATTR:ue,ARIA_ATTR:me,IS_SCRIPT_OR_DATA:fe,ATTR_WHITESPACE:pe}=q;let{IS_ALLOWED_URI:de}=q,he=null;const ge=b({},[...w,...D,...L,...x,...C]);let Te=null;const ye=b({},[...O,...I,...M,...U]);let Ee=Object.seal(l(null,{tagNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},allowCustomizedBuiltInElements:{writable:!0,configurable:!1,enumerable:!0,value:!1}})),Ae=null,_e=null,Ne=!0,be=!0,Se=!1,Re=!0,we=!1,De=!1,Le=!1,ve=!1,xe=!1,ke=!1,Ce=!1,Oe=!0,Ie=!1;const Me="user-content-";let Ue=!0,Pe=!1,Fe={},He=null;const ze=b({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","style","svg","template","thead","title","video","xmp"]);let Be=null;const We=b({},["audio","video","img","source","image","track"]);let Ge=null;const Ye=b({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),je="http://www.w3.org/1998/Math/MathML",qe="http://www.w3.org/2000/svg",Xe="http://www.w3.org/1999/xhtml";let Ke=Xe,Ve=!1,$e=null;const Ze=b({},[je,qe,Xe],d);let Je=null;const Qe=["application/xhtml+xml","text/html"],et="text/html";let tt=null,nt=null;const ot=r.createElement("form"),rt=function(e){return e instanceof RegExp||e instanceof Function},it=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!nt||nt!==e){if(e&&"object"==typeof e||(e={}),e=S(e),Je=Je=-1===Qe.indexOf(e.PARSER_MEDIA_TYPE)?et:e.PARSER_MEDIA_TYPE,tt="application/xhtml+xml"===Je?d:p,he="ALLOWED_TAGS"in e?b({},e.ALLOWED_TAGS,tt):ge,Te="ALLOWED_ATTR"in e?b({},e.ALLOWED_ATTR,tt):ye,$e="ALLOWED_NAMESPACES"in e?b({},e.ALLOWED_NAMESPACES,d):Ze,Ge="ADD_URI_SAFE_ATTR"in e?b(S(Ye),e.ADD_URI_SAFE_ATTR,tt):Ye,Be="ADD_DATA_URI_TAGS"in e?b(S(We),e.ADD_DATA_URI_TAGS,tt):We,He="FORBID_CONTENTS"in e?b({},e.FORBID_CONTENTS,tt):ze,Ae="FORBID_TAGS"in e?b({},e.FORBID_TAGS,tt):{},_e="FORBID_ATTR"in e?b({},e.FORBID_ATTR,tt):{},Fe="USE_PROFILES"in e&&e.USE_PROFILES,Ne=!1!==e.ALLOW_ARIA_ATTR,be=!1!==e.ALLOW_DATA_ATTR,Se=e.ALLOW_UNKNOWN_PROTOCOLS||!1,Re=!1!==e.ALLOW_SELF_CLOSE_IN_ATTR,we=e.SAFE_FOR_TEMPLATES||!1,De=e.WHOLE_DOCUMENT||!1,xe=e.RETURN_DOM||!1,ke=e.RETURN_DOM_FRAGMENT||!1,Ce=e.RETURN_TRUSTED_TYPE||!1,ve=e.FORCE_BODY||!1,Oe=!1!==e.SANITIZE_DOM,Ie=e.SANITIZE_NAMED_PROPS||!1,Ue=!1!==e.KEEP_CONTENT,Pe=e.IN_PLACE||!1,de=e.ALLOWED_URI_REGEXP||W,Ke=e.NAMESPACE||Xe,Ee=e.CUSTOM_ELEMENT_HANDLING||{},e.CUSTOM_ELEMENT_HANDLING&&rt(e.CUSTOM_ELEMENT_HANDLING.tagNameCheck)&&(Ee.tagNameCheck=e.CUSTOM_ELEMENT_HANDLING.tagNameCheck),e.CUSTOM_ELEMENT_HANDLING&&rt(e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck)&&(Ee.attributeNameCheck=e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck),e.CUSTOM_ELEMENT_HANDLING&&"boolean"==typeof e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements&&(Ee.allowCustomizedBuiltInElements=e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements),we&&(be=!1),ke&&(xe=!0),Fe&&(he=b({},[...C]),Te=[],!0===Fe.html&&(b(he,w),b(Te,O)),!0===Fe.svg&&(b(he,D),b(Te,I),b(Te,U)),!0===Fe.svgFilters&&(b(he,L),b(Te,I),b(Te,U)),!0===Fe.mathMl&&(b(he,x),b(Te,M),b(Te,U))),e.ADD_TAGS&&(he===ge&&(he=S(he)),b(he,e.ADD_TAGS,tt)),e.ADD_ATTR&&(Te===ye&&(Te=S(Te)),b(Te,e.ADD_ATTR,tt)),e.ADD_URI_SAFE_ATTR&&b(Ge,e.ADD_URI_SAFE_ATTR,tt),e.FORBID_CONTENTS&&(He===ze&&(He=S(He)),b(He,e.FORBID_CONTENTS,tt)),Ue&&(he["#text"]=!0),De&&b(he,["html","head","body"]),he.table&&(b(he,["tbody"]),delete Ae.tbody),e.TRUSTED_TYPES_POLICY){if("function"!=typeof e.TRUSTED_TYPES_POLICY.createHTML)throw A('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if("function"!=typeof e.TRUSTED_TYPES_POLICY.createScriptURL)throw A('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');Q=e.TRUSTED_TYPES_POLICY,ee=Q.createHTML("")}else void 0===Q&&(Q=K(G,c)),null!==Q&&"string"==typeof ee&&(ee=Q.createHTML(""));i&&i(e),nt=e}},at=b({},["mi","mo","mn","ms","mtext"]),lt=b({},["foreignobject","desc","title","annotation-xml"]),ct=b({},["title","style","font","a","script"]),st=b({},D);b(st,L),b(st,v);const ut=b({},x);b(ut,k);const mt=function(e){let t=J(e);t&&t.tagName||(t={namespaceURI:Ke,tagName:"template"});const n=p(e.tagName),o=p(t.tagName);return!!$e[e.namespaceURI]&&(e.namespaceURI===qe?t.namespaceURI===Xe?"svg"===n:t.namespaceURI===je?"svg"===n&&("annotation-xml"===o||at[o]):Boolean(st[n]):e.namespaceURI===je?t.namespaceURI===Xe?"math"===n:t.namespaceURI===qe?"math"===n&&lt[o]:Boolean(ut[n]):e.namespaceURI===Xe?!(t.namespaceURI===qe&&!lt[o])&&(!(t.namespaceURI===je&&!at[o])&&(!ut[n]&&(ct[n]||!st[n]))):!("application/xhtml+xml"!==Je||!$e[e.namespaceURI]))},ft=function(e){f(o.removed,{element:e});try{e.parentNode.removeChild(e)}catch(t){e.remove()}},pt=function(e,t){try{f(o.removed,{attribute:t.getAttributeNode(e),from:t})}catch(e){f(o.removed,{attribute:null,from:t})}if(t.removeAttribute(e),"is"===e&&!Te[e])if(xe||ke)try{ft(t)}catch(e){}else try{t.setAttribute(e,"")}catch(e){}},dt=function(e){let t=null,n=null;if(ve)e="<remove></remove>"+e;else{const t=h(e,/^[\r\n\t ]+/);n=t&&t[0]}"application/xhtml+xml"===Je&&Ke===Xe&&(e='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+e+"</body></html>");const o=Q?Q.createHTML(e):e;if(Ke===Xe)try{t=(new B).parseFromString(o,Je)}catch(e){}if(!t||!t.documentElement){t=te.createDocument(Ke,"template",null);try{t.documentElement.innerHTML=Ve?ee:o}catch(e){}}const i=t.body||t.documentElement;return e&&n&&i.insertBefore(r.createTextNode(n),i.childNodes[0]||null),Ke===Xe?re.call(t,De?"html":"body")[0]:De?t.documentElement:i},ht=function(e){return ne.call(e.ownerDocument||e,e,F.SHOW_ELEMENT|F.SHOW_COMMENT|F.SHOW_TEXT,null)},gt=function(e){return e instanceof z&&("string"!=typeof e.nodeName||"string"!=typeof e.textContent||"function"!=typeof e.removeChild||!(e.attributes instanceof H)||"function"!=typeof e.removeAttribute||"function"!=typeof e.setAttribute||"string"!=typeof e.namespaceURI||"function"!=typeof e.insertBefore||"function"!=typeof e.hasChildNodes)},Tt=function(e){return"function"==typeof N&&e instanceof N},yt=function(e,t,n){ae[e]&&u(ae[e],(e=>{e.call(o,t,n,nt)}))},Et=function(e){let t=null;if(yt("beforeSanitizeElements",e,null),gt(e))return ft(e),!0;const n=tt(e.nodeName);if(yt("uponSanitizeElement",e,{tagName:n,allowedTags:he}),e.hasChildNodes()&&!Tt(e.firstElementChild)&&E(/<[/\w]/g,e.innerHTML)&&E(/<[/\w]/g,e.textContent))return ft(e),!0;if(!he[n]||Ae[n]){if(!Ae[n]&&_t(n)){if(Ee.tagNameCheck instanceof RegExp&&E(Ee.tagNameCheck,n))return!1;if(Ee.tagNameCheck instanceof Function&&Ee.tagNameCheck(n))return!1}if(Ue&&!He[n]){const t=J(e)||e.parentNode,n=Z(e)||e.childNodes;if(n&&t){for(let o=n.length-1;o>=0;--o)t.insertBefore(V(n[o],!0),$(e))}}return ft(e),!0}return e instanceof P&&!mt(e)?(ft(e),!0):"noscript"!==n&&"noembed"!==n&&"noframes"!==n||!E(/<\/no(script|embed|frames)/i,e.innerHTML)?(we&&3===e.nodeType&&(t=e.textContent,u([le,ce,se],(e=>{t=g(t,e," ")})),e.textContent!==t&&(f(o.removed,{element:e.cloneNode()}),e.textContent=t)),yt("afterSanitizeElements",e,null),!1):(ft(e),!0)},At=function(e,t,n){if(Oe&&("id"===t||"name"===t)&&(n in r||n in ot))return!1;if(be&&!_e[t]&&E(ue,t));else if(Ne&&E(me,t));else if(!Te[t]||_e[t]){if(!(_t(e)&&(Ee.tagNameCheck instanceof RegExp&&E(Ee.tagNameCheck,e)||Ee.tagNameCheck instanceof Function&&Ee.tagNameCheck(e))&&(Ee.attributeNameCheck instanceof RegExp&&E(Ee.attributeNameCheck,t)||Ee.attributeNameCheck instanceof Function&&Ee.attributeNameCheck(t))||"is"===t&&Ee.allowCustomizedBuiltInElements&&(Ee.tagNameCheck instanceof RegExp&&E(Ee.tagNameCheck,n)||Ee.tagNameCheck instanceof Function&&Ee.tagNameCheck(n))))return!1}else if(Ge[t]);else if(E(de,g(n,pe,"")));else if("src"!==t&&"xlink:href"!==t&&"href"!==t||"script"===e||0!==T(n,"data:")||!Be[e]){if(Se&&!E(fe,g(n,pe,"")));else if(n)return!1}else;return!0},_t=function(e){return e.indexOf("-")>0},Nt=function(e){yt("beforeSanitizeAttributes",e,null);const{attributes:t}=e;if(!t)return;const n={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:Te};let r=t.length;for(;r--;){const i=t[r],{name:a,namespaceURI:l,value:c}=i,s=tt(a);let f="value"===a?c:y(c);if(n.attrName=s,n.attrValue=f,n.keepAttr=!0,n.forceKeepAttr=void 0,yt("uponSanitizeAttribute",e,n),f=n.attrValue,n.forceKeepAttr)continue;if(pt(a,e),!n.keepAttr)continue;if(!Re&&E(/\/>/i,f)){pt(a,e);continue}we&&u([le,ce,se],(e=>{f=g(f,e," ")}));const p=tt(e.nodeName);if(At(p,s,f)){if(!Ie||"id"!==s&&"name"!==s||(pt(a,e),f=Me+f),Q&&"object"==typeof G&&"function"==typeof G.getAttributeType)if(l);else switch(G.getAttributeType(p,s)){case"TrustedHTML":f=Q.createHTML(f);break;case"TrustedScriptURL":f=Q.createScriptURL(f)}try{l?e.setAttributeNS(l,a,f):e.setAttribute(a,f),m(o.removed)}catch(e){}}}yt("afterSanitizeAttributes",e,null)},bt=function e(t){let n=null;const o=ht(t);for(yt("beforeSanitizeShadowDOM",t,null);n=o.nextNode();)yt("uponSanitizeShadowNode",n,null),Et(n)||(n.content instanceof s&&e(n.content),Nt(n));yt("afterSanitizeShadowDOM",t,null)};return o.sanitize=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=null,r=null,i=null,l=null;if(Ve=!e,Ve&&(e="\x3c!--\x3e"),"string"!=typeof e&&!Tt(e)){if("function"!=typeof e.toString)throw A("toString is not a function");if("string"!=typeof(e=e.toString()))throw A("dirty is not a string, aborting")}if(!o.isSupported)return e;if(Le||it(t),o.removed=[],"string"==typeof e&&(Pe=!1),Pe){if(e.nodeName){const t=tt(e.nodeName);if(!he[t]||Ae[t])throw A("root node is forbidden and cannot be sanitized in-place")}}else if(e instanceof N)n=dt("\x3c!----\x3e"),r=n.ownerDocument.importNode(e,!0),1===r.nodeType&&"BODY"===r.nodeName||"HTML"===r.nodeName?n=r:n.appendChild(r);else{if(!xe&&!we&&!De&&-1===e.indexOf("<"))return Q&&Ce?Q.createHTML(e):e;if(n=dt(e),!n)return xe?null:Ce?ee:""}n&&ve&&ft(n.firstChild);const c=ht(Pe?e:n);for(;i=c.nextNode();)Et(i)||(i.content instanceof s&&bt(i.content),Nt(i));if(Pe)return e;if(xe){if(ke)for(l=oe.call(n.ownerDocument);n.firstChild;)l.appendChild(n.firstChild);else l=n;return(Te.shadowroot||Te.shadowrootmode)&&(l=ie.call(a,l,!0)),l}let m=De?n.outerHTML:n.innerHTML;return De&&he["!doctype"]&&n.ownerDocument&&n.ownerDocument.doctype&&n.ownerDocument.doctype.name&&E(j,n.ownerDocument.doctype.name)&&(m="<!DOCTYPE "+n.ownerDocument.doctype.name+">\n"+m),we&&u([le,ce,se],(e=>{m=g(m,e," ")})),Q&&Ce?Q.createHTML(m):m},o.setConfig=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};it(e),Le=!0},o.clearConfig=function(){nt=null,Le=!1},o.isValidAttribute=function(e,t,n){nt||it({});const o=tt(e),r=tt(t);return At(o,r,n)},o.addHook=function(e,t){"function"==typeof t&&(ae[e]=ae[e]||[],f(ae[e],t))},o.removeHook=function(e){if(ae[e])return m(ae[e])},o.removeHooks=function(e){ae[e]&&(ae[e]=[])},o.removeAllHooks=function(){ae={}},o}();return V}));
//# sourceMappingURL=purify.min.js.map

/**
 * FingerprintJS v4.6.2 - Copyright (c) FingerprintJS, Inc, 2025 (https://fingerprint.com)
 *
 * Licensed under Business Source License 1.1 https://mariadb.com/bsl11/
 * Licensor: FingerprintJS, Inc.
 * Licensed Work: FingerprintJS browser fingerprinting library
 * Additional Use Grant: None
 * Change Date: Four years from first release for the specific version.
 * Change License: MIT, text at https://opensource.org/license/mit/ with the following copyright notice:
 * Copyright 2015-present FingerprintJS, Inc.
 */

var FingerprintJS=function(n){"use strict";var e=function(){return e=Object.assign||function(n){for(var e,t=1,r=arguments.length;t<r;t++)for(var o in e=arguments[t])Object.prototype.hasOwnProperty.call(e,o)&&(n[o]=e[o]);return n},e.apply(this,arguments)};function t(n,e,t,r){return new(t||(t=Promise))((function(o,i){function a(n){try{u(r.next(n))}catch(e){i(e)}}function c(n){try{u(r.throw(n))}catch(e){i(e)}}function u(n){var e;n.done?o(n.value):(e=n.value,e instanceof t?e:new t((function(n){n(e)}))).then(a,c)}u((r=r.apply(n,e||[])).next())}))}function r(n,e){var t,r,o,i,a={label:0,sent:function(){if(1&o[0])throw o[1];return o[1]},trys:[],ops:[]};return i={next:c(0),throw:c(1),return:c(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this}),i;function c(c){return function(u){return function(c){if(t)throw new TypeError("Generator is already executing.");for(;i&&(i=0,c[0]&&(a=0)),a;)try{if(t=1,r&&(o=2&c[0]?r.return:c[0]?r.throw||((o=r.return)&&o.call(r),0):r.next)&&!(o=o.call(r,c[1])).done)return o;switch(r=0,o&&(c=[2&c[0],o.value]),c[0]){case 0:case 1:o=c;break;case 4:return a.label++,{value:c[1],done:!1};case 5:a.label++,r=c[1],c=[0];continue;case 7:c=a.ops.pop(),a.trys.pop();continue;default:if(!(o=a.trys,(o=o.length>0&&o[o.length-1])||6!==c[0]&&2!==c[0])){a=0;continue}if(3===c[0]&&(!o||c[1]>o[0]&&c[1]<o[3])){a.label=c[1];break}if(6===c[0]&&a.label<o[1]){a.label=o[1],o=c;break}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(c);break}o[2]&&a.ops.pop(),a.trys.pop();continue}c=e.call(n,a)}catch(u){c=[6,u],r=0}finally{t=o=0}if(5&c[0])throw c[1];return{value:c[0]?c[1]:void 0,done:!0}}([c,u])}}}function o(n,e,t){if(t||2===arguments.length)for(var r,o=0,i=e.length;o<i;o++)!r&&o in e||(r||(r=Array.prototype.slice.call(e,0,o)),r[o]=e[o]);return n.concat(r||Array.prototype.slice.call(e))}var i="4.6.2";function a(n,e){return new Promise((function(t){return setTimeout(t,n,e)}))}function c(n){return!!n&&"function"==typeof n.then}function u(n,e){try{var t=n();c(t)?t.then((function(n){return e(!0,n)}),(function(n){return e(!1,n)})):e(!0,t)}catch(r){e(!1,r)}}function s(n,e,o){return void 0===o&&(o=16),t(this,void 0,void 0,(function(){var t,i,a,c;return r(this,(function(r){switch(r.label){case 0:t=Array(n.length),i=Date.now(),a=0,r.label=1;case 1:return a<n.length?(t[a]=e(n[a],a),(c=Date.now())>=i+o?(i=c,[4,new Promise((function(n){var e=new MessageChannel;e.port1.onmessage=function(){return n()},e.port2.postMessage(null)}))]):[3,3]):[3,4];case 2:r.sent(),r.label=3;case 3:return++a,[3,1];case 4:return[2,t]}}))}))}function l(n){return n.then(void 0,(function(){})),n}function d(n){return parseInt(n)}function f(n){return parseFloat(n)}function m(n,e){return"number"==typeof n&&isNaN(n)?e:n}function v(n){return n.reduce((function(n,e){return n+(e?1:0)}),0)}function h(n,e){if(void 0===e&&(e=1),Math.abs(e)>=1)return Math.round(n/e)*e;var t=1/e;return Math.round(n*t)/t}function p(n,e){var t=n[0]>>>16,r=65535&n[0],o=n[1]>>>16,i=65535&n[1],a=e[0]>>>16,c=65535&e[0],u=e[1]>>>16,s=0,l=0,d=0,f=0;d+=(f+=i+(65535&e[1]))>>>16,f&=65535,l+=(d+=o+u)>>>16,d&=65535,s+=(l+=r+c)>>>16,l&=65535,s+=t+a,s&=65535,n[0]=s<<16|l,n[1]=d<<16|f}function b(n,e){var t=n[0]>>>16,r=65535&n[0],o=n[1]>>>16,i=65535&n[1],a=e[0]>>>16,c=65535&e[0],u=e[1]>>>16,s=65535&e[1],l=0,d=0,f=0,m=0;f+=(m+=i*s)>>>16,m&=65535,d+=(f+=o*s)>>>16,f&=65535,d+=(f+=i*u)>>>16,f&=65535,l+=(d+=r*s)>>>16,d&=65535,l+=(d+=o*u)>>>16,d&=65535,l+=(d+=i*c)>>>16,d&=65535,l+=t*s+r*u+o*c+i*a,l&=65535,n[0]=l<<16|d,n[1]=f<<16|m}function y(n,e){var t=n[0];32===(e%=64)?(n[0]=n[1],n[1]=t):e<32?(n[0]=t<<e|n[1]>>>32-e,n[1]=n[1]<<e|t>>>32-e):(e-=32,n[0]=n[1]<<e|t>>>32-e,n[1]=t<<e|n[1]>>>32-e)}function g(n,e){0!==(e%=64)&&(e<32?(n[0]=n[1]>>>32-e,n[1]=n[1]<<e):(n[0]=n[1]<<e-32,n[1]=0))}function w(n,e){n[0]^=e[0],n[1]^=e[1]}var L=[4283543511,3981806797],k=[3301882366,444984403];function V(n){var e=[0,n[0]>>>1];w(n,e),b(n,L),e[1]=n[0]>>>1,w(n,e),b(n,k),e[1]=n[0]>>>1,w(n,e)}var S=[2277735313,289559509],W=[1291169091,658871167],x=[0,5],Z=[0,1390208809],M=[0,944331445];function R(n,e){var t=function(n){for(var e=new Uint8Array(n.length),t=0;t<n.length;t++){var r=n.charCodeAt(t);if(r>127)return(new TextEncoder).encode(n);e[t]=r}return e}(n);e=e||0;var r,o=[0,t.length],i=o[1]%16,a=o[1]-i,c=[0,e],u=[0,e],s=[0,0],l=[0,0];for(r=0;r<a;r+=16)s[0]=t[r+4]|t[r+5]<<8|t[r+6]<<16|t[r+7]<<24,s[1]=t[r]|t[r+1]<<8|t[r+2]<<16|t[r+3]<<24,l[0]=t[r+12]|t[r+13]<<8|t[r+14]<<16|t[r+15]<<24,l[1]=t[r+8]|t[r+9]<<8|t[r+10]<<16|t[r+11]<<24,b(s,S),y(s,31),b(s,W),w(c,s),y(c,27),p(c,u),b(c,x),p(c,Z),b(l,W),y(l,33),b(l,S),w(u,l),y(u,31),p(u,c),b(u,x),p(u,M);s[0]=0,s[1]=0,l[0]=0,l[1]=0;var d=[0,0];switch(i){case 15:d[1]=t[r+14],g(d,48),w(l,d);case 14:d[1]=t[r+13],g(d,40),w(l,d);case 13:d[1]=t[r+12],g(d,32),w(l,d);case 12:d[1]=t[r+11],g(d,24),w(l,d);case 11:d[1]=t[r+10],g(d,16),w(l,d);case 10:d[1]=t[r+9],g(d,8),w(l,d);case 9:d[1]=t[r+8],w(l,d),b(l,W),y(l,33),b(l,S),w(u,l);case 8:d[1]=t[r+7],g(d,56),w(s,d);case 7:d[1]=t[r+6],g(d,48),w(s,d);case 6:d[1]=t[r+5],g(d,40),w(s,d);case 5:d[1]=t[r+4],g(d,32),w(s,d);case 4:d[1]=t[r+3],g(d,24),w(s,d);case 3:d[1]=t[r+2],g(d,16),w(s,d);case 2:d[1]=t[r+1],g(d,8),w(s,d);case 1:d[1]=t[r],w(s,d),b(s,S),y(s,31),b(s,W),w(c,s)}return w(c,o),w(u,o),p(c,u),p(u,c),V(c),V(u),p(c,u),p(u,c),("00000000"+(c[0]>>>0).toString(16)).slice(-8)+("00000000"+(c[1]>>>0).toString(16)).slice(-8)+("00000000"+(u[0]>>>0).toString(16)).slice(-8)+("00000000"+(u[1]>>>0).toString(16)).slice(-8)}function F(n){return"function"!=typeof n}function G(n,e,o,i){var a=Object.keys(n).filter((function(n){return!function(n,e){for(var t=0,r=n.length;t<r;++t)if(n[t]===e)return!0;return!1}(o,n)})),c=l(s(a,(function(t){return function(n,e){var t=l(new Promise((function(t){var r=Date.now();u(n.bind(null,e),(function(){for(var n=[],e=0;e<arguments.length;e++)n[e]=arguments[e];var o=Date.now()-r;if(!n[0])return t((function(){return{error:n[1],duration:o}}));var i=n[1];if(F(i))return t((function(){return{value:i,duration:o}}));t((function(){return new Promise((function(n){var e=Date.now();u(i,(function(){for(var t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];var i=o+Date.now()-e;if(!t[0])return n({error:t[1],duration:i});n({value:t[1],duration:i})}))}))}))}))})));return function(){return t.then((function(n){return n()}))}}(n[t],e)}),i));return function(){return t(this,void 0,void 0,(function(){var n,e,t,o;return r(this,(function(r){switch(r.label){case 0:return[4,c];case 1:return[4,s(r.sent(),(function(n){return l(n())}),i)];case 2:return n=r.sent(),[4,Promise.all(n)];case 3:for(e=r.sent(),t={},o=0;o<a.length;++o)t[a[o]]=e[o];return[2,t]}}))}))}}function I(){var n=window,e=navigator;return v(["MSCSSMatrix"in n,"msSetImmediate"in n,"msIndexedDB"in n,"msMaxTouchPoints"in e,"msPointerEnabled"in e])>=4}function Y(){var n=window,e=navigator;return v(["msWriteProfilerMark"in n,"MSStream"in n,"msLaunchUri"in e,"msSaveBlob"in e])>=3&&!I()}function j(){var n=window,e=navigator;return v(["webkitPersistentStorage"in e,"webkitTemporaryStorage"in e,0===(e.vendor||"").indexOf("Google"),"webkitResolveLocalFileSystemURL"in n,"BatteryManager"in n,"webkitMediaStream"in n,"webkitSpeechGrammar"in n])>=5}function C(){var n=window;return v(["ApplePayError"in n,"CSSPrimitiveValue"in n,"Counter"in n,0===navigator.vendor.indexOf("Apple"),"RGBColor"in n,"WebKitMediaKeys"in n])>=4}function X(){var n=window,e=n.HTMLElement,t=n.Document;return v(["safari"in n,!("ongestureend"in n),!("TouchEvent"in n),!("orientation"in n),e&&!("autocapitalize"in e.prototype),t&&"pointerLockElement"in t.prototype])>=4}function P(){var n,e=window;return n=e.print,/^function\s.*?\{\s*\[native code]\s*}$/.test(String(n))&&"[object WebPageNamespace]"===String(e.browser)}function E(){var n,e,t=window;return v(["buildID"in navigator,"MozAppearance"in(null!==(e=null===(n=document.documentElement)||void 0===n?void 0:n.style)&&void 0!==e?e:{}),"onmozfullscreenchange"in t,"mozInnerScreenX"in t,"CSSMozDocumentRule"in t,"CanvasCaptureMediaStream"in t])>=4}function H(){var n=window,e=navigator,t=n.CSS,r=n.HTMLButtonElement;return v([!("getStorageUpdates"in e),r&&"popover"in r.prototype,"CSSCounterStyleRule"in n,t.supports("font-size-adjust: ex-height 0.5"),t.supports("text-transform: full-width")])>=4}function A(){var n=document;return n.fullscreenElement||n.msFullscreenElement||n.mozFullScreenElement||n.webkitFullscreenElement||null}function N(){var n=j(),e=E(),t=window,r=navigator,o="connection";return n?v([!("SharedWorker"in t),r[o]&&"ontypechange"in r[o],!("sinkId"in new Audio)])>=2:!!e&&v(["onorientationchange"in t,"orientation"in t,/android/i.test(r.appVersion)])>=2}function J(){var n=navigator,e=window,t=Audio.prototype,r=e.visualViewport;return v(["srLatency"in t,"srChannelCount"in t,"devicePosture"in n,r&&"segments"in r,"getTextInformation"in Image.prototype])>=3}function T(){var n=window,e=n.OfflineAudioContext||n.webkitOfflineAudioContext;if(!e)return-2;if(C()&&!X()&&!function(){var n=window;return v(["DOMRectList"in n,"RTCPeerConnectionIceEvent"in n,"SVGGeometryElement"in n,"ontransitioncancel"in n])>=3}())return-1;var t=new e(1,5e3,44100),r=t.createOscillator();r.type="triangle",r.frequency.value=1e4;var o=t.createDynamicsCompressor();o.threshold.value=-50,o.knee.value=40,o.ratio.value=12,o.attack.value=0,o.release.value=.25,r.connect(o),o.connect(t.destination),r.start(0);var i=function(n){var e=3,t=500,r=500,o=5e3,i=function(){},a=new Promise((function(a,u){var s=!1,d=0,f=0;n.oncomplete=function(n){return a(n.renderedBuffer)};var m=function(){setTimeout((function(){return u(D("timeout"))}),Math.min(r,f+o-Date.now()))},v=function(){try{var r=n.startRendering();switch(c(r)&&l(r),n.state){case"running":f=Date.now(),s&&m();break;case"suspended":document.hidden||d++,s&&d>=e?u(D("suspended")):setTimeout(v,t)}}catch(o){u(o)}};v(),i=function(){s||(s=!0,f>0&&m())}}));return[a,i]}(t),a=i[0],u=i[1],s=l(a.then((function(n){return function(n){for(var e=0,t=0;t<n.length;++t)e+=Math.abs(n[t]);return e}(n.getChannelData(0).subarray(4500))}),(function(n){if("timeout"===n.name||"suspended"===n.name)return-3;throw n})));return function(){return u(),s}}function D(n){var e=new Error(n);return e.name=n,e}function _(n,e,o){var i,c,u;return void 0===o&&(o=50),t(this,void 0,void 0,(function(){var t,s;return r(this,(function(r){switch(r.label){case 0:t=document,r.label=1;case 1:return t.body?[3,3]:[4,a(o)];case 2:return r.sent(),[3,1];case 3:s=t.createElement("iframe"),r.label=4;case 4:return r.trys.push([4,,10,11]),[4,new Promise((function(n,r){var o=!1,i=function(){o=!0,n()};s.onload=i,s.onerror=function(n){o=!0,r(n)};var a=s.style;a.setProperty("display","block","important"),a.position="absolute",a.top="0",a.left="0",a.visibility="hidden",e&&"srcdoc"in s?s.srcdoc=e:s.src="about:blank",t.body.appendChild(s);var c=function(){var n,e;o||("complete"===(null===(e=null===(n=s.contentWindow)||void 0===n?void 0:n.document)||void 0===e?void 0:e.readyState)?i():setTimeout(c,10))};c()}))];case 5:r.sent(),r.label=6;case 6:return(null===(c=null===(i=s.contentWindow)||void 0===i?void 0:i.document)||void 0===c?void 0:c.body)?[3,8]:[4,a(o)];case 7:return r.sent(),[3,6];case 8:return[4,n(s,s.contentWindow)];case 9:return[2,r.sent()];case 10:return null===(u=s.parentNode)||void 0===u||u.removeChild(s),[7];case 11:return[2]}}))}))}function z(n){for(var e=function(n){for(var e,t,r="Unexpected syntax '".concat(n,"'"),o=/^\s*([a-z-]*)(.*)$/i.exec(n),i=o[1]||void 0,a={},c=/([.:#][\w-]+|\[.+?\])/gi,u=function(n,e){a[n]=a[n]||[],a[n].push(e)};;){var s=c.exec(o[2]);if(!s)break;var l=s[0];switch(l[0]){case".":u("class",l.slice(1));break;case"#":u("id",l.slice(1));break;case"[":var d=/^\[([\w-]+)([~|^$*]?=("(.*?)"|([\w-]+)))?(\s+[is])?\]$/.exec(l);if(!d)throw new Error(r);u(d[1],null!==(t=null!==(e=d[4])&&void 0!==e?e:d[5])&&void 0!==t?t:"");break;default:throw new Error(r)}}return[i,a]}(n),t=e[0],r=e[1],o=document.createElement(null!=t?t:"div"),i=0,a=Object.keys(r);i<a.length;i++){var c=a[i],u=r[c].join(" ");"style"===c?B(o.style,u):o.setAttribute(c,u)}return o}function B(n,e){for(var t=0,r=e.split(";");t<r.length;t++){var o=r[t],i=/^\s*([\w-]+)\s*:\s*(.+?)(\s*!([\w-]+))?\s*$/.exec(o);if(i){var a=i[1],c=i[2],u=i[4];n.setProperty(a,c,u||"")}}}var O=["monospace","sans-serif","serif"],U=["sans-serif-thin","ARNO PRO","Agency FB","Arabic Typesetting","Arial Unicode MS","AvantGarde Bk BT","BankGothic Md BT","Batang","Bitstream Vera Sans Mono","Calibri","Century","Century Gothic","Clarendon","EUROSTILE","Franklin Gothic","Futura Bk BT","Futura Md BT","GOTHAM","Gill Sans","HELV","Haettenschweiler","Helvetica Neue","Humanst521 BT","Leelawadee","Letter Gothic","Levenim MT","Lucida Bright","Lucida Sans","Menlo","MS Mincho","MS Outlook","MS Reference Specialty","MS UI Gothic","MT Extra","MYRIAD PRO","Marlett","Meiryo UI","Microsoft Uighur","Minion Pro","Monotype Corsiva","PMingLiU","Pristina","SCRIPTINA","Segoe UI Light","Serifa","SimHei","Small Fonts","Staccato222 BT","TRAJAN PRO","Univers CE 55 Medium","Vrinda","ZWAdobeF"];function Q(n){var e,t,r,o=!1,i=function(){var n=document.createElement("canvas");return n.width=1,n.height=1,[n,n.getContext("2d")]}(),a=i[0],c=i[1];return!function(n,e){return!(!e||!n.toDataURL)}(a,c)?t=r="unsupported":(o=function(n){return n.rect(0,0,10,10),n.rect(2,2,6,6),!n.isPointInPath(5,5,"evenodd")}(c),n?t=r="skipped":(e=function(n,e){!function(n,e){n.width=240,n.height=60,e.textBaseline="alphabetic",e.fillStyle="#f60",e.fillRect(100,1,62,20),e.fillStyle="#069",e.font='11pt "Times New Roman"';var t="Cwm fjordbank gly ".concat(String.fromCharCode(55357,56835));e.fillText(t,2,15),e.fillStyle="rgba(102, 204, 0, 0.2)",e.font="18pt Arial",e.fillText(t,4,45)}(n,e);var t=K(n),r=K(n);if(t!==r)return["unstable","unstable"];!function(n,e){n.width=122,n.height=110,e.globalCompositeOperation="multiply";for(var t=0,r=[["#f2f",40,40],["#2ff",80,40],["#ff2",60,80]];t<r.length;t++){var o=r[t],i=o[0],a=o[1],c=o[2];e.fillStyle=i,e.beginPath(),e.arc(a,c,40,0,2*Math.PI,!0),e.closePath(),e.fill()}e.fillStyle="#f9c",e.arc(60,60,60,0,2*Math.PI,!0),e.arc(60,60,20,0,2*Math.PI,!0),e.fill("evenodd")}(n,e);var o=K(n);return[o,t]}(a,c),t=e[0],r=e[1])),{winding:o,geometry:t,text:r}}function K(n){return n.toDataURL()}function q(){var n=screen,e=function(n){return m(d(n),null)},t=[e(n.width),e(n.height)];return t.sort().reverse(),t}var $,nn,en=2500;function tn(){var n=this;return function(){if(void 0===nn){var n=function(){var e=rn();on(e)?nn=setTimeout(n,en):($=e,nn=void 0)};n()}}(),function(){return t(n,void 0,void 0,(function(){var n;return r(this,(function(e){switch(e.label){case 0:return on(n=rn())?$?[2,o([],$,!0)]:A()?[4,(t=document,(t.exitFullscreen||t.msExitFullscreen||t.mozCancelFullScreen||t.webkitExitFullscreen).call(t))]:[3,2]:[3,2];case 1:e.sent(),n=rn(),e.label=2;case 2:return on(n)||($=n),[2,n]}var t}))}))}}function rn(){var n=screen;return[m(f(n.availTop),null),m(f(n.width)-f(n.availWidth)-m(f(n.availLeft),0),null),m(f(n.height)-f(n.availHeight)-m(f(n.availTop),0),null),m(f(n.availLeft),null)]}function on(n){for(var e=0;e<4;++e)if(n[e])return!1;return!0}function an(n){var e;return t(this,void 0,void 0,(function(){var t,o,i,c,u,s,l;return r(this,(function(r){switch(r.label){case 0:for(t=document,o=t.createElement("div"),i=new Array(n.length),c={},cn(o),l=0;l<n.length;++l)"DIALOG"===(u=z(n[l])).tagName&&u.show(),cn(s=t.createElement("div")),s.appendChild(u),o.appendChild(s),i[l]=u;r.label=1;case 1:return t.body?[3,3]:[4,a(50)];case 2:return r.sent(),[3,1];case 3:t.body.appendChild(o);try{for(l=0;l<n.length;++l)i[l].offsetParent||(c[n[l]]=!0)}finally{null===(e=o.parentNode)||void 0===e||e.removeChild(o)}return[2,c]}}))}))}function cn(n){n.style.setProperty("visibility","hidden","important"),n.style.setProperty("display","block","important")}function un(n){return matchMedia("(inverted-colors: ".concat(n,")")).matches}function sn(n){return matchMedia("(forced-colors: ".concat(n,")")).matches}function ln(n){return matchMedia("(prefers-contrast: ".concat(n,")")).matches}function dn(n){return matchMedia("(prefers-reduced-motion: ".concat(n,")")).matches}function fn(n){return matchMedia("(prefers-reduced-transparency: ".concat(n,")")).matches}function mn(n){return matchMedia("(dynamic-range: ".concat(n,")")).matches}var vn=Math,hn=function(){return 0};var pn={default:[],apple:[{font:"-apple-system-body"}],serif:[{fontFamily:"serif"}],sans:[{fontFamily:"sans-serif"}],mono:[{fontFamily:"monospace"}],min:[{fontSize:"1px"}],system:[{fontFamily:"system-ui"}]};var bn=function(){for(var n=window;;){var e=n.parent;if(!e||e===n)return!1;try{if(e.location.origin!==n.location.origin)return!0}catch(t){if(t instanceof Error&&"SecurityError"===t.name)return!0;throw t}n=e}};var yn=new Set([10752,2849,2884,2885,2886,2928,2929,2930,2931,2932,2960,2961,2962,2963,2964,2965,2966,2967,2968,2978,3024,3042,3088,3089,3106,3107,32773,32777,32777,32823,32824,32936,32937,32938,32939,32968,32969,32970,32971,3317,33170,3333,3379,3386,33901,33902,34016,34024,34076,3408,3410,3411,3412,3413,3414,3415,34467,34816,34817,34818,34819,34877,34921,34930,35660,35661,35724,35738,35739,36003,36004,36005,36347,36348,36349,37440,37441,37443,7936,7937,7938]),gn=new Set([34047,35723,36063,34852,34853,34854,34229,36392,36795,38449]),wn=["FRAGMENT_SHADER","VERTEX_SHADER"],Ln=["LOW_FLOAT","MEDIUM_FLOAT","HIGH_FLOAT","LOW_INT","MEDIUM_INT","HIGH_INT"],kn="WEBGL_debug_renderer_info";function Vn(n){if(n.webgl)return n.webgl.context;var e,t=document.createElement("canvas");t.addEventListener("webglCreateContextError",(function(){return e=void 0}));for(var r=0,o=["webgl","experimental-webgl"];r<o.length;r++){var i=o[r];try{e=t.getContext(i)}catch(a){}if(e)break}return n.webgl={context:e},e}function Sn(n,e,t){var r=n.getShaderPrecisionFormat(n[e],n[t]);return r?[r.rangeMin,r.rangeMax,r.precision]:[]}function Wn(n){return Object.keys(n.__proto__).filter(xn)}function xn(n){return"string"==typeof n&&!n.match(/[^A-Z0-9_x]/)}function Zn(){return E()}function Mn(n){return"function"==typeof n.getParameter}var Rn={fonts:function(){var n=this;return _((function(e,o){var i=o.document;return t(n,void 0,void 0,(function(){var n,e,t,o,a,c,u,s,l,d,f;return r(this,(function(r){for((n=i.body).style.fontSize="48px",(e=i.createElement("div")).style.setProperty("visibility","hidden","important"),t={},o={},a=function(n){var t=i.createElement("span"),r=t.style;return r.position="absolute",r.top="0",r.left="0",r.fontFamily=n,t.textContent="mmMwWLliI0O&1",e.appendChild(t),t},c=function(n,e){return a("'".concat(n,"',").concat(e))},u=function(){for(var n={},e=function(e){n[e]=O.map((function(n){return c(e,n)}))},t=0,r=U;t<r.length;t++){e(r[t])}return n},s=function(n){return O.some((function(e,r){return n[r].offsetWidth!==t[e]||n[r].offsetHeight!==o[e]}))},l=function(){return O.map(a)}(),d=u(),n.appendChild(e),f=0;f<O.length;f++)t[O[f]]=l[f].offsetWidth,o[O[f]]=l[f].offsetHeight;return[2,U.filter((function(n){return s(d[n])}))]}))}))}))},domBlockers:function(n){var e=(void 0===n?{}:n).debug;return t(this,void 0,void 0,(function(){var n,t,o,i,a;return r(this,(function(r){switch(r.label){case 0:return C()||N()?(c=atob,n={abpIndo:["#Iklan-Melayang","#Kolom-Iklan-728","#SidebarIklan-wrapper",'[title="ALIENBOLA" i]',c("I0JveC1CYW5uZXItYWRz")],abpvn:[".quangcao","#mobileCatfish",c("LmNsb3NlLWFkcw=="),'[id^="bn_bottom_fixed_"]',"#pmadv"],adBlockFinland:[".mainostila",c("LnNwb25zb3JpdA=="),".ylamainos",c("YVtocmVmKj0iL2NsaWNrdGhyZ2guYXNwPyJd"),c("YVtocmVmXj0iaHR0cHM6Ly9hcHAucmVhZHBlYWsuY29tL2FkcyJd")],adBlockPersian:["#navbar_notice_50",".kadr",'TABLE[width="140px"]',"#divAgahi",c("YVtocmVmXj0iaHR0cDovL2cxLnYuZndtcm0ubmV0L2FkLyJd")],adBlockWarningRemoval:["#adblock-honeypot",".adblocker-root",".wp_adblock_detect",c("LmhlYWRlci1ibG9ja2VkLWFk"),c("I2FkX2Jsb2NrZXI=")],adGuardAnnoyances:[".hs-sosyal","#cookieconsentdiv",'div[class^="app_gdpr"]',".as-oil",'[data-cypress="soft-push-notification-modal"]'],adGuardBase:[".BetterJsPopOverlay",c("I2FkXzMwMFgyNTA="),c("I2Jhbm5lcmZsb2F0MjI="),c("I2NhbXBhaWduLWJhbm5lcg=="),c("I0FkLUNvbnRlbnQ=")],adGuardChinese:[c("LlppX2FkX2FfSA=="),c("YVtocmVmKj0iLmh0aGJldDM0LmNvbSJd"),"#widget-quan",c("YVtocmVmKj0iLzg0OTkyMDIwLnh5eiJd"),c("YVtocmVmKj0iLjE5NTZobC5jb20vIl0=")],adGuardFrench:["#pavePub",c("LmFkLWRlc2t0b3AtcmVjdGFuZ2xl"),".mobile_adhesion",".widgetadv",c("LmFkc19iYW4=")],adGuardGerman:['aside[data-portal-id="leaderboard"]'],adGuardJapanese:["#kauli_yad_1",c("YVtocmVmXj0iaHR0cDovL2FkMi50cmFmZmljZ2F0ZS5uZXQvIl0="),c("Ll9wb3BJbl9pbmZpbml0ZV9hZA=="),c("LmFkZ29vZ2xl"),c("Ll9faXNib29zdFJldHVybkFk")],adGuardMobile:[c("YW1wLWF1dG8tYWRz"),c("LmFtcF9hZA=="),'amp-embed[type="24smi"]',"#mgid_iframe1",c("I2FkX2ludmlld19hcmVh")],adGuardRussian:[c("YVtocmVmXj0iaHR0cHM6Ly9hZC5sZXRtZWFkcy5jb20vIl0="),c("LnJlY2xhbWE="),'div[id^="smi2adblock"]',c("ZGl2W2lkXj0iQWRGb3hfYmFubmVyXyJd"),"#psyduckpockeball"],adGuardSocial:[c("YVtocmVmXj0iLy93d3cuc3R1bWJsZXVwb24uY29tL3N1Ym1pdD91cmw9Il0="),c("YVtocmVmXj0iLy90ZWxlZ3JhbS5tZS9zaGFyZS91cmw/Il0="),".etsy-tweet","#inlineShare",".popup-social"],adGuardSpanishPortuguese:["#barraPublicidade","#Publicidade","#publiEspecial","#queTooltip",".cnt-publi"],adGuardTrackingProtection:["#qoo-counter",c("YVtocmVmXj0iaHR0cDovL2NsaWNrLmhvdGxvZy5ydS8iXQ=="),c("YVtocmVmXj0iaHR0cDovL2hpdGNvdW50ZXIucnUvdG9wL3N0YXQucGhwIl0="),c("YVtocmVmXj0iaHR0cDovL3RvcC5tYWlsLnJ1L2p1bXAiXQ=="),"#top100counter"],adGuardTurkish:["#backkapat",c("I3Jla2xhbWk="),c("YVtocmVmXj0iaHR0cDovL2Fkc2Vydi5vbnRlay5jb20udHIvIl0="),c("YVtocmVmXj0iaHR0cDovL2l6bGVuemkuY29tL2NhbXBhaWduLyJd"),c("YVtocmVmXj0iaHR0cDovL3d3dy5pbnN0YWxsYWRzLm5ldC8iXQ==")],bulgarian:[c("dGQjZnJlZW5ldF90YWJsZV9hZHM="),"#ea_intext_div",".lapni-pop-over","#xenium_hot_offers"],easyList:[".yb-floorad",c("LndpZGdldF9wb19hZHNfd2lkZ2V0"),c("LnRyYWZmaWNqdW5reS1hZA=="),".textad_headline",c("LnNwb25zb3JlZC10ZXh0LWxpbmtz")],easyListChina:[c("LmFwcGd1aWRlLXdyYXBbb25jbGljayo9ImJjZWJvcy5jb20iXQ=="),c("LmZyb250cGFnZUFkdk0="),"#taotaole","#aafoot.top_box",".cfa_popup"],easyListCookie:[".ezmob-footer",".cc-CookieWarning","[data-cookie-number]",c("LmF3LWNvb2tpZS1iYW5uZXI="),".sygnal24-gdpr-modal-wrap"],easyListCzechSlovak:["#onlajny-stickers",c("I3Jla2xhbW5pLWJveA=="),c("LnJla2xhbWEtbWVnYWJvYXJk"),".sklik",c("W2lkXj0ic2tsaWtSZWtsYW1hIl0=")],easyListDutch:[c("I2FkdmVydGVudGll"),c("I3ZpcEFkbWFya3RCYW5uZXJCbG9jaw=="),".adstekst",c("YVtocmVmXj0iaHR0cHM6Ly94bHR1YmUubmwvY2xpY2svIl0="),"#semilo-lrectangle"],easyListGermany:["#SSpotIMPopSlider",c("LnNwb25zb3JsaW5rZ3J1ZW4="),c("I3dlcmJ1bmdza3k="),c("I3Jla2xhbWUtcmVjaHRzLW1pdHRl"),c("YVtocmVmXj0iaHR0cHM6Ly9iZDc0Mi5jb20vIl0=")],easyListItaly:[c("LmJveF9hZHZfYW5udW5jaQ=="),".sb-box-pubbliredazionale",c("YVtocmVmXj0iaHR0cDovL2FmZmlsaWF6aW9uaWFkcy5zbmFpLml0LyJd"),c("YVtocmVmXj0iaHR0cHM6Ly9hZHNlcnZlci5odG1sLml0LyJd"),c("YVtocmVmXj0iaHR0cHM6Ly9hZmZpbGlhemlvbmlhZHMuc25haS5pdC8iXQ==")],easyListLithuania:[c("LnJla2xhbW9zX3RhcnBhcw=="),c("LnJla2xhbW9zX251b3JvZG9z"),c("aW1nW2FsdD0iUmVrbGFtaW5pcyBza3lkZWxpcyJd"),c("aW1nW2FsdD0iRGVkaWt1b3RpLmx0IHNlcnZlcmlhaSJd"),c("aW1nW2FsdD0iSG9zdGluZ2FzIFNlcnZlcmlhaS5sdCJd")],estonian:[c("QVtocmVmKj0iaHR0cDovL3BheTRyZXN1bHRzMjQuZXUiXQ==")],fanboyAnnoyances:["#ac-lre-player",".navigate-to-top","#subscribe_popup",".newsletter_holder","#back-top"],fanboyAntiFacebook:[".util-bar-module-firefly-visible"],fanboyEnhancedTrackers:[".open.pushModal","#issuem-leaky-paywall-articles-zero-remaining-nag","#sovrn_container",'div[class$="-hide"][zoompage-fontsize][style="display: block;"]',".BlockNag__Card"],fanboySocial:["#FollowUs","#meteored_share","#social_follow",".article-sharer",".community__social-desc"],frellwitSwedish:[c("YVtocmVmKj0iY2FzaW5vcHJvLnNlIl1bdGFyZ2V0PSJfYmxhbmsiXQ=="),c("YVtocmVmKj0iZG9rdG9yLXNlLm9uZWxpbmsubWUiXQ=="),"article.category-samarbete",c("ZGl2LmhvbGlkQWRz"),"ul.adsmodern"],greekAdBlock:[c("QVtocmVmKj0iYWRtYW4ub3RlbmV0LmdyL2NsaWNrPyJd"),c("QVtocmVmKj0iaHR0cDovL2F4aWFiYW5uZXJzLmV4b2R1cy5nci8iXQ=="),c("QVtocmVmKj0iaHR0cDovL2ludGVyYWN0aXZlLmZvcnRobmV0LmdyL2NsaWNrPyJd"),"DIV.agores300","TABLE.advright"],hungarian:["#cemp_doboz",".optimonk-iframe-container",c("LmFkX19tYWlu"),c("W2NsYXNzKj0iR29vZ2xlQWRzIl0="),"#hirdetesek_box"],iDontCareAboutCookies:['.alert-info[data-block-track*="CookieNotice"]',".ModuleTemplateCookieIndicator",".o--cookies--container","#cookies-policy-sticky","#stickyCookieBar"],icelandicAbp:[c("QVtocmVmXj0iL2ZyYW1ld29yay9yZXNvdXJjZXMvZm9ybXMvYWRzLmFzcHgiXQ==")],latvian:[c("YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiAxMjBweDsgaGVpZ2h0OiA0MHB4OyBvdmVyZmxvdzogaGlkZGVuOyBwb3NpdGlvbjogcmVsYXRpdmU7Il0="),c("YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiA4OHB4OyBoZWlnaHQ6IDMxcHg7IG92ZXJmbG93OiBoaWRkZW47IHBvc2l0aW9uOiByZWxhdGl2ZTsiXQ==")],listKr:[c("YVtocmVmKj0iLy9hZC5wbGFuYnBsdXMuY28ua3IvIl0="),c("I2xpdmVyZUFkV3JhcHBlcg=="),c("YVtocmVmKj0iLy9hZHYuaW1hZHJlcC5jby5rci8iXQ=="),c("aW5zLmZhc3R2aWV3LWFk"),".revenue_unit_item.dable"],listeAr:[c("LmdlbWluaUxCMUFk"),".right-and-left-sponsers",c("YVtocmVmKj0iLmFmbGFtLmluZm8iXQ=="),c("YVtocmVmKj0iYm9vcmFxLm9yZyJd"),c("YVtocmVmKj0iZHViaXp6bGUuY29tL2FyLz91dG1fc291cmNlPSJd")],listeFr:[c("YVtocmVmXj0iaHR0cDovL3Byb21vLnZhZG9yLmNvbS8iXQ=="),c("I2FkY29udGFpbmVyX3JlY2hlcmNoZQ=="),c("YVtocmVmKj0id2Vib3JhbWEuZnIvZmNnaS1iaW4vIl0="),".site-pub-interstitiel",'div[id^="crt-"][data-criteo-id]'],officialPolish:["#ceneo-placeholder-ceneo-12",c("W2hyZWZePSJodHRwczovL2FmZi5zZW5kaHViLnBsLyJd"),c("YVtocmVmXj0iaHR0cDovL2Fkdm1hbmFnZXIudGVjaGZ1bi5wbC9yZWRpcmVjdC8iXQ=="),c("YVtocmVmXj0iaHR0cDovL3d3dy50cml6ZXIucGwvP3V0bV9zb3VyY2UiXQ=="),c("ZGl2I3NrYXBpZWNfYWQ=")],ro:[c("YVtocmVmXj0iLy9hZmZ0cmsuYWx0ZXgucm8vQ291bnRlci9DbGljayJd"),c("YVtocmVmXj0iaHR0cHM6Ly9ibGFja2ZyaWRheXNhbGVzLnJvL3Ryay9zaG9wLyJd"),c("YVtocmVmXj0iaHR0cHM6Ly9ldmVudC4ycGVyZm9ybWFudC5jb20vZXZlbnRzL2NsaWNrIl0="),c("YVtocmVmXj0iaHR0cHM6Ly9sLnByb2ZpdHNoYXJlLnJvLyJd"),'a[href^="/url/"]'],ruAd:[c("YVtocmVmKj0iLy9mZWJyYXJlLnJ1LyJd"),c("YVtocmVmKj0iLy91dGltZy5ydS8iXQ=="),c("YVtocmVmKj0iOi8vY2hpa2lkaWtpLnJ1Il0="),"#pgeldiz",".yandex-rtb-block"],thaiAds:["a[href*=macau-uta-popup]",c("I2Fkcy1nb29nbGUtbWlkZGxlX3JlY3RhbmdsZS1ncm91cA=="),c("LmFkczMwMHM="),".bumq",".img-kosana"],webAnnoyancesUltralist:["#mod-social-share-2","#social-tools",c("LmN0cGwtZnVsbGJhbm5lcg=="),".zergnet-recommend",".yt.btn-link.btn-md.btn"]},t=Object.keys(n),[4,an((a=[]).concat.apply(a,t.map((function(e){return n[e]}))))]):[2,void 0];case 1:return o=r.sent(),e&&function(n,e){for(var t="DOM blockers debug:\n```",r=0,o=Object.keys(n);r<o.length;r++){var i=o[r];t+="\n".concat(i,":");for(var a=0,c=n[i];a<c.length;a++){var u=c[a];t+="\n  ".concat(e[u]?"🚫":"➡️"," ").concat(u)}}console.log("".concat(t,"\n```"))}(n,o),(i=t.filter((function(e){var t=n[e];return v(t.map((function(n){return o[n]})))>.6*t.length}))).sort(),[2,i]}var c}))}))},fontPreferences:function(){return function(n,e){void 0===e&&(e=4e3);return _((function(t,r){var i=r.document,a=i.body,c=a.style;c.width="".concat(e,"px"),c.webkitTextSizeAdjust=c.textSizeAdjust="none",j()?a.style.zoom="".concat(1/r.devicePixelRatio):C()&&(a.style.zoom="reset");var u=i.createElement("div");return u.textContent=o([],Array(e/20|0),!0).map((function(){return"word"})).join(" "),a.appendChild(u),n(i,a)}),'<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1">')}((function(n,e){for(var t={},r={},o=0,i=Object.keys(pn);o<i.length;o++){var a=i[o],c=pn[a],u=c[0],s=void 0===u?{}:u,l=c[1],d=void 0===l?"mmMwWLliI0fiflO&1":l,f=n.createElement("span");f.textContent=d,f.style.whiteSpace="nowrap";for(var m=0,v=Object.keys(s);m<v.length;m++){var h=v[m],p=s[h];void 0!==p&&(f.style[h]=p)}t[a]=f,e.append(n.createElement("br"),f)}for(var b=0,y=Object.keys(pn);b<y.length;b++){r[a=y[b]]=t[a].getBoundingClientRect().width}return r}))},audio:function(){return C()&&H()&&P()||j()&&J()&&(n=window,e=n.URLPattern,v(["union"in Set.prototype,"Iterator"in n,e&&"hasRegExpGroups"in e.prototype,"RGB8"in WebGLRenderingContext.prototype])>=3)?-4:T();var n,e},screenFrame:function(){var n=this;if(C()&&H()&&P())return function(){return Promise.resolve(void 0)};var e=tn();return function(){return t(n,void 0,void 0,(function(){var n,t;return r(this,(function(r){switch(r.label){case 0:return[4,e()];case 1:return n=r.sent(),[2,[(t=function(n){return null===n?null:h(n,10)})(n[0]),t(n[1]),t(n[2]),t(n[3])]]}}))}))}},canvas:function(){return Q(C()&&H()&&P())},osCpu:function(){return navigator.oscpu},languages:function(){var n,e=navigator,t=[],r=e.language||e.userLanguage||e.browserLanguage||e.systemLanguage;if(void 0!==r&&t.push([r]),Array.isArray(e.languages))j()&&v([!("MediaSettingsRange"in(n=window)),"RTCEncodedAudioFrame"in n,""+n.Intl=="[object Intl]",""+n.Reflect=="[object Reflect]"])>=3||t.push(e.languages);else if("string"==typeof e.languages){var o=e.languages;o&&t.push(o.split(","))}return t},colorDepth:function(){return window.screen.colorDepth},deviceMemory:function(){return m(f(navigator.deviceMemory),void 0)},screenResolution:function(){if(!(C()&&H()&&P()))return q()},hardwareConcurrency:function(){return m(d(navigator.hardwareConcurrency),void 0)},timezone:function(){var n,e=null===(n=window.Intl)||void 0===n?void 0:n.DateTimeFormat;if(e){var t=(new e).resolvedOptions().timeZone;if(t)return t}var r,o=(r=(new Date).getFullYear(),-Math.max(f(new Date(r,0,1).getTimezoneOffset()),f(new Date(r,6,1).getTimezoneOffset())));return"UTC".concat(o>=0?"+":"").concat(o)},sessionStorage:function(){try{return!!window.sessionStorage}catch(n){return!0}},localStorage:function(){try{return!!window.localStorage}catch(n){return!0}},indexedDB:function(){if(!I()&&!Y())try{return!!window.indexedDB}catch(n){return!0}},openDatabase:function(){return!!window.openDatabase},cpuClass:function(){return navigator.cpuClass},platform:function(){var n=navigator.platform;return"MacIntel"===n&&C()&&!X()?function(){if("iPad"===navigator.platform)return!0;var n=screen,e=n.width/n.height;return v(["MediaSource"in window,!!Element.prototype.webkitRequestFullscreen,e>.65&&e<1.53])>=2}()?"iPad":"iPhone":n},plugins:function(){var n=navigator.plugins;if(n){for(var e=[],t=0;t<n.length;++t){var r=n[t];if(r){for(var o=[],i=0;i<r.length;++i){var a=r[i];o.push({type:a.type,suffixes:a.suffixes})}e.push({name:r.name,description:r.description,mimeTypes:o})}}return e}},touchSupport:function(){var n,e=navigator,t=0;void 0!==e.maxTouchPoints?t=d(e.maxTouchPoints):void 0!==e.msMaxTouchPoints&&(t=e.msMaxTouchPoints);try{document.createEvent("TouchEvent"),n=!0}catch(r){n=!1}return{maxTouchPoints:t,touchEvent:n,touchStart:"ontouchstart"in window}},vendor:function(){return navigator.vendor||""},vendorFlavors:function(){for(var n=[],e=0,t=["chrome","safari","__crWeb","__gCrWeb","yandex","__yb","__ybro","__firefox__","__edgeTrackingPreventionStatistics","webkit","oprt","samsungAr","ucweb","UCShellJava","puffinDevice"];e<t.length;e++){var r=t[e],o=window[r];o&&"object"==typeof o&&n.push(r)}return n.sort()},cookiesEnabled:function(){var n=document;try{n.cookie="cookietest=1; SameSite=Strict;";var e=-1!==n.cookie.indexOf("cookietest=");return n.cookie="cookietest=1; SameSite=Strict; expires=Thu, 01-Jan-1970 00:00:01 GMT",e}catch(t){return!1}},colorGamut:function(){for(var n=0,e=["rec2020","p3","srgb"];n<e.length;n++){var t=e[n];if(matchMedia("(color-gamut: ".concat(t,")")).matches)return t}},invertedColors:function(){return!!un("inverted")||!un("none")&&void 0},forcedColors:function(){return!!sn("active")||!sn("none")&&void 0},monochrome:function(){if(matchMedia("(min-monochrome: 0)").matches){for(var n=0;n<=100;++n)if(matchMedia("(max-monochrome: ".concat(n,")")).matches)return n;throw new Error("Too high value")}},contrast:function(){return ln("no-preference")?0:ln("high")||ln("more")?1:ln("low")||ln("less")?-1:ln("forced")?10:void 0},reducedMotion:function(){return!!dn("reduce")||!dn("no-preference")&&void 0},reducedTransparency:function(){return!!fn("reduce")||!fn("no-preference")&&void 0},hdr:function(){return!!mn("high")||!mn("standard")&&void 0},math:function(){var n,e=vn.acos||hn,t=vn.acosh||hn,r=vn.asin||hn,o=vn.asinh||hn,i=vn.atanh||hn,a=vn.atan||hn,c=vn.sin||hn,u=vn.sinh||hn,s=vn.cos||hn,l=vn.cosh||hn,d=vn.tan||hn,f=vn.tanh||hn,m=vn.exp||hn,v=vn.expm1||hn,h=vn.log1p||hn;return{acos:e(.12312423423423424),acosh:t(1e308),acoshPf:(n=1e154,vn.log(n+vn.sqrt(n*n-1))),asin:r(.12312423423423424),asinh:o(1),asinhPf:function(n){return vn.log(n+vn.sqrt(n*n+1))}(1),atanh:i(.5),atanhPf:function(n){return vn.log((1+n)/(1-n))/2}(.5),atan:a(.5),sin:c(-1e300),sinh:u(1),sinhPf:function(n){return vn.exp(n)-1/vn.exp(n)/2}(1),cos:s(10.000000000123),cosh:l(1),coshPf:function(n){return(vn.exp(n)+1/vn.exp(n))/2}(1),tan:d(-1e300),tanh:f(1),tanhPf:function(n){return(vn.exp(2*n)-1)/(vn.exp(2*n)+1)}(1),exp:m(1),expm1:v(1),expm1Pf:function(n){return vn.exp(n)-1}(1),log1p:h(10),log1pPf:function(n){return vn.log(1+n)}(10),powPI:function(n){return vn.pow(vn.PI,n)}(-100)}},pdfViewerEnabled:function(){return navigator.pdfViewerEnabled},architecture:function(){var n=new Float32Array(1),e=new Uint8Array(n.buffer);return n[0]=1/0,n[0]=n[0]-n[0],e[3]},applePay:function(){var n=window.ApplePaySession;if("function"!=typeof(null==n?void 0:n.canMakePayments))return-1;if(bn())return-3;try{return n.canMakePayments()?1:0}catch(e){return function(n){if(n instanceof Error&&"InvalidAccessError"===n.name&&/\bfrom\b.*\binsecure\b/i.test(n.message))return-2;throw n}(e)}},privateClickMeasurement:function(){var n,e=document.createElement("a"),t=null!==(n=e.attributionSourceId)&&void 0!==n?n:e.attributionsourceid;return void 0===t?void 0:String(t)},audioBaseLatency:function(){if(!(N()||C()))return-2;if(!window.AudioContext)return-1;var n=(new AudioContext).baseLatency;return null==n?-1:isFinite(n)?n:-3},dateTimeLocale:function(){if(!window.Intl)return-1;var n=window.Intl.DateTimeFormat;if(!n)return-2;var e=n().resolvedOptions().locale;return e||""===e?e:-3},webGlBasics:function(n){var e,t,r,o,i,a,c=Vn(n.cache);if(!c)return-1;if(!Mn(c))return-2;var u=Zn()?null:c.getExtension(kn);return{version:(null===(e=c.getParameter(c.VERSION))||void 0===e?void 0:e.toString())||"",vendor:(null===(t=c.getParameter(c.VENDOR))||void 0===t?void 0:t.toString())||"",vendorUnmasked:u?null===(r=c.getParameter(u.UNMASKED_VENDOR_WEBGL))||void 0===r?void 0:r.toString():"",renderer:(null===(o=c.getParameter(c.RENDERER))||void 0===o?void 0:o.toString())||"",rendererUnmasked:u?null===(i=c.getParameter(u.UNMASKED_RENDERER_WEBGL))||void 0===i?void 0:i.toString():"",shadingLanguageVersion:(null===(a=c.getParameter(c.SHADING_LANGUAGE_VERSION))||void 0===a?void 0:a.toString())||""}},webGlExtensions:function(n){var e=Vn(n.cache);if(!e)return-1;if(!Mn(e))return-2;var t=e.getSupportedExtensions(),r=e.getContextAttributes(),o=[],i=[],a=[],c=[],u=[];if(r)for(var s=0,l=Object.keys(r);s<l.length;s++){var d=l[s];i.push("".concat(d,"=").concat(r[d]))}for(var f=0,m=Wn(e);f<m.length;f++){var v=e[L=m[f]];a.push("".concat(L,"=").concat(v).concat(yn.has(v)?"=".concat(e.getParameter(v)):""))}if(t)for(var h=0,p=t;h<p.length;h++){var b=p[h];if(!(b===kn&&Zn()||"WEBGL_polygon_mode"===b&&(j()||C()))){var y=e.getExtension(b);if(y)for(var g=0,w=Wn(y);g<w.length;g++){var L;v=y[L=w[g]];c.push("".concat(L,"=").concat(v).concat(gn.has(v)?"=".concat(e.getParameter(v)):""))}else o.push(b)}}for(var k=0,V=wn;k<V.length;k++)for(var S=V[k],W=0,x=Ln;W<x.length;W++){var Z=x[W],M=Sn(e,S,Z);u.push("".concat(S,".").concat(Z,"=").concat(M.join(",")))}return c.sort(),a.sort(),{contextAttributes:i,parameters:a,shaderPrecisions:u,extensions:t,extensionParameters:c,unsupportedExtensions:o}}};var Fn="$ if upgrade to Pro: https://fpjs.dev/pro";function Gn(n){var e=function(n){if(N())return.4;if(C())return!X()||H()&&P()?.3:.5;var e="value"in n.platform?n.platform.value:"";if(/^Win/.test(e))return.6;if(/^Mac/.test(e))return.5;return.7}(n),t=function(n){return h(.99+.01*n,1e-4)}(e);return{score:e,comment:Fn.replace(/\$/g,"".concat(t))}}function In(n){return JSON.stringify(n,(function(n,t){return t instanceof Error?e({name:(r=t).name,message:r.message,stack:null===(o=r.stack)||void 0===o?void 0:o.split("\n")},r):t;var r,o}),2)}function Yn(n){return R(function(n){for(var e="",t=0,r=Object.keys(n).sort();t<r.length;t++){var o=r[t],i=n[o],a="error"in i?"error":JSON.stringify(i.value);e+="".concat(e?"|":"").concat(o.replace(/([:|\\])/g,"\\$1"),":").concat(a)}return e}(n))}function jn(n){return void 0===n&&(n=50),function(n,e){void 0===e&&(e=1/0);var t=window.requestIdleCallback;return t?new Promise((function(n){return t.call(window,(function(){return n()}),{timeout:e})})):a(Math.min(n,e))}(n,2*n)}function Cn(n,e){var o=Date.now();return{get:function(a){return t(this,void 0,void 0,(function(){var t,c,u;return r(this,(function(r){switch(r.label){case 0:return t=Date.now(),[4,n()];case 1:return c=r.sent(),u=function(n){var e,t=Gn(n);return{get visitorId(){return void 0===e&&(e=Yn(this.components)),e},set visitorId(n){e=n},confidence:t,components:n,version:i}}(c),(e||(null==a?void 0:a.debug))&&console.log("Copy the text below to get the debug data:\n\n```\nversion: ".concat(u.version,"\nuserAgent: ").concat(navigator.userAgent,"\ntimeBetweenLoadAndGet: ").concat(t-o,"\nvisitorId: ").concat(u.visitorId,"\ncomponents: ").concat(In(c),"\n```")),[2,u]}}))}))}}}function Xn(n){var e;return void 0===n&&(n={}),t(this,void 0,void 0,(function(){var t,o,a;return r(this,(function(r){switch(r.label){case 0:return(null===(e=n.monitoring)||void 0===e||e)&&function(){if(!(window.__fpjs_d_m||Math.random()>=.001))try{var n=new XMLHttpRequest;n.open("get","https://m1.openfpcdn.io/fingerprintjs/v".concat(i,"/npm-monitoring"),!0),n.send()}catch(e){console.error(e)}}(),t=n.delayFallback,o=n.debug,[4,jn(t)];case 1:return r.sent(),a=function(n){return G(Rn,n,[])}({cache:{},debug:o}),[2,Cn(a,o)]}}))}))}var Pn={load:Xn,hashComponents:Yn,componentsToDebugString:In},En=R;return n.componentsToDebugString=In,n.default=Pn,n.getFullscreenElement=A,n.getUnstableAudioFingerprint=T,n.getUnstableCanvasFingerprint=Q,n.getUnstableScreenFrame=tn,n.getUnstableScreenResolution=q,n.getWebGLContext=Vn,n.hashComponents=Yn,n.isAndroid=N,n.isChromium=j,n.isDesktopWebKit=X,n.isEdgeHTML=Y,n.isGecko=E,n.isSamsungInternet=J,n.isTrident=I,n.isWebKit=C,n.load=Xn,n.loadSources=G,n.murmurX64Hash128=En,n.prepareForSources=jn,n.sources=Rn,n.transformSource=function(n,e){var t=function(n){return F(n)?e(n):function(){var t=n();return c(t)?t.then(e):e(t)}};return function(e){var r=n(e);return c(r)?r.then(t):t(r)}},n.withIframe=_,Object.defineProperty(n,"__esModule",{value:!0}),n}({});

(()=>{var W=(h,Q)=>()=>{try{return Q||h((Q={exports:{}}).exports,Q),Q.exports}catch(U){throw Q=0,U}};var X=W(()=>{window.ZOHO_SALESIQ_CONFIG={widgetCode:"siqd880f2a78ef5e2767ca6f6d3f354caa2b55aede28c865454d0186600b432897c",scriptUrl:"https://salesiq.zohopublic.com/widget",values:{source:"gig_takaful_chatbot"},loadingLabel:"Loading Zoho SalesIQ...",readyLabel:"Zoho SalesIQ is ready.",fallbackLabel:"Unable to load Zoho SalesIQ."};(function(){"use strict";let h=window.ZOHO_SALESIQ_CONFIG||{},Q="zoho-salesiq-status";function U(C,o){let p=document.getElementById(Q);p||(p=document.createElement("div"),p.id=Q,p.style.display="block",document.body.appendChild(p)),p.dataset.state=C,p.innerHTML=o}function O(){if(!h.widgetCode){console.error("Missing SalesIQ widget code."),U("error","Missing widget code.");return}U("loading",h.loadingLabel),window.$zoho=window.$zoho||{},window.$zoho.salesiq=window.$zoho.salesiq||{};let C=window.$zoho.salesiq.ready;if(window.$zoho.salesiq.ready=function(){typeof C=="function"&&C(),console.log("Zoho SalesIQ Ready"),typeof $zoho.salesiq.floatbutton!="undefined"&&$zoho.salesiq.floatbutton.visible("hide"),U("ready",h.readyLabel)},document.getElementById("zsiqscript"))return;let o=document.createElement("script");o.id="zsiqscript",o.defer=!0,o.src=h.scriptUrl+"?wc="+encodeURIComponent(h.widgetCode),o.onload=function(){console.log("SalesIQ script loaded.")},o.onerror=function(){console.error("Failed to load SalesIQ."),U("error",h.fallbackLabel)},document.head.appendChild(o)}window.openZohoAgent=function(C){if(!window.$zoho||!window.$zoho.salesiq){console.error("SalesIQ is not ready.");return}C&&$zoho.salesiq.visitor&&$zoho.salesiq.visitor.question(C),$zoho.salesiq.visitor&&($zoho.salesiq.visitor.firstname("firstname"),$zoho.salesiq.visitor.email("testuser@example.com"),$zoho.salesiq.visitor.contactnumber("+971500000000")),typeof $zoho.salesiq.floatbutton!="undefined"&&$zoho.salesiq.floatbutton.visible("show"),$zoho.salesiq.chat&&typeof $zoho.salesiq.chat.start=="function"&&$zoho.salesiq.chat.start()},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",O):O()})();(function(){"use strict";var h=`<style>\r
      .ri-account-circle-line,\r
      .ri-arrow-up-s-line,\r
      .ri-chat-voice-fill,\r
      .ri-lightbulb-flash-line,\r
      .ri-mic-fill,\r
      .ri-send-plane-2-fill,\r
      .ri-thumb-down-fill,\r
      .ri-thumb-up-fill {\r
        display: inline-block;\r
        width: 1em;\r
        height: 1em;\r
        vertical-align: -0.125em;\r
        background-color: currentColor;\r
        -webkit-mask: var(--ri-svg) center / contain no-repeat;\r
        mask: var(--ri-svg) center / contain no-repeat;\r
      }\r
      /* Suppress the font glyph (\\eXXX) so it does not render a tofu box on top */\r
      .ri-account-circle-line::before,\r
      .ri-arrow-up-s-line::before,\r
      .ri-chat-voice-fill::before,\r
      .ri-lightbulb-flash-line::before,\r
      .ri-mic-fill::before,\r
      .ri-send-plane-2-fill::before,\r
      .ri-thumb-down-fill::before,\r
      .ri-thumb-up-fill::before {\r
        content: "" !important;\r
      }\r
      .ri-account-circle-line {\r
        --ri-svg: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDEyMDAiPjxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAyMCkgc2NhbGUoMSAtMSkiIGQ9Ik02MDAgOTIwQzg3Ni4xNCA5MjAgMTEwMCA2OTYuMTQyNDk5OTk5OTk5OSAxMTAwIDQyMEMxMTAwIDE0My44NiA4NzYuMTQgLTgwIDYwMCAtODBDMzIzLjg1NzUgLTgwIDEwMCAxNDMuODYgMTAwIDQyMEMxMDAgNjk2LjE0MjQ5OTk5OTk5OTkgMzIzLjg1NzUgOTIwIDYwMCA5MjB6TTYwNy45ODUgMjIwQzUwNi4yMTUgMjIwIDQxNC41OTEgMTc2LjU2NSAzNTAuNjM4MDAwMDAwMDAwMSAxMDcuMjE5OTk5OTk5OTk5OUM0MTkuMDE5NSA1Mi42MyA1MDUuNyAyMCA2MDAgMjBDNjk4LjQ3NSAyMCA3ODguNjM1IDU1LjU4NSA4NTguMzI5OTk5OTk5OTk5OSAxMTQuNTk1Qzc5NC43OCAxNzkuNjI5OTk5OTk5OTk5OSA3MDYuMDk1IDIyMCA2MDcuOTg1IDIyMHpNNjAwIDgyMEMzNzkuMDg2IDgyMCAyMDAgNjQwLjkxNCAyMDAgNDIwQzIwMCAzMjkuNDY5OTk5OTk5OTk5OSAyMzAuMDc1IDI0NS45NjQ5OTk5OTk5OTk5IDI4MC43Nzg1IDE3OC45M0MzNjIuODE5NSAyNjUuNzk1MDAwMDAwMDAwMSA0NzkuMDcyIDMyMCA2MDcuOTg1IDMyMEM3MzIuMjA1IDMyMCA4NDQuNjY1IDI2OS42NyA5MjYuMDkgMTg4LjI5Qzk3Mi42MyAyNTMuNjY1IDEwMDAgMzMzLjYzNSAxMDAwIDQyMEMxMDAwIDY0MC45MTQgODIwLjkxNSA4MjAgNjAwIDgyMHpNNjAwIDc3MEM3MTAuNDU0OTk5OTk5OTk5OSA3NzAgODAwIDY4MC40NTcgODAwIDU3MEM4MDAgNDU5LjU0NTAwMDAwMDAwMDEgNzEwLjQ1NDk5OTk5OTk5OTkgMzcwIDYwMCAzNzBDNDg5LjU0MyAzNzAgNDAwIDQ1OS41NDUwMDAwMDAwMDAxIDQwMCA1NzBDNDAwIDY4MC40NTcgNDg5LjU0MyA3NzAgNjAwIDc3MHpNNjAwIDY3MEM1NDQuNzcgNjcwIDUwMCA2MjUuMjI4NDk5OTk5OTk5OSA1MDAgNTcwQzUwMCA1MTQuNzcgNTQ0Ljc3IDQ3MCA2MDAgNDcwQzY1NS4yMyA0NzAgNzAwIDUxNC43NyA3MDAgNTcwQzcwMCA2MjUuMjI4NDk5OTk5OTk5OSA2NTUuMjMgNjcwIDYwMCA2NzB6Ii8+PC9zdmc+);\r
      }\r
      .ri-arrow-up-s-line {\r
        --ri-svg: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDEyMDAiPjxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAyMCkgc2NhbGUoMSAtMSkiIGQ9Ik01OTkuOTk3NzUgNDczLjAzNUwzNTIuNTEyNzUgMjI1LjU0NUwyODEuODAyMjUgMjk2LjI1NUw1OTkuOTk3NzUgNjE0LjQ1NDk5OTk5OTk5OTlMOTE4LjE5Nzc1IDI5Ni4yNTVMODQ3LjQ4Nzc1IDIyNS41NDVMNTk5Ljk5Nzc1IDQ3My4wMzV6Ii8+PC9zdmc+);\r
      }\r
      .ri-chat-voice-fill {\r
        --ri-svg: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDEyMDAiPjxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAyMCkgc2NhbGUoMSAtMSkiIGQ9Ik0yNDYuNDQ2NSA2Ni40NDQ5OTk5OTk5OTk5QzE1NS45NjQ1IDE1Ni45MzAwMDAwMDAwMDAxIDEwMCAyODEuOTMgMTAwIDQyMEMxMDAgNjk2LjE0MjQ5OTk5OTk5OTkgMzIzLjg1NzUgOTIwIDYwMCA5MjBDODc2LjE0IDkyMCAxMTAwIDY5Ni4xNDI0OTk5OTk5OTk5IDExMDAgNDIwQzExMDAgMTQzLjg2IDg3Ni4xNCAtODAgNjAwIC04MEgxMDBMMjQ2LjQ0NjUgNjYuNDQ0OTk5OTk5OTk5OXpNNTUwIDcyMFYxMjBINjUwVjcyMEg1NTB6TTM1MCA1NzBWMjcwSDQ1MFY1NzBIMzUwek03NTAgNTcwVjI3MEg4NTBWNTcwSDc1MHoiLz48L3N2Zz4=);\r
      }\r
      .ri-lightbulb-flash-line {\r
        --ri-svg: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDEyMDAiPjxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAyMCkgc2NhbGUoMSAtMSkiIGQ9Ik00OTguNjU0IDE0NUg3MDEuMzQ1QzcwNy45NDQ5OTk5OTk5OTk5IDIwNS4wNzk5OTk5OTk5OTk5IDczOC42MDUgMjU0LjY3NSA3ODguMzggMzA4Ljg3Qzc5My45ODUgMzE0Ljk3MDAwMDAwMDAwMDEgODI5Ljk0IDM1Mi4xOCA4MzQuMjA1IDM1Ny40OTVDODc2LjU5IDQxMC4zNDUwMDAwMDAwMDAxIDkwMCA0NzUuNzUgOTAwIDU0NUM5MDAgNzEwLjY4NTUgNzY1LjY4NTAwMDAwMDAwMDEgODQ1IDYwMCA4NDVDNDM0LjMxNDUgODQ1IDMwMCA3MTAuNjg1NSAzMDAgNTQ1QzMwMCA0NzUuNzg1IDMyMy4zODcgNDEwLjQxNSAzNjUuNzMxIDM1Ny41ODAwMDAwMDAwMDAxQzM3MC4wMDIgMzUyLjI1IDQwNi4wNDA1IDMxNC45NCA0MTEuNTc3MDAwMDAwMDAwMSAzMDguOTFDNDYxLjM4MyAyNTQuNjggNDkyLjA1MTUgMjA1LjA3OTk5OTk5OTk5OTkgNDk4LjY1NCAxNDV6TTcwMCA0NUg1MDBWLTVINzAwVjQ1ek0yODcuNjk3NSAyOTUuMDRDMjMyLjgyMjUgMzYzLjUxNSAyMDAgNDUwLjQyNSAyMDAgNTQ1QzIwMCA3NjUuOTE0IDM3OS4wODYgOTQ1IDYwMCA5NDVDODIwLjkxNSA5NDUgMTAwMCA3NjUuOTE0IDEwMDAgNTQ1QzEwMDAgNDUwLjM3NSA5NjcuMTQgMzYzLjQyNSA5MTIuMjE1IDI5NC45M0M4ODEuMTk5OTk5OTk5OTk5OSAyNTYuMjYgODAwIDE5NSA4MDAgMTIwVi01QzgwMCAtNjAuMjMgNzU1LjIzIC0xMDUgNzAwIC0xMDVINTAwQzQ0NC43NzE1IC0xMDUgNDAwIC02MC4yMyA0MDAgLTVWMTIwQzQwMCAxOTUgMzE4LjcyOSAyNTYuMzIwMDAwMDAwMDAwMSAyODcuNjk3NSAyOTUuMDR6TTY1MCA1NDQuNzZINzc1TDU1MCAyNDQuNzZWNDQ0Ljc2SDQyNUw2NTAgNzQ1VjU0NC43NnoiLz48L3N2Zz4=);\r
      }\r
      .ri-mic-fill {\r
        --ri-svg: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDEyMDAiPjxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAyMCkgc2NhbGUoMSAtMSkiIGQ9Ik02MDAuMDAyNzUgOTcwQzczOC4wNzI3NSA5NzAgODUwLjAwMjc1IDg1OC4wNzEgODUwLjAwMjc1IDcyMFY1MjBDODUwLjAwMjc1IDM4MS45MyA3MzguMDcyNzUgMjcwIDYwMC4wMDI3NSAyNzBDNDYxLjkyOTI1IDI3MCAzNTAuMDAwNzUwMDAwMDAwMSAzODEuOTMgMzUwLjAwMDc1MDAwMDAwMDEgNTIwVjcyMEMzNTAuMDAwNzUwMDAwMDAwMSA4NTguMDcxIDQ2MS45MjkyNSA5NzAgNjAwLjAwMjc1IDk3MHpNMTUyLjc0NzI1IDQ3MEgyNTMuNTQ1MjVDMjc3LjgwNjc1IDMwMC4zODUgNDIzLjY3NzI1MDAwMDAwMDEgMTcwIDYwMC4wMDI3NSAxNzBDNzc2LjMyMjc0OTk5OTk5OTkgMTcwIDkyMi4xOTI3NSAzMDAuMzg1IDk0Ni40NTc3NSA0NzBIMTA0Ny4yNTI3NUMxMDI0LjE5Nzc1IDI2MS40MiA4NTguNTgyNzQ5OTk5OTk5OSA5NS44MDUwMDAwMDAwMDAxIDY1MC4wMDI3NSA3Mi43NDVWLTEzMEg1NTAuMDAyNzVWNzIuNzQ1QzM0MS40MTk3NSA5NS44MDUwMDAwMDAwMDAxIDE3NS44MDQ3NSAyNjEuNDIgMTUyLjc0NzI1IDQ3MHoiLz48L3N2Zz4=);\r
      }\r
      .ri-send-plane-2-fill {\r
        --ri-svg: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDEyMDAiPjxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAyMCkgc2NhbGUoMSAtMSkiIGQ9Ik0xMTMuNDM1MjMyNTA0OTI2NiAzNzAuMDA0MzQ2MjY5ODU3NUg0MTMuNDM1MjMyNTA0OTI2NlY0NzAuMDA0MzQ2MjY5ODU3NUgxMTMuNDM1MjMyNTA0OTI2NlY5MjcuNzIwMzQ2MjY5ODU3NEMxMTMuNDM1MjMyNTA0OTI2NiA5NDEuNTI3MzQ2MjY5ODU3NiAxMjQuNjI4MjMyNTA0OTI2NiA5NTIuNzIwMzQ2MjY5ODU3NCAxMzguNDM1MjMyNTA0OTI2NiA5NTIuNzIwMzQ2MjY5ODU3NEMxNDIuNjQ3NzMyNTA0OTI2NiA5NTIuNzIwMzQ2MjY5ODU3NCAxNDYuNzkyMjMyNTA0OTI2NiA5NTEuNjU1ODQ2MjY5ODU3NiAxNTAuNDgzMjMyNTA0OTI2NiA5NDkuNjI1ODQ2MjY5ODU3NEwxMDczLjYwNTIzMjUwNDkyNjMgNDQxLjkwOTM0NjI2OTg1NzVDMTA4NS43MDUyMzI1MDQ5MjY3IDQzNS4yNTQzNDYyNjk4NTc1IDEwOTAuMTIwMjMyNTA0OTI2NyA0MjAuMDU0MzQ2MjY5ODU3NSAxMDgzLjQ2NTIzMjUwNDkyNjUgNDA3Ljk1NDM0NjI2OTg1NzVDMTA4MS4xODAyMzI1MDQ5MjY2IDQwMy43OTkzNDYyNjk4NTc1IDEwNzcuNzYwMjMyNTA0OTI2NSA0MDAuMzc5MzQ2MjY5ODU3NSAxMDczLjYwNTIzMjUwNDkyNjMgMzk4LjA5NDM0NjI2OTg1NzVMMTUwLjQ4MzIzMjUwNDkyNjYgLTEwOS42MjA2NTM3MzAxNDI3QzEzOC4zODUyMzI1MDQ5MjY2IC0xMTYuMjc1NjUzNzMwMTQyNiAxMjMuMTgzNzMyNTA0OTI2NiAtMTExLjg2MDY1MzczMDE0MjQgMTE2LjUyOTczMjUwNDkyNjYgLTk5Ljc2NTY1MzczMDE0MjRDMTE0LjQ5OTczMjUwNDkyNjYgLTk2LjA3MDY1MzczMDE0MjUgMTEzLjQzNTIzMjUwNDkyNjYgLTkxLjkzMDY1MzczMDE0MjYgMTEzLjQzNTIzMjUwNDkyNjYgLTg3LjcxNTY1MzczMDE0MjVWMzcwLjAwNDM0NjI2OTg1NzV6Ii8+PC9zdmc+);\r
      }\r
      .ri-thumb-down-fill {\r
        --ri-svg: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDEyMDAiPjxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAyMCkgc2NhbGUoMSAtMSkiIGQ9Ik0xMTAwIDMxNS45OTUyOTE5OTA0MTI5SDk1MFY5MTUuOTk1MjkxOTkwNDEyOUgxMTAwQzExMjcuNjE1IDkxNS45OTUyOTE5OTA0MTI5IDExNTAgODkzLjYwOTI5MTk5MDQxMjkgMTE1MCA4NjUuOTk1MjkxOTkwNDEyOVYzNjUuOTk1MjkxOTkwNDEyOUMxMTUwIDMzOC4zODAyOTE5OTA0MTI5IDExMjcuNjE1IDMxNS45OTUyOTE5OTA0MTI5IDExMDAgMzE1Ljk5NTI5MTk5MDQxMjl6TTgzNS4zNTUgMjUxLjM1MDI5MTk5MDQxM0w1MTUuMzI5OTk5OTk5OTk5OSAtNjguNjc0NzA4MDA5NTg3MkM1MDYuNTM1IC03Ny40Njk3MDgwMDk1ODcgNDkyLjYwNyAtNzguNDU5NzA4MDA5NTg3IDQ4Mi42NTM5OTk5OTk5OTk5IC03MC45OTQ3MDgwMDk1ODcxTDQ0MC4wMjUgLTM5LjAyNDcwODAwOTU4NzFDNDE1Ljc5IC0yMC44NDk3MDgwMDk1ODcxIDQwNC44Njk1IDEwLjEyNTI5MTk5MDQxMyA0MTIuMzQzIDM5LjQ4MDI5MTk5MDQxMjhMNDcwLjAwODUgMjY1Ljk5NTI5MTk5MDQxMjlIMTUwQzk0Ljc3MTUgMjY1Ljk5NTI5MTk5MDQxMjkgNTAgMzEwLjc2NTI5MTk5MDQxMjkgNTAgMzY1Ljk5NTI5MTk5MDQxMjlWNDcxLjIxMDI5MTk5MDQxMjlDNTAgNDg0LjI3NTI5MTk5MDQxMjkgNTIuNTU5IDQ5Ny4yMTAyOTE5OTA0MTI5IDU3LjUzMiA1MDkuMjg1MjkxOTkwNDEyOUwyMTIuMjUwNSA4ODUuMDMyNzkxOTkwNDEzQzIxOS45NjUgOTAzLjc2Nzc5MTk5MDQxMjggMjM4LjIyMzUgOTE1Ljk5NTI5MTk5MDQxMjkgMjU4LjQ4NDUwMDAwMDAwMDEgOTE1Ljk5NTI5MTk5MDQxMjlIODAwQzgyNy42MTQ5OTk5OTk5OTk5IDkxNS45OTUyOTE5OTA0MTI5IDg1MCA4OTMuNjA5MjkxOTkwNDEyOSA4NTAgODY1Ljk5NTI5MTk5MDQxMjlWMjg2LjcwNTI5MTk5MDQxMjlDODUwIDI3My40NDUyOTE5OTA0MTI5IDg0NC43MyAyNjAuNzI1MjkxOTkwNDEzIDgzNS4zNTUgMjUxLjM1MDI5MTk5MDQxM3oiLz48L3N2Zz4=);\r
      }\r
      .ri-thumb-up-fill {\r
        --ri-svg: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDEyMDAiPjxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgMTAyMCkgc2NhbGUoMSAtMSkiIGQ9Ik0xMDAgNTI0LjAwNTQyMzUxNzY0MjhIMjUwVi03NS45OTYwNzY0ODIzNTcySDEwMEM3Mi4zODYgLTc1Ljk5NjA3NjQ4MjM1NzIgNTAgLTUzLjYxMTA3NjQ4MjM1NzIgNTAgLTI1Ljk5NjA3NjQ4MjM1NzJWNDc0LjAwNTQyMzUxNzY0MjlDNTAgNTAxLjYxOTQyMzUxNzY0MjggNzIuMzg2IDUyNC4wMDU0MjM1MTc2NDI4IDEwMCA1MjQuMDA1NDIzNTE3NjQyOHpNMzY0LjY0NDUgNTg4LjY0OTkyMzUxNzY0MjdMNjg0LjY3MDAwMDAwMDAwMDEgOTA4LjY3MzQyMzUxNzY0MjhDNjkzLjQ2NSA5MTcuNDcwOTIzNTE3NjQyNyA3MDcuMzk1IDkxOC40NjA0MjM1MTc2NDI4IDcxNy4zNDUgOTEwLjk5NTkyMzUxNzY0MjhMNzU5Ljk3NSA4NzkuMDIzOTIzNTE3NjQyN0M3ODQuMjEgODYwLjg0NzkyMzUxNzY0MjggNzk1LjEzIDgyOS44Nzc0MjM1MTc2NDI5IDc4Ny42NTUgODAwLjUyMDkyMzUxNzY0MjhMNzI5Ljk5IDU3NC4wMDU0MjM1MTc2NDI4SDEwNTBDMTEwNS4yMyA1NzQuMDA1NDIzNTE3NjQyOCAxMTUwIDUyOS4yMzM5MjM1MTc2NDI4IDExNTAgNDc0LjAwNTQyMzUxNzY0MjlWMzY4Ljc4ODkyMzUxNzY0MjhDMTE1MCAzNTUuNzIzOTIzNTE3NjQyOSAxMTQ3LjQzOTk5OTk5OTk5OTggMzQyLjc4ODkyMzUxNzY0MjggMTE0Mi40NyAzMzAuNzEzOTIzNTE3NjQyOUw5ODcuNzUgLTQ1LjAzMTA3NjQ4MjM1NzNDOTgwLjAzNSAtNjMuNzY2MDc2NDgyMzU3MiA5NjEuNzc0OTk5OTk5OTk5NyAtNzUuOTk2MDc2NDgyMzU3MiA5NDEuNTE1MDAwMDAwMDAwMiAtNzUuOTk2MDc2NDgyMzU3Mkg0MDBDMzcyLjM4NiAtNzUuOTk2MDc2NDgyMzU3MiAzNTAgLTUzLjYxMTA3NjQ4MjM1NzIgMzUwIC0yNS45OTYwNzY0ODIzNTcyVjU1My4yOTQ0MjM1MTc2NDI4QzM1MCA1NjYuNTU1NDIzNTE3NjQyOCAzNTUuMjY4MDAwMDAwMDAwMSA1NzkuMjcyOTIzNTE3NjQyOCAzNjQuNjQ0NSA1ODguNjQ5OTIzNTE3NjQyN3oiLz48L3N2Zz4=);\r
      }\r
    
\r
      * {\r
        margin: 0;\r
        padding: 0;\r
        box-sizing: border-box;\r
      }\r
\r
      :host {\r
        --primary-color: #003e91;\r
        --new-primary-color: #8094E6;\r
        --accent-color: #eaf3ff;\r
        --text-color: #ffffff;\r
        --selected-feedback-color: #74c4c4;\r
        --head-bg-color: #962aab;\r
        --head-text-color: #000;\r
        --resp-bg-color: #54c0b8;\r
        --resp-text-color: #b25353;\r
        --message-bg-color: #946dd0;\r
        --message-text-color: #fbc724;\r
        --send-btn-color: #ccce83;\r
        --send-btn-active-color: #933e60;\r
        --send-btn-disabled-color: #a39999;\r
        --fedbck-submit-btn-text-color: #ffffff;\r
        --fedbck-submit-btn-bg-color: #1e3a9f;\r
        --welcome-popup-icon-text-color: #000000;\r
        --suggestion-title-color: var(--primary-color);\r
        --suggestion-bg-color: var(--message-bg-color);\r
        --suggestion-text-color: var(--message-text-color);\r
        --suggestion-arrow-color: var(--head-bg-color);\r
      }\r
      \r
      \r
\r
      \r
\r
      \r
\r
      \r
      :host {\r
        font-family:\r
          'Georama', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\r
        /* background: rgb(189, 185, 185);\r
          height: 100vh;\r
          display: flex;\r
          align-items: center;\r
          justify-content: center;\r
          padding: 20px; */\r
      }\r
\r
      [dir="rtl"],\r
      [lang="ar"] {\r
        font-family: 'Almarai', sans-serif;\r
      }\r
      #popup-icon {\r
        position: fixed;\r
        display: none;\r
        width: fit-content;\r
        height: 60px;\r
        bottom: 10px;\r
        right: 10px;\r
        gap: 8px; /* space between logo and text */\r
        border-radius: 25px; /* rounded edges */\r
        padding: 8px 12px; /* padding for better look */\r
        cursor: pointer;\r
        font-size: 16px;\r
        font-family: sans-serif;\r
        color: var(--head-text-color);\r
        align-items: center;\r
      }\r
\r
      #popup-icon img.luncherIcon {\r
        width: 50px;\r
        height: 50px;\r
      }\r
      .welcom-popop-color {\r
        color: var(--head-bg-color);\r
      }\r
      #popup-icon .popup-icon {\r
        font-size: 50px;\r
        color: var(--head-bg-color);\r
      }\r
\r
      .chat-container {\r
        /* margin: 10px 0px; */\r
        display: none;\r
        position: fixed;\r
        right: 55px;\r
        bottom: 50px;\r
        min-width: 415px;\r
        /* width: 100%;*/\r
        /* max-width: 415px;  */\r
        height: 90vh;\r
        max-height: 700px;\r
        background: white;\r
        border-radius: 20px;\r
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);\r
        /* display: flex; */\r
        flex-direction: column;\r
        overflow: hidden;\r
      }\r
\r
      #chat-resizer {\r
        width: 5px;\r
        cursor: ew-resize;\r
        position: absolute;\r
        top: 0;\r
        bottom: 0;\r
        background: transparent;\r
        z-index: 10;\r
      }\r
      .left #chat-resizer {\r
        right: 0;\r
      }\r
      .right #chat-resizer {\r
        left: 0;\r
      }\r
\r
      .chat-header {\r
        background: var(--head-bg-color);\r
        color: var(--head-text-color);\r
        padding: 20px;\r
        display: flex;\r
        align-items: center;\r
        justify-content: space-between;\r
        flex-shrink: 0;\r
      }\r
\r
      .header-left {\r
        display: flex;\r
        align-items: center;\r
        gap: 12px;\r
      }\r
\r
      .logo {\r
        width: 40px;\r
        height: 40px;\r
        border-radius: 50%;\r
      }\r
      .luncherIcon {\r
        width: 40px;\r
        height: 40px;\r
        border-radius: 50%;\r
      }\r
\r
      .header-title {\r
        font-size: 18px;\r
        font-weight: 600;\r
      }\r
\r
      .close-btn {\r
        background: none;\r
        border: none;\r
        color: var(--head-text-color);\r
        font-size: 24px;\r
        cursor: pointer;\r
        padding: 5px;\r
      }\r
\r
      /* Modified chat content to handle dynamic input positioning */\r
      .chat-content {\r
        flex: 1;\r
        display: flex;\r
        flex-direction: column;\r
        overflow: hidden;\r
        position: relative;\r
        background-image: var(--chat-widget-bg-image, none);\r
        background-size: cover;\r
        background-position: center;\r
        background-repeat: no-repeat;\r
      }\r
\r
      .content-area {\r
        flex: 1;\r
        overflow-y: auto;\r
        scroll-behavior: smooth;\r
      }\r
\r
      /* Modified welcome section to include input initially */\r
      .welcome-section {\r
        padding: 30px 20px 20px;\r
        text-align: center;\r
        min-height: 100%;\r
        display: flex;\r
        flex-direction: column;\r
      }\r
\r
      .welcome-title {\r
        color: var(--primary-color);\r
        font-size: 22px;\r
        font-weight: 600;\r
        line-height: 1.3;\r
        text-align: start;\r
        /* max-width: 350px; */\r
      }\r
\r
      .suggestions-section {\r
        padding: 0;\r
        flex: 1;\r
      }\r
\r
      .suggestions-title {\r
        color: var(--suggestion-title-color);\r
        font-size: 18px;\r
        font-weight: 600;\r
        margin-bottom: 20px;\r
        text-align: start;\r
      }\r
\r
      .takaful-theme .suggestions-title {\r
        font-size: 0.875rem; /* text-sm */\r
      }\r
\r
      .suggestion-item {\r
        background: var(--suggestion-bg-color);\r
        border: 1px solid #F5F5F5;\r
        border-radius: 10px;\r
        padding: 12px 20px;\r
        margin-bottom: 12px;\r
        color: var(--suggestion-text-color);\r
        cursor: pointer;\r
        transition: all 0.2s;\r
        text-align: start;\r
        font-size: 15px;\r
        font-weight: 500;\r
      }\r
\r
      .suggestion-item:hover {\r
        transform: translateY(-1px);\r
        box-shadow: 0 2px 8px rgba(37, 99, 235, 0.1);\r
      }\r
\r
      .chat-suggestions {\r
        background: #f8fafc;\r
        /* border: 1px solid #003e9138; */\r
        border-radius: 10px;\r
        padding: 5px 20px;\r
        margin-bottom: 5px;\r
        color: #64748b;\r
        cursor: pointer;\r
        transition: all 0.2s;\r
        text-align: left;\r
        font-size: 15px;\r
        font-weight: 400;\r
      }\r
      .chat-suggestions:hover {\r
        background: #f1f5f9;\r
        border-color: #003e9138;\r
        color: var(--primary-color);\r
        transform: translateY(-1px);\r
        box-shadow: 0 2px 8px rgba(37, 99, 235, 0.1);\r
      }\r
\r
      /* Browse suggested questions toggle button */\r
      .browse-questions-btn {\r
        display: flex;\r
        align-items: center;\r
        justify-content: center;\r
        gap: 8px;\r
        width: 100%;\r
        background: white;\r
        border: none;\r
        border-radius: 12px;\r
        padding: 10px 16px;\r
        margin-bottom: 8px;\r
        color: var(--primary-color);\r
        font-size: 14px;\r
        font-weight: 500;\r
        cursor: pointer;\r
        transition: all 0.2s ease;\r
        font-family: inherit;\r
      }\r
\r
      .browse-questions-btn:hover {\r
        /* background: #f1f5f9; */\r
        box-shadow: 0 2px 8px rgba(37, 99, 235, 0.1);\r
      }\r
\r
      .browse-questions-btn .browse-label {\r
        text-align: center;\r
      }\r
\r
      .browse-questions-btn .browse-chevron {\r
        font-size: 18px;\r
        transition: transform 0.3s ease;\r
      }\r
\r
      .browse-questions-btn.open .browse-chevron {\r
        transform: rotate(180deg);\r
      }\r
\r
      /*  Takaful: browse panel questions to match main suggested questions  */\r
      .takaful-theme .browse-questions-btn {\r
        color: var(--head-bg-color);\r
        border: 1px solid #F0F0F0;\r
        font-weight: 600;\r
      }\r
\r
      .takaful-theme .chat-suggestions {\r
        background: var(--suggestion-bg-color);\r
        border: 1px solid #F5F5F5;\r
        border-radius: 10px;\r
        padding: 10px 16px;\r
        margin-bottom: 6px;\r
        color: var(--suggestion-text-color);\r
        font-weight: 500;\r
        font-size: 14px;\r
        display: flex;\r
        align-items: center;\r
        justify-content: space-between;\r
        box-shadow: none;\r
        transform: none;\r
      }\r
\r
      .takaful-theme .chat-suggestions::after {\r
        content: "\\203A";\r
        font-size: 18px;\r
        color: var(--suggestion-arrow-color);\r
        opacity: 0.6;\r
        flex-shrink: 0;\r
        margin-left: 8px;\r
      }\r
\r
      .takaful-theme .chat-suggestions:hover {\r
        opacity: 0.9;\r
        transform: none;\r
        box-shadow: none;\r
      }\r
\r
      /* Collapsible panel that slides the questions up above the button */\r
      .suggestions-popover {\r
        display: flex;\r
        flex-direction: column;\r
        gap: 6px;\r
        max-height: 0;\r
        opacity: 0;\r
        overflow: hidden;\r
        transform: translateY(12px);\r
        transition:\r
          max-height 0.35s ease,\r
          opacity 0.3s ease,\r
          transform 0.35s ease,\r
          margin-bottom 0.35s ease;\r
      }\r
\r
      .suggestions-popover.open {\r
        max-height: 320px;\r
        opacity: 1;\r
        transform: translateY(0);\r
        overflow-y: auto;\r
        margin-bottom: 8px;\r
      }\r
      .chat-messages {\r
        padding: 20px;\r
        display: none;\r
        min-height: 100%;\r
      }\r
\r
      .chat-messages.active {\r
        display: block;\r
      }\r
      /* Chat Alert */\r
      .limit-text-info {\r
        display: none;\r
        background: linear-gradient(135deg, #fff1f2, #ffe4e6);\r
        border: 1px solid #fecaca;\r
        border-radius: 12px;\r
        padding: 10px 18px;\r
        margin-bottom: 14px;\r
        color: #dc2626;\r
        text-align: center;\r
        font-size: 14px;\r
        font-weight: 500;\r
        cursor: default;\r
        box-shadow: 0 4px 12px rgba(220, 38, 38, 0.12);\r
      }\r
\r
      .message-input-container {\r
        /* background: white; */\r
        padding: 20px;\r
        /* border-top: 1px solid #e5e7eb; */\r
        flex-shrink: 0;\r
        transition: all 0.3s ease;\r
      }\r
\r
      .welcome-message-input-container {\r
        /* background: white; */\r
        padding: 10px 0px;\r
        flex-shrink: 0;\r
        transition: all 0.3s ease;\r
      }\r
      .justify-end {\r
        justify-content: space-between;\r
      }\r
\r
      /* Added class for when input is in welcome section */\r
      .message-input-container.in-welcome {\r
        border-top: none;\r
        position: static;\r
      }\r
\r
      /* Added class for when input is fixed at bottom */\r
      .message-input-container.fixed-bottom {\r
        position: sticky;\r
        bottom: 0;\r
      }\r
\r
      .input-wrapper {\r
        position: relative;\r
        display: flex;\r
        align-items: center;\r
        border: 2px solid #d1d5db;\r
        border-radius: 16px;\r
        padding: 14px 20px;\r
        background: white;\r
        transition: all 0.2s;\r
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);\r
      }\r
\r
      .input-wrapper:focus-within {\r
        border-color: var(--message-bg-color);\r
        box-shadow: 0 2px 12px rgba(37, 99, 235, 0.15);\r
      }\r
\r
      .message-input {\r
        flex: 1;\r
        border: none;\r
        outline: none;\r
        font-size: 16px;\r
        color: #374151;\r
        background: transparent;\r
        min-height: 20px;\r
      }\r
\r
      .message-input::placeholder {\r
        color: #9ca3af;\r
        font-weight: 400;\r
      }\r
\r
      .input-actions {\r
        display: flex;\r
        align-items: center;\r
        justify-content: center;\r
        text-align: center;\r
        gap: 8px;\r
        margin-left: 12px;\r
      }\r
\r
      .input-disabled {\r
        pointer-events: none;\r
        color: var(--send-btn-disabled-color) !important;\r
      }\r
      /* Updated action buttons to match exact design with proper icons */\r
      .action-btn {\r
        /* width: 30px;\r
          height: 30px; */\r
        font-size: 24px;\r
        color: var(--send-btn-color);\r
        cursor: pointer;\r
        transition: all 0.2s;\r
      }\r
      [dir="rtl"] .action-btn {\r
        transform: rotateY(180deg);\r
      }\r
\r
      .action-btn:hover {\r
        transform: scale(1.05);\r
        color: var(--send-btn-active-color);\r
      }\r
\r
      .action-btn:active {\r
        transform: scale(0.95);\r
        cursor: pointer;\r
      }\r
\r
      .action-btn.recording {\r
        color: red;\r
        animation: pulse 1.5s infinite;\r
      }\r
\r
      @keyframes pulse {\r
        0%,\r
        100% {\r
          opacity: 1;\r
          transform: scale(1);\r
        }\r
\r
        50% {\r
          opacity: 0.8;\r
          transform: scale(1.05);\r
        }\r
      }\r
\r
      .message {\r
        margin-bottom: 20px;\r
      }\r
\r
      .message.user {\r
        display: flex;\r
        justify-content: flex-end;\r
        align-items: flex-start;\r
        gap: 8px;\r
        flex-direction: column;\r
      }\r
\r
      .message.bot {\r
        display: flex;\r
        align-items: flex-start;\r
        gap: 12px;\r
        flex-direction: column;\r
      }\r
\r
      .message.user {\r
        display: flex;\r
        align-items: flex-end;\r
        gap: 12px;\r
        flex-direction: column;\r
      }\r
\r
      /* Modified message content layout for better time display */\r
      .message-wrapper {\r
        display: flex;\r
        align-items: flex-start;\r
        gap: 12px;\r
        width: 100%;\r
      }\r
\r
      .message-wrapper-bot {\r
        display: flex;\r
        align-items: flex-start;\r
        gap: 4px;\r
        /* max-width: 90%; */\r
      }\r
\r
      .user-message {\r
        display: flex;\r
        flex-direction: column;\r
        /* \u{1F448} yeh line add karo */\r
        max-width: 70%;\r
      }\r
\r
      .message.user .message-wrapper {\r
        justify-content: flex-end;\r
        gap: 8px;\r
      }\r
\r
      .message-content {\r
        /* max-width: 75%; */\r
        padding: 12px 16px;\r
        border-radius: 18px;\r
        font-size: 14px;\r
        line-height: 1.5;\r
        word-wrap: break-word;\r
      }\r
\r
      .message-content ul {\r
        list-style-type: none;\r
        padding-left: 0;\r
        margin: 0;\r
      }\r
      .message-content li {\r
        list-style-type: none;\r
        padding-left: 0;\r
        margin: 0;\r
      }\r
\r
      .dps-gallery {\r
        display: grid;\r
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\r
        grid-auto-rows: 150px;\r
        gap: 10px;\r
        justify-items: center;\r
        align-items: center;\r
        padding: 10px;\r
      }\r
\r
      .dps-img {\r
        width: 100%;\r
        height: 100%;\r
        max-width: 200px;\r
        border-radius: 8px;\r
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);\r
        transition: transform 0.3s ease;\r
      }\r
\r
      .dps-img:hover {\r
        transform: scale(1.05);\r
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);\r
      }\r
\r
      .takaful-theme .message.user .message-content {\r
        background: var(--message-bg-color);\r
        color: var(--message-text-color);\r
        border-top-right-radius: 4px;\r
      }\r
\r
      .takaful-theme .message.bot .message-content {\r
       border-radius: 4px 16px 16px 16px;\r
       border: 1px solid var(--colors-gray-light-mode-50, #FAFAFA);\r
       background: var(--Colors-Base-white, #FFF);\r
       box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.10), 0 1px 2px -1px rgba(0, 0, 0, 0.10);\r
      }\r
\r
      /* Updated message time styling to appear below messages */\r
      .message-time {\r
        font-size: 12px;\r
        color: #9ca3af;\r
        margin-top: 4px;\r
        align-self: flex-end;\r
      }\r
\r
      .message.bot .message-time {\r
        align-self: flex-start;\r
        margin-left: 44px;\r
      }\r
\r
      .message-footer {\r
        display: flex;\r
        align-items: center;\r
        justify-content: space-between;\r
      }\r
\r
     \r
      .message.bot .message-footer .message-time {\r
        margin-left: 0;\r
        align-self: auto;\r
      }\r
\r
      /* In Takaful mode reverse the order so time is on the left, copy on the right */\r
      .takaful-theme .message-footer {\r
        flex-direction: row-reverse;\r
      }\r
\r
      .bot-avatar {\r
        border-radius: 50%;\r
        /* border: 2px solid var(--resp-bg-color); */\r
        /* background: white; */\r
        /* padding: 5px; */\r
        display: flex;\r
        align-items: center;\r
        justify-content: center;\r
        font-size: 16px;\r
        flex-shrink: 0;\r
      }\r
\r
      .bot-avatar-img {\r
        font-size: xx-large;\r
        display: flex;\r
        align-items: center;\r
        justify-content: center;\r
        color: var(--resp-bg-color);\r
        /* color: #9ca3af; */\r
      }\r
\r
      .user-avatar {\r
        /* width: 46px;\r
          height: 46px; */\r
        font-size: 48px;\r
        color: var(--message-bg-color);\r
        /* border-radius: 50%; */\r
      }\r
\r
      .copy-btn {\r
        background: none;\r
        border: none;\r
        color: #9ca3af;\r
        font-size: 12px;\r
        cursor: pointer;\r
        transition: color 0.2s;\r
      }\r
\r
      .copy-btn:hover {\r
        color: var(--primary-color);\r
      }\r
\r
      .loading {\r
        display: flex;\r
        align-items: center;\r
        gap: 4px;\r
        padding: 12px 16px;\r
      }\r
\r
      .loading-dot {\r
        width: 6px;\r
        height: 6px;\r
        background: #9ca3af;\r
        border-radius: 50%;\r
        animation: loading 1.4s infinite ease-in-out;\r
      }\r
\r
      .loading-dot:nth-child(1) {\r
        animation-delay: -0.32s;\r
      }\r
\r
      .loading-dot:nth-child(2) {\r
        animation-delay: -0.16s;\r
      }\r
\r
      @keyframes loading {\r
        0%,\r
        80%,\r
        100% {\r
          transform: scale(0);\r
        }\r
\r
        40% {\r
          transform: scale(1);\r
        }\r
      }\r
\r
      @keyframes spin {\r
        from {\r
          transform: translate(-50%, -50%) rotate(0deg);\r
        }\r
        to {\r
          transform: translate(-50%, -50%) rotate(360deg);\r
        }\r
      }\r
\r
      .img-skeleton {\r
        background: #eee;\r
        border-radius: 8px;\r
        animation: pulse 1.5s infinite;\r
      }\r
\r
      /* Updated mobile responsive design */\r
      @media (max-width: 640px) {\r
        .chat-container {\r
          height: 95vh;\r
          max-height: none;\r
          border-radius: 15px;\r
        }\r
\r
        .welcome-title {\r
          font-size: 20px;\r
          /* margin-bottom: 25px; */\r
        }\r
\r
        .suggestion-item {\r
          padding: 10px 18px;\r
          font-size: 14px;\r
        }\r
\r
        .input-wrapper {\r
          padding: 12px 18px;\r
        }\r
\r
        .action-btn {\r
          width: 40px;\r
          height: 40px;\r
        }\r
      }\r
\r
      @media (max-width: 480px) {\r
        .input-wrapper {\r
          padding: 10px 15px;\r
        }\r
\r
        .action-btn {\r
          width: 36px;\r
          height: 24px;\r
        }\r
\r
        .message-input {\r
          font-size: 16px;\r
          /* Prevent zoom on iOS */\r
        }\r
      }\r
\r
      /* Added feedback modal styles */\r
      .modal-overlay {\r
        position: absolute;\r
        top: 0;\r
        left: 0;\r
        width: 100%;\r
        height: 100%;\r
        background: rgba(0, 0, 0, 0.5);\r
        display: none;\r
        align-items: center;\r
        justify-content: center;\r
        z-index: 1000;\r
      }\r
\r
      .feedback-modal {\r
        background: white;\r
        border-radius: 16px;\r
        /* border: 2px solid var(--primary-color); */\r
        padding: 24px;\r
        width: 90%;\r
        max-width: 320px;\r
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);\r
        position: relative;\r
      }\r
\r
      .end-chat-btn {\r
        background: var(--head-text-color);\r
        border: 1px solid var(--head-text-color);\r
        padding: 4px 6px;\r
        border-radius: 7px;\r
        font-size: 14px;\r
        color: var(--head-bg-color);\r
        cursor: pointer;\r
      }\r
\r
      .end-chat-btn:hover {\r
        /* background: var(--accent-color); */\r
        transition: transform 0.3s ease;\r
      }\r
\r
      .modal-close {\r
        position: absolute;\r
        top: 16px;\r
        right: 16px;\r
        background: none;\r
        border: none;\r
        font-size: 20px;\r
        color: var(--primary-color);\r
        cursor: pointer;\r
        width: 24px;\r
        height: 24px;\r
        display: flex;\r
        align-items: center;\r
        justify-content: center;\r
      }\r
\r
      .modal-title {\r
        font-size: 18px;\r
        font-weight: 600;\r
        color: var(--new-primary-color);\r
        margin-bottom: 8px;\r
        text-align: center;\r
      }\r
\r
      .modal-subtitle {\r
        font-size: 14px;\r
        color: var(--new-primary-color);\r
        margin-bottom: 20px;\r
        text-align: center;\r
      }\r
\r
      .rating-buttons {\r
        display: flex;\r
        gap: 40px;\r
        justify-content: center;\r
        margin-bottom: 20px;\r
      }\r
      .ratings-border {\r
        border: 2px solid var(--primary-color);\r
        border-radius: 50%;\r
        /* padding: 3px; */\r
        background-color: white;\r
        width: 50px;\r
        height: 50px;\r
        display: flex;\r
        align-items: center;\r
        justify-content: center;\r
      }\r
      .ratings-border.selected {\r
        border: 2px solid var(--selected-feedback-color);\r
        /* border-color: var(--primary-color); */\r
      }\r
\r
      .rating-btn {\r
        cursor: pointer;\r
        overflow: hidden;\r
        font-size: 32px;\r
        transition: all 0.2s;\r
        color: var(--primary-color);\r
      }\r
\r
      .rating-btn:hover {\r
        border-color: var(--primary-color);\r
        /* background: #f0f9ff; */\r
      }\r
\r
      .rating-btn.selected {\r
        border-color: var(--primary-color);\r
        /* background: var(--primary-color); */\r
        color: var(--selected-feedback-color);\r
      }\r
\r
      .feedback-textarea {\r
        width: 100%;\r
        min-height: 80px;\r
        border: 1px solid gray;\r
        border-radius: 8px;\r
        padding: 12px;\r
        font-size: 13px;\r
        resize: none;\r
        margin-bottom: 20px;\r
        font-family: inherit;\r
      }\r
\r
      .feedback-textarea:focus {\r
        outline: none;\r
        border-color: var(--message-bg-color);\r
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);\r
      }\r
\r
      .submit-btn {\r
        width: 100%;\r
        background: var(--fedbck-submit-btn-bg-color);\r
        color: var(--fedbck-submit-btn-text-color);\r
        border: none;\r
        padding: 12px;\r
        border-radius: 8px;\r
        font-size: 14px;\r
        font-weight: 500;\r
        cursor: pointer;\r
        transition: background-color 0.2s;\r
      }\r
\r
      .submit-btn:hover {\r
        background: var(--fedbck-submit-btn-bg-color);\r
        opacity: 0.8;\r
      }\r
\r
      .content-area::-webkit-scrollbar {\r
        width: 3px;\r
      }\r
\r
      .content-area::-webkit-scrollbar-track {\r
        background: transparent;\r
      }\r
\r
      .content-area::-webkit-scrollbar-thumb {\r
        background: rgba(0, 0, 0, 0.2);\r
        border-radius: 10px;\r
      }\r
\r
      .content-area::-webkit-scrollbar-thumb:hover {\r
        background: rgba(0, 0, 0, 0.4);\r
      }\r
\r
      .content-area {\r
        scrollbar-width: thin;\r
        scrollbar-color: rgba(0, 0, 0, 0.2) transparent;\r
      }\r
\r
      .lang-btn {\r
        background: transparent;\r
        border: 1px solid var(--head-text-color);\r
        color: var(--head-text-color);\r
        padding: 3px 8px;\r
        border-radius: 5px;\r
        font-size: 12px;\r
        font-weight: 600;\r
        cursor: pointer;\r
        opacity: 0.75;\r
        transition: opacity 0.2s;\r
        line-height: 1.4;\r
      }\r
\r
      .lang-btn:hover {\r
        opacity: 1;\r
      }\r
      /* API Failed popup show css */\r
      .popup-failed {\r
        display: none;\r
        position: fixed;\r
        top: 0;\r
        left: 0;\r
        width: 100%;\r
        height: 100%;\r
        background: #e7f6f799;\r
        justify-content: center;\r
        align-items: center;\r
        z-index: 9999;\r
      }\r
\r
      .popup-content-failed {\r
        background: #ede5bb;\r
        padding: 20px;\r
        border-radius: 8px;\r
        width: 300px;\r
        text-align: center;\r
        position: relative;\r
      }\r
\r
      #closePopup {\r
        position: absolute;\r
        top: -2px;\r
        right: 9px;\r
        cursor: pointer;\r
        font-size: 22px;\r
      }\r
\r
      /* Takaful Theme  */\r
      .header-title-group {\r
        display: flex;\r
        flex-direction: column;\r
      }\r
\r
      .header-status-row {\r
        display: none;\r
        align-items: center;\r
        gap: 5px;\r
        font-size: 12px;\r
        color: var(--head-text-color);\r
        opacity: 0.85;\r
        margin-top: 2px;\r
      }\r
\r
      .status-dot {\r
        width: 8px;\r
        height: 8px;\r
        border-radius: 50%;\r
        background-color: #22c55e;\r
        flex-shrink: 0;\r
      }\r
\r
      .minimize-btn {\r
        background: none;\r
        border: none;\r
        color: var(--head-text-color);\r
        font-size: 24px;\r
        cursor: pointer;\r
        padding: 5px;\r
        line-height: 1;\r
        display: none;\r
      }\r
\r
      .takaful-theme .end-chat-btn {\r
        background: none;\r
        border: none;\r
        padding: 5px;\r
        border-radius: 0;\r
        font-size: 24px;\r
        color: var(--head-text-color);\r
      }\r
\r
      /* Header button order in Takaful: [AR] [\u2212] [\xD7] left-to-right = [\xD7] [\u2212] [AR] right-to-left */\r
      .takaful-theme #minimizeBtn { order: 1; }\r
      .takaful-theme #endChatBtn  { order: 2; }\r
\r
      .takaful-welcome-icon {\r
        display: none;\r
        width: 64px;\r
        height: 64px;\r
        border-radius: 16px;\r
        background: #eef2ff;\r
        align-items: center;\r
        justify-content: center;\r
        margin: 0 auto 16px;\r
        color: var(--head-bg-color);\r
        flex-shrink: 0;\r
      }\r
\r
      .takaful-welcome-subtitle {\r
        display: none;\r
        font-size: 14px;\r
        color: #6b7280;\r
        margin-top: 6px;\r
        margin-bottom: 16px;\r
        text-align: center;\r
        line-height: 1.5;\r
      }\r
\r
      .takaful-theme .welcome-title {\r
        text-align: center;\r
        color: #252B37;\r
        margin-bottom: 20px;\r
      }\r
\r
      .takaful-theme .suggestion-item {\r
        display: flex;\r
        align-items: center;\r
        justify-content: space-between;\r
        gap: 8px;\r
      }\r
\r
      .takaful-theme .suggestion-item::after {\r
        content: "\\203A";\r
        font-size: 22px;\r
        color: var(--suggestion-arrow-color);\r
        opacity: 0.5;\r
        flex-shrink: 0;\r
      }\r
\r
      /* Push input box to bottom of welcome section in Takaful theme */\r
      .takaful-theme #welcomeInputContainer {\r
        order: 10;\r
        padding-top: 20px;\r
      }\r
\r
      /* Suggestions fill the space between subtitle and input */\r
      .takaful-theme #isSuggestionShow {\r
        order: 5;\r
      }\r
\r
      /* More breathing room between bot avatar and message bubble */\r
      .takaful-theme .message-wrapper-bot {\r
        gap: 12px;\r
      }\r
\r
      /* Bot avatar \u2014 white circle */\r
      .takaful-theme .bot-avatar {\r
        width: 36px;\r
        height: 36px;\r
        min-width: 36px;\r
        background: #FFFFFF;\r
        border-radius: 50%;\r
        overflow: hidden;\r
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.10);\r
      }\r
\r
      /* Img inside bot-avatar fills the circle */\r
      .takaful-theme .bot-avatar img {\r
        width: 36px !important;\r
        height: 36px !important;\r
        border-radius: 50% !important;\r
        object-fit: cover;\r
      }\r
\r
      /* User avatar \u2014 #FAFAFA circle */\r
      .takaful-theme .user-avatar {\r
        width: 36px;\r
        height: 36px;\r
        min-width: 36px;\r
        background: #FAFAFA;\r
        border-radius: 50%;\r
        display: inline-flex;\r
        align-items: center;\r
        justify-content: center;\r
        font-size: 22px;\r
        flex-shrink: 0;\r
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.10);\r
        color: #9ca3af;\r
      }\r
\r
      /*  Takaful input redesign  */\r
\r
      /* Row wrapper: input card + send button side by side */\r
      .takaful-input-row {\r
        display: flex;\r
        align-items: flex-end;\r
        gap: 10px;\r
      }\r
\r
      /* Input card becomes a flex column */\r
      .takaful-theme .input-wrapper {\r
        position: static;\r
        flex: 1;\r
        flex-direction: column;\r
        align-items: stretch;\r
        gap: 8px;\r
        padding: 14px 16px 12px;\r
        min-width: 0;\r
      }\r
\r
      /* Text input fills the full card width */\r
      .takaful-theme .input-wrapper .message-input {\r
        width: 100%;\r
      }\r
\r
      /* Icon row: mic on the left */\r
      .takaful-theme .input-wrapper .input-actions {\r
        margin-left: 0;\r
        justify-content: flex-start;\r
        gap: 16px;\r
      }\r
\r
      /* Mic button \u2014 inline SVG uses currentColor for stroke */\r
      .takaful-theme #welcomeMicBtn,\r
      .takaful-theme #bottomMicBtn {\r
        background-color: transparent;\r
        -webkit-mask: none;\r
        mask: none;\r
        display: flex;\r
        align-items: center;\r
        justify-content: center;\r
        color: #717680;\r
      }\r
\r
      /* Recording state: stroke color switches to headBgColor */\r
      .takaful-theme #welcomeMicBtn.recording,\r
      .takaful-theme #bottomMicBtn.recording {\r
        color: var(--head-bg-color);\r
      }\r
\r
      /* Send button \u2014 standalone 50\xD750 rounded-square outside the card */\r
      .takaful-theme #welcomeSendBtn,\r
      .takaful-theme #bottomSendBtn {\r
        position: relative;\r
        z-index: 0;\r
        width: 50px;\r
        height: 50px;\r
        border-radius: 14px;\r
        color: white;\r
        display: flex;\r
        align-items: center;\r
        justify-content: center;\r
        flex-shrink: 0;\r
        font-size: 22px;\r
        margin: 0;\r
        cursor: pointer;\r
        /* Remove the mask-icon approach so the SVG img shows cleanly */\r
        background-color: transparent;\r
        -webkit-mask: none;\r
        mask: none;\r
      }\r
\r
\r
      /* Teal background via pseudo-element */\r
      .takaful-theme #welcomeSendBtn::before,\r
      .takaful-theme #bottomSendBtn::before {\r
        content: "";\r
        position: absolute;\r
        inset: 0;\r
        background: #6BCAB0;\r
        border-radius: 14px;\r
        z-index: -1;\r
      }\r
\r
      .takaful-theme #welcomeSendBtn:hover::before,\r
      .takaful-theme #bottomSendBtn:hover::before {\r
        content: "";\r
        background: var(--send-btn-active-color);\r
      }\r
\r
    
</style>\r
    <!-- Icon to open the form -->\r
    <div id="popup-icon" onclick="toggleForm()">\r
      <span id="welcome-text" class="welcom-popop-color">Hello</span>\r
      <img\r
        id="launcher-icon"\r
        src="data:image/png;base64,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"\r
        alt="logo"\r
        class="luncherIcon"\r
      />\r
      <!-- <i class="ri-chat-voice-fill popup-icon"></i> -->\r
    </div>\r
    <!-- Error Popup -->\r
    <div id="errorPopup" class="popup-failed">\r
      <div class="popup-content-failed">\r
        <!-- <span id="closePopup">&times;</span> -->\r
        <p id="popupMessage"></p>\r
      </div>\r
    </div>\r
    <div class="chat-container" id="popup-form">\r
      <div id="chat-resizer"></div>\r
      <div class="chat-header">\r
        <div class="header-left">\r
          <img src="data:image/png;base64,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" alt="logo" class="logo" />\r
          <div class="header-title-group">\r
            <div class="header-title">DPS Virtual Assistant</div>\r
            <div class="header-status-row" id="headerStatusRow">\r
              <span class="status-dot"></span>\r
              <span>Online</span>\r
            </div>\r
          </div>\r
        </div>\r
        <div style="display: flex; align-items: center; gap: 8px">\r
          <button\r
            class="lang-btn"\r
            id="langToggle"\r
            style="display: none"\r
            onclick="switchLanguage(state.currentLang === 'en' ? 'ar' : 'en')"\r
          >\r
            AR\r
          </button>\r
          <button\r
            class="end-chat-btn"\r
            onclick="endChat()"\r
            id="endChatBtn"\r
            style="display: none"\r
          >\r
            End Chat\r
          </button>\r
          <button class="close-btn" onclick="toggleForm()">&times;</button>\r
          <button class="minimize-btn" id="minimizeBtn" onclick="toggleForm()" title="Minimize">&#8722;</button>\r
        </div>\r
      </div>\r
\r
      <div class="chat-content">\r
        <!-- Wrapped content in scrollable area -->\r
        <div class="content-area">\r
          <div class="welcome-section" id="welcomeSection">\r
            <div class="takaful-welcome-icon" id="takafulWelcomeIcon">\r
           <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNzAiIGhlaWdodD0iNzAiIHZpZXdCb3g9IjAgMCA3MCA3MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCjxnIGZpbHRlcj0idXJsKCNmaWx0ZXIwX2RkXzMxMDQyXzMwOTIyMSkiPg0KPHBhdGggZD0iTTMgMTBDMyA1LjU4MTcyIDYuNTgxNzIgMiAxMSAySDUxQzU5LjgzNjYgMiA2NyA5LjE2MzQ0IDY3IDE4VjU4QzY3IDYyLjQxODMgNjMuNDE4MyA2NiA1OSA2NkgxOUMxMC4xNjM0IDY2IDMgNTguODM2NiAzIDUwVjEwWiIgZmlsbD0iI0YyRjRGRCIgc2hhcGUtcmVuZGVyaW5nPSJjcmlzcEVkZ2VzIi8+DQo8cGF0aCBkPSJNMzIuMjQ5MyAzOC42NjY3QzMyLjEzMDMgMzguMjA1MyAzMS44ODk4IDM3Ljc4NDIgMzEuNTUyOCAzNy40NDcyQzMxLjIxNTkgMzcuMTEwMyAzMC43OTQ4IDM2Ljg2OTggMzAuMzMzMyAzNi43NTA3TDIyLjE1MzMgMzQuNjQxNEMyMi4wMTM4IDM0LjYwMTggMjEuODkwOSAzNC41MTc3IDIxLjgwMzUgMzQuNDAyQzIxLjcxNiAzNC4yODYyIDIxLjY2ODcgMzQuMTQ1MSAyMS42Njg3IDM0QzIxLjY2ODcgMzMuODU1IDIxLjcxNiAzMy43MTM5IDIxLjgwMzUgMzMuNTk4MUMyMS44OTA5IDMzLjQ4MjQgMjIuMDEzOCAzMy4zOTgzIDIyLjE1MzMgMzMuMzU4N0wzMC4zMzMzIDMxLjI0OEMzMC43OTQ2IDMxLjEyOTEgMzEuMjE1NiAzMC44ODg4IDMxLjU1MjUgMzAuNTUyMUMzMS44ODk1IDMwLjIxNTQgMzIuMTMwMSAyOS43OTQ2IDMyLjI0OTMgMjkuMzMzNEwzNC4zNTg3IDIxLjE1MzRDMzQuMzk3OSAyMS4wMTMzIDM0LjQ4MTggMjAuODg5OCAzNC41OTc4IDIwLjgwMTlDMzQuNzEzNyAyMC43MTQgMzQuODU1MiAyMC42NjY0IDM1LjAwMDcgMjAuNjY2NEMzNS4xNDYyIDIwLjY2NjQgMzUuMjg3NyAyMC43MTQgMzUuNDAzNiAyMC44MDE5QzM1LjUxOTUgMjAuODg5OCAzNS42MDM1IDIxLjAxMzMgMzUuNjQyNyAyMS4xNTM0TDM3Ljc1MDcgMjkuMzMzNEMzNy44Njk3IDI5Ljc5NDggMzguMTEwMiAzMC4yMTU5IDM4LjQ0NzIgMzAuNTUyOUMzOC43ODQxIDMwLjg4OTggMzkuMjA1MiAzMS4xMzAzIDM5LjY2NjcgMzEuMjQ5NEw0Ny44NDY3IDMzLjM1NzRDNDcuOTg3MyAzMy4zOTYyIDQ4LjExMTQgMzMuNDgwMSA0OC4xOTk4IDMzLjU5NjFDNDguMjg4MiAzMy43MTIyIDQ4LjMzNjEgMzMuODU0MSA0OC4zMzYxIDM0QzQ4LjMzNjEgMzQuMTQ2IDQ4LjI4ODIgMzQuMjg3OSA0OC4xOTk4IDM0LjQwMzlDNDguMTExNCAzNC41MiA0Ny45ODczIDM0LjYwMzkgNDcuODQ2NyAzNC42NDI3TDM5LjY2NjcgMzYuNzUwN0MzOS4yMDUyIDM2Ljg2OTggMzguNzg0MSAzNy4xMTAzIDM4LjQ0NzIgMzcuNDQ3MkMzOC4xMTAyIDM3Ljc4NDIgMzcuODY5NyAzOC4yMDUzIDM3Ljc1MDcgMzguNjY2N0wzNS42NDEzIDQ2Ljg0NjdDMzUuNjAyMSA0Ni45ODY4IDM1LjUxODIgNDcuMTEwMyAzNS40MDIyIDQ3LjE5ODJDMzUuMjg2MyA0Ny4yODYxIDM1LjE0NDggNDcuMzMzNyAzNC45OTkzIDQ3LjMzMzdDMzQuODUzOCA0Ny4zMzM3IDM0LjcxMjMgNDcuMjg2MSAzNC41OTY0IDQ3LjE5ODJDMzQuNDgwNSA0Ny4xMTAzIDM0LjM5NjUgNDYuOTg2OCAzNC4zNTczIDQ2Ljg0NjdMMzIuMjQ5MyAzOC42NjY3WiIgc3Ryb2tlPSIjODA5NEU2IiBzdHJva2Utd2lkdGg9IjIuNjY2NjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPg0KPHBhdGggZD0iTTQ1LjY2NjcgMjJWMjcuMzMzMyIgc3Ryb2tlPSIjODA5NEU2IiBzdHJva2Utd2lkdGg9IjIuNjY2NjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPg0KPHBhdGggZD0iTTQ4LjMzMzMgMjQuNjY2Nkg0MyIgc3Ryb2tlPSIjODA5NEU2IiBzdHJva2Utd2lkdGg9IjIuNjY2NjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPg0KPHBhdGggZD0iTTI0LjMzMzMgNDAuNjY2NlY0My4zMzMzIiBzdHJva2U9IiM4MDk0RTYiIHN0cm9rZS13aWR0aD0iMi42NjY2NyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+DQo8cGF0aCBkPSJNMjUuNjY2NyA0MkgyMyIgc3Ryb2tlPSIjODA5NEU2IiBzdHJva2Utd2lkdGg9IjIuNjY2NjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPg0KPC9nPg0KPGRlZnM+DQo8ZmlsdGVyIGlkPSJmaWx0ZXIwX2RkXzMxMDQyXzMwOTIyMSIgeD0iMCIgeT0iMCIgd2lkdGg9IjcwIiBoZWlnaHQ9IjcwIiBmaWx0ZXJVbml0cz0idXNlclNwYWNlT25Vc2UiIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiI+DQo8ZmVGbG9vZCBmbG9vZC1vcGFjaXR5PSIwIiByZXN1bHQ9IkJhY2tncm91bmRJbWFnZUZpeCIvPg0KPGZlQ29sb3JNYXRyaXggaW49IlNvdXJjZUFscGhhIiB0eXBlPSJtYXRyaXgiIHZhbHVlcz0iMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMTI3IDAiIHJlc3VsdD0iaGFyZEFscGhhIi8+DQo8ZmVNb3JwaG9sb2d5IHJhZGl1cz0iMSIgb3BlcmF0b3I9ImVyb2RlIiBpbj0iU291cmNlQWxwaGEiIHJlc3VsdD0iZWZmZWN0MV9kcm9wU2hhZG93XzMxMDQyXzMwOTIyMSIvPg0KPGZlT2Zmc2V0IGR5PSIxIi8+DQo8ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIxIi8+DQo8ZmVDb21wb3NpdGUgaW4yPSJoYXJkQWxwaGEiIG9wZXJhdG9yPSJvdXQiLz4NCjxmZUNvbG9yTWF0cml4IHR5cGU9Im1hdHJpeCIgdmFsdWVzPSIwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwLjEgMCIvPg0KPGZlQmxlbmQgbW9kZT0ibm9ybWFsIiBpbjI9IkJhY2tncm91bmRJbWFnZUZpeCIgcmVzdWx0PSJlZmZlY3QxX2Ryb3BTaGFkb3dfMzEwNDJfMzA5MjIxIi8+DQo8ZmVDb2xvck1hdHJpeCBpbj0iU291cmNlQWxwaGEiIHR5cGU9Im1hdHJpeCIgdmFsdWVzPSIwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAxMjcgMCIgcmVzdWx0PSJoYXJkQWxwaGEiLz4NCjxmZU9mZnNldCBkeT0iMSIvPg0KPGZlR2F1c3NpYW5CbHVyIHN0ZERldmlhdGlvbj0iMS41Ii8+DQo8ZmVDb21wb3NpdGUgaW4yPSJoYXJkQWxwaGEiIG9wZXJhdG9yPSJvdXQiLz4NCjxmZUNvbG9yTWF0cml4IHR5cGU9Im1hdHJpeCIgdmFsdWVzPSIwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwLjEgMCIvPg0KPGZlQmxlbmQgbW9kZT0ibm9ybWFsIiBpbjI9ImVmZmVjdDFfZHJvcFNoYWRvd18zMTA0Ml8zMDkyMjEiIHJlc3VsdD0iZWZmZWN0Ml9kcm9wU2hhZG93XzMxMDQyXzMwOTIyMSIvPg0KPGZlQmxlbmQgbW9kZT0ibm9ybWFsIiBpbj0iU291cmNlR3JhcGhpYyIgaW4yPSJlZmZlY3QyX2Ryb3BTaGFkb3dfMzEwNDJfMzA5MjIxIiByZXN1bHQ9InNoYXBlIi8+DQo8L2ZpbHRlcj4NCjwvZGVmcz4NCjwvc3ZnPg0K" alt="AI-Icon" loading="lazy" />\r
            </div>\r
            <h2 class="welcome-title">What can we assist you with today?</h2>\r
            <!-- <p class="takaful-welcome-subtitle" id="takafulWelcomeSubtitle">I can help with claims, policies, quotes, and insurance questions.</p> -->\r
\r
            <div\r
              class="welcome-message-input-container in-welcome"\r
              id="welcomeInputContainer"\r
            >\r
              <!-- <div class="chat-suggestion" id="chat-suggestions"></div> -->\r
              <div class="limit-text-info">You have exceeded the limit</div>\r
              <div class="input-wrapper">\r
                <input\r
                  type="text"\r
                  class="message-input"\r
                  id="welcomeMessageInput"\r
                  placeholder="Type your message"\r
                />\r
                <div class="input-actions">\r
                  <i\r
                    class="ri-send-plane-2-fill action-btn"\r
                    id="welcomeSendBtn"\r
                  ></i>\r
                  <i class="ri-mic-fill action-btn" id="welcomeMicBtn"></i>\r
                </div>\r
              </div>\r
            </div>\r
\r
            <div class="suggestions-section" id="isSuggestionShow">\r
              <h3 class="suggestions-title">Try These Questions:</h3>\r
              <div id="suggestions-container"></div>\r
            </div>\r
          </div>\r
\r
          <div class="chat-messages" id="chatMessages"></div>\r
        </div>\r
\r
        <!-- bottom input -->\r
        <div\r
          class="message-input-container fixed-bottom"\r
          id="bottomInputContainer"\r
          style="display: none"\r
        >\r
          <div class="chat-suggestion" id="chat-suggestions"></div>\r
          <div class="limit-text-info">You have exceeded the limit</div>\r
          <div class="input-wrapper">\r
            <input\r
              type="text"\r
              class="message-input"\r
              id="bottomMessageInput"\r
              placeholder="Type your message"\r
            />\r
            <div class="input-actions">\r
              <i class="ri-send-plane-2-fill action-btn" id="bottomSendBtn"></i>\r
              <i class="ri-mic-fill action-btn" id="bottomMicBtn"></i>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <!-- Feedback modal -->\r
      <div class="modal-overlay" id="feedbackModal">\r
        <div class="feedback-modal">\r
          <button class="modal-close" onclick="closeFeedbackModal()">\xD7</button>\r
          <h3 class="modal-title" id="feedback-title">Enjoying DPS VA?</h3>\r
          <p class="modal-subtitle" id="feedback-subtitle">\r
            How would you rate our service?\r
          </p>\r
\r
          <div class="rating-buttons" id="rating-btns">\r
            <span class="ratings-border" id="positiveBorder">\r
              <i\r
                class="ri-thumb-up-fill rating-btn"\r
                onclick="selectRating('positive')"\r
                id="positiveBtn"\r
              ></i>\r
            </span>\r
            <span class="ratings-border" id="negativeBorder">\r
              <i\r
                class="ri-thumb-down-fill rating-btn"\r
                onclick="selectRating('negative')"\r
                id="negativeBtn"\r
              ></i>\r
            </span>\r
          </div>\r
\r
          <textarea\r
            class="feedback-textarea"\r
            placeholder="Share your feedback..."\r
            id="feedbackText"\r
          ></textarea>\r
          <button class="submit-btn" onclick="submitFeedback()">Submit</button>\r
          <a\r
            href="#"\r
            id="surveyLink"\r
            target="_blank"\r
            rel="noopener noreferrer"\r
            style="\r
              display: none;\r
              margin-top: 10px;\r
              text-align: center;\r
              color: var(--primary-color);\r
              font-size: 14px;\r
              text-underline-offset: 6px;\r
            "\r
            >Take 1-minute Survey</a\r
          >\r
        </div>\r
      </div>\r
    </div>\r
\r
    `,Q=`.zsiq-float {\r
        bottom: 60px !important;\r
      }
.zoho-salesiq-widget {\r
        position: fixed;\r
        right: 24px;\r
        bottom: 95px;\r
        z-index: 99998;\r
        display: flex;\r
        flex-direction: column;\r
        gap: 4px;\r
        min-width: 220px;\r
        max-width: 280px;\r
        padding: 12px 14px;\r
        border-radius: 14px;\r
        background: rgba(255, 255, 255, 0.96);\r
        border: 1px solid rgba(0, 0, 0, 0.08);\r
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.16);\r
        color: #05396b;\r
        font-size: 13px;\r
        line-height: 1.4;\r
        pointer-events: none;\r
      }
.zoho-salesiq-widget strong {\r
        font-size: 13px;\r
        font-weight: 700;\r
      }
.zoho-salesiq-widget[data-state="ready"] {\r
        border-color: #2f9e44;\r
        background: #f1fff4;\r
        color: #17612c;\r
      }
.zoho-salesiq-widget[data-state="fallback"] {\r
        border-color: #e6ad1a;\r
        background: #fff9e8;\r
        color: #835c00;\r
      }`;function U(){if(!document.getElementById("dps-chat-widget-global-style")){var o=document.createElement("style");o.id="dps-chat-widget-global-style",o.textContent=Q,document.head.appendChild(o);var p=document.createElement("link");p.rel="preconnect",p.href="https://fonts.googleapis.com";var k=document.createElement("link");k.rel="preconnect",k.href="https://fonts.gstatic.com",k.crossOrigin="anonymous";var G=document.createElement("link");G.rel="stylesheet",G.href="https://fonts.googleapis.com/css2?family=Georama:ital,wght@0,100..900;1,100..900&family=Almarai:wght@300;400;700;800&display=swap",document.head.appendChild(p),document.head.appendChild(k),document.head.appendChild(G)}}function O(){U();var o=document.createElement("div");o.id="dps-chat-widget-host",document.body.appendChild(o);var p=o.attachShadow({mode:"open"});p.innerHTML=h,C(p,o)}function C(o,p){function k(){return FingerprintJS.load().then(e=>e.get()).then(e=>e.visitorId).catch(e=>(console.error("Fingerprint error:",e),null))}k().then(e=>{s.fingerprint=e,console.log("Fingerprint attached:",e)});let F=new URLSearchParams(window.location.search).get("userId"),Y=crypto.randomUUID?crypto.randomUUID():Date.now().toString();F&&(F=F.replace(/['"]+/g,""));let s={GET_ADMIN_SETTING_URL:"https://192.168.100.188:98/api/v1",ServerURL:"http://192.168.10.3:9475/",End_Point:{chat_resp:"chat-response",audio_translate:"transcribe-audio",s2s_chat:"s2s-chat",SaveFeedback:"/BotSetting/SaveFeedback",get_Bot_setting:"/BotSetting/GetBotFullSettingsByBotId?BotId=",SaveConversation:"/PublicChat/SaveConversation",GetConversations:"/PublicChat/GetConversations"},userId:window.DPS_CHAT_WIDGET_CONFIG&&window.DPS_CHAT_WIDGET_CONFIG.userId||F||"d11b3e57-f4b1-48cd-b0e7-b3cadc6d3c80",uuid:Y,minWidth:400,maxWidth:1400};function R(){var e;return document.documentElement.lang||((e=document.querySelector('meta[http-equiv="content-language"]'))==null?void 0:e.content)||navigator.language}let t={chatHistory:[],isRecording:!1,mediaRecorder:null,audioChunks:[],currentInput:"welcome",selectedRating:"positive",isResizing:!1,transcript:"",recognizer:null,suppressVoiceSend:!1,currentLang:R().toLowerCase().startsWith("ar")?"ar":"en",botSettings:null,idleTimeoutMs:1800*1e3,sessionRetentionMs:null,idleTimer:null,abandonTimer:null,idleReminderSent:!1,conversationStarted:!1},r={welcomeSection:null,chatMessages:null,welcomeInputContainer:null,bottomInputContainer:null,welcomeMessageInput:null,bottomMessageInput:null,welcomeSendBtn:null,bottomSendBtn:null,welcomeMicBtn:null,bottomMicBtn:null,suggestionItems:null,chatContainer:null,resizer:null,chatSuggestion:null,container:null,endChatBtn:null,ratingBtn:null,language:"english",avatarUrl:null},f={escapeHtml:e=>{let A=document.createElement("div");return A.textContent=e,A.innerHTML},base64ToBlob:(e,A)=>{let n=atob(e),i=new Uint8Array(n.length);for(let a=0;a<n.length;a++)i[a]=n.charCodeAt(a);return new Blob([i],{type:A})},stripHTMLAndImageURLs:e=>{let A=document.createElement("div");return A.innerHTML=e,A.querySelectorAll("img").forEach(i=>i.remove()),A.textContent||A.innerText||""},scrollToBottom:()=>{let e=o.querySelector(".content-area");setTimeout(()=>{e.scrollTop=e.scrollHeight},100)},renderMarkdown:e=>{if(e==null)return"";let A=u=>String(u).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),n=[];e=e.replace(/```([a-zA-Z0-9_+-]*)\n?([\s\S]*?)```/g,(u,d,M)=>(n.push(A(M.replace(/\n+$/,""))),` F${n.length-1} `));let i=[];e=e.replace(/`([^`\n]+)`/g,(u,d)=>(i.push(A(d)),` I${i.length-1} `)),e=e.replace(/^######\s+(.*)$/gm,"<h6>$1</h6>"),e=e.replace(/^#####\s+(.*)$/gm,"<h5>$1</h5>"),e=e.replace(/^####\s+(.*)$/gm,"<h4>$1</h4>"),e=e.replace(/^###\s+(.*)$/gm,"<h3>$1</h3>"),e=e.replace(/^##\s+(.*)$/gm,"<h2>$1</h2>"),e=e.replace(/^#\s+(.*)$/gm,"<h1>$1</h1>"),e=e.replace(/\*\*([^*\n]+?)\*\*/g,"<strong>$1</strong>"),e=e.replace(/(^|[^*\w])\*([^*\n]+?)\*(?!\w)/g,"$1<em>$2</em>"),e=e.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(u,d,M,w)=>{let m=w?` title="${A(w)}"`:"";return`<img src="${A(M)}" alt="${A(d)}"${m} class="md-img" loading="lazy">`}),e=e.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(u,d,M,w)=>{let m=w?` title="${A(w)}"`:"";return`<a href="${A(M)}" target="_blank" rel="noopener noreferrer"${m}>${d}</a>`});let a=e.split(`
`),c=[],g=null,N=()=>{g&&(c.push(`</${g}>`),g=null)};for(let u of a){let d=u.match(/^\s*[-*]\s+(.*)$/),M=u.match(/^\s*\d+[.)]\s+(.*)$/);d?(g!=="ul"&&(N(),c.push("<ul>"),g="ul"),c.push(`<li>${d[1]}</li>`)):M?(g!=="ol"&&(N(),c.push("<ol>"),g="ol"),c.push(`<li>${M[1]}</li>`)):(N(),c.push(u))}N();let D=c.join(`
`);return D=D.split(/\n{2,}/).map(u=>{let d=u.trim();return d?/^\s*F\d+\s*$/.test(d)||/^<\s*(h[1-6]|ul|ol|li|pre|blockquote|div|table|p|img|hr)\b/i.test(d)?d:`<p>${d.replace(/\n/g,"<br>")}</p>`:""}).filter(Boolean).join(`
`),D=D.replace(/I(\d+)/g,(u,d)=>i[d]!==void 0?`<code>${i[d]}</code>`:`I${d}`),D=D.replace(/F(\d+)/g,(u,d)=>n[d]!==void 0?`<pre><code>${n[d]}</code></pre>`:`F${d}`),D},showErrorPopup:e=>{let A=o.getElementById("errorPopup"),n=o.getElementById("popupMessage"),i=o.getElementById("closePopup");if(!A||!n){console.error("Popup elements not found in DOM");return}n.textContent=e,A.style.display="flex",A.onclick=a=>{a.target===A&&(A.style.display="none")}},formatTime:e=>{let A=Math.floor(e/3600),n=Math.floor(e%3600/60),i=e%60;return A>0?`${A}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`},startCooldown:e=>{let A=Number(e),n=o.querySelectorAll(".limit-text-info");l.disableInputs(!0),shouldKeepDisabled=!0;let i=()=>{let a=`Limit exceeded. Try again in ${f.formatTime(A)}`;n.forEach(c=>{c.style.display="block",c.innerText=a})};i(),f._cooldownTimer&&clearInterval(f._cooldownTimer),f._cooldownTimer=setInterval(()=>{if(A--,A<=0){clearInterval(f._cooldownTimer),f._cooldownTimer=null,n.forEach(a=>{a.style.display="none"}),l.disableInputs(!1),shouldKeepDisabled=!1,console.log("Cooldown finished \u2192 inputs enabled");return}i()},1e3)}},B={normalizeBotSettings:e=>{var i;if(!e)return null;let A=a=>a==null||typeof a=="string"&&!a.trim(),n=(...a)=>{let c={};for(let g of a)if(!(!g||typeof g!="object"))for(let[N,D]of Object.entries(g))N==="botWithSetting"||A(D)||(c[N]=D);return c};return(i=e.message)!=null&&i.botWithSetting?n(e.message.botWithSetting,e.message):e.message&&typeof e.message=="object"?n(e.message):n(e)},getSettingValue:(e,...A)=>{if(!e)return null;let n=Object.fromEntries(Object.entries(e).filter(([,i])=>i!=null&&!(typeof i=="string"&&!i.trim())).map(([i,a])=>[i.toLowerCase(),a]));for(let i of A){let a=n[i.toLowerCase()];if(a!=null&&!(typeof a=="string"&&!a.trim()))return a}return null},getBotSettings:async e=>{let A=`${s.GET_ADMIN_SETTING_URL}${s.End_Point.get_Bot_setting}${e}`;try{let n=await fetch(A,{method:"GET",headers:{"Content-Type":"application/json"}});if(!n.ok){let i=`API Failed! Status: ${n.status}`;try{let a=await n.json();console.log("errorData",a),i=(a==null?void 0:a.message)||"Bot id is not valid"}catch(a){console.error("Failed to parse error JSON:",a)}throw f.showErrorPopup(i),new Error(i)}return B.normalizeBotSettings(await n.json())}catch(n){console.error("API Call Failed:",n);let i=o.getElementById("isSuggestionShow");return i.style.display="none",r.welcomeSection.classList.add("justify-end"),null}},sendVoiceMessage:async(e,A)=>{if(console.log({transcript:A,audioBlob:e}),A.trim()==="")return;r.bottomSendBtn.style.display="flex",r.chatSuggestion.innerHTML="",l.addMessage(A,"user");let n=new FormData;n.append("audio",e,"recording.webm"),r.bottomMessageInput.value="",l.toggleSections(!1),l.disableInputs(!0);let i=l.addLoadingMessage();try{let c=await(await fetch(`${s.ServerURL}${s.End_Point.audio_translate}`,{method:"POST",body:n})).json();r.bottomMessageInput.value="",r.chatSuggestion.innerHTML="",c.query&&(B==null||B.sendTextMessage(c==null?void 0:c.query,!1))}catch(a){r.bottomMessageInput.value="",console.error("Voice send error:",a),l.addMessage("Sorry, I encountered an error. Please try again.","bot")}finally{r.bottomMessageInput.focus(),l.removeLoadingMessage(i),r.endChatBtn.style.display="inline-block"}},sendTextMessage:async(e,A=!0)=>{var c;let n=!1,i=null;l.disableInputs(!0),l.toggleSections(!1),r.chatSuggestion.innerHTML="",r.bottomSendBtn.style.display="flex",A&&l.addMessage(e,"user"),t.chatHistory.push({role:"user",content:e}),y.reset();let a=l.addLoadingMessage();r.bottomMessageInput.value="";try{let g=t.chatHistory.slice(0,-1).slice(-10).map(M=>({role:M.role==="bot"?"assistant":M.role,content:M.content})),N=g.length>0?`&history=${encodeURIComponent(JSON.stringify(g))}`:"",D=`${s.ServerURL}${s.End_Point.chat_resp}?message=${encodeURIComponent(e)}&uuid=${s==null?void 0:s.uuid}&botId=${encodeURIComponent(s.userId)}${N}`,u=await fetch(D,{method:"GET"}),d=u.headers.get("Content-Type")||"";if(d.includes("application/x-ndjson")||d.includes("application/json-stream")||d.includes("text/event-stream")){let M=u.body.getReader(),w=new TextDecoder,m="",v="",E=[],L=!1,z=o.getElementById(a),H=b=>{if(!z)return;let x=z.querySelector(".message-content");x||(z.innerHTML=`
                                <div class="message-wrapper-bot">
                                  <div class="bot-avatar">
                                    ${l.getBotAvatarHtml()}
                                  </div>
                                  <div class="user-message">
                                    <div class="message-content" dir="auto"></div>
                                  </div>
                                </div>`,x=z.querySelector(".message-content")),x.innerHTML=DOMPurify.sanitize(f.renderMarkdown(b)),f.scrollToBottom()},J=b=>{if(!z)return;let x=DOMPurify.sanitize(b);z.innerHTML=`
                              <div class="message-wrapper">
                                  <div class="bot-avatar">
                                      ${l.getBotAvatarHtml()}
                                  </div>
                                  <div class="loading" style="align-items:center;">
                                      <div class="loading-dot"></div><div class="loading-dot"></div><div class="loading-dot"></div>
                                      <span style="margin-left:8px; opacity:0.75; font-size:0.9em;">${x}</span>
                                  </div>
                              </div>`,f.scrollToBottom()},V=b=>{if(!(!b||typeof b!="object"))switch(b.type){case"status":J(b.message||"");break;case"token":v+=b.text||"",H(v.replace(/【\d+:\d+†source】/g,""));break;case"quick_replies":E=Array.isArray(b.items)?b.items:[];break;case"done":L=!0;break;default:break}};for(;;){let{done:b,value:x}=await M.read();if(b)break;m+=w.decode(x,{stream:!0});let q;for(;(q=m.indexOf(`
`))!==-1;){let S=m.slice(0,q).trim();if(m=m.slice(q+1),!!S)try{V(JSON.parse(S))}catch(I){console.warn("Skipping malformed stream line:",S)}}}let P=m.trim();if(P)try{V(JSON.parse(P))}catch(b){}let j=v.replace(/【\d+:\d+†source】/g,"");l.removeLoadingMessage(a),j?(l.addMessage(f.renderMarkdown(j),"bot"),t.chatHistory.push({role:"bot",content:j}),B.saveConversation(),l.maybeTransferToAgent(j,e)):l.addMessage("Sorry, I encountered an error.","bot"),E.length>0&&l.renderChatSuggestionQuestions(E),i={response:j,quick_replies:E,done:L},r.endChatBtn.style.display="inline-block"}else{let M=await u.json();if(i=M,l.removeLoadingMessage(a),(i==null?void 0:i.cooldown_active)===!0)return f.startCooldown(i.retry_after),n=!0,!1;l.addMessage(f.renderMarkdown(M.response||""),"bot"),t.chatHistory.push({role:"bot",content:M.response}),B.saveConversation(),l.maybeTransferToAgent(M.response,e),((c=M==null?void 0:M.quick_replies)==null?void 0:c.length)>0&&l.renderChatSuggestionQuestions(M==null?void 0:M.quick_replies),r.endChatBtn.style.display="inline-block"}}catch(g){console.error("Text send error:",g),l.removeLoadingMessage(a),l.addMessage("Sorry, I encountered an error. Please try again.","bot"),r.endChatBtn.style.display="inline-block"}finally{n||(l.disableInputs(!1),r.bottomMessageInput.focus()),y.reset()}},saveConversation:async()=>{let e={uuid:s.uuid,botId:s.userId,history:t.chatHistory.map(A=>({role:A.role==="bot"?"assistant":A.role,content:A.content}))};try{await fetch(`${s.GET_ADMIN_SETTING_URL}${s.End_Point.SaveConversation}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})}catch(A){console.error("Save conversation error:",A)}},getConversations:async e=>{try{let A=await fetch(`${s.GET_ADMIN_SETTING_URL}${s.End_Point.GetConversations}?uuid=${encodeURIComponent(e)}`,{method:"GET"});return A.ok?await A.json():(console.error(`GetConversations failed! Status: ${A.status}`),null)}catch(A){return console.error("Get conversations error:",A),null}},submitFeedback:async()=>{let e={botId:s.userId,userId:s.userId,reaction:t.selectedRating,comments:o.getElementById("feedbackText").value};try{await(await fetch(`${s.GET_ADMIN_SETTING_URL}${s.End_Point.SaveFeedback}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})).json(),r.bottomMicBtn.classList.remove("recording"),r.welcomeMicBtn.classList.remove("recording")}catch(A){console.error("Feedback submission error:",A),r.bottomMicBtn.classList.remove("recording"),r.welcomeMicBtn.classList.remove("recording")}finally{l.resetChat(),r.bottomMicBtn.classList.remove("recording"),r.welcomeMicBtn.classList.remove("recording")}}},l={initializeElements:()=>{r.welcomeSection=o.getElementById("welcomeSection"),r.chatMessages=o.getElementById("chatMessages"),r.welcomeInputContainer=o.getElementById("welcomeInputContainer"),r.bottomInputContainer=o.getElementById("bottomInputContainer"),r.suggestionItems=o.querySelectorAll(".suggestion-item"),r.welcomeMessageInput=o.getElementById("welcomeMessageInput"),r.bottomMessageInput=o.getElementById("bottomMessageInput"),r.welcomeSendBtn=o.getElementById("welcomeSendBtn"),r.bottomSendBtn=o.getElementById("bottomSendBtn"),r.welcomeMicBtn=o.getElementById("welcomeMicBtn"),r.bottomMicBtn=o.getElementById("bottomMicBtn"),r.chatContainer=o.getElementById("popup-form"),r.resizer=o.getElementById("chat-resizer"),r.chatSuggestion=o.getElementById("chat-suggestions"),r.container=o.getElementById("suggestions-container"),r.endChatBtn=o.getElementById("endChatBtn"),r.ratingBtn=o.getElementById("rating-btns")},bindEvents:()=>{r.welcomeSendBtn.addEventListener("click",()=>l.sendMessageHandler("welcome")),r.bottomSendBtn.addEventListener("click",()=>l.sendMessageHandler("bottom")),r.welcomeMessageInput.addEventListener("keypress",e=>{e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),l.sendMessageHandler("welcome"))}),r.bottomMessageInput.addEventListener("keypress",e=>{e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),l.sendMessageHandler("bottom"))}),[r.welcomeMessageInput,r.bottomMessageInput].forEach(e=>{e.addEventListener("input",()=>{t.transcript=e.value.trim()})}),r.welcomeMicBtn.addEventListener("click",()=>l.toggleRecording("welcome")),r.bottomMicBtn.addEventListener("click",()=>l.toggleRecording("bottom")),r.suggestionItems.forEach(e=>{e.addEventListener("click",()=>{let A=e.getAttribute("data-question");r.welcomeMessageInput.value=A,l.sendMessageHandler("welcome")})}),r.resizer.addEventListener("mousedown",e=>{t.isResizing=!0,document.body.style.userSelect="none"}),document.addEventListener("mousemove",l.handleResize),document.addEventListener("mouseup",()=>{t.isResizing=!1,document.body.style.userSelect="auto"}),o.addEventListener("click",e=>{if(e.target.classList.contains("copy-btn")){let A=decodeURIComponent(e.target.getAttribute("data-copy")),n=new DOMParser().parseFromString(A,"text/html").body.textContent;navigator.clipboard.writeText(n).then(()=>{let i=e.target.innerText;e.target.innerText="\u2705 Copied",setTimeout(()=>{e.target.innerText=i},2e3)})}})},sendMessageHandler:e=>{let n=(e==="welcome"?r.welcomeMessageInput:r.bottomMessageInput).value.trim();n&&(t.isRecording&&l.stopRecording(e,!0),e==="welcome"&&l.switchToBottomInput(),B.sendTextMessage(n))},stopRecording:(e,A=!1)=>{if(!t.isRecording)return;let n=e==="welcome"?r.welcomeMicBtn:r.bottomMicBtn;t.suppressVoiceSend=A,t.recognizer&&t.recognizer.stop(),t.mediaRecorder&&t.mediaRecorder.state!=="inactive"&&(t.mediaRecorder.stop(),r.bottomSendBtn.style.display="flex"),t.isRecording=!1,n.classList.remove("recording"),r.bottomSendBtn.style.display="flex"},toggleRecording:e=>{t.currentInput=e;let A=e==="welcome"?r.welcomeMessageInput:r.bottomMessageInput,n=e==="welcome"?r.welcomeMicBtn:r.bottomMicBtn;if(t.isRecording)l.stopRecording(e);else{t.transcript="";let i=window.SpeechRecognition||window.webkitSpeechRecognition;i&&(t.recognizer=new i,t.recognizer.continuous=!0,t.recognizer.interimResults=!0,t.recognizer.lang="en-US",t.recognizer.onresult=a=>{r.bottomSendBtn.style.display="none",t.transcript="";for(let c=a.resultIndex;c<a.results.length;c++)t.transcript+=a.results[c][0].transcript;A.value=t.transcript.trim()},t.recognizer.onerror=a=>console.error("SpeechRecognition error:",a),t.recognizer.start()),navigator.mediaDevices.getUserMedia({audio:!0}).then(a=>{t.mediaRecorder=new MediaRecorder(a),t.audioChunks=[],t.mediaRecorder.ondataavailable=c=>t.audioChunks.push(c.data),t.mediaRecorder.onstop=()=>{if(r.bottomSendBtn.style.display="flex",t.suppressVoiceSend){t.suppressVoiceSend=!1;return}let c=new Blob(t.audioChunks,{type:"audio/webm"}),g=(A.value||t.transcript||"").trim();g&&B.sendVoiceMessage(c,g)},t.mediaRecorder.start(),t.isRecording=!0,n.classList.add("recording")}).catch(a=>{console.error("Microphone error:",a),alert("Microphone access denied."),r.bottomSendBtn.style.display="flex"})}},handleResize:e=>{if(!t.isResizing)return;let A=r.chatContainer.getBoundingClientRect(),n;window.innerWidth-A.right<A.left?n=A.right-e.clientX:n=e.clientX-A.left,n<s.minWidth&&(n=s.minWidth),n>s.maxWidth&&(n=s.maxWidth),r.chatContainer.style.width=n+"px"},updateResizerPosition:()=>{r.chatContainer.style.right!=="auto"?(r.resizer.style.left="0px",r.resizer.style.right="auto",r.resizer.style.cursor="w-resize"):(r.resizer.style.right="0px",r.resizer.style.left="auto",r.resizer.style.cursor="e-resize")},switchToBottomInput:()=>{r.welcomeInputContainer.style.display="none",r.bottomInputContainer.style.display="block",t.currentInput="bottom"},addMessage:(e,A)=>{let n=document.createElement("div");n.className=`message ${A}`;let i=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),a=DOMPurify.sanitize(e);A==="user"?n.innerHTML=`
                              <div class="message-wrapper">
                                  <div class="user-message">
                                      <div class="message-content" dir="auto">${a}</div>
                                      <div class="message-time">${i}</div>
                                  </div>
                                  <i class="ri-account-circle-line user-avatar"></i>

                              </div>`:n.innerHTML=`
                              <div class="message-wrapper-bot">
                                  <div class="bot-avatar">
                                    ${l.getBotAvatarHtml()}
                                  </div>
                                  <div class="user-message">
                                      <div class="message-content" dir="auto">${a}</div>
                                      <div class="message-footer">
                                          <button class="copy-btn" data-copy="${encodeURIComponent(a)}">\u{1F4CB} Copy</button>
                                          <div class="message-time">${i}</div>
                                      </div>
                                  </div>
                              </div>`,n.querySelectorAll("a").forEach(g=>{g.setAttribute("target","_blank"),g.setAttribute("rel","noopener noreferrer")}),r.chatMessages.appendChild(n),f.scrollToBottom()},addLoadingMessage:()=>{let e="loading-"+Date.now(),A=document.createElement("div");return A.className="message bot",A.id=e,A.innerHTML=`
                              <div class="message-wrapper">
                                  <div class="bot-avatar">
                                      ${l.getBotAvatarHtml()}
                                  </div>
                                  <div class="loading">
                                      <div class="loading-dot"></div><div class="loading-dot"></div><div class="loading-dot"></div>
                                  </div>
                              </div>`,r.chatMessages.appendChild(A),f.scrollToBottom(),e},removeLoadingMessage:e=>{let A=o.getElementById(e);A&&A.remove()},disableInputs:e=>{r.welcomeMessageInput.disabled=e,r.bottomMessageInput.disabled=e,[r.welcomeSendBtn,r.bottomSendBtn,r.welcomeMicBtn,r.bottomMicBtn].forEach(A=>{e?A.classList.add("input-disabled"):A.classList.remove("input-disabled")})},toggleSections:e=>{r.welcomeSection.style.display=e?"flex":"none",r.chatMessages.style.display=e?"none":"block",r.bottomInputContainer.style.display=e?"none":"block"},SuggestionsQuestions:(e=[])=>{r.container.innerHTML="",e.forEach(A=>{let n=document.createElement("div");n.classList.add("suggestion-item"),n.dataset.question=A,n.textContent=A,n.addEventListener("click",()=>{r.welcomeMessageInput.value=A,l.sendMessageHandler("welcome")}),r.container.appendChild(n)})},renderChatSuggestionQuestions:(e=[])=>{if(r.chatSuggestion.innerHTML="",!e||e.length===0)return;let A=t.currentLang==="ar",n=document.createElement("div");n.classList.add("suggestions-popover"),e.forEach(a=>{let c=document.createElement("div");c.classList.add("chat-suggestions"),c.dataset.question=a,c.textContent=a,/^[\u0600-\u06FF]/.test(a)?(c.setAttribute("dir","rtl"),c.style.textAlign="right"):(c.setAttribute("dir","ltr"),c.style.textAlign="left"),c.addEventListener("click",()=>{r.bottomMessageInput.value=a,l.sendMessageHandler("bottom")}),n.appendChild(c)});let i=document.createElement("button");i.type="button",i.classList.add("browse-questions-btn"),i.setAttribute("dir",A?"rtl":"ltr"),i.innerHTML=`
            <i class="ri-lightbulb-flash-line"></i>
            <span class="browse-label">${A?"\u062A\u0635\u0641\u062D \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u0642\u062A\u0631\u062D\u0629":"Browse suggested questions"}</span>
            <i class="ri-arrow-up-s-line browse-chevron"></i>`,i.addEventListener("click",()=>{let a=n.classList.toggle("open");i.classList.toggle("open",a)}),r.chatSuggestion.appendChild(n),r.chatSuggestion.appendChild(i)},getBotAvatarHtml:()=>r.avatarUrl?`<img src="${r.avatarUrl}" alt="bot" style="width:32px;height:32px;border-radius:50%;">`:'<i class="ri-chat-voice-fill bot-avatar-img"></i>',applyBotSettings:e=>{var L,z,H,J,V,P,j,b,x,q,S;let A=o.querySelectorAll(".logo");e!=null&&e.avatarUrl&&A.length>0&&A.forEach(I=>{I.src=e.avatarUrl}),e!=null&&e.avatarUrl&&(r.avatarUrl=e.avatarUrl);let n=o.getElementById("launcher-icon");if(n&&(e!=null&&e.luncherIcon)&&(n.src=e.luncherIcon),n&&(e!=null&&e.luncherIconHover)){let I=(e==null?void 0:e.luncherIcon)||n.src,Z=e.luncherIconHover;n.onmouseenter=()=>{n.src=Z},n.onmouseleave=()=>{n.src=I}}let i=o.querySelector(".chat-header .header-title");if(e!=null&&e.botName&&i&&(i.textContent=e==null?void 0:e.botName),e!=null&&e.botName&&(document.title=e.botName),e!=null&&e.avatarUrl){let I=document.querySelector("link[rel='icon']");I||(I=document.createElement("link"),I.rel="icon",document.head.appendChild(I)),I.href=e.avatarUrl}let a=o.querySelector(".welcome-title");e!=null&&e.welcomeMessage&&a&&(a.textContent=e==null?void 0:e.welcomeMessage);let c=o.querySelector(".modal-title");e!=null&&e.feedbackTitle&&c&&(c.textContent=e==null?void 0:e.feedbackTitle);let g=o.querySelector(".modal-subtitle");e!=null&&e.feedbackSubTitle&&g&&(g.textContent=e==null?void 0:e.feedbackSubTitle),e!=null&&e.primaryColor&&p.style.setProperty("--primary-color",e==null?void 0:e.primaryColor),e!=null&&e.headBgColor&&p.style.setProperty("--head-bg-color",(L=e==null?void 0:e.headBgColor)!=null?L:"#962aab"),e!=null&&e.headTextColor&&p.style.setProperty("--head-text-color",(z=e==null?void 0:e.headTextColor)!=null?z:"#ffffff"),e!=null&&e.respBgColor&&p.style.setProperty("--resp-bg-color",(H=e==null?void 0:e.respBgColor)!=null?H:"#54c0b8"),e!=null&&e.respTextColor&&p.style.setProperty("--resp-text-color",(J=e==null?void 0:e.respTextColor)!=null?J:"#ffffff"),e!=null&&e.messageBgColor&&p.style.setProperty("--message-bg-color",(V=e==null?void 0:e.messageBgColor)!=null?V:"#946dd0"),e!=null&&e.messageTextColor&&p.style.setProperty("--message-text-color",(P=e==null?void 0:e.messageTextColor)!=null?P:"#fbc724"),e!=null&&e.sendBtnColor&&p.style.setProperty("--send-btn-color",(j=e==null?void 0:e.sendBtnColor)!=null?j:"#ccce83"),e!=null&&e.sendBtnActiveColor&&p.style.setProperty("--send-btn-active-color",(b=e==null?void 0:e.sendBtnActiveColor)!=null?b:"#933e60"),e!=null&&e.sendBtnDisabledColor&&p.style.setProperty("--send-btn-disabled-color",(x=e==null?void 0:e.sendBtnDisabledColor)!=null?x:"#a39999"),e!=null&&e.selectedFeedbackColor&&p.style.setProperty("--selected-feedback-color",e==null?void 0:e.selectedFeedbackColor),e!=null&&e.fbSubmitBtnBgColor&&p.style.setProperty("--fedbck-submit-btn-bg-color",(q=e==null?void 0:e.fbSubmitBtnBgColor)!=null?q:"#1e3a9f"),e!=null&&e.fbSubmitBtnTextColor&&p.style.setProperty("--fedbck-submit-btn-text-color",(S=e==null?void 0:e.fbSubmitBtnTextColor)!=null?S:"#ffffff"),e!=null&&e.suggHead&&p.style.setProperty("--suggestion-title-color",e.suggHead),e!=null&&e.suggBg&&p.style.setProperty("--suggestion-bg-color",e.suggBg),e!=null&&e.suggText&&p.style.setProperty("--suggestion-text-color",e.suggText),e!=null&&e.suggArrow&&p.style.setProperty("--suggestion-arrow-color",e.suggArrow),o.querySelectorAll("#welcomeMicBtn, #bottomMicBtn").forEach(I=>{I.style.display=e!=null&&e.voiceEnabled?"inline-block":"none"});let D=o.getElementById("welcome-text");e!=null&&e.welcomePopup&&D&&(D.textContent=e==null?void 0:e.welcomePopup),e!=null&&e.chatWidgetBgImage&&p.style.setProperty("--chat-widget-bg-image",`url("${e.chatWidgetBgImage}")`),e!=null&&e.widgetPosition&&l.applyWidgetPosition(r.chatContainer,e==null?void 0:e.widgetPosition,"chat-container");let u=o.getElementById("popup-icon");u&&(e!=null&&e.widgetPosition)&&l.applyWidgetPosition(u,e==null?void 0:e.widgetPosition,"widget"),u&&(e==null?void 0:e.isActive)!==void 0&&(u.style.display=e!=null&&e.isActive?"flex":"none");let d=o.getElementById("surveyLink");if(d){let I=e==null?void 0:e.surveyLink;I&&typeof I=="string"&&I.trim()!==""?(d.href=I.trim(),d.style.display="block"):d.style.display="none"}let M=o.getElementById("rating-btns");M&&(e==null?void 0:e.feedbackEnabled)!==void 0&&(M.style.display=e!=null&&e.feedbackEnabled?"flex":"none"),(e==null?void 0:e.enabledSuggestionQuestion)!==void 0&&(r.chatSuggestion.style.display=e!=null&&e.enabledSuggestionQuestion?"block":"none");let w=o.getElementById("isSuggestionShow"),m=o.querySelector(".chat-content");m&&(e!=null&&e.isChatWidgetBgImageEnabled&&(e!=null&&e.chatWidgetBgImage)?(m.style.backgroundImage=`url('${e.chatWidgetBgImage}')`,m.style.backgroundSize="cover",m.style.backgroundPosition="center",m.style.backgroundRepeat="no-repeat",m.style.backgroundColor=""):(m.style.backgroundImage="",m.style.backgroundSize="",m.style.backgroundPosition="",m.style.backgroundRepeat="",m.style.backgroundColor=(e==null?void 0:e.chatWidgetBgColor)||""));let v=(e==null?void 0:e.botNameAr)||(e==null?void 0:e.welcomeMessageAr)||(e==null?void 0:e.suggestedQuestionsAr)&&e.suggestedQuestionsAr.length>0,E=o.getElementById("langToggle");E&&(E.style.display=v?"inline-block":"none"),l.applyLanguage(t.currentLang,e)},applyLanguage:(e,A)=>{var m,v;if(!A)return;let n=e==="ar",i=o.getElementById("langToggle");i&&(i.textContent=n?"EN":"AR");let a=o.querySelector(".chat-header .header-title");a&&(a.textContent=n&&A.botNameAr?A.botNameAr:A.botName||a.textContent),n&&A.botNameAr?document.title=A.botNameAr:A.botName&&(document.title=A.botName);let c=o.querySelector(".welcome-title");c&&(c.textContent=n&&A.welcomeMessageAr?A.welcomeMessageAr:A.welcomeMessage||c.textContent);let g=n&&A.suggestedQuestionsAr&&A.suggestedQuestionsAr.length>0?A.suggestedQuestionsAr:A.suggestedQuestions||[];l.SuggestionsQuestions(g);let N=o.getElementById("isSuggestionShow");g.length===0?(N&&(N.style.display="none"),(m=r.welcomeSection)==null||m.classList.add("justify-end")):(N&&(N.style.display="block"),(v=r.welcomeSection)==null||v.classList.remove("justify-end"));let D=o.getElementById("popup-form");D&&D.setAttribute("dir",n?"rtl":"ltr");let u=o.querySelector(".suggestions-title");u&&(u.textContent=n?"\u062C\u0631\u0628 \u0647\u0630\u0647 \u0627\u0644\u0623\u0633\u0626\u0644\u0629:":"Suggested Questions:");let d=o.getElementById("endChatBtn"),M=o.getElementById("popup-form").classList.contains("takaful-theme");d&&!M&&(d.textContent=n?"\u0625\u0646\u0647\u0627\u0621 \u0627\u0644\u062F\u0631\u062F\u0634\u0629":"End Chat");let w=n?"\u0627\u0643\u062A\u0628 \u0631\u0633\u0627\u0644\u062A\u0643":"Type your message";o.getElementById("welcomeMessageInput")&&(o.getElementById("welcomeMessageInput").placeholder=w),o.getElementById("bottomMessageInput")&&(o.getElementById("bottomMessageInput").placeholder=w)},applyWidgetPosition:(e,A,n)=>{let i=A.split(" "),a=o.getElementById("popup-icon");e.style.top=e.style.right=e.style.bottom=e.style.left="auto",i.forEach(c=>{let[g,N]=c.split("-");g&&N!==void 0&&(n==="chat-container"?e.style[g]=N==="0"?"50px":"":e.style[g]=N+"px"),A.includes("left-0")?a.style.flexDirection="row-reverse":a.style.flexDirection="row"}),n==="chat-container"&&(e.style.width="415px",l.updateResizerPosition())},resetChat:()=>{y.clearTimers(),t.idleReminderSent=!1,t.conversationStarted=!1,T.clear(),s.uuid=crypto.randomUUID?crypto.randomUUID():Date.now().toString(),t.chatHistory=[],r.welcomeMessageInput.value="",r.bottomMessageInput.value="",r.chatMessages.innerHTML="",l.closeFeedbackModal(),l.toggleSections(!0),r.endChatBtn.style.display="none",r.welcomeInputContainer.style.display="block",r.bottomInputContainer.style.display="none";let e=o.getElementById("popup-form");e.style.display=e.style.display==="none"||e.style.display===""?"flex":"none"},endChat:()=>{o.getElementById("feedbackModal").style.display="flex"},closeFeedbackModal:()=>{o.getElementById("feedbackModal").style.display="none",t.selectedRating="positive",o.getElementById("positiveBtn").classList.remove("selected"),o.getElementById("negativeBtn").classList.remove("selected"),o.getElementById("positiveBorder").classList.remove("selected"),o.getElementById("negativeBorder").classList.remove("selected"),o.getElementById("feedbackText").value=""},selectRating:e=>{t.selectedRating=e,o.getElementById("positiveBorder").classList.remove("selected"),o.getElementById("negativeBorder").classList.remove("selected"),o.getElementById("positiveBtn").classList.remove("selected"),o.getElementById("negativeBtn").classList.remove("selected"),o.getElementById(e==="positive"?"positiveBtn":"negativeBtn").classList.add("selected"),o.getElementById(e==="positive"?"positiveBorder":"negativeBorder").classList.add("selected")},applyTakafulTheme:()=>{o.getElementById("popup-form").classList.add("takaful-theme");let e=o.getElementById("headerStatusRow");e&&(e.style.display="flex");let A=o.getElementById("takafulWelcomeIcon");A&&(A.style.display="flex");let n=o.getElementById("takafulWelcomeSubtitle");n&&(n.style.display="block");let i=o.querySelector(".welcome-title");i&&(i.style.textAlign="center");let a=o.getElementById("endChatBtn");a&&(a.innerHTML="&times;",a.setAttribute("title","End Chat"));let c=o.getElementById("minimizeBtn");c&&(c.style.display="inline-block");let g=o.querySelector(".close-btn");g&&(g.style.display="none"),["welcomeInputContainer","bottomInputContainer"].forEach(N=>{let D=N==="welcomeInputContainer"?"welcomeSendBtn":"bottomSendBtn",u=o.getElementById(N),d=o.getElementById(D),M=u==null?void 0:u.querySelector(".input-wrapper"),w=u==null?void 0:u.querySelector(".input-actions");if(!u||!d||!M||!w)return;let m=document.createElement("div");m.className="takaful-input-row",M.parentNode.insertBefore(m,M),m.appendChild(M),m.appendChild(d),d.innerHTML='<img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCjxnIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8zMTA0Ml8zMDkzMjEpIj4NCjxwYXRoIGQ9Ik0xMi4xMTMzIDE4LjA3MTZDMTIuMTQ1IDE4LjE1MDUgMTIuMiAxOC4yMTc5IDEyLjI3MTEgMTguMjY0NkMxMi4zNDIxIDE4LjMxMTMgMTIuNDI1NyAxOC4zMzUyIDEyLjUxMDcgMTguMzMzQzEyLjU5NTcgMTguMzMwOCAxMi42NzggMTguMzAyNyAxMi43NDY1IDE4LjI1MjRDMTIuODE1MSAxOC4yMDIxIDEyLjg2NjYgMTguMTMyMSAxMi44OTQyIDE4LjA1MTZMMTguMzEwOCAyLjIxODNDMTguMzM3NSAyLjE0NDQ2IDE4LjM0MjYgMi4wNjQ1NSAxOC4zMjU1IDEuOTg3OTNDMTguMzA4NCAxLjkxMTMgMTguMjY5OSAxLjg0MTEzIDE4LjIxNDQgMS43ODU2MUMxOC4xNTg4IDEuNzMwMSAxOC4wODg3IDEuNjkxNTQgMTguMDEyIDEuNjc0NDZDMTcuOTM1NCAxLjY1NzM3IDE3Ljg1NTUgMS42NjI0NiAxNy43ODE3IDEuNjg5MTNMMS45NDgzNCA3LjEwNThDMS44Njc5MiA3LjEzMzM4IDEuNzk3ODcgNy4xODQ5IDEuNzQ3NTcgNy4yNTM0NEMxLjY5NzI4IDcuMzIxOTkgMS42NjkxNSA3LjQwNDI4IDEuNjY2OTggNy40ODkyNkMxLjY2NDggNy41NzQyNSAxLjY4ODY3IDcuNjU3ODcgMS43MzUzOSA3LjcyODlDMS43ODIxMSA3Ljc5OTkzIDEuODQ5NDQgNy44NTQ5NyAxLjkyODM0IDcuODg2NjNMOC41MzY2OCAxMC41MzY2QzguNzQ1NTggMTAuNjIwMyA4LjkzNTM5IDEwLjc0NTMgOS4wOTQ2NSAxMC45MDQzQzkuMjUzOTEgMTEuMDYzMyA5LjM3OTMzIDExLjI1MjkgOS40NjMzNCAxMS40NjE2TDEyLjExMzMgMTguMDcxNloiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMS42NjY2NyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+DQo8cGF0aCBkPSJNMTguMjExNyAxLjc4OTA2TDkuMDk1IDEwLjkwNDkiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMS42NjY2NyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+DQo8L2c+DQo8ZGVmcz4NCjxjbGlwUGF0aCBpZD0iY2xpcDBfMzEwNDJfMzA5MzIxIj4NCjxyZWN0IHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0id2hpdGUiLz4NCjwvY2xpcFBhdGg+DQo8L2RlZnM+DQo8L3N2Zz4NCg==" alt="send" style="width:20px;height:20px;">',d.classList.remove("ri-send-plane-2-fill")}),["welcomeMicBtn","bottomMicBtn"].forEach(N=>{let D=o.getElementById(N);D&&(D.innerHTML=`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;pointer-events:none;">
              <path d="M8 1.33337C7.46957 1.33337 6.96086 1.54409 6.58579 1.91916C6.21071 2.29423 6 2.80294 6 3.33337V8.00004C6 8.53047 6.21071 9.03918 6.58579 9.41425C6.96086 9.78933 7.46957 10 8 10C8.53043 10 9.03914 9.78933 9.41421 9.41425C9.78929 9.03918 10 8.53047 10 8.00004V3.33337C10 2.80294 9.78929 2.29423 9.41421 1.91916C9.03914 1.54409 8.53043 1.33337 8 1.33337Z" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M12.6667 6.66663V7.99996C12.6667 9.23764 12.175 10.4246 11.2998 11.2998C10.4247 12.175 9.23767 12.6666 8 12.6666C6.76232 12.6666 5.57533 12.175 4.70016 11.2998C3.82499 10.4246 3.33333 9.23764 3.33333 7.99996V6.66663" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M8 12.6666V14.6666" stroke="currentColor" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`,D.classList.remove("ri-mic-fill"))})},toggleForm:()=>{let e=o.getElementById("popup-form");e.style.display=e.style.display==="none"||e.style.display===""?"flex":"none"},maybeTransferToAgent:(e,A)=>{if(!e||!e.toLowerCase().includes("hospital"))return;l.disableInputs(!0);let a=t.currentLang==="ar"?"\u064A\u0631\u062C\u0649 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631\u060C \u062C\u0627\u0631\u064D \u062A\u062D\u0648\u064A\u0644\u0643 \u0625\u0644\u0649 \u0623\u062D\u062F \u0645\u0645\u062B\u0644\u064A \u0627\u0644\u062F\u0639\u0645...":"Please wait, connecting you to our support agent...",c="agent-transfer-loader-"+Date.now(),g=document.createElement("div");g.className="message bot",g.id=c,g.innerHTML=`
            <div class="message-wrapper">
                <div class="bot-avatar">${l.getBotAvatarHtml()}</div>
                <div class="loading" style="align-items:center;">
                    <div class="loading-dot"></div><div class="loading-dot"></div><div class="loading-dot"></div>
                    <span style="margin-left:8px; opacity:0.75; font-size:0.9em;">${DOMPurify.sanitize(a)}</span>
                </div>
            </div>`,r.chatMessages.appendChild(g),f.scrollToBottom(),setTimeout(()=>{var u;(u=o.getElementById(c))==null||u.remove();let N=o.getElementById("popup-form"),D=o.getElementById("popup-icon");N&&(N.style.display="none"),D&&(D.style.display="none"),typeof window.openZohoAgent=="function"?window.openZohoAgent(A):(console.error("openZohoAgent is not available."),l.disableInputs(!1))},5e3)}},T={storageKey:()=>`gig-chat-session-${s.userId}`,resolveRetentionMs:e=>{let A=B.getSettingValue(e,"sessionRetentionMinutes","sessionRetention","SessionRetentionMinutes","SessionRetention");if(A==null)return null;let n=Number(A);return Number.isFinite(n)&&n>0?n*60*1e3:null},fetchRetentionMs:async()=>{try{let e=await fetch(`${s.ServerURL}bot-session-retention?botId=${encodeURIComponent(s.userId)}`,{method:"GET",cache:"no-store"});if(!e.ok)return null;let A=await e.json(),n=Number(A==null?void 0:A.sessionRetentionSec);if(Number.isFinite(n)&&n>0)return n*1e3}catch(e){console.warn("Session retention fetch failed.",e)}return null},configureFromSettings:async e=>{let A=await T.fetchRetentionMs();A==null&&(A=T.resolveRetentionMs(e)),t.sessionRetentionMs=A,A!=null&&console.log("Session retention configured:",A/1e3,"seconds")},save:()=>{if(!(!t.sessionRetentionMs||!t.conversationStarted)&&t.chatHistory.length)try{localStorage.setItem(T.storageKey(),JSON.stringify({uuid:s.uuid,chatHistory:t.chatHistory,conversationStarted:t.conversationStarted,inChatView:t.currentInput==="bottom",lastActivityAt:Date.now()}))}catch(e){console.warn("Failed to persist chat session.",e)}},clear:()=>{try{localStorage.removeItem(T.storageKey())}catch(e){console.warn("Failed to clear chat session.",e)}},restore:()=>{if(!t.sessionRetentionMs)return!1;let e;try{e=localStorage.getItem(T.storageKey())}catch(i){return!1}if(!e)return!1;let A;try{A=JSON.parse(e)}catch(i){return T.clear(),!1}return Date.now()-(A.lastActivityAt||0)>t.sessionRetentionMs||!Array.isArray(A.chatHistory)||!A.chatHistory.length?(T.clear(),!1):(s.uuid=A.uuid||s.uuid,t.chatHistory=A.chatHistory,t.conversationStarted=!0,t.currentInput=A.inChatView?"bottom":"welcome",A.inChatView&&(l.toggleSections(!1),r.welcomeInputContainer.style.display="none",r.bottomInputContainer.style.display="block",r.endChatBtn.style.display="inline-block",A.chatHistory.forEach(i=>{let a=i.role==="bot"?"bot":"user",c=a==="bot"?f.renderMarkdown(i.content):f.escapeHtml(i.content);l.addMessage(c,a)}),y.reset()),console.log("Restored chat session from browser storage."),!0)}},y={halfTimeoutMs:()=>Math.max(1,Math.floor(t.idleTimeoutMs/2)),resolveTimeoutMs:e=>{if(!e)return null;let A=[B.getSettingValue(e,"idleTimeoutMinutes","IdleTimeoutMinutes","idleTimeout","IdleTimeout")];for(let i of A){if(i==null)continue;let a=Number(i);if(Number.isFinite(a)&&a>0)return a*60*1e3}let n=[B.getSettingValue(e,"idleTimeoutSec","IdleTimeoutSec","idleTimeoutSeconds","IdleTimeoutSeconds")];for(let i of n){if(i==null)continue;let a=Number(i);if(Number.isFinite(a)&&a>0)return a*1e3}return null},fetchIdleTimeoutMs:async()=>{try{let e=await fetch(`${s.ServerURL}bot-idle-timeout?botId=${encodeURIComponent(s.userId)}`,{method:"GET",cache:"no-store"});if(!e.ok)return null;let A=await e.json(),n=Number(A==null?void 0:A.idleTimeoutSec);if(Number.isFinite(n)&&n>0)return n*1e3}catch(e){console.warn("Idle timeout fetch failed.",e)}return null},configureFromSettings:async e=>{let A=await y.fetchIdleTimeoutMs();A==null&&(A=y.resolveTimeoutMs(e)),A!=null&&(t.idleTimeoutMs=A),console.log("Idle timeout configured:",t.idleTimeoutMs/1e3,"seconds")},clearTimers:()=>{t.idleTimer&&(clearTimeout(t.idleTimer),t.idleTimer=null),t.abandonTimer&&(clearTimeout(t.abandonTimer),t.abandonTimer=null)},reset:()=>{t.conversationStarted=!0,t.idleReminderSent=!1,y.clearTimers(),t.idleTimer=setTimeout(y.sendReminder,y.halfTimeoutMs()),T.save()},idlePromptText:()=>{var e,A;return t.currentLang==="ar"?((e=t.botSettings)==null?void 0:e.idlePromptMessageAr)||"\u0647\u0644 \u0644\u062F\u064A\u0643 \u0623\u064A \u0623\u0633\u0626\u0644\u0629 \u0623\u062E\u0631\u0649\u061F":((A=t.botSettings)==null?void 0:A.idlePromptMessage)||"Do you have any further questions?"},sendReminder:()=>{if(!t.conversationStarted)return;t.idleReminderSent=!0;let e=y.idlePromptText();l.addMessage(e,"bot"),t.chatHistory.push({role:"bot",content:e}),T.save(),t.abandonTimer&&clearTimeout(t.abandonTimer),t.abandonTimer=setTimeout(y.abandon,y.halfTimeoutMs())},abandon:()=>{y.clearTimers(),t.chatHistory=[],t.idleReminderSent=!1,t.conversationStarted=!1,T.clear(),s.uuid=crypto.randomUUID?crypto.randomUUID():Date.now().toString(),r.chatMessages.innerHTML="",r.chatSuggestion&&(r.chatSuggestion.innerHTML=""),l.closeFeedbackModal(),l.toggleSections(!0),r.endChatBtn.style.display="none",r.welcomeInputContainer.style.display="block",r.bottomInputContainer.style.display="none",t.currentInput="welcome"}};async function K(){l.initializeElements(),l.bindEvents(),l.updateResizerPosition();async function e(){let n=!1,i=null;l.disableInputs(!0);try{let a=`${s.ServerURL}${s.End_Point.chat_resp}?message=${encodeURIComponent("check query limit")}&uuid=${s==null?void 0:s.uuid}&botId=${encodeURIComponent(s.userId)}`,c=await fetch(a,{method:"GET"});if((c.headers.get("Content-Type")||"").includes("text/event-stream")){let N=c.body.getReader(),D=new TextDecoder}else{if(i=await c.json(),(i==null?void 0:i.cooldown_active)===!0)return f.startCooldown(i.retry_after),n=!0,!1;r.endChatBtn.style.display="inline-block"}}catch(a){console.error("Text send error:",a),r.endChatBtn.style.display="inline-block"}finally{n||(l.disableInputs(!1),r.bottomMessageInput.focus())}}e();let A=await B.getBotSettings(s==null?void 0:s.userId);A&&(t.botSettings=A,l.applyBotSettings(A)),(A==null?void 0:A.themeId)===9&&l.applyTakafulTheme(),await y.configureFromSettings(A),await T.configureFromSettings(A),T.restore()}window.addEventListener("beforeunload",()=>T.save()),K(),window.toggleForm=l.toggleForm,window.endChat=l.endChat,window.closeFeedbackModal=l.closeFeedbackModal,window.selectRating=l.selectRating,window.submitFeedback=B.submitFeedback,window.copyToClipboard=e=>navigator.clipboard.writeText(e),window.switchLanguage=e=>{t.currentLang=e,l.applyLanguage(e,t.botSettings)}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",O):O()})()});X();})();
