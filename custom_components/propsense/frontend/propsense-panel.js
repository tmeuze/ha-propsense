var L=globalThis,U=L.ShadowRoot&&(L.ShadyCSS===void 0||L.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,z=Symbol(),ae=new WeakMap,k=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==z)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(U&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=ae.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&ae.set(t,e))}return e}toString(){return this.cssText}},ne=o=>new k(typeof o=="string"?o:o+"",void 0,z),I=(o,...e)=>{let t=o.length===1?o[0]:e.reduce((s,i,a)=>s+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+o[a+1],o[0]);return new k(t,o,z)},oe=(o,e)=>{if(U)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),i=L.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=t.cssText,o.appendChild(s)}},F=U?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return ne(t)})(o):o;var{is:Ne,defineProperty:Pe,getOwnPropertyDescriptor:Me,getOwnPropertyNames:De,getOwnPropertySymbols:Le,getPrototypeOf:Ue}=Object,j=globalThis,re=j.trustedTypes,je=re?re.emptyScript:"",He=j.reactiveElementPolyfillSupport,E=(o,e)=>o,W={toAttribute(o,e){switch(e){case Boolean:o=o?je:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},ce=(o,e)=>!Ne(o,e),le={attribute:!0,type:String,converter:W,reflect:!1,useDefault:!1,hasChanged:ce};Symbol.metadata??=Symbol("metadata"),j.litPropertyMetadata??=new WeakMap;var _=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=le){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(e,s,t);i!==void 0&&Pe(this.prototype,e,i)}}static getPropertyDescriptor(e,t,s){let{get:i,set:a}=Me(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:i,set(n){let h=i?.call(this);a?.call(this,n),this.requestUpdate(e,h,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??le}static _$Ei(){if(this.hasOwnProperty(E("elementProperties")))return;let e=Ue(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(E("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(E("properties"))){let t=this.properties,s=[...De(t),...Le(t)];for(let i of s)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,i]of t)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let i=this._$Eu(t,s);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let i of s)t.unshift(F(i))}else e!==void 0&&t.push(F(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return oe(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,s);if(i!==void 0&&s.reflect===!0){let a=(s.converter?.toAttribute!==void 0?s.converter:W).toAttribute(t,s.type);this._$Em=e,a==null?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(e,t){let s=this.constructor,i=s._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let a=s.getPropertyOptions(i),n=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:W;this._$Em=i;let h=n.fromAttribute(t,a.type);this[i]=h??this._$Ej?.get(i)??h,this._$Em=null}}requestUpdate(e,t,s,i=!1,a){if(e!==void 0){let n=this.constructor;if(i===!1&&(a=this[e]),s??=n.getPropertyOptions(e),!((s.hasChanged??ce)(a,t)||s.useDefault&&s.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:i,wrapped:a},n){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),a!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,a]of this._$Ep)this[i]=a;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,a]of s){let{wrapped:n}=a,h=this[i];n!==!0||this._$AL.has(i)||h===void 0||this.C(i,void 0,a,h)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[E("elementProperties")]=new Map,_[E("finalized")]=new Map,He?.({ReactiveElement:_}),(j.reactiveElementVersions??=[]).push("2.1.2");var Y=globalThis,de=o=>o,H=Y.trustedTypes,he=H?H.createPolicy("lit-html",{createHTML:o=>o}):void 0,fe="$lit$",f=`lit$${Math.random().toFixed(9).slice(2)}$`,ve="?"+f,ze=`<${ve}>`,$=document,T=()=>$.createComment(""),R=o=>o===null||typeof o!="object"&&typeof o!="function",X=Array.isArray,Ie=o=>X(o)||typeof o?.[Symbol.iterator]=="function",B=`[ 	
\f\r]`,C=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,pe=/-->/g,ue=/>/g,y=RegExp(`>|${B}(?:([^\\s"'>=/]+)(${B}*=${B}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),me=/'/g,_e=/"/g,ye=/^(?:script|style|textarea|title)$/i,Z=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),r=Z(1),dt=Z(2),ht=Z(3),x=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),ge=new WeakMap,b=$.createTreeWalker($,129);function be(o,e){if(!X(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return he!==void 0?he.createHTML(e):e}var Fe=(o,e)=>{let t=o.length-1,s=[],i,a=e===2?"<svg>":e===3?"<math>":"",n=C;for(let h=0;h<t;h++){let c=o[h],l,p,u=-1,m=0;for(;m<c.length&&(n.lastIndex=m,p=n.exec(c),p!==null);)m=n.lastIndex,n===C?p[1]==="!--"?n=pe:p[1]!==void 0?n=ue:p[2]!==void 0?(ye.test(p[2])&&(i=RegExp("</"+p[2],"g")),n=y):p[3]!==void 0&&(n=y):n===y?p[0]===">"?(n=i??C,u=-1):p[1]===void 0?u=-2:(u=n.lastIndex-p[2].length,l=p[1],n=p[3]===void 0?y:p[3]==='"'?_e:me):n===_e||n===me?n=y:n===pe||n===ue?n=C:(n=y,i=void 0);let g=n===y&&o[h+1].startsWith("/>")?" ":"";a+=n===C?c+ze:u>=0?(s.push(l),c.slice(0,u)+fe+c.slice(u)+f+g):c+f+(u===-2?h:g)}return[be(o,a+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},O=class o{constructor({strings:e,_$litType$:t},s){let i;this.parts=[];let a=0,n=0,h=e.length-1,c=this.parts,[l,p]=Fe(e,t);if(this.el=o.createElement(l,s),b.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=b.nextNode())!==null&&c.length<h;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(fe)){let m=p[n++],g=i.getAttribute(u).split(f),D=/([.?@])?(.*)/.exec(m);c.push({type:1,index:a,name:D[2],strings:g,ctor:D[1]==="."?V:D[1]==="?"?G:D[1]==="@"?J:S}),i.removeAttribute(u)}else u.startsWith(f)&&(c.push({type:6,index:a}),i.removeAttribute(u));if(ye.test(i.tagName)){let u=i.textContent.split(f),m=u.length-1;if(m>0){i.textContent=H?H.emptyScript:"";for(let g=0;g<m;g++)i.append(u[g],T()),b.nextNode(),c.push({type:2,index:++a});i.append(u[m],T())}}}else if(i.nodeType===8)if(i.data===ve)c.push({type:2,index:a});else{let u=-1;for(;(u=i.data.indexOf(f,u+1))!==-1;)c.push({type:7,index:a}),u+=f.length-1}a++}}static createElement(e,t){let s=$.createElement("template");return s.innerHTML=e,s}};function w(o,e,t=o,s){if(e===x)return e;let i=s!==void 0?t._$Co?.[s]:t._$Cl,a=R(e)?void 0:e._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(o),i._$AT(o,t,s)),s!==void 0?(t._$Co??=[])[s]=i:t._$Cl=i),i!==void 0&&(e=w(o,i._$AS(o,e.values),i,s)),e}var q=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,i=(e?.creationScope??$).importNode(t,!0);b.currentNode=i;let a=b.nextNode(),n=0,h=0,c=s[0];for(;c!==void 0;){if(n===c.index){let l;c.type===2?l=new N(a,a.nextSibling,this,e):c.type===1?l=new c.ctor(a,c.name,c.strings,this,e):c.type===6&&(l=new K(a,this,e)),this._$AV.push(l),c=s[++h]}n!==c?.index&&(a=b.nextNode(),n++)}return b.currentNode=$,i}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},N=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,i){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=w(this,e,t),R(e)?e===d||e==null||e===""?(this._$AH!==d&&this._$AR(),this._$AH=d):e!==this._$AH&&e!==x&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ie(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==d&&R(this._$AH)?this._$AA.nextSibling.data=e:this.T($.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,i=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=O.createElement(be(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(t);else{let a=new q(i,this),n=a.u(this.options);a.p(t),this.T(n),this._$AH=a}}_$AC(e){let t=ge.get(e.strings);return t===void 0&&ge.set(e.strings,t=new O(e)),t}k(e){X(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,i=0;for(let a of e)i===t.length?t.push(s=new o(this.O(T()),this.O(T()),this,this.options)):s=t[i],s._$AI(a),i++;i<t.length&&(this._$AR(s&&s._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=de(e).nextSibling;de(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},S=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,i,a){this.type=1,this._$AH=d,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=a,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=d}_$AI(e,t=this,s,i){let a=this.strings,n=!1;if(a===void 0)e=w(this,e,t,0),n=!R(e)||e!==this._$AH&&e!==x,n&&(this._$AH=e);else{let h=e,c,l;for(e=a[0],c=0;c<a.length-1;c++)l=w(this,h[s+c],t,c),l===x&&(l=this._$AH[c]),n||=!R(l)||l!==this._$AH[c],l===d?e=d:e!==d&&(e+=(l??"")+a[c+1]),this._$AH[c]=l}n&&!i&&this.j(e)}j(e){e===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},V=class extends S{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===d?void 0:e}},G=class extends S{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==d)}},J=class extends S{constructor(e,t,s,i,a){super(e,t,s,i,a),this.type=5}_$AI(e,t=this){if((e=w(this,e,t,0)??d)===x)return;let s=this._$AH,i=e===d&&s!==d||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,a=e!==d&&(s===d||i);i&&this.element.removeEventListener(this.name,this,s),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},K=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){w(this,e)}};var We=Y.litHtmlPolyfillSupport;We?.(O,N),(Y.litHtmlVersions??=[]).push("3.3.3");var $e=(o,e,t)=>{let s=t?.renderBefore??e,i=s._$litPart$;if(i===void 0){let a=t?.renderBefore??null;s._$litPart$=i=new N(e.insertBefore(T(),a),a,void 0,t??{})}return i._$AI(o),i};var Q=globalThis,v=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=$e(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return x}};v._$litElement$=!0,v.finalized=!0,Q.litElementHydrateSupport?.({LitElement:v});var Be=Q.litElementPolyfillSupport;Be?.({LitElement:v});(Q.litElementVersions??=[]).push("4.2.2");var P=[["labels","Labels"],["areas","Areas"],["floors","Floors"],["domains","Domains"],["devices","Devices"],["entities","Entities"],["groups","Groups"],["capabilities","Capabilities"],["integrations","Integrations"],["device_integrations","Device also has integration"],["manufacturers","Manufacturers"],["models","Models"],["entity_categories","Entity categories"],["name_patterns","Name or entity id patterns"],["label_patterns","Label name patterns"],["states","Current state"],["conditions","Conditions on state or attributes"]],xe=[["voice","Voice and assistants","mdi:microphone"],["groups","Groups and tags","mdi:tag-multiple"],["time","Timers and schedules","mdi:clock-outline"],["dashboards","Dashboards","mdi:view-dashboard"],["data","Data export","mdi:chart-line"],["automation","Automation and checks","mdi:robot-outline"],["other","Other","mdi:puzzle-outline"]],qe={expose:["voice","mdi:microphone","Expose"],aliases:["voice","mdi:account-voice","Alias"],group:["groups","mdi:group","Group"],label:["groups","mdi:label","Label"],schedule:["time","mdi:clock-outline","Schedule"],dashboard:["dashboards","mdi:view-dashboard","Dashboard"],metrics:["data","mdi:chart-line","Metrics"],run:["automation","mdi:play-circle-outline","Run"],flag:["automation","mdi:flag","Flag"]},A=o=>qe[o]||["other","mdi:puzzle-outline",o],we=o=>A(o.actions?.[0]?.type)[0];function Ve(){try{return JSON.parse(localStorage.getItem("propsense.collapsed")||"[]")}catch{return[]}}function Ge(o){try{localStorage.setItem("propsense.collapsed",JSON.stringify(o))}catch{}}var Se=[["small","Small",.9],["default","Default",1],["large","Large",1.15],["largest","Largest",1.3]];function Je(){try{return{size:"default",contrast:!1,...JSON.parse(localStorage.getItem("propsense.display")||"{}")}}catch{return{size:"default",contrast:!1}}}function Ke(o){try{localStorage.setItem("propsense.display",JSON.stringify(o))}catch{}}var Ae=()=>!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,ke=" Reload the page and try again. If it keeps happening, look in Settings, System, Logs.",ee=["states","conditions"],Ye=["on","off","unavailable","unknown","open","closed","home","not_home","locked","unlocked","playing","idle","paused"],Xe=[["<","is below"],["<=","is at most"],[">","is above"],[">=","is at least"],["=","is"],["!=","is not"],["between","is between"]];function Ee(o){let[e="state",t="<",...s]=String(o).trim().split(/\s+/),i=e==="state"?"state":"attr",a=e.startsWith("attr:")?e.slice(5):"";return t==="between"?{source:i,attr:a,op:t,a:s[0]||"",b:s[1]||""}:{source:i,attr:a,op:t,a:s.join(" "),b:""}}var Ce=o=>(o.source==="state"||o.attr.trim())&&String(o.a).trim()&&(o.op!=="between"||String(o.b).trim()),Ze=o=>`${o.source==="state"?"state":`attr:${o.attr.trim()}`} ${o.op} ${o.op==="between"?`${String(o.a).trim()} ${String(o.b).trim()}`:String(o.a).trim()}`,Te=["integrations","device_integrations","manufacturers","models","entity_categories","name_patterns","label_patterns"],te={device_integrations:"Matches every entity on a device that has an entity from one of these integrations. Under Exclude, it leaves out devices another integration already tracks.",integrations:"Where the entity comes from, for example hue or zha.",manufacturers:"Of the entity's device. Wildcards work: IKEA*.",models:"Of the entity's device. Wildcards work.",entity_categories:"Primary entities are the ones with no category. Config and diagnostic entities are the extras integrations add.",name_patterns:"Matches the entity id or its name, ignoring case. Use * for any text and ? for one character, for example switch.*_plug or *outlet*.",label_patterns:"Matches label names, ignoring case, for example Expose: * for every label that starts that way.",states:"The entity's state right now, for example on or unavailable. Any of the values will do.",conditions:"Matches if any of these hold. The rule re-checks whenever an entity's state changes across a condition."},Qe=[{value:"primary",label:"Primary (no category)"},{value:"config",label:"Config"},{value:"diagnostic",label:"Diagnostic"}],Re=[{value:"onoff",domain:"light",label:"Light: on/off only"},{value:"brightness",domain:"light",label:"Light: brightness"},{value:"color_temp",domain:"light",label:"Light: white temperature"},{value:"color",domain:"light",label:"Light: color"},{value:"white",domain:"light",label:"Light: white channel"},{value:"position",domain:"cover",label:"Cover: set position"},{value:"tilt",domain:"cover",label:"Cover: set tilt"},{value:"speed",domain:"fan",label:"Fan: speed"},{value:"oscillate",domain:"fan",label:"Fan: oscillate"},{value:"direction",domain:"fan",label:"Fan: direction"},{value:"preset",domain:"fan",label:"Fan: preset modes"},{value:"heat",domain:"climate",label:"Climate: heat"},{value:"cool",domain:"climate",label:"Climate: cool"},{value:"heat_cool",domain:"climate",label:"Climate: heat/cool"},{value:"auto",domain:"climate",label:"Climate: auto"},{value:"dry",domain:"climate",label:"Climate: dry"},{value:"fan_only",domain:"climate",label:"Climate: fan only"},{value:"target_temp",domain:"climate",label:"Climate: target temperature"}],et=["device_classes"],tt=26,st=[["rules","Rules"],["runonce","Run once"],["status","Status"],["explain","Explain"],["settings","Settings"]],it=(o,e=0)=>({hours:o,minutes:e,seconds:0}),at=[{id:"auto_off",title:"Auto-off timer",text:"Turn outlets off after they have been on for a while. Survives restarts and respects manual switching.",make:()=>({name:"Auto-off outlets",include:{domains:["switch"]},actions:[{type:"schedule",config:{trigger:"state_for",state:"on",do:"turn_off",duration:it(3)}}]})},{id:"sunset_on",title:"Lights on at sunset",text:"Turn lights on at sunset, with an optional offset.",make:()=>({name:"Lights on at sunset",include:{domains:["light"]},actions:[{type:"schedule",config:{trigger:"sun",event:"sunset",offset_minutes:0,do:"turn_on",catch_up_minutes:30}}]})},{id:"night_off",title:"Lights off at night",text:"Turn lights off at a set time of day.",make:()=>({name:"Lights off at night",include:{domains:["light"]},actions:[{type:"schedule",config:{trigger:"time",at:"23:00:00",do:"turn_off",catch_up_minutes:0}}]})},{id:"expose",title:"Expose to a voice assistant",text:"Let Assist, Alexa or Google see the entities with a label.",make:()=>({name:"Voice assistant exposure",include:{},actions:[{type:"expose",config:{assistants:["conversation"]}}]})},{id:"group",title:"Keep a group in sync",text:"Fill a group with the entities a rule selects, for example every light with white temperature.",make:()=>({name:"Dynamic group",include:{},actions:[{type:"group",config:{create_name:"",group_type:"light"}}]})},{id:"metrics",title:"Ship numeric history",text:"Send the numeric history of entities (by label, integration, name\u2026) to your metrics endpoint. Needs the permission in Settings.",make:()=>({name:"Ship metrics",include:{},actions:[{type:"metrics",config:{min_interval_seconds:60,include_booleans:!1,tag_area:!0,tag_device_class:!0,tag_unit:!0,max_entities:200}}]})},{id:"label",title:"Apply a label automatically",text:"Tag entities from their metadata, for example every battery below 20% gets \u201CNeeds battery\u201D.",make:()=>({name:"Auto label",include:{conditions:["attr:battery_level < 20"]},actions:[{type:"label",config:{name:"Needs battery"}}]})},{id:"aliases",title:"Give a voice alias",text:"Selected entities also answer to an extra name in Assist, Alexa or Google.",make:()=>({name:"Voice alias",include:{},actions:[{type:"aliases",config:{aliases:[]}}]})},{id:"flag",title:"Flag in Repairs (hygiene check)",text:"List entities that match in Home Assistant's Repairs, for example lights with no label.",make:()=>({name:"Hygiene check",include:{domains:["light"]},exclude:{label_patterns:["*"]},actions:[{type:"flag",config:{title:"Lights without a label"}}]})},{id:"dashboard",title:"Show on a dashboard",text:"Build a dashboard section from a rule, for example the lights a guest or wall tablet may see. Dashboards stay in sync with the rule.",make:()=>({name:"Guest lights",include:{domains:["light"]},actions:[{type:"dashboard",config:{dashboard:"guest",title:"Lights",group_by:"area",audience:["non-admins"]}}]})},{id:"run",title:"Run actions when something enters",text:"Notify or call a service when an entity starts matching, for example when it gets a label. Entities that already match when you add the rule do not fire it.",make:()=>({name:"On enter",include:{},actions:[{type:"run",config:{on_enter:[],on_leave:[],max_per_run:20}}]})},{id:"blank",title:"Start from scratch",text:"An empty rule.",make:()=>({})}],M=()=>Object.fromEntries([...P.map(([o])=>o),...et].map(o=>[o,[]])),Oe=()=>({name:"",enabled:!0,include:M(),exclude:M(),actions:[{type:"expose",config:{assistants:["conversation"]}}]}),se=o=>!Object.values(o||{}).some(e=>e&&e.length);async function nt(){try{if(customElements.get("ha-selector")&&customElements.get("ha-form"))return;await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}}var ie=class extends v{static properties={hass:{attribute:!1},narrow:{type:Boolean},panel:{attribute:!1},_tab:{state:!0},_data:{state:!0},_error:{state:!0},_busy:{state:!0},_editing:{state:!0},_preview:{state:!0},_applyResult:{state:!0},_explain:{state:!0},_explainEntity:{state:!0},_settingsDraft:{state:!0},_showAll:{state:!0},_choosing:{state:!0},_toastMsg:{state:!0},_filter:{state:!0},_query:{state:!0},_collapsed:{state:!0},_display:{state:!0},_once:{state:!0},_onceRun:{state:!0}};constructor(){super(),this._tab="rules",this._filter="all",this._query="",this._collapsed=Ve(),this._display=Je(),this._once={include:M(),exclude:M(),by:"device",actions:[],delay:0,matches:null,unticked:[],problem:""},this._onceRun=null,this._data=null,this._error="",this._busy=!1,this._editing=null,this._preview=null,this._applyResult=null,this._explain=null,this._explainEntity="",this._settingsDraft=null,this._showAll=!1,this._choosing=!1,this._toastMsg="",this._previewTimer=null}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._pollTimer),clearTimeout(this._matchTimer)}async connectedCallback(){super.connectedCallback(),await nt(),await Promise.all([this._load(),this._loadNames()])}_ws(e){return this.hass.callWS(e)}async _load(){try{this._data=await this._ws({type:"propsense/overview"}),this._settingsDraft={...this._data.settings},this._error=""}catch(e){this._error=`PropSense could not load: ${e.message||String(e)}.${ke}`}}_toast(e){this._toastMsg=e,clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>this._toastMsg="",3500)}_rel(e){let t=new Date(e).getTime()-Date.now(),s=Math.abs(t),i=Math.round(s/6e4),a=i>=60?`${Math.floor(i/60)} h ${i%60} min`:`${i} min`;return t>=0?`in ${a}`:`${a} ago (waiting)`}async _run(e){this._busy=!0;try{await e(),this._error=""}catch(t){this._error=`That did not work: ${t.message||String(t)}.${ke}`}finally{this._busy=!1}}async _loadNames(){this._names={labels:{},areas:{},floors:{}};let e=[["labels","config/label_registry/list","label_id"],["areas","config/area_registry/list","area_id"],["floors","config/floor_registry/list","floor_id"]];await Promise.all(e.map(async([t,s,i])=>{try{for(let a of await this._ws({type:s}))this._names[t][a[i]]=a.name}catch{}})),this.requestUpdate()}_labelName(e){return this._names?.labels?.[e]??this.hass.labels?.[e]?.name??e}_areaName(e){return this._names?.areas?.[e]??this.hass.areas?.[e]?.name??e}_floorName(e){return this._names?.floors?.[e]??this.hass.floors?.[e]?.name??e}_deviceName(e){let t=this.hass.devices?.[e];return t?.name_by_user||t?.name||e}_entityName(e){return this.hass.states?.[e]?.attributes?.friendly_name||e}_valueName(e,t){switch(e){case"labels":return this._labelName(t);case"areas":return this._areaName(t);case"floors":return this._floorName(t);case"devices":return this._deviceName(t);case"capabilities":return Re.find(s=>s.value===t)?.label??t;case"entities":case"groups":return this._entityName(t);default:return t}}_targetName(e,t){let s=this._data?.assistants?.find(i=>i.value===t);return e==="expose"&&s?s.label:t}_typeName(e){return this._data?.actions?.find(t=>t.type===e)?.name||e}_summarise(e){let t=P.filter(([s])=>e?.[s]?.length).map(([s,i])=>`${i}: ${e[s].map(a=>this._valueName(s,a)).join(", ")}`);return t.length?t.join(" \xB7 "):""}_countFor(e){let t=this._data?.last?.rules?.[e.name];return t===void 0?"\u2013":t}async _toggle(e){await this._run(async()=>{await this._ws({type:"propsense/rule/save",rule:{...e,enabled:!e.enabled}}),await this._applyAfterChange(),this._toast(e.enabled?`Disabled \u201C${e.name}\u201D`:`Enabled \u201C${e.name}\u201D`)})}async _delete(e){confirm(`Delete the rule "${e.name}"?`)&&await this._run(async()=>{await this._ws({type:"propsense/rule/delete",rule_id:e.id}),await this._applyAfterChange()})}async _applyAfterChange(){await this._ws({type:"propsense/apply",dry_run:!1}),await this._load()}_edit(e){this._choosing=!1,this._condDrafts=null,this._editing={...Oe(),...JSON.parse(JSON.stringify(e||Oe()))};for(let t of["include","exclude"])this._editing[t]={...M(),...this._editing[t]};this._preview=null,this._showAll=!1,this._schedulePreview()}_setEditing(e){this._editing={...this._editing,...e},this._schedulePreview()}_form(){return this._tab==="runonce"?this._once:this._editing}_setSelector(e,t,s){let i={[e]:{...this._form()[e],[t]:s||[]}};this._tab==="runonce"?this._setOnce(i,!0):this._setEditing(i)}_schedulePreview(){clearTimeout(this._previewTimer),this._previewTimer=setTimeout(()=>this._runPreview(),400)}async _runPreview(){if(!this._editing)return;let e=this._cleanRule();e.name||(e.name="(draft)");try{this._preview=await this._ws({type:"propsense/preview",rule:e})}catch(t){this._preview={error:t.message||String(t)}}}_cleanRule(){let{id:e,name:t,enabled:s,include:i,exclude:a,actions:n}=this._editing;return{...e?{id:e}:{},name:(t||"").trim(),enabled:s,include:i,exclude:a,actions:n}}async _save(){let e=this._cleanRule();if(!e.name){this._error="Give the rule a name.";return}await this._run(async()=>{await this._ws({type:"propsense/rule/save",rule:e}),this._editing=null,await this._applyAfterChange(),this._toast(`Saved \u201C${e.name}\u201D`)})}_addAction(e){let t=typeof e=="string"?e:this._data.actions.find(i=>i.available)?.type||this._data.actions[0].type,s=this._defaultConfig(t);this._setEditing({actions:[...this._editing.actions,{type:t,config:s}]})}_defaultConfig(e){let t=this._data.actions.find(s=>s.type===e)?.schema||[];return Object.fromEntries(t.filter(s=>s.default!==void 0).map(s=>[s.name,s.default]))}_setAction(e,t){let s=this._editing.actions.map((i,a)=>e===a?{...i,...t}:i);this._setEditing({actions:s})}_removeAction(e){this._setEditing({actions:this._editing.actions.filter((t,s)=>s!==e)})}_openTab(e){this._tab=e,e==="runonce"&&(this._pollRun(),this._scheduleMatches())}_setOnce(e,t=!1){this._once={...this._once,...e,...t?{matches:null,unticked:[]}:{}},t&&this._scheduleMatches()}_scheduleMatches(){clearTimeout(this._matchTimer),this._matchTimer=setTimeout(()=>this._loadMatches(),400)}async _loadMatches(){let{include:e,exclude:t,by:s}=this._once,i=JSON.stringify([e,t,s]),a;try{a={matches:await this._ws({type:"propsense/runonce/matches",include:e,exclude:t,by:s}),problem:""}}catch(h){a={matches:null,problem:`Could not list matches: ${h.message||String(h)}. Check the filters.`}}let n=this._once;i===JSON.stringify([n.include,n.exclude,n.by])&&(this._once={...n,...a})}_ticked(){return(this._once.matches?.items||[]).filter(e=>!this._once.unticked.includes(e.key))}_tick(e,t){let s=this._once.unticked.filter(i=>i!==e);this._setOnce({unticked:t?s:[...s,e]})}async _pollRun(){clearTimeout(this._pollTimer);try{this._onceRun=(await this._ws({type:"propsense/runonce/status"})).run}catch{return}this._onceRun?.state==="running"&&(this._pollTimer=setTimeout(()=>this._pollRun(),1e3))}async _startOnce(){let{include:e,exclude:t,by:s,actions:i,delay:a}=this._once,n=this._ticked().map(c=>c.key),h=s==="device"?n.length===1?"device":"devices":n.length===1?"entity":"entities";confirm(`Run these actions on ${n.length} ${h}? They run for real and cannot be undone from here.`)&&await this._run(async()=>{let c=await this._ws({type:"propsense/runonce/start",include:e,exclude:t,by:s,keys:n,actions:i,delay:a});this._onceRun=c.run,this._pollRun()})}async _stopOnce(){await this._run(async()=>{await this._ws({type:"propsense/runonce/stop"}),await this._pollRun()})}_renderRunOnce(){let e=this._once,t=this._onceRun,s=t?.state==="running",i=e.matches?.items||[],a=this._ticked(),n=Object.entries(e.matches?.skipped||{}),h=e.by==="device"?"devices":"entities",c=this._data.settings.dry_run;return r`
      <h2>Run once</h2>
      <p class="muted">Pick devices or entities, check the list, then run actions on each one, one at a time. Nothing is saved as a rule, and nothing runs until you confirm.</p>
      ${t?this._renderOnceRun(t):d}
      <ha-card class="pad">
        <h3>1 · What should it run on?</h3>
        <div class="field">
          <div class="label">Run once for each</div>
          <div class="chips" role="group" aria-label="Run once for each">
            ${[["device","Device"],["entity","Entity"]].map(([l,p])=>r`<button
              class="chip ${e.by===l?"on":""}" aria-pressed=${e.by===l?"true":"false"}
              @click=${()=>e.by!==l&&this._setOnce({by:l},!0)}>${p}</button>`)}
          </div>
        </div>
        ${this._renderSelectorFields("include")}
        <details ?open=${!se(e.exclude)}>
          <summary>Exclude (optional)</summary>
          ${this._renderSelectorFields("exclude")}
        </details>
      </ha-card>

      <ha-card class="pad">
        <div class="row">
          <h3>2 · Check the list</h3>
          <button @click=${()=>this._loadMatches()}>Refresh</button>
        </div>
        ${e.problem?r`<div class="warn-text">${e.problem}</div>`:d}
        ${i.length?r`<div class="row">
                <span>${a.length} of ${i.length} ${h} ticked</span>
                <span>
                  <button @click=${()=>this._setOnce({unticked:[]})}>Tick all</button>
                  <button @click=${()=>this._setOnce({unticked:i.map(l=>l.key)})}>Untick all</button>
                </span>
              </div>
              <ul class="entities">
                ${i.map(l=>r`<li><label class="check">
                  <input type="checkbox" .checked=${!e.unticked.includes(l.key)} @change=${p=>this._tick(l.key,p.target.checked)} />
                  <span>${l.name}<div class="muted">${l.entity_ids.join(", ")}</div></span>
                </label></li>`)}
              </ul>`:r`<p class="muted">${e.matches?`No ${h} match.`:"No list yet."} Fill in at least one filter under “What should it run on?”.</p>`}
        ${n.length?r`<details><summary>Left out: ${n.length}</summary>
              <ul class="entities">${n.map(([l,p])=>r`<li><span>${l}</span><span class="muted">${p}</span></li>`)}</ul></details>`:d}
      </ha-card>

      <ha-card class="pad">
        <h3>3 · What should happen to each one?</h3>
        <p class="muted">In templates you can use <code>name</code>, <code>entity_id</code> and <code>device_id</code>${e.by==="device"?r`, plus <code>entity_ids</code>`:d}. For example <code>{{ device_id }}</code>. Here <code>device_id</code> is a value, so do not call it as a function.</p>
        <ha-selector .hass=${this.hass} .selector=${{action:{}}} .value=${e.actions}
          @value-changed=${l=>this._setOnce({actions:l.detail.value||[]})}></ha-selector>
        <div class="field">
          <div class="label">Seconds to wait between items</div>
          <input type="number" min="0" max="3600" .value=${String(e.delay)}
            @input=${l=>this._setOnce({delay:Math.min(3600,Math.max(0,parseInt(l.target.value||"0",10)||0))})} />
        </div>
        ${c?r`<div class="warn-text">Dry run is on, so nothing can run. Turn it off in Settings.</div>`:d}
        <p class="muted">Actions can create or change real things. Try one item first.</p>
        <button class="primary" ?disabled=${this._busy||s||c||!a.length||!e.actions.length}
          @click=${this._startOnce}>Run on ${a.length} ${h}</button>
      </ha-card>
    `}_renderOnceRun(e){let t=i=>e.items.filter(a=>a.status===i).length,s={running:"Running",finished:"Finished",stopped:"Stopped"}[e.state]||e.state;return r`<ha-card class="pad">
      <div class="row">
        <h3 role="status">${s}: ${t("done")} done, ${t("failed")} failed, ${e.items.length} in the run</h3>
        ${e.state==="running"?r`<button class="danger" @click=${this._stopOnce}>Stop after this item</button>`:d}
      </div>
      <ul class="entities">
        ${e.items.map(i=>r`<li><span>${i.name}${i.error?r`<div class="warn-text">${i.error}</div>`:d}</span><span class="muted">${i.status}</span></li>`)}
      </ul>
      <p class="muted">“Done” means the actions finished without an error. A condition that stops them early also shows as done.</p>
    </ha-card>`}updated(){let e=Se.find(([s])=>s===this._display.size)?.[2]??1;this.style.setProperty("--ps-scale",String(e)),this.toggleAttribute("contrast",!!this._display.contrast);let t=this._display.motion===void 0?Ae():!!this._display.motion;this.toggleAttribute("reduce-motion",t)}_setDisplay(e){this._display={...this._display,...e},Ke(this._display)}_renderDisplay(){let e=this._display,t=e.motion===void 0?Ae():!!e.motion;return r`<ha-card class="pad">
      <h3>Display</h3>
      <p class="muted">These apply to this browser only and are remembered. Light and dark follow your Home Assistant theme, which you choose in your profile.</p>
      <div class="field">
        <div class="label">Text size</div>
        <div class="chips" role="group" aria-label="Text size">
          ${Se.map(([s,i])=>r`<button class="chip ${e.size===s?"on":""}"
            aria-pressed=${e.size===s?"true":"false"}
            @click=${()=>this._setDisplay({size:s})}>${i}</button>`)}
        </div>
      </div>
      <label class="check">
        <input type="checkbox" .checked=${!!e.contrast} @change=${s=>this._setDisplay({contrast:s.target.checked})} />
        <span>High contrast<div class="muted">Stronger borders and full-strength secondary text.</div></span>
      </label>
      <label class="check">
        <input type="checkbox" .checked=${t} @change=${s=>this._setDisplay({motion:s.target.checked})} />
        <span>Reduce motion<div class="muted">Starts from your system setting until you change it here.</div></span>
      </label>
    </ha-card>`}render(){return!this._data&&!this._error?r`<div class="loading">Loading…</div>`:r`
      <div class="toolbar">
        ${this.narrow?r`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`:d}
        <div class="title">PropSense</div>
      </div>
      <div class="tabs">
        ${st.map(([e,t])=>r`<button
            class="tab ${this._tab===e?"active":""}"
            aria-current=${this._tab===e?"page":"false"}
            @click=${()=>this._openTab(e)}
          >${t}</button>`)}
      </div>
      ${this._toastMsg?r`<div class="toast" role="status">${this._toastMsg}</div>`:d}
      <div class="content">
        ${this._error?r`<div class="error" role="alert">${this._error}
              <button @click=${()=>{this._error="",this._load()}}>Try again</button></div>`:d}
        ${this._data?this._renderTab():d}
      </div>
    `}_renderTab(){if(this._editing&&this._tab==="rules")return this._renderEditor();switch(this._tab){case"runonce":return this._renderRunOnce();case"status":return this._renderStatus();case"explain":return this._renderExplain();case"settings":return this._renderSettings();default:return this._renderRules()}}_renderRules(){let{rules:e,settings:t}=this._data;return r`
      ${!e.length&&!t.dry_run?r`<div class="notice warn">
            <b>Start with a dry run.</b> Rules are the single source of truth: with no rules,
            everything an assistant PropSense manages can see is un-exposed on the next apply.
            <button @click=${()=>this._setDryRun(!0)}>Turn on dry run</button>
          </div>`:d}
      ${t.dry_run?r`<div class="notice">
            Dry run is on: rules are evaluated but nothing is applied.
            <button @click=${()=>this._setDryRun(!1)}>Turn off</button>
          </div>`:d}
      <div class="row">
        <h2>Rules</h2>
        <button class="primary" @click=${()=>this._choosing=!this._choosing}>Add rule</button>
      </div>
      ${this._choosing?this._renderChooser():d}
      ${this._renderRuleList(e)}
    `}_renderRuleList(e){if(!e.length)return r`<p class="muted">No rules yet. A rule selects entities, for example everything labelled
        “Expose: Voice”, and applies actions such as exposing them to Assist. Choose Add rule to start from a template.</p>`;let t=this._query.trim().toLowerCase(),s=(l,p)=>(l.actions||[]).some(u=>A(u.type)[0]===p),i=l=>(this._filter==="all"||s(l,this._filter))&&(!t||l.name.toLowerCase().includes(t)||(this._data.summaries?.[l.id]||[]).some(p=>p.toLowerCase().includes(t))),a=xe.filter(([l])=>e.some(p=>s(p,l))),n=e.filter(i),h=xe.map(([l,p,u])=>({id:l,label:p,icon:u,rules:n.filter(m=>we(m)===l)})).filter(l=>l.rules.length),c=this._filter!=="all";return r`
      <div class="filters">
        <input type="text" class="search" placeholder="Search rules" .value=${this._query}
          @input=${l=>this._query=l.target.value} />
        <div class="chips">
          <button class="chip ${c?"":"on"}" aria-pressed=${c?"false":"true"} @click=${()=>this._filter="all"}>All ${e.length}</button>
          ${a.map(([l,p,u])=>r`<button class="chip ${this._filter===l?"on":""}" aria-pressed=${this._filter===l?"true":"false"}
            @click=${()=>this._filter=this._filter===l?"all":l}>
            <ha-icon .icon=${u}></ha-icon>${p}</button>`)}
        </div>
      </div>
      ${n.length?d:r`<p class="muted">No rules match.</p>`}
      ${c?r`<div class="rule-list">${n.map(l=>this._renderRuleCard(l))}</div>`:h.map(l=>{let p=!this._collapsed.includes(l.id)||!!t;return r`<section class="section">
              <button class="section-head" @click=${()=>this._toggleSection(l.id)} aria-expanded=${p}>
                <ha-icon .icon=${p?"mdi:chevron-down":"mdi:chevron-right"}></ha-icon>
                <ha-icon class="cat-icon" .icon=${l.icon}></ha-icon>
                <span class="section-title">${l.label}</span>
                <span class="count">${l.rules.length}</span>
              </button>
              ${p?r`<div class="rule-list">${l.rules.map(u=>this._renderRuleCard(u))}</div>`:d}
            </section>`})}
    `}_toggleSection(e){this._collapsed=this._collapsed.includes(e)?this._collapsed.filter(t=>t!==e):[...this._collapsed,e],Ge(this._collapsed)}_duplicate(e){let t=JSON.parse(JSON.stringify(e));delete t.id,t.name=`${e.name} copy`,this._edit(t)}_renderChooser(){return r`<div class="templates">
      ${at.map(e=>r`<button class="template" @click=${()=>this._edit(e.make())}>
          <div class="rule-name">${e.title}</div>
          <div class="muted">${e.text}</div>
        </button>`)}
    </div>`}async _setDryRun(e){await this._run(async()=>{await this._ws({type:"propsense/settings/update",settings:{dry_run:e}}),await new Promise(t=>setTimeout(t,1500)),await this._load()})}_renderRuleCard(e){let t=this._summarise(e.include),s=this._summarise(e.exclude),i=this._data.last?.dormant?.[e.name],a=this._data.summaries?.[e.id]||[],n=this._countFor(e);return r`<ha-card class="rule cat-${we(e)} ${e.enabled?"":"off"}">
      <div class="rule-head">
        <div class="rule-main">
          <div class="rule-title">
            <span class="rule-name">${e.name}</span>
            <span class="pill">${n} ${n===1?"entity":"entities"}</span>
            ${e.enabled?d:r`<span class="pill off-pill">Off</span>`}
          </div>
          <div class="action-chips">
            ${(e.actions||[]).map((h,c)=>{let[,l,p]=A(h.type);return r`<span class="action-chip" title=${a[c]||""}>
                <ha-icon .icon=${l}></ha-icon>${a[c]||p}</span>`})}
          </div>
        </div>
        <div class="rule-actions">
          <label class="switch" title="Enable or disable">
            <input type="checkbox" .checked=${e.enabled} @change=${()=>this._toggle(e)} />
            ${e.enabled?"On":"Off"}
          </label>
          <button @click=${()=>this._edit(e)}>Edit</button>
          <button title="Make a copy to adjust" @click=${()=>this._duplicate(e)}>Duplicate</button>
          <button class="danger" @click=${()=>this._delete(e)}>Delete</button>
        </div>
      </div>
      <div class="sel">${t||r`<span class="warn-text">Selects nothing yet. Fill in at least one field in the rule.</span>`}</div>
      ${s?r`<div class="sel muted">Except: ${s}</div>`:d}
      ${i?r`<div class="warn-text">Paused: ${i.join(", ")} is waiting for the integration that provides it, or for a permission in Settings.</div>`:d}
    </ha-card>`}_pickerDomains(e){let t=this._form()?.[e]?.domains||[];return t.length||e!=="exclude"?t:this._form()?.include?.domains||[]}_choicesFor(e,t){let s=this._data?.choices?.[e]||[];if(!t.length)return s;let i=new Set;for(let a of Object.values(this.hass.entities||{}))if(t.includes(a.entity_id.split(".")[0]))if(e==="integrations")i.add(a.platform);else{let n=this.hass.devices?.[a.device_id];i.add(e==="manufacturers"?n?.manufacturer:n?.model)}return s.filter(a=>i.has(a))}_selectorFor(e,t){let s=this._pickerDomains(t),i=this._form()?.[t]?.[e]||[];switch(e){case"labels":return{label:{multiple:!0}};case"areas":return{area:{multiple:!0}};case"floors":return{floor:{multiple:!0}};case"devices":return{device:{multiple:!0,...s.length?{entity:[{domain:s}]}:{}}};case"entities":return{entity:{multiple:!0,...s.length?{filter:[{domain:s}]}:{}}};case"groups":return{entity:{multiple:!0}};case"capabilities":return{select:{multiple:!0,options:Re.filter(a=>!s.length||s.includes(a.domain)||i.includes(a.value))}};case"entity_categories":return{select:{multiple:!0,options:Qe}};case"device_integrations":return{select:{multiple:!0,custom_value:!0,options:this._data?.choices?.integrations||[]}};case"integrations":case"manufacturers":case"models":return{select:{multiple:!0,custom_value:!0,options:[...new Set([...this._choicesFor(e,s),...i])]}};case"name_patterns":case"label_patterns":return{select:{multiple:!0,custom_value:!0,options:[]}};case"states":return{select:{multiple:!0,custom_value:!0,options:Ye}};default:return{select:{multiple:!0,custom_value:!0,options:[...new Set(Object.keys(this.hass.states).map(n=>n.split(".")[0]))].sort()}}}}_renderSelectorFields(e){let t=this._form()[e],s=([l,p])=>r`<div class="field">
      <div class="label">${p}</div>
      ${te[l]?r`<div class="muted help">${te[l]}</div>`:d}
      <ha-selector
        .hass=${this.hass}
        .selector=${this._selectorFor(l,e)}
        .value=${t[l]||[]}
        @value-changed=${u=>this._setSelector(e,l,u.detail.value)}
      ></ha-selector>
    </div>`,i=P.filter(([l])=>!Te.includes(l)&&!ee.includes(l)),a=P.filter(([l])=>Te.includes(l)),n=a.some(([l])=>t[l]?.length),h=ee.some(l=>t[l]?.length),c=([l,p])=>l==="conditions"?this._renderConditions(e,p):s([l,p]);return r`${i.map(s)}
      <details class="more" ?open=${n}>
        <summary>More filters: integration, manufacturer, name patterns…</summary>
        ${a.map(s)}
      </details>
      <details class="more" ?open=${h}>
        <summary>Current state and attributes: battery below 20%, currently on…</summary>
        ${P.filter(([l])=>ee.includes(l)).map(c)}
      </details>`}_condKey(){return this._tab==="runonce"?"_condOnce":"_condDrafts"}_condRows(e){let t=this._condKey();return this[t]||(this[t]={include:(this._form().include.conditions||[]).map(Ee),exclude:(this._form().exclude.conditions||[]).map(Ee)}),this[t][e]}_setCondRows(e,t){this[this._condKey()][e]=t,this._setSelector(e,"conditions",t.filter(Ce).map(Ze)),this.requestUpdate()}_renderConditions(e,t){let s=this._condRows(e),i=(a,n)=>this._setCondRows(e,s.map((h,c)=>a===c?{...h,...n}:h));return r`<div class="field">
      <div class="label">${t}</div>
      <div class="muted help">${te.conditions}</div>
      ${s.map((a,n)=>r`<div class="line cond">
        <select @change=${h=>i(n,{source:h.target.value})}>
          <option value="state" ?selected=${a.source==="state"}>State</option>
          <option value="attr" ?selected=${a.source==="attr"}>Attribute</option>
        </select>
        ${a.source==="attr"?r`<input type="text" class="attr" placeholder="battery_level" .value=${a.attr}
              @input=${h=>i(n,{attr:h.target.value})} />`:d}
        <select @change=${h=>i(n,{op:h.target.value})}>
          ${Xe.map(([h,c])=>r`<option value=${h} ?selected=${a.op===h}>${c}</option>`)}
        </select>
        <input type="text" class="val" .value=${a.a} placeholder=${a.op==="between"?"from":"value"}
          @input=${h=>i(n,{a:h.target.value})} />
        ${a.op==="between"?r`<span>and</span><input type="text" class="val" .value=${a.b} placeholder="to"
              @input=${h=>i(n,{b:h.target.value})} />`:d}
        <button class="danger" type="button" @click=${()=>this._setCondRows(e,s.filter((h,c)=>c!==n))}>Remove</button>
        ${Ce(a)?d:r`<span class="warn-text">Incomplete: not used yet.</span>`}
      </div>`)}
      <button type="button" @click=${()=>this._setCondRows(e,[...s,{source:"state",attr:"",op:"<",a:"",b:""}])}>Add condition</button>
    </div>`}_renderEditor(){let e=this._editing;return r`
      <div class="row">
        <h2>${e.id?"Edit rule":"New rule"}</h2>
        <div>
          <button @click=${()=>this._editing=null}>Cancel</button>
          <button class="primary" ?disabled=${this._busy} @click=${this._save}>Save</button>
        </div>
      </div>
      <div class="editor">
        <div class="col">
          <ha-card class="pad">
            <div class="field">
              <div class="label">Name</div>
              <input
                type="text"
                .value=${e.name}
                placeholder="For example: Voice assistant"
                @input=${t=>this._setEditing({name:t.target.value})}
              />
            </div>
            <label class="check">
              <input type="checkbox" .checked=${e.enabled}
                @change=${t=>this._setEditing({enabled:t.target.checked})} />
              Enabled
            </label>
          </ha-card>

          <ha-card class="pad">
            <h3>1 · What does it apply to?</h3>
            <p class="muted">Every field you fill in must match (and); within a field any value will do (or). The live preview shows what is selected.</p>
            ${this._renderSelectorFields("include")}
          </ha-card>

          <ha-card class="pad">
            <details ?open=${!se(e.exclude)}>
              <summary>Exclude (optional)</summary>
              <p class="muted">Entities matching all the fields you fill in here are removed from this rule.</p>
              ${this._renderSelectorFields("exclude")}
            </details>
          </ha-card>

          <ha-card class="pad">
            <h3>2 · What should happen?</h3>
            <p class="muted">A rule can do several things to the same entities, for example sync a group, apply a label and switch them on at sunset. Add as many actions as you like; they all share this selection.</p>
            ${e.actions.length?e.actions.map((t,s)=>this._renderAction(t,s)):r`<p class="warn-text">No actions yet. Use the Add buttons below to choose what this rule does.</p>`}
            <div class="add-row">
              <span class="muted">Add:</span>
              ${this._data.actions.filter(t=>t.available).map(t=>r`<button class="chip"
                @click=${()=>this._addAction(t.type)}><ha-icon .icon=${A(t.type)[1]}></ha-icon>${t.name}</button>`)}
            </div>
          </ha-card>
        </div>
        <div class="col">${this._renderPreview()}</div>
      </div>
    `}_renderAction(e,t){let s=this._data.actions,i=s.find(n=>n.type===e.type),a=n=>this._labels[n.name]??n.name.replaceAll("_"," ");return r`<div class="action cat-${A(e.type)[0]}">
      <div class="row">
        <ha-icon class="cat-icon" .icon=${A(e.type)[1]}></ha-icon>
        <span class="action-no">${t+1}</span>
        <select @change=${n=>this._setAction(t,{type:n.target.value,config:this._defaultConfig(n.target.value)})}>
          ${s.map(n=>r`<option value=${n.type} ?selected=${n.type===e.type} ?disabled=${!n.available&&n.type!==e.type}>
              ${n.name}${n.available?"":n.requires==="external_data"?" (allow sending data in Settings)":" (enable third-party actions)"}
            </option>`)}
          ${i?d:r`<option selected>${e.type} (not installed)</option>`}
        </select>
        <button class="danger" @click=${()=>this._removeAction(t)}>Remove</button>
      </div>
      ${this._actionHelp[e.type]?r`<div class="muted help">${this._actionHelp[e.type]}</div>`:d}
      ${e.type==="schedule"?this._renderSchedule(e,t):d}
      ${i&&e.type!=="schedule"?r`${i.available?d:r`<div class="warn-text">${i.requires==="external_data"?"Paused until you allow sending data off this instance in Settings. Nothing is sent until you do.":"Paused until you allow third-party actions in Settings."}</div>`}
          <ha-form
            .hass=${this.hass}
            .schema=${i.schema}
            .data=${e.config}
            .computeLabel=${a}
            @value-changed=${n=>this._setAction(t,{config:n.detail.value})}
          ></ha-form>`:e.type==="schedule"||i?d:r`<div class="warn-text">The integration that provides this action is not installed, so this action does nothing.</div>`}
    </div>`}_renderSchedule(e,t){let s={trigger:"state_for",do:"turn_off",state:"on",event:"sunset",offset_minutes:0,catch_up_minutes:0,days:[],...e.config},i=c=>this._setAction(t,{config:{...s,...c}}),a={hours:0,minutes:0,seconds:0,...s.duration||{}},n=c=>Math.max(0,parseInt(c||"0",10)||0),h=["mon","tue","wed","thu","fri","sat","sun"];return r`<div class="sentence">
      <div class="line">
        <select .value=${s.do} @change=${c=>i({do:c.target.value})}>
          <option value="turn_off" ?selected=${s.do==="turn_off"}>Turn off</option>
          <option value="turn_on" ?selected=${s.do==="turn_on"}>Turn on</option>
        </select>
        <span>the selected entities</span>
        <select .value=${s.trigger} @change=${c=>i({trigger:c.target.value})}>
          <option value="state_for" ?selected=${s.trigger==="state_for"}>after they have been</option>
          <option value="time" ?selected=${s.trigger==="time"}>at a time of day</option>
          <option value="sun" ?selected=${s.trigger==="sun"}>at sunrise or sunset</option>
        </select>
      </div>
      ${s.trigger==="state_for"?r`<div class="line">
            <select .value=${s.state} @change=${c=>i({state:c.target.value})}>
              <option value="on" ?selected=${s.state==="on"}>on</option>
              <option value="off" ?selected=${s.state==="off"}>off</option>
            </select>
            <span>for</span>
            <input class="small" type="number" min="0" .value=${String(a.hours)}
              @input=${c=>i({duration:{...a,hours:n(c.target.value)}})} />
            <span>hours</span>
            <input class="small" type="number" min="0" max="59" .value=${String(a.minutes)}
              @input=${c=>i({duration:{...a,minutes:n(c.target.value)}})} />
            <span>minutes</span>
          </div>
          <p class="muted">Watches the entity's state, so it makes no difference whether it was switched in Home
            Assistant or by hand. If it goes ${s.state==="on"?"off":"on"} first, the timer is cancelled.
            Deadlines are stored, so restarts don't reset them. Entities already ${s.state} when PropSense first
            sees them start their timer then.</p>`:d}
      ${s.trigger==="time"?r`<div class="line"><span>at</span>
            <input type="time" step="60" .value=${(s.at||"").slice(0,5)}
              @input=${c=>i({at:c.target.value?`${c.target.value}:00`:""})} /></div>`:d}
      ${s.trigger==="sun"?r`<div class="line"><span>at</span>
            <select .value=${s.event} @change=${c=>i({event:c.target.value})}>
              <option value="sunrise" ?selected=${s.event==="sunrise"}>sunrise</option>
              <option value="sunset" ?selected=${s.event==="sunset"}>sunset</option>
            </select>
            <input class="small" type="number" .value=${String(s.offset_minutes)}
              @input=${c=>i({offset_minutes:parseInt(c.target.value||"0",10)||0})} />
            <span>minutes (negative is before)</span></div>`:d}
      ${s.trigger!=="state_for"?r`<div class="line"><span>on</span>
            ${h.map(c=>r`<button class="chip ${s.days.includes(c)?"on":""}" type="button"
              @click=${()=>i({days:s.days.includes(c)?s.days.filter(l=>l!==c):[...s.days,c]})}>
              ${c}</button>`)}
            <span class="muted">${s.days.length?"":"(every day)"}</span></div>
          <div class="line"><span>If Home Assistant was down at that time, still run it up to</span>
            <input class="small" type="number" min="0" .value=${String(s.catch_up_minutes)}
              @input=${c=>i({catch_up_minutes:n(c.target.value)})} />
            <span>minutes late (0 = skip)</span></div>
          <p class="muted">Entities already ${s.do==="turn_on"?"on":"off"} are left alone, and a light someone turned
            off by hand stays off until the next time.</p>`:d}
    </div>`}_labels={assistants:"Expose to",group:"Existing group (to edit)",create_name:"Or create a group named",group_type:"Type of group to create",min_interval_seconds:"Seconds between points per entity (at least)",include_booleans:"Also send on/off as 1/0",tag_area:"Tag points with the area",tag_device_class:"Tag points with the device class",tag_unit:"Tag points with the unit",max_entities:"Most entities this rule may ship",name:"Label name",aliases:"Aliases (type and press enter)",title:"Title shown in Repairs",message:"Extra text (optional)",on_enter:"When an entity enters the selection, run",on_leave:"When an entity leaves the selection, run",max_per_run:"Most entities handled per evaluation",dashboard:"Dashboard name (used by the strategy)",group_by:"Group entities by",audience:"Who sees this section: type everyone, admins, non-admins, or a user id"};_actionHelp={label:"Adds this label to every selected entity and removes it from entities that stop matching, even ones labelled by hand. The label is created if missing. Other rules can select on it.",aliases:"Adds these aliases to every selected entity and removes them from entities that stop matching. Other aliases are left alone.",flag:"Lists the selected entities in Repairs under your title; the issue disappears when nothing matches. Changes no entity.",dashboard:"Lists the selected entities in a named section of a PropSense dashboard. Create the dashboard once with the strategy shown in the README (type custom:propsense, dashboard: <name>). Audience limits who is shown the section; it is not a security boundary.",run:"Runs your actions for each entity that starts (or stops) matching. Available in templates: entity_id, event (enter or leave) and name. Adding the rule fires nothing for entities that already match."};_renderPreview(){let e=this._preview,t=this._editing;return r`<ha-card class="pad sticky">
      <h3>Live preview</h3>
      ${se(t.include)?r`<p class="warn-text">Selects nothing: fill in at least one include field.</p>`:d}
      ${e?e.error?r`<p class="warn-text">${e.error}</p>`:this._renderPreviewBody(e):r`<p class="muted">Working…</p>`}
    </ha-card>`}_renderPreviewBody(e){let t=e.draft,s=t?.entities||[],i=this._showAll?s:s.slice(0,25),a=this._editing.actions.some(n=>n.type==="expose");return r`
      <div class="big">${t?.count??0} <span class="muted">entities selected</span></div>
      ${a?r`<div class="muted">About ${(t?.count??0)*tt} prompt tokens if exposed to an LLM agent.</div>`:d}
      ${Object.entries(e.assistants||{}).map(([n,h])=>h.refused?r`<div class="warn-text">${this._targetName("expose",n)}: over the size limit, nothing would change.</div>`:d)}
      ${t?.skipped&&Object.keys(t.skipped).length?r`<div class="warn-text">Skipped: ${Object.entries(t.skipped).map(([n,h])=>`${n} (${h})`).join("; ")}</div>`:d}
      <ul class="entities">
        ${i.map(n=>r`<li><span>${n.name}</span> <span class="muted">${n.entity_id}</span></li>`)}
      </ul>
      ${s.length>i.length?r`<button @click=${()=>this._showAll=!0}>Show all ${s.length}</button>`:d}
    `}_renderStatus(){let e=this._data.last,t=this._applyResult||e;return r`
      <div class="row">
        <h2>Status</h2>
        <div>
          <button ?disabled=${this._busy} @click=${()=>this._apply(!0)}>Dry run</button>
          <button class="primary" ?disabled=${this._busy} @click=${()=>this._apply(!1)}>Apply now</button>
        </div>
      </div>
      ${this._data.settings.dry_run?r`<div class="notice">Dry run is on: “Apply now” changes nothing, and timers and schedules don't fire.</div>`:d}
      ${this._renderRuntime()}
      ${t?r`
            <p class="muted">${t.dry_run?"Dry run":"Last applied"} ${new Date(t.at).toLocaleString()}</p>
            ${this._renderTargets("expose",t.assistants)}
            ${Object.entries(t.actions||{}).map(([s,i])=>this._renderTargets(s,i))}
            ${Object.keys(t.dormant||{}).length?r`<div class="notice warn">Dormant rules: ${Object.entries(t.dormant).map(([s,i])=>`${s} (${i.join(", ")})`).join("; ")}</div>`:d}
            ${Object.keys(t.blocked||{}).length?r`<div class="notice">Skipped (matched a rule but never applied): ${Object.entries(t.blocked).map(([s,i])=>`${s} (${i})`).join("; ")}</div>`:d}
          `:r`<p class="muted">Nothing has been applied yet.</p>`}
    `}_renderMetrics(){let e=this._data.runtime?.metrics;return!e||!e.targets?.length?d:r`<ha-card class="pad">
      <h3>Metrics shipping</h3>
      ${e.url?r`<div class="muted">Sending to <code>${e.url}</code> and nowhere else.</div>`:d}
      ${e.url?d:r`<div class="warn-text">No Metrics URL is set. Set one in Settings; nothing is sent until then.</div>`}
      ${e.targets.map(t=>r`<div>${t.label} · ${t.entities} entities</div>`)}
      <div>Sent ${e.sent} points · waiting to send ${e.buffered}${e.dropped?r` · <span class="warn-text">dropped ${e.dropped}</span>`:d}</div>
      ${e.last_error?r`<div class="warn-text">Last send failed: ${e.last_error}. Points wait in memory and are retried every 30 seconds.</div>`:e.last_success?r`<div class="muted">Last success ${new Date(e.last_success).toLocaleString()}</div>`:d}
    </ha-card>`}_renderRuntime(){let e=this._data.runtime?.schedule?.schedules||[];return e.length?r`${this._renderMetrics()}<ha-card class="pad">
      <h3>Timers and schedules</h3>
      ${e.map(t=>r`<div class="runtime">
        <div><b>${t.label}</b> <span class="muted">· ${t.entities.length} entities</span></div>
        ${t.timers?.length?r`<ul class="summary">${t.timers.map(s=>r`<li>${this._entityName(s.entity_id)}: ${this._rel(s.due)}</li>`)}</ul>`:t.trigger==="state_for"?r`<div class="muted">No running timers: none of them is in that state.</div>`:d}
        ${t.next?r`<div class="muted">Next run ${new Date(t.next).toLocaleString()} (${this._rel(t.next)})</div>`:d}
      </div>`)}
    </ha-card>`:this._renderMetrics()}_renderTargets(e,t){return Object.entries(t||{}).map(([s,i])=>r`<ha-card class="pad">
        <div class="row">
          <div><b>${this._typeName(e)}</b> → ${i.label||this._targetName(e,s)}</div>
          <div>${i.count} entities${e==="expose"?r` · ~${i.estimated_tokens} tokens`:d}</div>
        </div>
        ${i.refused?r`<div class="warn-text">Refused: over the size limit. Nothing was changed.</div>`:d}
        ${i.error?r`<div class="warn-text">Error: ${i.error}</div>`:d}
        ${i.added?.length?r`<div>Adds ${i.added.length}: <span class="muted">${i.added.join(", ")}</span></div>`:d}
        ${i.removed?.length?r`<div>Removes ${i.removed.length}: <span class="muted">${i.removed.join(", ")}</span></div>`:d}
      </ha-card>`)}async _apply(e){await this._run(async()=>{let t=await this._ws({type:"propsense/apply",dry_run:e});this._applyResult=e?t:null,await this._load()})}_renderExplain(){let e=this._explain;return r`
      <h2>Explain an entity</h2>
      <p class="muted">Pick an entity to see which rules select it, and why not.</p>
      <ha-selector
        .hass=${this.hass}
        .selector=${{entity:{}}}
        .value=${this._explainEntity}
        @value-changed=${t=>this._doExplain(t.detail.value)}
      ></ha-selector>
      ${e&&!e.found?r`<p class="warn-text">PropSense doesn't know this entity (it may be disabled).</p>`:d}
      ${e?.found?r`
        <ha-card class="pad">
          <div><b>Labels</b>: ${e.labels.map(t=>this._labelName(t)).join(", ")||"none"}</div>
          <div><b>Area</b>: ${e.area_id?this._areaName(e.area_id):"none"}
            · <b>Floor</b>: ${e.floor_id?this._floorName(e.floor_id):"none"}</div>
          <div><b>Groups</b>: ${e.groups.map(t=>this._entityName(t)).join(", ")||"none"}</div>
          <div><b>Capabilities</b>: ${e.capabilities.map(t=>this._valueName("capabilities",t)).join(", ")||"none"}</div>
          <div><b>Integration</b>: ${e.integration||"none"}
            · <b>Manufacturer</b>: ${e.manufacturer||"none"} · <b>Model</b>: ${e.model||"none"}</div>
          <div><b>Category</b>: ${e.entity_category} · <b>Name</b>: ${e.name||"none"}</div>
          <div><b>Label names</b>: ${e.label_names.join(", ")||"none"}</div>
          <div><b>State</b>: ${e.state??"none"}</div>
        </ha-card>
        ${e.rules.length?e.rules.map(t=>r`<ha-card class="pad">
          <div class="row"><b>${t.name}</b>
            <span class="muted">${t.enabled?t.included?t.excluded?"matches, but excluded":"included":"not included":"disabled"}</span></div>
          ${t.actions.map(s=>r`<div>${this._typeName(s.type)}
            ${s.targets.length?r`→ ${s.targets.map(i=>this._targetName(s.type,i)).join(", ")}`:d}:
            <b class=${s.status==="applies"?"ok":"muted"}>${s.status}</b></div>`)}
        </ha-card>`):r`<p class="muted">No rules.</p>`}`:d}
    `}async _doExplain(e){if(this._explainEntity=e,!e){this._explain=null;return}await this._run(async()=>{this._explain=await this._ws({type:"propsense/explain",entity_id:e})})}_setSetting(e,t){this._settingsDraft={...this._settingsDraft,[e]:t}}_renderSettings(){let e=this._settingsDraft,t=[...new Set(Object.keys(this.hass.states).map(i=>i.split(".")[0]))].sort(),s=(i,a,n)=>r`<label class="check">
      <input type="checkbox" .checked=${!!e[i]} @change=${h=>this._setSetting(i,h.target.checked)} />
      <span>${a}${n?r`<div class="muted">${n}</div>`:d}</span>
    </label>`;return r`
      <div class="row">
        <h2>Settings</h2>
        <button class="primary" ?disabled=${this._busy} @click=${this._saveSettings}>Save</button>
      </div>
      <ha-card class="pad">
        <div class="field">
          <div class="label">Managed assistants</div>
          <p class="muted">For these, anything no rule selects is un-exposed, including entities ticked by hand.</p>
          ${this._data.assistants.map(i=>r`<label class="check">
            <input type="checkbox" .checked=${e.managed_assistants.includes(i.value)}
              @change=${a=>this._setSetting("managed_assistants",a.target.checked?[...new Set([...e.managed_assistants,i.value])]:e.managed_assistants.filter(n=>n!==i.value))} />
            ${i.label}</label>`)}
        </div>
        <div class="field">
          <div class="label">Blocked domains</div>
          <p class="muted">Never exposed, even if a rule lists them explicitly.</p>
          <ha-selector .hass=${this.hass}
            .selector=${{select:{multiple:!0,custom_value:!0,options:t}}}
            .value=${e.blocked_domains}
            @value-changed=${i=>this._setSetting("blocked_domains",i.detail.value||[])}></ha-selector>
        </div>
        <div class="field">
          <div class="label">Maximum exposed per assistant</div>
          <p class="muted">If a plan would exceed this, nothing changes and a repair issue is raised. 0 disables the guard.</p>
          <input type="number" min="0" .value=${String(e.max_exposed)}
            @input=${i=>this._setSetting("max_exposed",Math.max(0,parseInt(i.target.value||"0",10)))} />
        </div>
        ${s("inherit_device_labels","Entities inherit their device's labels")}
        ${s("inherit_area_labels","Entities inherit their area's labels")}
        ${s("dry_run","Dry run","Compute and report the plan without applying it.")}
        ${s("allow_external_data","Allow sending data off this instance","Warning: lets rules send entity data (numeric history) to the metrics URL below, and nowhere else. Nothing is sent until this is on and a rule uses it. There are no credentials: the endpoint should only accept posts from your network.")}
        <div class="field">
          <div class="label">Metrics URL</div>
          <div class="muted">The only address data is ever sent to (InfluxDB line protocol, for example a VictoriaMetrics /write endpoint). There is no default: set yours before allowing data to leave.</div>
          <input type="text" placeholder="https://metrics.example.com/write" .value=${e.metrics_url||""}
            @input=${i=>this._setSetting("metrics_url",i.target.value.trim())} />
        </div>
        ${s("allow_third_party_actions","Allow third-party actions","Warning: other integrations can register actions that change things beyond voice exposure, such as granting entities to other Home Assistant instances. Rules using them stay paused until this is on. Only enable it for integrations you trust.")}
      </ha-card>
      ${this._renderDisplay()}
    `}async _saveSettings(){await this._run(async()=>{await this._ws({type:"propsense/settings/update",settings:this._settingsDraft}),await new Promise(e=>setTimeout(e,1500)),await this._load()})}static styles=I`
    :host { display: block; min-height: 100vh; background: var(--primary-background-color); color: var(--primary-text-color); font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif); }
    .toolbar { display: flex; align-items: center; height: 56px; padding: 0 16px; background: var(--app-header-background-color, var(--primary-color)); color: var(--app-header-text-color, #fff); }
    /* Sized on the panel's own containers: a size set on :host is overridden from outside. */
    .toolbar, .tabs, .content, .toast { font-size: calc(14px * var(--ps-scale, 1)); }
    .title { font-size: calc(20px * var(--ps-scale, 1)); margin-left: 8px; }
    .tabs { display: flex; gap: 4px; padding: 0 12px; border-bottom: 1px solid var(--divider-color); background: var(--card-background-color); flex-wrap: wrap; }
    .tab { background: none; border: none; border-bottom: 2px solid transparent; padding: 12px 14px; color: var(--secondary-text-color); font: inherit; cursor: pointer; }
    .tab.active { color: var(--primary-color); border-bottom-color: var(--primary-color); }
    .content { max-width: 1100px; margin: 0 auto; padding: 16px; box-sizing: border-box; }
    h2 { margin: 8px 0; font-weight: 500; } h3 { margin: 0 0 8px; font-weight: 500; }
    .row { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .muted { color: var(--secondary-text-color); font-size: 0.9em; }
    .warn-text { color: var(--warning-color, #b26a00); margin: 6px 0; }
    .ok { color: var(--success-color, #2e7d32); }
    .error { background: var(--error-color, #c62828); color: #fff; padding: 10px 14px; border-radius: 8px; margin-bottom: 12px; }
    .notice { padding: 10px 14px; border-radius: 8px; margin-bottom: 12px; background: var(--secondary-background-color); }
    .notice.warn { border-left: 4px solid var(--warning-color, #ff9800); }
    .notice button { margin-left: 8px; }
    ha-card { display: block; margin-bottom: 12px; }
    .pad { padding: 16px; }
    .rule { padding: 14px 16px; }
    .rule.off { opacity: 0.6; }
    .rule-head { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .rule-name { font-size: 1.1em; font-weight: 500; }
    .rule-actions { display: flex; align-items: center; gap: 8px; }
    .sel { margin-top: 8px; }
    .editor { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: 16px; }
    @media (max-width: 800px) { .editor { grid-template-columns: minmax(0, 1fr); } }
    .col { min-width: 0; }
    .sticky { position: sticky; top: 8px; }
    .field { margin-bottom: 14px; }
    .label { font-weight: 500; margin-bottom: 4px; }
    .check { display: flex; align-items: flex-start; gap: 8px; margin: 10px 0; }
    input[type="text"], input[type="number"], select { width: 100%; box-sizing: border-box; padding: 10px; border-radius: 6px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); font: inherit; }
    input[type="number"] { max-width: 160px; }
    button { padding: 8px 14px; border-radius: 18px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); font: inherit; cursor: pointer; }
    button.primary { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: var(--primary-color); }
    button.danger { color: var(--error-color, #c62828); }
    button:disabled { opacity: 0.5; cursor: default; }
    .action { border: 1px solid var(--divider-color); border-radius: 8px; padding: 10px; margin-bottom: 10px; }
    .action .row select { flex: 1; }
    .big { font-size: 2em; font-weight: 500; }
    .entities { list-style: none; padding: 0; margin: 8px 0; max-height: 360px; overflow: auto; }
    .entities li { display: flex; justify-content: space-between; gap: 8px; padding: 4px 0; border-bottom: 1px solid var(--divider-color); }
    .loading { padding: 24px; }
    summary { cursor: pointer; font-weight: 500; }
    .summary { margin: 4px 0 0; padding-left: 18px; }
    .help { margin: -2px 0 6px; }
    .line.cond { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 6px 0; }
    .line.cond select { width: auto; }
    .line.cond input.val { width: 110px; }
    .line.cond input.attr { width: 150px; }
    details.more { margin-top: 8px; }
    details.more > summary { margin-bottom: 8px; }
    .templates { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 12px; margin-bottom: 16px; }
    .template { text-align: left; border-radius: 12px; padding: 14px; }
    .template:hover { border-color: var(--primary-color); }
    .sentence { margin-top: 8px; }
    .sentence .line { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin: 8px 0; }
    .sentence select { width: auto; }
    .sentence input.small { width: 72px; }
    .sentence input[type="time"] { width: auto; padding: 8px; border-radius: 6px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); font: inherit; }
    .chip { padding: 4px 10px; border-radius: 14px; text-transform: capitalize; }
    .chip.on { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: var(--primary-color); }
    .runtime { padding: 8px 0; border-bottom: 1px solid var(--divider-color); }
    .runtime:last-child { border-bottom: none; }
    .filters { margin: 4px 0 12px; }
    .search { margin-bottom: 8px; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .chip { display: inline-flex; align-items: center; gap: 6px; }
    .filters .chip, .add-row .chip { text-transform: none; }
    .chip ha-icon, .action-chip ha-icon { --mdc-icon-size: 16px; }
    .section { margin-bottom: 8px; }
    .section-head { display: flex; align-items: center; gap: 8px; width: 100%; text-align: left; border: none; border-radius: 8px; background: none; padding: 8px 4px; font-size: 1.05em; font-weight: 500; }
    .section-head:hover { background: var(--secondary-background-color); }
    .section-title { flex: 1; }
    .count, .pill { font-size: 0.8em; padding: 2px 9px; border-radius: 10px; background: var(--secondary-background-color); color: var(--secondary-text-color); font-weight: 400; }
    .off-pill { background: var(--warning-color, #b26a00); color: #fff; }
    .cat-icon { color: var(--cat, var(--secondary-text-color)); }
    .rule { border-left: 4px solid var(--cat, var(--divider-color)); }
    .action { border-left: 3px solid var(--cat, var(--divider-color)); }
    .cat-voice { --cat: #1e88e5; } .cat-groups { --cat: #43a047; } .cat-time { --cat: #fb8c00; }
    .cat-dashboards { --cat: #8e24aa; } .cat-data { --cat: #00acc1; } .cat-automation { --cat: #e53935; } .cat-other { --cat: #757575; }
    .rule-main { min-width: 0; flex: 1; }
    .rule-title { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .action-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
    .action-chip { display: inline-flex; align-items: center; gap: 6px; font-size: 0.85em; padding: 3px 10px; border-radius: 12px; background: var(--secondary-background-color); }
    .action-no { font-size: 0.8em; color: var(--secondary-text-color); min-width: 1.2em; }
    .add-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 8px; }
    :focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .error button { margin-left: 8px; }
    @media (pointer: coarse) {
      button, input[type="text"], input[type="number"], select, summary, .tab { min-height: 44px; }
      .check input { width: 24px; height: 24px; }
    }
    :host([contrast]) .muted, :host([contrast]) .help { color: var(--primary-text-color); }
    :host([contrast]) ha-card { --ha-card-border-width: 2px; --ha-card-border-color: var(--primary-text-color); border: 2px solid var(--primary-text-color); }
    :host([contrast]) button:not(.tab):not(.section-head), :host([contrast]) input, :host([contrast]) select, :host([contrast]) .action { border-width: 2px; border-color: var(--primary-text-color); }
    :host([reduce-motion]) *, :host([reduce-motion]) *::before, :host([reduce-motion]) *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
    /* Reflow: long names, ids and large text must wrap rather than widen the page. */
    .content { overflow-wrap: anywhere; }
    .rule-actions { flex-wrap: wrap; }
    .action .row select { min-width: 0; }
    .row > * { min-width: 0; }
    /* Selected state never relies on colour alone. */
    .tab.active, .chip.on { font-weight: 700; }
    .tab.active { border-bottom-width: 4px; border-bottom-color: var(--primary-color); }
    .toast { position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); background: var(--primary-text-color); color: var(--card-background-color); padding: 10px 18px; border-radius: 20px; z-index: 10; box-shadow: 0 2px 8px rgba(0,0,0,.3); }
  `};customElements.define("propsense-panel",ie);
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
