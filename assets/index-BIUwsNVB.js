const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Debts-C-0piiK8.js","./rolldown-runtime-WkwZ5CU-.js","./vendor-react-BG2U_RbQ.js","./vendor-router-Dh5vy5jv.js","./debtStatus-DXiECmkl.js","./DebtFormModal--J09QSZY.js","./Modal-B3zaQnOY.js","./useSplitPrefs-D0jZT7qW.js","./DebtDetail-D7R-bYu8.js","./Persons-CBVA6rUa.js","./PersonDetail-CKVepD--.js","./Network-OaTbXjSL.js","./Settings-HhRgRS68.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-WkwZ5CU-.js";import{n as t,r as n,t as r}from"./vendor-react-BG2U_RbQ.js";import{a as i,i as a,n as o,o as s,r as c,s as l,t as u}from"./vendor-router-Dh5vy5jv.js";import{t as d}from"./vendor-supabase-Dapl1hlG.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var f=e(n(),1),p=t(),m=[],h=1,g=new Set;function _(){g.forEach(e=>e())}function v(e){let t=h++;m=[...m,{id:t,message:e}],_(),setTimeout(()=>{m=m.filter(e=>e.id!==t),_()},2800)}function y(){return(0,f.useSyncExternalStore)(e=>(g.add(e),()=>g.delete(e)),()=>m)}var b={open:!1,title:``,message:``,resolve:null},x=new Set;function ee(){x.forEach(e=>e())}function te(e){return new Promise(t=>{b={...e,open:!0,resolve:t},ee()})}function ne(e){b.resolve?.(e),b={...b,open:!1,resolve:null},ee()}function re(){return(0,f.useSyncExternalStore)(e=>(x.add(e),()=>x.delete(e)),()=>b)}var S=r();function C({children:e,className:t=``}){return(0,S.jsx)(`div`,{className:`rounded-2xl bg-white border border-slate-200 shadow-sm ${t}`,children:e})}function w({variant:e=`primary`,className:t=``,...n}){return(0,S.jsx)(`button`,{className:`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium transition active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${{primary:`bg-indigo-600 text-white hover:bg-indigo-700`,secondary:`bg-slate-100 text-slate-700 hover:bg-slate-200`,danger:`bg-red-600 text-white hover:bg-red-700`,ghost:`text-slate-600 hover:bg-slate-100`}[e]} ${t}`,...n})}function ie({className:e=``,...t}){return(0,S.jsx)(`label`,{className:`block text-sm font-medium text-slate-700 mb-1 ${e}`,...t})}function ae({className:e=``,...t}){return(0,S.jsx)(`input`,{className:`w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${e}`,...t})}function oe({className:e=``,...t}){return(0,S.jsx)(`textarea`,{className:`w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${e}`,...t})}function T({className:e=``,...t}){return(0,S.jsx)(`select`,{className:`w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white ${e}`,...t})}function se({children:e,color:t=`slate`,className:n}){return(0,S.jsx)(`span`,{className:`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${{slate:`bg-slate-100 text-slate-600`,green:`bg-emerald-100 text-emerald-700`,orange:`bg-orange-100 text-orange-700`,red:`bg-red-100 text-red-700`}[t]} ${n??``}`,children:e})}function ce({title:e,description:t,action:n}){return(0,S.jsxs)(`div`,{className:`flex flex-col items-center justify-center text-center py-16 px-6`,children:[(0,S.jsx)(`div`,{className:`w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4 text-2xl`,children:`📭`}),(0,S.jsx)(`h3`,{className:`font-semibold text-slate-800 mb-1`,children:e}),(0,S.jsx)(`p`,{className:`text-sm text-slate-500 mb-5 max-w-xs`,children:t}),n]})}function le(){let e=y();return(0,S.jsx)(`div`,{className:`fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 items-center w-full px-4 pointer-events-none`,children:e.map(e=>(0,S.jsx)(`div`,{className:`bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-lg max-w-sm text-center`,children:e.message},e.id))})}function ue(){let e=re();return e.open?(0,S.jsxs)(`div`,{className:`fixed inset-0 z-[200] flex items-center justify-center px-4`,children:[(0,S.jsx)(`div`,{className:`absolute inset-0 bg-black/40`,onClick:()=>ne(!1)}),(0,S.jsxs)(`div`,{className:`relative bg-white rounded-2xl shadow-xl w-full max-w-sm p-5`,children:[(0,S.jsx)(`h3`,{className:`font-semibold text-slate-800 mb-2`,children:e.title}),(0,S.jsx)(`p`,{className:`text-sm text-slate-600 mb-5`,children:e.message}),(0,S.jsxs)(`div`,{className:`flex justify-end gap-2`,children:[(0,S.jsx)(w,{variant:`secondary`,onClick:()=>ne(!1),children:e.cancelLabel??`Batal`}),(0,S.jsx)(w,{variant:e.danger?`danger`:`primary`,onClick:()=>ne(!0),children:e.confirmLabel??`Ya`})]})]})]}):null}function de(){let{pathname:e}=l(),[t,n]=(0,f.useState)(0),[r,i]=(0,f.useState)(!1);return(0,f.useEffect)(()=>{n(0),i(!0);let e=setTimeout(()=>n(30),50),t=setTimeout(()=>n(60),200),r=setTimeout(()=>n(85),400),a=setTimeout(()=>{n(100),setTimeout(()=>i(!1),300)},700);return()=>{clearTimeout(e),clearTimeout(t),clearTimeout(r),clearTimeout(a)}},[e]),r?(0,S.jsx)(`div`,{className:`fixed top-0 left-0 right-0 z-[100] h-0.5 bg-transparent`,children:(0,S.jsx)(`div`,{className:`h-full bg-indigo-600 transition-all duration-300 ease-out`,style:{width:`${t}%`}})}):null}function fe(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function pe(e){if(Array.isArray(e))return e}function me(e){if(Array.isArray(e))return fe(e)}function he(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)}function ge(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,Ee(r.key),r)}}function _e(e,t,n){return t&&ge(e.prototype,t),n&&ge(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function ve(e,t){var n=typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(!n){if(Array.isArray(e)||(n=Oe(e))||t&&e&&typeof e.length==`number`){n&&(e=n);var r=0,i=function(){};return{s:i,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(e){throw e},f:i}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var a,o=!0,s=!1;return{s:function(){n=n.call(e)},n:function(){var e=n.next();return o=e.done,e},e:function(e){s=!0,a=e},f:function(){try{o||n.return==null||n.return()}finally{if(s)throw a}}}}function E(e,t,n){return(t=Ee(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ye(e){if(typeof Symbol<`u`&&e[Symbol.iterator]!=null||e[`@@iterator`]!=null)return Array.from(e)}function be(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}function xe(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Se(){throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Ce(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function D(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?Ce(Object(n),!0).forEach(function(t){E(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Ce(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function we(e,t){return pe(e)||be(e,t)||Oe(e,t)||xe()}function O(e){return me(e)||ye(e)||Oe(e)||Se()}function Te(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function Ee(e){var t=Te(e,`string`);return typeof t==`symbol`?t:t+``}function De(e){"@babel/helpers - typeof";return De=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},De(e)}function Oe(e,t){if(e){if(typeof e==`string`)return fe(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?fe(e,t):void 0}}var ke=function(){},Ae={},je={},Me=null,Ne={mark:ke,measure:ke};try{typeof window<`u`&&(Ae=window),typeof document<`u`&&(je=document),typeof MutationObserver<`u`&&(Me=MutationObserver),typeof performance<`u`&&(Ne=performance)}catch{}var Pe=(Ae.navigator||{}).userAgent,Fe=Pe===void 0?``:Pe,k=Ae,A=je,Ie=Me,Le=Ne;k.document;var j=!!A.documentElement&&!!A.head&&typeof A.addEventListener==`function`&&typeof A.createElement==`function`,Re=~Fe.indexOf(`MSIE`)||~Fe.indexOf(`Trident/`),ze,Be=/fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt|sldr|slpdr|pr|ms|vs)?[\-\ ]/,Ve=/Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Slab Duo|Slab Press Duo|Pixel|Mosaic|Vellum|Whiteboard)?.*/i,He={classic:{fa:`solid`,fas:`solid`,"fa-solid":`solid`,far:`regular`,"fa-regular":`regular`,fal:`light`,"fa-light":`light`,fat:`thin`,"fa-thin":`thin`,fab:`brands`,"fa-brands":`brands`},duotone:{fa:`solid`,fad:`solid`,"fa-solid":`solid`,"fa-duotone":`solid`,fadr:`regular`,"fa-regular":`regular`,fadl:`light`,"fa-light":`light`,fadt:`thin`,"fa-thin":`thin`},sharp:{fa:`solid`,fass:`solid`,"fa-solid":`solid`,fasr:`regular`,"fa-regular":`regular`,fasl:`light`,"fa-light":`light`,fast:`thin`,"fa-thin":`thin`},"sharp-duotone":{fa:`solid`,fasds:`solid`,"fa-solid":`solid`,fasdr:`regular`,"fa-regular":`regular`,fasdl:`light`,"fa-light":`light`,fasdt:`thin`,"fa-thin":`thin`},slab:{"fa-regular":`regular`,faslr:`regular`},"slab-press":{"fa-regular":`regular`,faslpr:`regular`},"slab-duo":{"fa-regular":`regular`,fasldr:`regular`},"slab-press-duo":{"fa-regular":`regular`,faslpdr:`regular`},thumbprint:{"fa-light":`light`,fatl:`light`},vellum:{"fa-solid":`solid`,favs:`solid`},pixel:{"fa-regular":`regular`,fapr:`regular`},mosaic:{"fa-solid":`solid`,fams:`solid`},whiteboard:{"fa-semibold":`semibold`,fawsb:`semibold`},notdog:{"fa-solid":`solid`,fans:`solid`},"notdog-duo":{"fa-solid":`solid`,fands:`solid`},etch:{"fa-solid":`solid`,faes:`solid`},graphite:{"fa-thin":`thin`,fagt:`thin`},jelly:{"fa-regular":`regular`,fajr:`regular`},"jelly-fill":{"fa-regular":`regular`,fajfr:`regular`},"jelly-duo":{"fa-regular":`regular`,fajdr:`regular`},chisel:{"fa-regular":`regular`,facr:`regular`},utility:{"fa-semibold":`semibold`,fausb:`semibold`},"utility-duo":{"fa-semibold":`semibold`,faudsb:`semibold`},"utility-fill":{"fa-semibold":`semibold`,faufsb:`semibold`}},Ue={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`},We=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`],M=`classic`,Ge=`duotone`,Ke=`sharp`,qe=`sharp-duotone`,Je=`chisel`,Ye=`etch`,Xe=`graphite`,Ze=`jelly`,Qe=`jelly-duo`,$e=`jelly-fill`,et=`mosaic`,tt=`notdog`,nt=`notdog-duo`,rt=`pixel`,it=`slab`,at=`slab-duo`,ot=`slab-press`,st=`slab-press-duo`,ct=`thumbprint`,lt=`utility`,ut=`utility-duo`,dt=`utility-fill`,ft=`vellum`,pt=`whiteboard`,mt=`Classic`,ht=`Duotone`,gt=`Sharp`,_t=`Sharp Duotone`,vt=`Chisel`,yt=`Etch`,bt=`Graphite`,xt=`Jelly`,St=`Jelly Duo`,Ct=`Jelly Fill`,wt=`Mosaic`,Tt=`Notdog`,Et=`Notdog Duo`,Dt=`Pixel`,Ot=`Slab`,kt=`Slab Duo`,At=`Slab Press`,jt=`Slab Press Duo`,Mt=`Thumbprint`,Nt=`Utility`,Pt=`Utility Duo`,Ft=`Utility Fill`,It=`Vellum`,Lt=`Whiteboard`,Rt=[M,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt];ze={},E(E(E(E(E(E(E(E(E(E(ze,M,mt),Ge,ht),Ke,gt),qe,_t),Je,vt),Ye,yt),Xe,bt),Ze,xt),Qe,St),$e,Ct),E(E(E(E(E(E(E(E(E(E(ze,et,wt),tt,Tt),nt,Et),rt,Dt),it,Ot),at,kt),ot,At),st,jt),ct,Mt),lt,Nt),E(E(E(E(ze,ut,Pt),dt,Ft),ft,It),pt,Lt);var zt={classic:{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},duotone:{900:`fad`,400:`fadr`,300:`fadl`,100:`fadt`},sharp:{900:`fass`,400:`fasr`,300:`fasl`,100:`fast`},"sharp-duotone":{900:`fasds`,400:`fasdr`,300:`fasdl`,100:`fasdt`},slab:{400:`faslr`},"slab-press":{400:`faslpr`},"slab-duo":{400:`fasldr`},"slab-press-duo":{400:`faslpdr`},vellum:{900:`favs`},mosaic:{900:`fams`},pixel:{400:`fapr`},whiteboard:{600:`fawsb`},thumbprint:{300:`fatl`},notdog:{900:`fans`},"notdog-duo":{900:`fands`},etch:{900:`faes`},graphite:{100:`fagt`},chisel:{400:`facr`},jelly:{400:`fajr`},"jelly-fill":{400:`fajfr`},"jelly-duo":{400:`fajdr`},utility:{600:`fausb`},"utility-duo":{600:`faudsb`},"utility-fill":{600:`faufsb`}},Bt={"Font Awesome 7 Free":{900:`fas`,400:`far`},"Font Awesome 7 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},"Font Awesome 7 Brands":{400:`fab`,normal:`fab`},"Font Awesome 7 Duotone":{900:`fad`,400:`fadr`,normal:`fadr`,300:`fadl`,100:`fadt`},"Font Awesome 7 Sharp":{900:`fass`,400:`fasr`,normal:`fasr`,300:`fasl`,100:`fast`},"Font Awesome 7 Sharp Duotone":{900:`fasds`,400:`fasdr`,normal:`fasdr`,300:`fasdl`,100:`fasdt`},"Font Awesome 7 Jelly":{400:`fajr`,normal:`fajr`},"Font Awesome 7 Jelly Fill":{400:`fajfr`,normal:`fajfr`},"Font Awesome 7 Jelly Duo":{400:`fajdr`,normal:`fajdr`},"Font Awesome 7 Slab":{400:`faslr`,normal:`faslr`},"Font Awesome 7 Slab Press":{400:`faslpr`,normal:`faslpr`},"Font Awesome 7 Slab Duo":{400:`fasldr`,normal:`fasldr`},"Font Awesome 7 Slab Press Duo":{400:`faslpdr`,normal:`faslpdr`},"Font Awesome 7 Pixel":{400:`fapr`,normal:`fapr`},"Font Awesome 7 Mosaic":{900:`fams`,normal:`fams`},"Font Awesome 7 Vellum":{900:`favs`,normal:`favs`},"Font Awesome 7 Thumbprint":{300:`fatl`,normal:`fatl`},"Font Awesome 7 Notdog":{900:`fans`,normal:`fans`},"Font Awesome 7 Notdog Duo":{900:`fands`,normal:`fands`},"Font Awesome 7 Etch":{900:`faes`,normal:`faes`},"Font Awesome 7 Graphite":{100:`fagt`,normal:`fagt`},"Font Awesome 7 Chisel":{400:`facr`,normal:`facr`},"Font Awesome 7 Whiteboard":{600:`fawsb`,normal:`fawsb`},"Font Awesome 7 Utility":{600:`fausb`,normal:`fausb`},"Font Awesome 7 Utility Duo":{600:`faudsb`,normal:`faudsb`},"Font Awesome 7 Utility Fill":{600:`faufsb`,normal:`faufsb`}},Vt=new Map([[`classic`,{defaultShortPrefixId:`fas`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`,`brands`],futureStyleIds:[],defaultFontWeight:900}],[`duotone`,{defaultShortPrefixId:`fad`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp`,{defaultShortPrefixId:`fass`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp-duotone`,{defaultShortPrefixId:`fasds`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`chisel`,{defaultShortPrefixId:`facr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`etch`,{defaultShortPrefixId:`faes`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`graphite`,{defaultShortPrefixId:`fagt`,defaultStyleId:`thin`,styleIds:[`thin`],futureStyleIds:[],defaultFontWeight:100}],[`jelly`,{defaultShortPrefixId:`fajr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-duo`,{defaultShortPrefixId:`fajdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-fill`,{defaultShortPrefixId:`fajfr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`mosaic`,{defaultShortPrefixId:`fams`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog`,{defaultShortPrefixId:`fans`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog-duo`,{defaultShortPrefixId:`fands`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`pixel`,{defaultShortPrefixId:`fapr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab`,{defaultShortPrefixId:`faslr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-duo`,{defaultShortPrefixId:`fasldr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press`,{defaultShortPrefixId:`faslpr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press-duo`,{defaultShortPrefixId:`faslpdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`thumbprint`,{defaultShortPrefixId:`fatl`,defaultStyleId:`light`,styleIds:[`light`],futureStyleIds:[],defaultFontWeight:300}],[`utility`,{defaultShortPrefixId:`fausb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-duo`,{defaultShortPrefixId:`faudsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-fill`,{defaultShortPrefixId:`faufsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`vellum`,{defaultShortPrefixId:`favs`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`whiteboard`,{defaultShortPrefixId:`fawsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}]]),Ht={chisel:{regular:`facr`},classic:{brands:`fab`,light:`fal`,regular:`far`,solid:`fas`,thin:`fat`},duotone:{light:`fadl`,regular:`fadr`,solid:`fad`,thin:`fadt`},etch:{solid:`faes`},graphite:{thin:`fagt`},jelly:{regular:`fajr`},"jelly-duo":{regular:`fajdr`},"jelly-fill":{regular:`fajfr`},mosaic:{solid:`fams`},notdog:{solid:`fans`},"notdog-duo":{solid:`fands`},pixel:{regular:`fapr`},sharp:{light:`fasl`,regular:`fasr`,solid:`fass`,thin:`fast`},"sharp-duotone":{light:`fasdl`,regular:`fasdr`,solid:`fasds`,thin:`fasdt`},slab:{regular:`faslr`},"slab-duo":{regular:`fasldr`},"slab-press":{regular:`faslpr`},"slab-press-duo":{regular:`faslpdr`},thumbprint:{light:`fatl`},utility:{semibold:`fausb`},"utility-duo":{semibold:`faudsb`},"utility-fill":{semibold:`faufsb`},vellum:{solid:`favs`},whiteboard:{semibold:`fawsb`}},Ut=[`fak`,`fa-kit`,`fakd`,`fa-kit-duotone`],Wt={kit:{fak:`kit`,"fa-kit":`kit`},"kit-duotone":{fakd:`kit-duotone`,"fa-kit-duotone":`kit-duotone`}},Gt=[`kit`];E(E({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var Kt={kit:{"fa-kit":`fak`},"kit-duotone":{"fa-kit-duotone":`fakd`}},qt={"Font Awesome Kit":{400:`fak`,normal:`fak`},"Font Awesome Kit Duotone":{400:`fakd`,normal:`fakd`}},Jt={kit:{fak:`fa-kit`},"kit-duotone":{fakd:`fa-kit-duotone`}},Yt={kit:{kit:`fak`},"kit-duotone":{"kit-duotone":`fakd`}},Xt,Zt={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`},Qt=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`];Xt={},E(E(E(E(E(E(E(E(E(E(Xt,`classic`,`Classic`),`duotone`,`Duotone`),`sharp`,`Sharp`),`sharp-duotone`,`Sharp Duotone`),`chisel`,`Chisel`),`etch`,`Etch`),`graphite`,`Graphite`),`jelly`,`Jelly`),`jelly-duo`,`Jelly Duo`),`jelly-fill`,`Jelly Fill`),E(E(E(E(E(E(E(E(E(E(Xt,`mosaic`,`Mosaic`),`notdog`,`Notdog`),`notdog-duo`,`Notdog Duo`),`pixel`,`Pixel`),`slab`,`Slab`),`slab-duo`,`Slab Duo`),`slab-press`,`Slab Press`),`slab-press-duo`,`Slab Press Duo`),`thumbprint`,`Thumbprint`),`utility`,`Utility`),E(E(E(E(Xt,`utility-duo`,`Utility Duo`),`utility-fill`,`Utility Fill`),`vellum`,`Vellum`),`whiteboard`,`Whiteboard`),E(E({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var $t={classic:{"fa-brands":`fab`,"fa-duotone":`fad`,"fa-light":`fal`,"fa-regular":`far`,"fa-solid":`fas`,"fa-thin":`fat`},duotone:{"fa-regular":`fadr`,"fa-light":`fadl`,"fa-thin":`fadt`},sharp:{"fa-solid":`fass`,"fa-regular":`fasr`,"fa-light":`fasl`,"fa-thin":`fast`},"sharp-duotone":{"fa-solid":`fasds`,"fa-regular":`fasdr`,"fa-light":`fasdl`,"fa-thin":`fasdt`},slab:{"fa-regular":`faslr`},"slab-press":{"fa-regular":`faslpr`},"slab-duo":{"fa-regular":`fasldr`},"slab-press-duo":{"fa-regular":`faslpdr`},pixel:{"fa-regular":`fapr`},mosaic:{"fa-solid":`fams`},vellum:{"fa-solid":`favs`},whiteboard:{"fa-semibold":`fawsb`},thumbprint:{"fa-light":`fatl`},notdog:{"fa-solid":`fans`},"notdog-duo":{"fa-solid":`fands`},etch:{"fa-solid":`faes`},graphite:{"fa-thin":`fagt`},jelly:{"fa-regular":`fajr`},"jelly-fill":{"fa-regular":`fajfr`},"jelly-duo":{"fa-regular":`fajdr`},chisel:{"fa-regular":`facr`},utility:{"fa-semibold":`fausb`},"utility-duo":{"fa-semibold":`faudsb`},"utility-fill":{"fa-semibold":`faufsb`}},en={classic:[`fas`,`far`,`fal`,`fat`,`fad`],duotone:[`fadr`,`fadl`,`fadt`],sharp:[`fass`,`fasr`,`fasl`,`fast`],"sharp-duotone":[`fasds`,`fasdr`,`fasdl`,`fasdt`],slab:[`faslr`],"slab-press":[`faslpr`],"slab-duo":[`fasldr`],"slab-press-duo":[`faslpdr`],pixel:[`fapr`],mosaic:[`fams`],vellum:[`favs`],whiteboard:[`fawsb`],thumbprint:[`fatl`],notdog:[`fans`],"notdog-duo":[`fands`],etch:[`faes`],graphite:[`fagt`],jelly:[`fajr`],"jelly-fill":[`fajfr`],"jelly-duo":[`fajdr`],chisel:[`facr`],utility:[`fausb`],"utility-duo":[`faudsb`],"utility-fill":[`faufsb`]},tn={classic:{fab:`fa-brands`,fad:`fa-duotone`,fal:`fa-light`,far:`fa-regular`,fas:`fa-solid`,fat:`fa-thin`},duotone:{fadr:`fa-regular`,fadl:`fa-light`,fadt:`fa-thin`},sharp:{fass:`fa-solid`,fasr:`fa-regular`,fasl:`fa-light`,fast:`fa-thin`},"sharp-duotone":{fasds:`fa-solid`,fasdr:`fa-regular`,fasdl:`fa-light`,fasdt:`fa-thin`},slab:{faslr:`fa-regular`},"slab-press":{faslpr:`fa-regular`},"slab-duo":{fasldr:`fa-regular`},"slab-press-duo":{faslpdr:`fa-regular`},pixel:{fapr:`fa-regular`},mosaic:{fams:`fa-solid`},vellum:{favs:`fa-solid`},whiteboard:{fawsb:`fa-semibold`},thumbprint:{fatl:`fa-light`},notdog:{fans:`fa-solid`},"notdog-duo":{fands:`fa-solid`},etch:{faes:`fa-solid`},graphite:{fagt:`fa-thin`},jelly:{fajr:`fa-regular`},"jelly-fill":{fajfr:`fa-regular`},"jelly-duo":{fajdr:`fa-regular`},chisel:{facr:`fa-regular`},utility:{fausb:`fa-semibold`},"utility-duo":{faudsb:`fa-semibold`},"utility-fill":{faufsb:`fa-semibold`}},nn=`fa.fas.far.fal.fat.fad.fadr.fadl.fadt.fab.fass.fasr.fasl.fast.fasds.fasdr.fasdl.fasdt.faslr.faslpr.fasldr.faslpdr.fapr.fams.favs.fawsb.fatl.fans.fands.faes.fagt.fajr.fajfr.fajdr.facr.fausb.faudsb.faufsb`.split(`.`).concat(Qt,[`fa-solid`,`fa-regular`,`fa-light`,`fa-thin`,`fa-duotone`,`fa-brands`,`fa-semibold`]),rn=[`solid`,`regular`,`light`,`thin`,`duotone`,`brands`,`semibold`],an=[1,2,3,4,5,6,7,8,9,10],on=an.concat([11,12,13,14,15,16,17,18,19,20]),sn=[].concat(O(Object.keys(en)),rn,[`aw`,`fw`,`pull-left`,`pull-right`],[`2xs`,`xs`,`sm`,`lg`,`xl`,`2xl`,`beat`,`beat-fade`,`border`,`bounce`,`buzz`,`canvas-square`,`canvas-roomy`,`fade`,`flip-360`,`flip-both`,`flip-horizontal`,`flip-vertical`,`flip`,`float`,`inverse`,`jello`,`layers`,`layers-bottom-left`,`layers-bottom-right`,`layers-counter`,`layers-text`,`layers-top-left`,`layers-top-right`,`li`,`pull-end`,`pull-start`,`pulse`,`rotate-180`,`rotate-270`,`rotate-90`,`rotate-by`,`shake`,`spin-pulse`,`spin-reverse`,`spin`,`spin-snap`,`spin-snap-4`,`spin-snap-8`,`stack-1x`,`stack-2x`,`stack`,`swing`,`ul`,`wag`,`width-auto`,`width-fixed`,Zt.GROUP,Zt.SWAP_OPACITY,Zt.PRIMARY,Zt.SECONDARY],an.map(function(e){return`${e}x`}),on.map(function(e){return`w-${e}`})),cn={"Font Awesome 5 Free":{900:`fas`,400:`far`},"Font Awesome 5 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`},"Font Awesome 5 Brands":{400:`fab`,normal:`fab`},"Font Awesome 5 Duotone":{900:`fad`}},N=`___FONT_AWESOME___`,ln=16,un=`fa`,dn=`svg-inline--fa`,P=`data-fa-i2svg`,fn=`data-fa-pseudo-element`,pn=`data-fa-pseudo-element-pending`,mn=`data-prefix`,hn=`data-icon`,gn=`fontawesome-i2svg`,_n=`async`,vn=[`HTML`,`HEAD`,`STYLE`,`SCRIPT`],yn=[`::before`,`::after`,`:before`,`:after`],bn=function(){try{return!0}catch{return!1}}();function xn(e){return new Proxy(e,{get:function(e,t){return t in e?e[t]:e[M]}})}var Sn=D({},He);Sn[M]=D(D(D(D({},{"fa-duotone":`duotone`}),He[M]),Wt.kit),Wt[`kit-duotone`]);var Cn=xn(Sn),wn=D({},Ht);wn[M]=D(D(D(D({},{duotone:`fad`}),wn[M]),Yt.kit),Yt[`kit-duotone`]);var Tn=xn(wn),En=D({},tn);En[M]=D(D({},En[M]),Jt.kit);var Dn=xn(En),On=D({},$t);On[M]=D(D({},On[M]),Kt.kit),xn(On);var kn=Be,An=`fa-layers-text`,jn=Ve;xn(D({},zt));var Mn=[`class`,`data-prefix`,`data-icon`,`data-fa-transform`,`data-fa-mask`],Nn=Ue,Pn=[].concat(O(Gt),O(sn)),Fn=k.FontAwesomeConfig||{};function In(e){var t=A.querySelector(`script[`+e+`]`);if(t)return t.getAttribute(e)}function Ln(e){return e===``?!0:e===`false`?!1:e===`true`||e}A&&typeof A.querySelector==`function`&&[[`data-family-prefix`,`familyPrefix`],[`data-css-prefix`,`cssPrefix`],[`data-family-default`,`familyDefault`],[`data-style-default`,`styleDefault`],[`data-replacement-class`,`replacementClass`],[`data-auto-replace-svg`,`autoReplaceSvg`],[`data-auto-add-css`,`autoAddCss`],[`data-search-pseudo-elements`,`searchPseudoElements`],[`data-search-pseudo-elements-warnings`,`searchPseudoElementsWarnings`],[`data-search-pseudo-elements-full-scan`,`searchPseudoElementsFullScan`],[`data-observe-mutations`,`observeMutations`],[`data-mutate-approach`,`mutateApproach`],[`data-keep-original-source`,`keepOriginalSource`],[`data-measure-performance`,`measurePerformance`],[`data-show-missing-icons`,`showMissingIcons`]].forEach(function(e){var t=we(e,2),n=t[0],r=t[1],i=Ln(In(n));i!=null&&(Fn[r]=i)});var Rn={styleDefault:`solid`,familyDefault:M,cssPrefix:un,replacementClass:dn,autoReplaceSvg:!0,autoAddCss:!0,searchPseudoElements:!1,searchPseudoElementsWarnings:!0,searchPseudoElementsFullScan:!1,observeMutations:!0,mutateApproach:`async`,keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};Fn.familyPrefix&&(Fn.cssPrefix=Fn.familyPrefix);var F=D(D({},Rn),Fn);F.autoReplaceSvg||(F.observeMutations=!1);var I={};Object.keys(Rn).forEach(function(e){Object.defineProperty(I,e,{enumerable:!0,set:function(t){F[e]=t,zn.forEach(function(e){return e(I)})},get:function(){return F[e]}})}),Object.defineProperty(I,"familyPrefix",{enumerable:!0,set:function(e){F.cssPrefix=e,zn.forEach(function(e){return e(I)})},get:function(){return F.cssPrefix}}),k.FontAwesomeConfig=I;var zn=[];function Bn(e){return zn.push(e),function(){zn.splice(zn.indexOf(e),1)}}var L=ln,R={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function Vn(e){if(e&&j){var t=A.createElement(`style`);t.setAttribute(`type`,`text/css`),t.innerHTML=e;for(var n=A.head.childNodes,r=null,i=n.length-1;i>-1;i--){var a=n[i],o=(a.tagName||``).toUpperCase();[`STYLE`,`LINK`].indexOf(o)>-1&&(r=a)}return A.head.insertBefore(t,r),e}}var Hn=`0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`;function Un(){for(var e=12,t=``;e-->0;)t+=Hn[Math.random()*62|0];return t}function z(e){for(var t=[],n=(e||[]).length>>>0;n--;)t[n]=e[n];return t}function Wn(e){return e.classList?z(e.classList):(e.getAttribute(`class`)||``).split(` `).filter(function(e){return e})}function Gn(e){return`${e}`.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Kn(e){return Object.keys(e||{}).reduce(function(t,n){return t+`${n}="${Gn(e[n])}" `},``).trim()}function qn(e){return Object.keys(e||{}).reduce(function(t,n){return t+`${n}: ${e[n].trim()};`},``)}function Jn(e){return e.size!==R.size||e.x!==R.x||e.y!==R.y||e.rotate!==R.rotate||e.flipX||e.flipY}function Yn(e){var t=e.transform,n=e.containerWidth,r=e.iconWidth;return{outer:{transform:`translate(${n/2} 256)`},inner:{transform:`${`translate(${t.x*32}, ${t.y*32}) `} ${`scale(${t.size/16*(t.flipX?-1:1)}, ${t.size/16*(t.flipY?-1:1)}) `} ${`rotate(${t.rotate} 0 0)`}`},path:{transform:`translate(${r/2*-1} -256)`}}}function Xn(e){var t=e.transform,n=e.width,r=n===void 0?ln:n,i=e.height,a=i===void 0?ln:i,o=e.startCentered,s=o!==void 0&&o,c=``;return c+=s&&Re?`translate(${t.x/L-r/2}em, ${t.y/L-a/2}em) `:s?`translate(calc(-50% + ${t.x/L}em), calc(-50% + ${t.y/L}em)) `:`translate(${t.x/L}em, ${t.y/L}em) `,c+=`scale(${t.size/L*(t.flipX?-1:1)}, ${t.size/L*(t.flipY?-1:1)}) `,c+=`rotate(${t.rotate}deg) `,c}var Zn=`:root, :host {
  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';
  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';
  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';
  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';
  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';
  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';
  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';
  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';
  --fa-font-slab-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Duo';
  --fa-font-slab-press-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Press Duo';
  --fa-font-pixel-regular: normal 400 1em/1 'Font Awesome 7 Pixel';
  --fa-font-mosaic-solid: normal 900 1em/1 'Font Awesome 7 Mosaic';
  --fa-font-vellum-solid: normal 900 1em/1 'Font Awesome 7 Vellum';
  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';
  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';
  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';
  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';
  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';
  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';
  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';
  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';
  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';
  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';
  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';
  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';
  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';
}

.svg-inline--fa {
  box-sizing: content-box;
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285714em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left,
.svg-inline--fa .fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-pull-right,
.svg-inline--fa .fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.fa-layers .svg-inline--fa {
  inset: 0;
  margin: auto;
  position: absolute;
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xs {
  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-sm {
  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-lg {
  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xl {
  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-2xl {
  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-width-auto {
  --fa-width: auto;
}

.fa-fw,
.fa-width-fixed {
  --fa-width: 1.25em;
}

.fa-canvas-square {
  padding-block: 0.125em;
  margin-block-end: -0.125em;
}

.fa-canvas-roomy {
  padding-block: 0.25em;
  padding-inline: 0.125em;
  margin-block-end: -0.25em;
  box-sizing: content-box;
}

.fa-ul {
  list-style-type: none;
  margin-inline-start: var(--fa-li-margin, 2.5em);
  padding-inline-start: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

/* Heads Up: Bordered Icons will not be supported in the future!
  - This feature will be deprecated in the next major release of Font Awesome (v8)!
  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.
*/
/* Notes:
* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)
* --@{v.$css-prefix}-border-padding =
  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)
  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)
*/
.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.0625em);
  box-sizing: var(--fa-border-box-sizing, content-box);
  padding: var(--fa-border-padding, 0.1875em 0.25em);
}

.fa-pull-left,
.fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right,
.fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.5s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip-360 {
  animation-name: fa-flip-360;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.75s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

.fa-spin-snap {
  animation-name: fa-spin-snap;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-4 {
  animation-name: fa-spin-snap-4;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2.4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-8 {
  animation-name: fa-spin-snap-8;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-buzz {
  animation-name: fa-buzz;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.6s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-wag {
  animation-name: fa-wag;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: bottom center;
}

.fa-float {
  animation-name: fa-float;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
  will-change: transform;
}

.fa-swing {
  animation-name: fa-swing;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: top center;
}

.fa-jello {
  animation-name: fa-jello;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
  .fa-bounce,
  .fa-fade,
  .fa-beat-fade,
  .fa-flip,
  .fa-flip-360,
  .fa-pulse,
  .fa-shake,
  .fa-spin,
  .fa-spin-pulse,
  .fa-buzz,
  .fa-float,
  .fa-jello,
  .fa-spin-snap,
  .fa-spin-snap-4,
  .fa-spin-snap-8,
  .fa-swing,
  .fa-wag {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes fa-beat {
  0% {
    transform: scale(1);
  }
  25% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  45% {
    transform: scale(calc(1.22 * var(--fa-beat-scale, 1.22)));
  }
  65% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  90% {
    transform: scale(1);
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
    animation-timing-function: var(--fa-animation-timing);
  }
  14% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.06), var(--fa-bounce-start-scale-y, 0.94)) translateY(var(--fa-bounce-anticipation, 3px));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  32% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.94), var(--fa-bounce-jump-scale-y, 1.12)) translateY(calc(-1 * var(--fa-bounce-height, 0.5em)));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  52% {
    transform: scale(1, 1) translateY(calc(-1 * var(--fa-bounce-height, 0.5em) * 1.1));
    animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
  }
  70% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.06), var(--fa-bounce-land-scale-y, 0.92)) translateY(0);
    animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
  }
  85% {
    transform: scale(0.98, 1.04) translateY(calc(-2px * var(--fa-bounce-rebound, 1)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  0% {
    opacity: 1;
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  40% {
    opacity: var(--fa-fade-opacity, 0.4);
    transform: scale(0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes fa-beat-fade {
  0% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  25% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  45% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  65% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
}
@keyframes fa-flip {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  35% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: linear;
  }
  65% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.5));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  92% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-flip-360 {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  50% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  80% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(35deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  20% {
    transform: rotate(-22deg) translateX(-1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  35% {
    transform: rotate(15deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  50% {
    transform: rotate(-9deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  65% {
    transform: rotate(5deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  78% {
    transform: rotate(-3deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  90% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  12% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  16.67% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  28.67% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  33.33% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  45.33% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  62% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  66.67% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  78.67% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  83.33% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  95.33% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-4 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  15% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  40% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  65% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  90% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-8 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  9% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  12.5% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  21.5% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  34% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  37.5% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  46.5% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  59% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  62.5% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  71.5% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  84% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  87.5% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  96.5% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-buzz {
  0% {
    transform: translateX(0) rotate(0deg);
    animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
  }
  5% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.5deg);
  }
  10% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.5deg);
  }
  15% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.3deg);
  }
  20% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.3deg);
  }
  25% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.7)) rotate(0.2deg);
  }
  30% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
  }
  35% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.4)) rotate(0.1deg);
  }
  40% {
    transform: translateX(0) rotate(0deg);
  }
  100% {
    transform: translateX(0) rotate(0deg);
  }
}
@keyframes fa-wag {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  12% {
    transform: rotate(var(--fa-wag-angle, 12deg));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  24% {
    transform: rotate(2deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  36% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.85));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  48% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  58% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.6));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-float {
  0% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  15% {
    transform: translateY(calc(-0.4 * var(--fa-float-height, 6px))) translateX(var(--fa-float-drift, 1px)) rotate(var(--fa-float-tilt, 1deg)) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  35% {
    transform: translateY(calc(-1 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-stretch-x, 0.98), var(--fa-float-stretch-y, 1.03));
    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
  }
  50% {
    transform: translateY(calc(-0.92 * var(--fa-float-height, 6px))) translateX(calc(-0.5 * var(--fa-float-drift, 1px))) rotate(calc(-0.5 * var(--fa-float-tilt, 1deg))) scale(0.995, 1.01);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  70% {
    transform: translateY(calc(-0.3 * var(--fa-float-height, 6px))) translateX(calc(-1 * var(--fa-float-drift, 1px))) rotate(calc(-1 * var(--fa-float-tilt, 1deg))) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  90% {
    transform: translateY(calc(0.05 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
  }
}
@keyframes fa-swing {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(var(--fa-swing-angle, 22deg));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  18% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.85));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  28% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.65));
    animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
  }
  38% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.45));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  56% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.1));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  64% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-jello {
  0% {
    transform: scale(1, 1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  12% {
    transform: scale(var(--fa-jello-scale-x, 1.15), calc(2 - var(--fa-jello-scale-x, 1.15)));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  24% {
    transform: scale(calc(2 - var(--fa-jello-scale-y, 1.12)), var(--fa-jello-scale-y, 1.12));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  36% {
    transform: scale(calc(1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5), calc(2 - (1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5)));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: scale(calc(2 - (1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3)), calc(1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  58% {
    transform: scale(1.02, 0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: scale(1, 1);
  }
  100% {
    transform: scale(1, 1);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}

.svg-inline--fa.fa-inverse {
  fill: var(--fa-inverse, #fff);
}

.fa-stack {
  display: inline-block;
  height: 2em;
  line-height: 2em;
  position: relative;
  vertical-align: middle;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.svg-inline--fa.fa-stack-1x {
  --fa-width: 1.25em;
  height: 1em;
  width: var(--fa-width);
}
.svg-inline--fa.fa-stack-2x {
  --fa-width: 2.5em;
  height: 2em;
  width: var(--fa-width);
}

.fa-stack-1x,
.fa-stack-2x {
  inset: 0;
  margin: auto;
  position: absolute;
  z-index: var(--fa-stack-z-index, auto);
}`;function Qn(){var e=un,t=dn,n=I.cssPrefix,r=I.replacementClass,i=Zn;if(n!==e||r!==t){var a=RegExp(`\\.${e}\\-`,`g`),o=RegExp(`\\--${e}\\-`,`g`),s=RegExp(`\\.${t}`,`g`);i=i.replace(a,`.${n}-`).replace(o,`--${n}-`).replace(s,`.${r}`)}return i}var $n=!1;function er(){I.autoAddCss&&!$n&&(Vn(Qn()),$n=!0)}var tr={mixout:function(){return{dom:{css:Qn,insertCss:er}}},hooks:function(){return{beforeDOMElementCreation:function(){er()},beforeI2svg:function(){er()}}}},B=k||{};B[N]||(B[N]={}),B[N].styles||(B[N].styles={}),B[N].hooks||(B[N].hooks={}),B[N].shims||(B[N].shims=[]);var V=B[N],nr=[],rr=function(){A.removeEventListener(`DOMContentLoaded`,rr),ir=1,nr.map(function(e){return e()})},ir=!1;j&&(ir=(A.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(A.readyState),ir||A.addEventListener(`DOMContentLoaded`,rr));function ar(e){j&&(ir?setTimeout(e,0):nr.push(e))}function or(e){var t=e.tag,n=e.attributes,r=n===void 0?{}:n,i=e.children,a=i===void 0?[]:i;return typeof e==`string`?Gn(e):`<${t} ${Kn(r)}>${a.map(or).join(``)}</${t}>`}function sr(e,t,n){if(e&&e[t]&&e[t][n])return{prefix:t,iconName:n,icon:e[t][n]}}var cr=function(e,t){return function(n,r,i,a){return e.call(t,n,r,i,a)}},lr=function(e,t,n,r){var i=Object.keys(e),a=i.length,o=r===void 0?t:cr(t,r),s,c,l;for(n===void 0?(s=1,l=e[i[0]]):(s=0,l=n);s<a;s++)c=i[s],l=o(l,e[c],c,e);return l};function ur(e){return O(e).length===1?e.codePointAt(0).toString(16):null}function dr(e){return Object.keys(e).reduce(function(t,n){var r=e[n];return r.icon?t[r.iconName]=r.icon:t[n]=r,t},{})}function fr(e,t){var n=(arguments.length>2&&arguments[2]!==void 0?arguments[2]:{}).skipHooks,r=n!==void 0&&n,i=dr(t);typeof V.hooks.addPack==`function`&&!r?V.hooks.addPack(e,dr(t)):V.styles[e]=D(D({},V.styles[e]||{}),i),e===`fas`&&fr(`fa`,t)}var pr=V.styles,mr=V.shims,hr=Object.keys(Dn),gr=hr.reduce(function(e,t){return e[t]=Object.keys(Dn[t]),e},{}),_r=null,vr={},yr={},br={},xr={},Sr={};function Cr(e){return~Pn.indexOf(e)}function wr(e,t){var n=t.split(`-`),r=n[0],i=n.slice(1).join(`-`);return r===e&&i!==``&&!Cr(i)?i:null}var Tr=function(){var e=function(e){return lr(pr,function(t,n,r){return t[r]=lr(n,e,{}),t},{})};vr=e(function(e,t,n){return t[3]&&(e[t[3]]=n),t[2]&&t[2].filter(function(e){return typeof e==`number`}).forEach(function(t){e[t.toString(16)]=n}),e}),yr=e(function(e,t,n){return e[n]=n,t[2]&&t[2].filter(function(e){return typeof e==`string`}).forEach(function(t){e[t]=n}),e}),Sr=e(function(e,t,n){var r=t[2];return e[n]=n,r.forEach(function(t){e[t]=n}),e});var t=`far`in pr||I.autoFetchSvg,n=lr(mr,function(e,n){var r=n[0],i=n[1],a=n[2];return i===`far`&&!t&&(i=`fas`),typeof r==`string`&&(e.names[r]={prefix:i,iconName:a}),typeof r==`number`&&(e.unicodes[r.toString(16)]={prefix:i,iconName:a}),e},{names:{},unicodes:{}});br=n.names,xr=n.unicodes,_r=Mr(I.styleDefault,{family:I.familyDefault})};Bn(function(e){_r=Mr(e.styleDefault,{family:I.familyDefault})}),Tr();function Er(e,t){return(vr[e]||{})[t]}function Dr(e,t){return(yr[e]||{})[t]}function H(e,t){return(Sr[e]||{})[t]}function Or(e){return br[e]||{prefix:null,iconName:null}}function kr(e){var t=xr[e],n=Er(`fas`,e);return t||(n?{prefix:`fas`,iconName:n}:null)||{prefix:null,iconName:null}}function U(){return _r}var Ar=function(){return{prefix:null,iconName:null,rest:[]}};function jr(e){var t=M,n=hr.reduce(function(e,t){return e[t]=`${I.cssPrefix}-${t}`,e},{});return Rt.forEach(function(r){(e.includes(n[r])||e.some(function(e){return gr[r].includes(e)}))&&(t=r)}),t}function Mr(e){var t=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).family,n=t===void 0?M:t,r=Cn[n][e];if(n===Ge&&!e)return`fad`;var i=Tn[n][e]||Tn[n][r],a=e in V.styles?e:null;return i||a||null}function Nr(e){var t=[],n=null;return e.forEach(function(e){var r=wr(I.cssPrefix,e);r?n=r:e&&t.push(e)}),{iconName:n,rest:t}}function Pr(e){return e.sort().filter(function(e,t,n){return n.indexOf(e)===t})}var Fr=nn.concat(Ut);function Ir(e){var t=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).skipLookups,n=t!==void 0&&t,r=null,i=Pr(e.filter(function(e){return Fr.includes(e)})),a=Pr(e.filter(function(e){return!Fr.includes(e)})),o=we(i.filter(function(e){return r=e,!We.includes(e)}),1)[0],s=o===void 0?null:o,c=jr(i),l=D(D({},Nr(a)),{},{prefix:Mr(s,{family:c})});return D(D(D({},l),Br({values:e,family:c,styles:pr,config:I,canonical:l,givenPrefix:r})),Lr(n,r,l))}function Lr(e,t,n){var r=n.prefix,i=n.iconName;if(e||!r||!i)return{prefix:r,iconName:i};var a=t===`fa`?Or(i):{},o=H(r,i);return i=a.iconName||o||i,r=a.prefix||r,r===`far`&&!pr.far&&pr.fas&&!I.autoFetchSvg&&(r=`fas`),{prefix:r,iconName:i}}var Rr=Rt.filter(function(e){return e!==M||e!==Ge}),zr=Object.keys(tn).filter(function(e){return e!==M}).map(function(e){return Object.keys(tn[e])}).flat();function Br(e){var t=e.values,n=e.family,r=e.canonical,i=e.givenPrefix,a=i===void 0?``:i,o=e.styles,s=o===void 0?{}:o,c=e.config,l=c===void 0?{}:c,u=n===Ge,d=t.includes(`fa-duotone`)||t.includes(`fad`),f=l.familyDefault===`duotone`,p=r.prefix===`fad`||r.prefix===`fa-duotone`;return!u&&(d||f||p)&&(r.prefix=`fad`),(t.includes(`fa-brands`)||t.includes(`fab`))&&(r.prefix=`fab`),!r.prefix&&Rr.includes(n)&&(Object.keys(s).find(function(e){return zr.includes(e)})||l.autoFetchSvg)&&(r.prefix=Vt.get(n).defaultShortPrefixId,r.iconName=H(r.prefix,r.iconName)||r.iconName),(r.prefix===`fa`||a===`fa`)&&(r.prefix=U()||`fas`),r}var Vr=function(){function e(){he(this,e),this.definitions={}}return _e(e,[{key:`add`,value:function(){var e=this,t=[...arguments].reduce(this._pullDefinitions,{});Object.keys(t).forEach(function(n){e.definitions[n]=D(D({},e.definitions[n]||{}),t[n]),fr(n,t[n]);var r=Dn[M][n];r&&fr(r,t[n]),Tr()})}},{key:`reset`,value:function(){this.definitions={}}},{key:`_pullDefinitions`,value:function(e,t){var n=t.prefix&&t.iconName&&t.icon?{0:t}:t;return Object.keys(n).map(function(t){var r=n[t],i=r.prefix,a=r.iconName,o=r.icon,s=o[2];e[i]||(e[i]={}),s.length>0&&s.forEach(function(t){typeof t==`string`&&(e[i][t]=o)}),e[i][a]=o}),e}}])}(),Hr=[],Ur={},Wr={},Gr=Object.keys(Wr);function Kr(e,t){var n=t.mixoutsTo;return Hr=e,Ur={},Object.keys(Wr).forEach(function(e){Gr.indexOf(e)===-1&&delete Wr[e]}),Hr.forEach(function(e){var t=e.mixout?e.mixout():{};if(Object.keys(t).forEach(function(e){typeof t[e]==`function`&&(n[e]=t[e]),De(t[e])===`object`&&Object.keys(t[e]).forEach(function(r){n[e]||(n[e]={}),n[e][r]=t[e][r]})}),e.hooks){var r=e.hooks();Object.keys(r).forEach(function(e){Ur[e]||(Ur[e]=[]),Ur[e].push(r[e])})}e.provides&&e.provides(Wr)}),n}function qr(e,t){var n=[...arguments].slice(2);return(Ur[e]||[]).forEach(function(e){t=e.apply(null,[t].concat(n))}),t}function W(e){var t=[...arguments].slice(1);(Ur[e]||[]).forEach(function(e){e.apply(null,t)})}function G(){var e=arguments[0],t=Array.prototype.slice.call(arguments,1);return Wr[e]?Wr[e].apply(null,t):void 0}function Jr(e){e.prefix===`fa`&&(e.prefix=`fas`);var t=e.iconName,n=e.prefix||U();if(t)return t=H(n,t)||t,sr(Yr.definitions,n,t)||sr(V.styles,n,t)}var Yr=new Vr,K={noAuto:function(){I.autoReplaceSvg=!1,I.observeMutations=!1,W(`noAuto`)},config:I,dom:{i2svg:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return j?(W(`beforeI2svg`,e),G(`pseudoElements2svg`,e),G(`i2svg`,e)):Promise.reject(Error(`Operation requires a DOM of some kind.`))},watch:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=e.autoReplaceSvgRoot;I.autoReplaceSvg===!1&&(I.autoReplaceSvg=!0),I.observeMutations=!0,ar(function(){Xr({autoReplaceSvgRoot:t}),W(`watch`,e)})}},parse:{icon:function(e){if(e===null)return null;if(De(e)===`object`&&e.prefix&&e.iconName)return{prefix:e.prefix,iconName:H(e.prefix,e.iconName)||e.iconName};if(Array.isArray(e)&&e.length===2){var t=e[1].indexOf(`fa-`)===0?e[1].slice(3):e[1],n=Mr(e[0]);return{prefix:n,iconName:H(n,t)||t}}if(typeof e==`string`&&(e.indexOf(`${I.cssPrefix}-`)>-1||e.match(kn))){var r=Ir(e.split(` `),{skipLookups:!0});return{prefix:r.prefix||U(),iconName:H(r.prefix,r.iconName)||r.iconName}}if(typeof e==`string`){var i=U();return{prefix:i,iconName:H(i,e)||e}}}},library:Yr,findIconDefinition:Jr,toHtml:or},Xr=function(){var e=(arguments.length>0&&arguments[0]!==void 0?arguments[0]:{}).autoReplaceSvgRoot,t=e===void 0?A:e;(Object.keys(V.styles).length>0||I.autoFetchSvg)&&j&&I.autoReplaceSvg&&K.dom.i2svg({node:t})};function Zr(e,t){return Object.defineProperty(e,"abstract",{get:t}),Object.defineProperty(e,"html",{get:function(){return e.abstract.map(function(e){return or(e)})}}),Object.defineProperty(e,"node",{get:function(){if(j){var t=A.createElement(`div`);return t.innerHTML=e.html,t.children}}}),e}function Qr(e){var t=e.children,n=e.main,r=e.mask,i=e.attributes,a=e.styles,o=e.transform;if(Jn(o)&&n.found&&!r.found){var s={x:n.width/n.height/2,y:.5};i.style=qn(D(D({},a),{},{"transform-origin":`${s.x+o.x/16}em ${s.y+o.y/16}em`}))}return[{tag:`svg`,attributes:i,children:t}]}function $r(e){var t=e.prefix,n=e.iconName,r=e.children,i=e.attributes,a=e.symbol,o=a===!0?`${t}-${I.cssPrefix}-${n}`:a;return[{tag:`svg`,attributes:{style:`display: none;`},children:[{tag:`symbol`,attributes:D(D({},i),{},{id:o}),children:r}]}]}function ei(e){return[`aria-label`,`aria-labelledby`,`title`,`role`].some(function(t){return t in e})}function ti(e){var t=e.icons,n=t.main,r=t.mask,i=e.prefix,a=e.iconName,o=e.transform,s=e.symbol,c=e.maskId,l=e.extra,u=e.watchable,d=u!==void 0&&u,f=r.found?r:n,p=f.width,m=f.height,h=[I.replacementClass,a?`${I.cssPrefix}-${a}`:``].filter(function(e){return l.classes.indexOf(e)===-1}).filter(function(e){return e!==``||!!e}).concat(l.classes).join(` `),g={children:[],attributes:D(D({},l.attributes),{},{"data-prefix":i,"data-icon":a,class:h,role:l.attributes.role||`img`,viewBox:`0 0 ${p} ${m}`})};!ei(l.attributes)&&!l.attributes[`aria-hidden`]&&(g.attributes[`aria-hidden`]=`true`),d&&(g.attributes[P]=``);var _=D(D({},g),{},{prefix:i,iconName:a,main:n,mask:r,maskId:c,transform:o,symbol:s,styles:D({},l.styles)}),v=r.found&&n.found?G(`generateAbstractMask`,_)||{children:[],attributes:{}}:G(`generateAbstractIcon`,_)||{children:[],attributes:{}},y=v.children,b=v.attributes;return _.children=y,_.attributes=b,s?$r(_):Qr(_)}function ni(e){var t=e.content,n=e.width,r=e.height,i=e.transform,a=e.extra,o=e.watchable,s=o!==void 0&&o,c=D(D({},a.attributes),{},{class:a.classes.join(` `)});s&&(c[P]=``);var l=D({},a.styles);Jn(i)&&(l.transform=Xn({transform:i,startCentered:!0,width:n,height:r}),l[`-webkit-transform`]=l.transform);var u=qn(l);u.length>0&&(c.style=u);var d=[];return d.push({tag:`span`,attributes:c,children:[t]}),d}function ri(e){var t=e.content,n=e.extra,r=D(D({},n.attributes),{},{class:n.classes.join(` `)}),i=qn(n.styles);i.length>0&&(r.style=i);var a=[];return a.push({tag:`span`,attributes:r,children:[t]}),a}var ii=V.styles;function ai(e){var t=e[0],n=e[1],r=we(e.slice(4),1)[0],i=null;return i=Array.isArray(r)?{tag:`g`,attributes:{class:`${I.cssPrefix}-${Nn.GROUP}`},children:[{tag:`path`,attributes:{class:`${I.cssPrefix}-${Nn.SECONDARY}`,fill:`currentColor`,d:r[0]}},{tag:`path`,attributes:{class:`${I.cssPrefix}-${Nn.PRIMARY}`,fill:`currentColor`,d:r[1]}}]}:{tag:`path`,attributes:{fill:`currentColor`,d:r}},{found:!0,width:t,height:n,icon:i}}var oi={found:!1,width:512,height:512};function si(e,t){!bn&&!I.showMissingIcons&&e&&console.error(`Icon with name "${e}" and prefix "${t}" is missing.`)}function ci(e,t){var n=t;return t===`fa`&&I.styleDefault!==null&&(t=U()),new Promise(function(r,i){if(n===`fa`){var a=Or(e)||{};e=a.iconName||e,t=a.prefix||t}if(e&&t&&ii[t]&&ii[t][e]){var o=ii[t][e];return r(ai(o))}si(e,t),r(D(D({},oi),{},{icon:I.showMissingIcons&&e&&G(`missingIconAbstract`)||{}}))})}var li=function(){},ui=I.measurePerformance&&Le&&Le.mark&&Le.measure?Le:{mark:li,measure:li},di=`FA "7.3.1"`,fi=function(e){return ui.mark(`${di} ${e} begins`),function(){return pi(e)}},pi=function(e){ui.mark(`${di} ${e} ends`),ui.measure(`${di} ${e}`,`${di} ${e} begins`,`${di} ${e} ends`)},mi={begin:fi,end:pi},hi=function(){};function gi(e){return typeof(e.getAttribute?e.getAttribute(P):null)==`string`}function _i(e){var t=e.getAttribute?e.getAttribute(mn):null,n=e.getAttribute?e.getAttribute(hn):null;return t&&n}function vi(e){return e&&e.classList&&e.classList.contains&&e.classList.contains(I.replacementClass)}function yi(){return I.autoReplaceSvg===!0?wi.replace:wi[I.autoReplaceSvg]||wi.replace}function bi(e){return A.createElementNS(`http://www.w3.org/2000/svg`,e)}function xi(e){return A.createElement(e)}function Si(e){var t=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).ceFn,n=t===void 0?e.tag===`svg`?bi:xi:t;if(typeof e==`string`)return A.createTextNode(e);var r=n(e.tag);return Object.keys(e.attributes||[]).forEach(function(t){r.setAttribute(t,e.attributes[t])}),(e.children||[]).forEach(function(e){r.appendChild(Si(e,{ceFn:n}))}),r}function Ci(e){var t=` ${e.outerHTML} `;return t=`${t}Font Awesome fontawesome.com `,t}var wi={replace:function(e){var t=e[0];if(t.parentNode){if(e[1].forEach(function(e){t.parentNode.insertBefore(Si(e),t)}),t.getAttribute(P)===null&&I.keepOriginalSource){var n=A.createComment(Ci(t));t.parentNode.replaceChild(n,t)}else t.remove()}},nest:function(e){var t=e[0],n=e[1];if(~Wn(t).indexOf(I.replacementClass))return wi.replace(e);var r=RegExp(`${I.cssPrefix}-.*`);if(delete n[0].attributes.id,n[0].attributes.class){var i=n[0].attributes.class.split(` `).reduce(function(e,t){return t===I.replacementClass||t.match(r)?e.toSvg.push(t):e.toNode.push(t),e},{toNode:[],toSvg:[]});n[0].attributes.class=i.toSvg.join(` `),i.toNode.length===0?t.removeAttribute(`class`):t.setAttribute(`class`,i.toNode.join(` `))}var a=n.map(function(e){return or(e)}).join(`
`);t.setAttribute(P,``),t.innerHTML=a}};function Ti(e){e()}function Ei(e,t){var n=typeof t==`function`?t:hi;if(e.length===0)n();else{var r=Ti;I.mutateApproach===_n&&(r=k.requestAnimationFrame||Ti),r(function(){var t=yi(),r=mi.begin(`mutate`);e.map(t),r(),n()})}}var Di=!1;function Oi(){Di=!0}function ki(){Di=!1}var Ai=null;function ji(e){if(Ie&&I.observeMutations){var t=e.treeCallback,n=t===void 0?hi:t,r=e.nodeCallback,i=r===void 0?hi:r,a=e.pseudoElementsCallback,o=a===void 0?hi:a,s=e.observeMutationsRoot,c=s===void 0?A:s;Ai=new Ie(function(e){if(!Di){var t=U();z(e).forEach(function(e){if(e.type===`childList`&&e.addedNodes.length>0&&!gi(e.addedNodes[0])&&(I.searchPseudoElements&&o(e.target),n(e.target)),e.type===`attributes`&&e.target.parentNode&&I.searchPseudoElements&&o([e.target],!0),e.type===`attributes`&&gi(e.target)&&~Mn.indexOf(e.attributeName)){if(e.attributeName===`class`&&_i(e.target)){var r=Ir(Wn(e.target)),a=r.prefix,s=r.iconName;e.target.setAttribute(mn,a||t),s&&e.target.setAttribute(hn,s)}else vi(e.target)&&i(e.target)}})}}),j&&Ai.observe(c,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function Mi(){Ai&&Ai.disconnect()}function Ni(e){var t=e.getAttribute(`style`),n=[];return t&&(n=t.split(`;`).reduce(function(e,t){var n=t.split(`:`),r=n[0],i=n.slice(1);return r&&i.length>0&&(e[r]=i.join(`:`).trim()),e},{})),n}function Pi(e){var t=e.getAttribute(`data-prefix`),n=e.getAttribute(`data-icon`),r=e.innerText===void 0?``:e.innerText.trim(),i=Ir(Wn(e));return i.prefix||=U(),t&&n&&(i.prefix=t,i.iconName=n),i.iconName&&i.prefix||(i.prefix&&r.length>0&&(i.iconName=Dr(i.prefix,e.innerText)||Er(i.prefix,ur(e.innerText))),!i.iconName&&I.autoFetchSvg&&e.firstChild&&e.firstChild.nodeType===Node.TEXT_NODE&&(i.iconName=e.firstChild.data)),i}function Fi(e){return z(e.attributes).reduce(function(e,t){return e.name!==`class`&&e.name!==`style`&&(e[t.name]=t.value),e},{})}function Ii(){return{iconName:null,prefix:null,transform:R,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function Li(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},n=Pi(e),r=n.iconName,i=n.prefix,a=n.rest,o=Fi(e),s=qr(`parseNodeAttributes`,{},e);return D({iconName:r,prefix:i,transform:R,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:a,styles:t.styleParser?Ni(e):[],attributes:o}},s)}var Ri=V.styles;function zi(e){var t=I.autoReplaceSvg===`nest`?Li(e,{styleParser:!1}):Li(e);return~t.extra.classes.indexOf(An)?G(`generateLayersText`,e,t):G(`generateSvgReplacementMutation`,e,t)}function Bi(){return[].concat(O(Ut),O(nn))}function Vi(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!j)return Promise.resolve();var n=A.documentElement.classList,r=function(e){return n.add(`${gn}-${e}`)},i=function(e){return n.remove(`${gn}-${e}`)},a=I.autoFetchSvg?Bi():We.concat(Object.keys(Ri));a.includes(`fa`)||a.push(`fa`);var o=[`.${An}:not([${P}])`].concat(a.map(function(e){return`.${e}:not([${P}])`})).join(`, `);if(o.length===0)return Promise.resolve();var s=[];try{s=z(e.querySelectorAll(o))}catch{}if(s.length>0)r(`pending`),i(`complete`);else return Promise.resolve();var c=mi.begin(`onTree`),l=s.reduce(function(e,t){try{var n=zi(t);n&&e.push(n)}catch(e){bn||e.name===`MissingIcon`&&console.error(e)}return e},[]);return new Promise(function(e,n){Promise.all(l).then(function(n){Ei(n,function(){r(`active`),r(`complete`),i(`pending`),typeof t==`function`&&t(),c(),e()})}).catch(function(e){c(),n(e)})})}function Hi(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;zi(e).then(function(e){e&&Ei([e],t)})}function Ui(e){return function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=(t||{}).icon?t:Jr(t||{}),i=n.mask;return i&&=(i||{}).icon?i:Jr(i||{}),e(r,D(D({},n),{},{mask:i}))}}var Wi=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.transform,r=n===void 0?R:n,i=t.symbol,a=i!==void 0&&i,o=t.mask,s=o===void 0?null:o,c=t.maskId,l=c===void 0?null:c,u=t.classes,d=u===void 0?[]:u,f=t.attributes,p=f===void 0?{}:f,m=t.styles,h=m===void 0?{}:m;if(e){var g=e.prefix,_=e.iconName,v=e.icon;return Zr(D({type:`icon`},e),function(){return W(`beforeDOMElementCreation`,{iconDefinition:e,params:t}),ti({icons:{main:ai(v),mask:s?ai(s.icon):{found:!1,width:null,height:null,icon:{}}},prefix:g,iconName:_,transform:D(D({},R),r),symbol:a,maskId:l,extra:{attributes:p,styles:h,classes:d}})})}},Gi={mixout:function(){return{icon:Ui(Wi)}},hooks:function(){return{mutationObserverCallbacks:function(e){return e.treeCallback=Vi,e.nodeCallback=Hi,e}}},provides:function(e){e.i2svg=function(e){var t=e.node,n=t===void 0?A:t,r=e.callback;return Vi(n,r===void 0?function(){}:r)},e.generateSvgReplacementMutation=function(e,t){var n=t.iconName,r=t.prefix,i=t.transform,a=t.symbol,o=t.mask,s=t.maskId,c=t.extra;return new Promise(function(t,l){Promise.all([ci(n,r),o.iconName?ci(o.iconName,o.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(o){var l=we(o,2),u=l[0],d=l[1];t([e,ti({icons:{main:u,mask:d},prefix:r,iconName:n,transform:i,symbol:a,maskId:s,extra:c,watchable:!0})])}).catch(l)})},e.generateAbstractIcon=function(e){var t=e.children,n=e.attributes,r=e.main,i=e.transform,a=e.styles,o=qn(a);o.length>0&&(n.style=o);var s;return Jn(i)&&(s=G(`generateAbstractTransformGrouping`,{main:r,transform:i,containerWidth:r.width,iconWidth:r.width})),t.push(s||r.icon),{children:t,attributes:n}}}},Ki={mixout:function(){return{layer:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.classes,r=n===void 0?[]:n;return Zr({type:`layer`},function(){W(`beforeDOMElementCreation`,{assembler:e,params:t});var n=[];return e(function(e){Array.isArray(e)?e.map(function(e){n=n.concat(e.abstract)}):n=n.concat(e.abstract)}),[{tag:`span`,attributes:{class:[`${I.cssPrefix}-layers`].concat(O(r)).join(` `)},children:n}]})}}}},qi={mixout:function(){return{counter:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.title,r=n===void 0?null:n,i=t.classes,a=i===void 0?[]:i,o=t.attributes,s=o===void 0?{}:o,c=t.styles,l=c===void 0?{}:c;return Zr({type:`counter`,content:e},function(){return W(`beforeDOMElementCreation`,{content:e,params:t}),ri({content:e.toString(),title:r,extra:{attributes:s,styles:l,classes:[`${I.cssPrefix}-layers-counter`].concat(O(a))}})})}}}},Ji={mixout:function(){return{text:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.transform,r=n===void 0?R:n,i=t.classes,a=i===void 0?[]:i,o=t.attributes,s=o===void 0?{}:o,c=t.styles,l=c===void 0?{}:c;return Zr({type:`text`,content:e},function(){return W(`beforeDOMElementCreation`,{content:e,params:t}),ni({content:e,transform:D(D({},R),r),extra:{attributes:s,styles:l,classes:[`${I.cssPrefix}-layers-text`].concat(O(a))}})})}}},provides:function(e){e.generateLayersText=function(e,t){var n=t.transform,r=t.extra,i=null,a=null;if(Re){var o=parseInt(getComputedStyle(e).fontSize,10),s=e.getBoundingClientRect();i=s.width/o,a=s.height/o}return Promise.resolve([e,ni({content:e.innerHTML,width:i,height:a,transform:n,extra:r,watchable:!0})])}}},Yi=RegExp(`"`,`ug`),Xi=[1105920,1112319],Zi=D(D(D(D({},{FontAwesome:{normal:`fas`,400:`fas`}}),Bt),cn),qt),Qi=Object.keys(Zi).reduce(function(e,t){return e[t.toLowerCase()]=Zi[t],e},{}),$i=Object.keys(Qi).reduce(function(e,t){var n=Qi[t];return e[t]=n[900]||O(Object.entries(n))[0][1],e},{});function ea(e){return ur(O(e.replace(Yi,``))[0]||``)}function ta(e){var t=e.getPropertyValue(`font-feature-settings`).includes(`ss01`),n=e.getPropertyValue(`content`).replace(Yi,``),r=n.codePointAt(0),i=r>=Xi[0]&&r<=Xi[1],a=n.length===2&&n[0]===n[1];return i||a||t}function na(e,t){var n=e.replace(/^['"]|['"]$/g,``).toLowerCase(),r=parseInt(t),i=isNaN(r)?`normal`:r;return(Qi[n]||{})[i]||$i[n]}function ra(e,t){var n=`${pn}${t.replace(`:`,`-`)}`;return new Promise(function(r,i){if(e.getAttribute(n)!==null)return r();var a=z(e.children).filter(function(e){return e.getAttribute(fn)===t})[0],o=k.getComputedStyle(e,t),s=o.getPropertyValue(`font-family`),c=s.match(jn),l=o.getPropertyValue(`font-weight`),u=o.getPropertyValue(`content`);if(a&&!c)return e.removeChild(a),r();if(c&&u!==`none`&&u!==``){var d=o.getPropertyValue(`content`),f=na(s,l),p=ea(d),m=c[0].startsWith(`FontAwesome`),h=ta(o),g=Er(f,p),_=g;if(m){var v=kr(p);v.iconName&&v.prefix&&(g=v.iconName,f=v.prefix)}if(g&&!h&&(!a||a.getAttribute(mn)!==f||a.getAttribute(hn)!==_)){e.setAttribute(n,_),a&&e.removeChild(a);var y=Ii(),b=y.extra;b.attributes[fn]=t,ci(g,f).then(function(i){var a=ti(D(D({},y),{},{icons:{main:i,mask:Ar()},prefix:f,iconName:_,extra:b,watchable:!0})),o=A.createElementNS(`http://www.w3.org/2000/svg`,`svg`);t===`::before`?e.insertBefore(o,e.firstChild):e.appendChild(o),o.outerHTML=a.map(function(e){return or(e)}).join(`
`),e.removeAttribute(n),r()}).catch(i)}else r()}else r()})}function ia(e){return Promise.all([ra(e,`::before`),ra(e,`::after`)])}function aa(e){return e.parentNode!==document.head&&!~vn.indexOf(e.tagName.toUpperCase())&&!e.getAttribute(fn)&&(!e.parentNode||e.parentNode.tagName!==`svg`)}var oa=function(e){return!!e&&yn.some(function(t){return e.includes(t)})},sa=function(e){if(!e)return[];var t=new Set,n=e.split(/,(?![^()]*\))/).map(function(e){return e.trim()});n=n.flatMap(function(e){return e.includes(`(`)?e:e.split(`,`).map(function(e){return e.trim()})});var r=ve(n),i;try{for(r.s();!(i=r.n()).done;){var a=i.value;if(oa(a)){var o=yn.reduce(function(e,t){return e.replace(t,``)},a);o!==``&&o!==`*`&&t.add(o)}}}catch(e){r.e(e)}finally{r.f()}return t};function ca(e){var t=arguments.length>1&&arguments[1]!==void 0&&arguments[1];if(j){var n;if(t)n=e;else if(I.searchPseudoElementsFullScan)n=e.querySelectorAll(`*`);else{var r=new Set,i=ve(document.styleSheets),a;try{for(i.s();!(a=i.n()).done;){var o=a.value;try{var s=ve(o.cssRules),c;try{for(s.s();!(c=s.n()).done;){var l=c.value,u=ve(sa(l.selectorText)),d;try{for(u.s();!(d=u.n()).done;){var f=d.value;r.add(f)}}catch(e){u.e(e)}finally{u.f()}}}catch(e){s.e(e)}finally{s.f()}}catch(e){I.searchPseudoElementsWarnings&&console.warn(`Font Awesome: cannot parse stylesheet: ${o.href} (${e.message})
If it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.`)}}}catch(e){i.e(e)}finally{i.f()}if(!r.size)return;var p=Array.from(r).join(`, `);try{n=e.querySelectorAll(p)}catch{}}return new Promise(function(e,t){var r=z(n).filter(aa).map(ia),i=mi.begin(`searchPseudoElements`);Oi(),Promise.all(r).then(function(){i(),ki(),e()}).catch(function(){i(),ki(),t()})})}}var la={hooks:function(){return{mutationObserverCallbacks:function(e){return e.pseudoElementsCallback=ca,e}}},provides:function(e){e.pseudoElements2svg=function(e){var t=e.node,n=t===void 0?A:t;I.searchPseudoElements&&ca(n)}}},ua=!1,da={mixout:function(){return{dom:{unwatch:function(){Oi(),ua=!0}}}},hooks:function(){return{bootstrap:function(){ji(qr(`mutationObserverCallbacks`,{}))},noAuto:function(){Mi()},watch:function(e){var t=e.observeMutationsRoot;ua?ki():ji(qr(`mutationObserverCallbacks`,{observeMutationsRoot:t}))}}}},fa=function(e){return e.toLowerCase().split(` `).reduce(function(e,t){var n=t.toLowerCase().split(`-`),r=n[0],i=n.slice(1).join(`-`);if(r&&i===`h`)return e.flipX=!0,e;if(r&&i===`v`)return e.flipY=!0,e;if(i=parseFloat(i),isNaN(i))return e;switch(r){case`grow`:e.size+=i;break;case`shrink`:e.size-=i;break;case`left`:e.x-=i;break;case`right`:e.x+=i;break;case`up`:e.y-=i;break;case`down`:e.y+=i;break;case`rotate`:e.rotate+=i}return e},{size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0})},pa={mixout:function(){return{parse:{transform:function(e){return fa(e)}}}},hooks:function(){return{parseNodeAttributes:function(e,t){var n=t.getAttribute(`data-fa-transform`);return n&&(e.transform=fa(n)),e}}},provides:function(e){e.generateAbstractTransformGrouping=function(e){var t=e.main,n=e.transform,r=e.containerWidth,i=e.iconWidth,a={outer:{transform:`translate(${r/2} 256)`},inner:{transform:`${`translate(${n.x*32}, ${n.y*32}) `} ${`scale(${n.size/16*(n.flipX?-1:1)}, ${n.size/16*(n.flipY?-1:1)}) `} ${`rotate(${n.rotate} 0 0)`}`},path:{transform:`translate(${i/2*-1} -256)`}};return{tag:`g`,attributes:D({},a.outer),children:[{tag:`g`,attributes:D({},a.inner),children:[{tag:t.icon.tag,children:t.icon.children,attributes:D(D({},t.icon.attributes),a.path)}]}]}}}},ma={x:0,y:0,width:`100%`,height:`100%`};function ha(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return e.attributes&&(e.attributes.fill||t)&&(e.attributes.fill=`black`),e}function ga(e){return e.tag===`g`?e.children:[e]}Kr([tr,Gi,Ki,qi,Ji,la,da,pa,{hooks:function(){return{parseNodeAttributes:function(e,t){var n=t.getAttribute(`data-fa-mask`),r=n?Ir(n.split(` `).map(function(e){return e.trim()})):Ar();return r.prefix||=U(),e.mask=r,e.maskId=t.getAttribute(`data-fa-mask-id`),e}}},provides:function(e){e.generateAbstractMask=function(e){var t=e.children,n=e.attributes,r=e.main,i=e.mask,a=e.maskId,o=e.transform,s=r.width,c=r.icon,l=i.width,u=i.icon,d=Yn({transform:o,containerWidth:l,iconWidth:s}),f={tag:`rect`,attributes:D(D({},ma),{},{fill:`white`})},p=c.children?{children:c.children.map(ha)}:{},m={tag:`g`,attributes:D({},d.inner),children:[ha(D({tag:c.tag,attributes:D(D({},c.attributes),d.path)},p))]},h={tag:`g`,attributes:D({},d.outer),children:[m]},g=`mask-${a||Un()}`,_=`clip-${a||Un()}`,v={tag:`mask`,attributes:D(D({},ma),{},{id:g,maskUnits:`userSpaceOnUse`,maskContentUnits:`userSpaceOnUse`}),children:[f,h]},y={tag:`defs`,children:[{tag:`clipPath`,attributes:{id:_},children:ga(u)},v]};return t.push(y,{tag:`rect`,attributes:D({fill:`currentColor`,"clip-path":`url(#${_})`,mask:`url(#${g})`},ma)}),{children:t,attributes:n}}}},{provides:function(e){var t=!1;k.matchMedia&&(t=k.matchMedia(`(prefers-reduced-motion: reduce)`).matches),e.missingIconAbstract=function(){var e=[],n={fill:`currentColor`},r={attributeType:`XML`,repeatCount:`indefinite`,dur:`2s`};e.push({tag:`path`,attributes:D(D({},n),{},{d:`M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z`})});var i=D(D({},r),{},{attributeName:`opacity`}),a={tag:`circle`,attributes:D(D({},n),{},{cx:`256`,cy:`364`,r:`28`}),children:[]};return t||a.children.push({tag:`animate`,attributes:D(D({},r),{},{attributeName:`r`,values:`28;14;28;28;14;28;`})},{tag:`animate`,attributes:D(D({},i),{},{values:`1;0;1;1;0;1;`})}),e.push(a),e.push({tag:`path`,attributes:D(D({},n),{},{opacity:`1`,d:`M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z`}),children:t?[]:[{tag:`animate`,attributes:D(D({},i),{},{values:`1;0;0;0;0;1;`})}]}),t||e.push({tag:`path`,attributes:D(D({},n),{},{opacity:`0`,d:`M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z`}),children:[{tag:`animate`,attributes:D(D({},i),{},{values:`0;0;1;1;0;0;`})}]}),{tag:`g`,attributes:{class:`missing`},children:e}}}},{hooks:function(){return{parseNodeAttributes:function(e,t){var n=t.getAttribute(`data-fa-symbol`);return e.symbol=n===null?!1:n===``||n,e}}}}],{mixoutsTo:K}),K.noAuto;var _a=K.config;K.library,K.dom;var va=K.parse;K.findIconDefinition,K.toHtml;var ya=K.icon;K.layer,K.text,K.counter;function ba(e){return e-=0,e===e}function xa(e){return ba(e)?e:(e=e.replace(/[_-]+(.)?/g,(e,t)=>t?t.toUpperCase():``),e.charAt(0).toLowerCase()+e.slice(1))}var Sa=(e,t)=>f.createElement(`stop`,{key:`${t}-${e.offset}`,offset:e.offset,stopColor:e.color,...e.opacity!==void 0&&{stopOpacity:e.opacity}});function Ca(e){return e.charAt(0).toUpperCase()+e.slice(1)}var wa=new Map,Ta=1e3;function Ea(e){if(wa.has(e))return wa.get(e);let t={},n=0,r=e.length;for(;n<r;){let i=e.indexOf(`;`,n),a=i===-1?r:i,o=e.slice(n,a).trim();if(o){let e=o.indexOf(`:`);if(e>0){let n=o.slice(0,e).trim(),r=o.slice(e+1).trim();if(n&&r){let e=xa(n);t[e.startsWith(`webkit`)?Ca(e):e]=r}}}n=a+1}if(wa.size===Ta){let e=wa.keys().next().value;e&&wa.delete(e)}return wa.set(e,t),t}function Da(e,t,n={}){if(typeof t==`string`)return t;let r=(t.children||[]).map(t=>{let r=t;return(`fill`in n||n.gradientFill)&&t.tag===`path`&&`fill`in t.attributes&&(r={...t,attributes:{...t.attributes,fill:void 0}}),Da(e,r)}),i=t.attributes||{},a={};for(let[e,t]of Object.entries(i))switch(!0){case e===`class`:a.className=t;break;case e===`style`:a.style=Ea(String(t));break;case e.startsWith(`aria-`):case e.startsWith(`data-`):a[e.toLowerCase()]=t;break;default:a[xa(e)]=t}let{style:o,role:s,"aria-label":c,gradientFill:l,...u}=n;if(o&&(a.style=a.style?{...a.style,...o}:o),s&&(a.role=s),c&&(a[`aria-label`]=c,a[`aria-hidden`]=`false`),l){a.fill=`url(#${l.id})`;let{type:t,stops:n=[],...i}=l;r.unshift(e(t===`linear`?`linearGradient`:`radialGradient`,{...i,id:l.id},n.map(Sa)))}return e(t.tag,{...a,...u},...r)}var Oa=Da.bind(null,f.createElement),ka=(e,t)=>{let n=(0,f.useId)();return e||(t?n:void 0)},Aa=class{constructor(e=`react-fontawesome`){this.enabled=!1;let t=!1;try{t=typeof process<`u`&&!1}catch{}this.scope=e,this.enabled=t}log(...e){this.enabled&&console.log(`[${this.scope}]`,...e)}warn(...e){this.enabled&&console.warn(`[${this.scope}]`,...e)}error(...e){this.enabled&&console.error(`[${this.scope}]`,...e)}};typeof process<`u`&&{}.FA_VERSION;var ja=`searchPseudoElementsFullScan`in _a&&typeof _a.searchPseudoElementsFullScan==`boolean`?`7.0.0`:`6.0.0`,Ma=Number.parseInt(ja)>=7,Na=()=>Ma,Pa=`fa`,q={beat:`fa-beat`,fade:`fa-fade`,beatFade:`fa-beat-fade`,bounce:`fa-bounce`,shake:`fa-shake`,spin:`fa-spin`,spinPulse:`fa-spin-pulse`,spinReverse:`fa-spin-reverse`,pulse:`fa-pulse`,flip360:`fa-flip-360`,buzz:`fa-buzz`,float:`fa-float`,jello:`fa-jello`,spinSnap:`fa-spin-snap`,spinSnap4:`fa-spin-snap-4`,spinSnap8:`fa-spin-snap-8`,swing:`fa-swing`,wag:`fa-wag`},Fa={left:`fa-pull-left`,right:`fa-pull-right`},Ia={90:`fa-rotate-90`,180:`fa-rotate-180`,270:`fa-rotate-270`},La={"2xs":`fa-2xs`,xs:`fa-xs`,sm:`fa-sm`,lg:`fa-lg`,xl:`fa-xl`,"2xl":`fa-2xl`,"1x":`fa-1x`,"2x":`fa-2x`,"3x":`fa-3x`,"4x":`fa-4x`,"5x":`fa-5x`,"6x":`fa-6x`,"7x":`fa-7x`,"8x":`fa-8x`,"9x":`fa-9x`,"10x":`fa-10x`},J={border:`fa-border`,fixedWidth:`fa-fw`,flip:`fa-flip`,flipHorizontal:`fa-flip-horizontal`,flipVertical:`fa-flip-vertical`,inverse:`fa-inverse`,rotateBy:`fa-rotate-by`,swapOpacity:`fa-swap-opacity`,widthAuto:`fa-width-auto`,canvasSquare:`fa-canvas-square`,canvasRoomy:`fa-canvas-roomy`},Ra={default:`fa-layers`};function za(e){let t=_a.cssPrefix||_a.familyPrefix||Pa;return t===Pa?e:e.replace(new RegExp(String.raw`(?<=^|\s)${Pa}-`,`g`),`${t}-`)}function Ba(e){let{beat:t,fade:n,beatFade:r,bounce:i,shake:a,spin:o,spinPulse:s,spinReverse:c,pulse:l,fixedWidth:u,inverse:d,border:f,flip:p,size:m,rotation:h,pull:g,swapOpacity:_,rotateBy:v,widthAuto:y,canvasSquare:b,canvasRoomy:x,flip360:ee,buzz:te,float:ne,jello:re,spinSnap:S,spinSnap4:C,spinSnap8:w,swing:ie,wag:ae,className:oe}=e,T=[];return oe&&T.push(...oe.split(` `)),t&&T.push(q.beat),n&&T.push(q.fade),r&&T.push(q.beatFade),i&&T.push(q.bounce),a&&T.push(q.shake),o&&T.push(q.spin),c&&T.push(q.spinReverse),s&&T.push(q.spinPulse),l&&T.push(q.pulse),u&&T.push(J.fixedWidth),d&&T.push(J.inverse),f&&T.push(J.border),p===!0&&T.push(J.flip),(p===`horizontal`||p===`both`)&&T.push(J.flipHorizontal),(p===`vertical`||p===`both`)&&T.push(J.flipVertical),m!=null&&T.push(La[m]),h!=null&&h!==0&&T.push(Ia[h]),g!=null&&T.push(Fa[g]),_&&T.push(J.swapOpacity),Na()?(v&&T.push(J.rotateBy),y&&T.push(J.widthAuto),b&&T.push(J.canvasSquare),x&&T.push(J.canvasRoomy),ee&&T.push(q.flip360),te&&T.push(q.buzz),ne&&T.push(q.float),re&&T.push(q.jello),S&&T.push(q.spinSnap),C&&T.push(q.spinSnap4),w&&T.push(q.spinSnap8),ie&&T.push(q.swing),ae&&T.push(q.wag),(_a.cssPrefix||_a.familyPrefix||Pa)===Pa?T:T.map(za)):T}var Va=e=>typeof e==`object`&&`icon`in e&&!!e.icon;function Ha(e){if(e)return Va(e)?e:va.icon(e)}function Ua(e){return Object.keys(e)}var Wa=new Aa(`FontAwesomeIcon`),Ga={border:!1,className:``,mask:void 0,maskId:void 0,fixedWidth:!1,inverse:!1,flip:!1,icon:void 0,listItem:!1,pull:void 0,pulse:!1,rotation:void 0,rotateBy:!1,size:void 0,spin:!1,spinPulse:!1,spinReverse:!1,beat:!1,fade:!1,beatFade:!1,bounce:!1,shake:!1,symbol:!1,title:``,titleId:void 0,transform:void 0,swapOpacity:!1,widthAuto:!1,canvasSquare:!1,canvasRoomy:!1,flip360:!1,buzz:!1,float:!1,jello:!1,spinSnap:!1,spinSnap4:!1,spinSnap8:!1,swing:!1,wag:!1},Ka=new Set(Object.keys(Ga)),qa=f.forwardRef((e,t)=>{let n={...Ga,...e},{icon:r,mask:i,symbol:a,title:o,titleId:s,maskId:c,transform:l}=n,u=ka(c,!!i),d=ka(s,!!o),f=Ha(r);if(!f)return Wa.error(`Icon lookup is undefined`,r),null;let p=Ba(n),m=typeof l==`string`?va.transform(l):l,h=Ha(i),g=ya(f,{...p.length>0&&{classes:p},...m&&{transform:m},...h&&{mask:h},symbol:a,title:o,titleId:d,maskId:u});if(!g)return Wa.error(`Could not find icon`,f),null;let{abstract:_}=g,v={ref:t};for(let e of Ua(n))Ka.has(e)||(v[e]=n[e]);return Oa(_[0],v)});qa.displayName=`FontAwesomeIcon`,`${Ra.default}${J.fixedWidth}`;var Ja={prefix:`fas`,iconName:`users`,icon:[640,512,[],`f0c0`,`M320 16a104 104 0 1 1 0 208 104 104 0 1 1 0-208zM96 88a72 72 0 1 1 0 144 72 72 0 1 1 0-144zM0 416c0-70.7 57.3-128 128-128 12.8 0 25.2 1.9 36.9 5.4-32.9 36.8-52.9 85.4-52.9 138.6l0 16c0 11.4 2.4 22.2 6.7 32L32 480c-17.7 0-32-14.3-32-32l0-32zm521.3 64c4.3-9.8 6.7-20.6 6.7-32l0-16c0-53.2-20-101.8-52.9-138.6 11.7-3.5 24.1-5.4 36.9-5.4 70.7 0 128 57.3 128 128l0 32c0 17.7-14.3 32-32 32l-86.7 0zM472 160a72 72 0 1 1 144 0 72 72 0 1 1 -144 0zM160 432c0-88.4 71.6-160 160-160s160 71.6 160 160l0 16c0 17.7-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32l0-16z`]},Ya={prefix:`fas`,iconName:`network-wired`,icon:[576,512,[],`f6ff`,`M248 88l80 0 0 48-80 0 0-48zm-8-56c-26.5 0-48 21.5-48 48l0 64c0 26.5 21.5 48 48 48l16 0 0 32-224 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0 0 32-16 0c-26.5 0-48 21.5-48 48l0 64c0 26.5 21.5 48 48 48l96 0c26.5 0 48-21.5 48-48l0-64c0-26.5-21.5-48-48-48l-16 0 0-32 192 0 0 32-16 0c-26.5 0-48 21.5-48 48l0 64c0 26.5 21.5 48 48 48l96 0c26.5 0 48-21.5 48-48l0-64c0-26.5-21.5-48-48-48l-16 0 0-32 96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-224 0 0-32 16 0c26.5 0 48-21.5 48-48l0-64c0-26.5-21.5-48-48-48l-96 0zM448 376l8 0 0 48-80 0 0-48 72 0zm-256 0l8 0 0 48-80 0 0-48 72 0z`]},Xa={prefix:`fas`,iconName:`money-bill-wave`,icon:[512,512,[],`f53a`,`M0 419.6L0 109.5c0-23.2 24.1-38.6 46.3-32 87.7 26.2 149.7 5.5 212.1-15.3 64.5-21.5 129.4-43.1 223.3-13.1 18.5 5.9 30.3 23.8 30.3 43.3l0 310.1c0 23.2-24.1 38.6-46.2 32-87.7-26.2-149.8-5.5-212.1 15.3-64.5 21.5-129.4 43.1-223.3 13.1-18.5-5.9-30.3-23.8-30.3-43.3zM336 256c0-53-35.8-96-80-96s-80 43-80 96 35.8 96 80 96 80-43 80-96zM120 413.6c4.4 0 7.9-3.8 7.2-8.1-4.6-27.8-27-49.5-55.2-53-4.4-.5-8 3.1-8 7.5l0 39.9c0 3.6 2.4 6.8 6 7.7 17.9 4.2 34.3 6.1 50 6.1zm318.5-51.1c5 .8 9.5-3 9.5-8l0-42.6c0-4.4-3.6-8.1-8-7.5-25.2 3.1-45.9 20.9-53.2 44.6-1.4 4.7 2.3 9.1 7.2 9.2 14.2 .4 29 1.7 44.4 4.3zM448 152l0-39.9c0-3.6-2.5-6.8-6-7.7-17.9-4.2-34.3-6.1-50-6.1-4.4 0-7.9 3.8-7.2 8.1 4.6 27.8 27 49.5 55.2 53 4.4 .5 8-3.1 8-7.5zM125.2 162.9c1.4-4.7-2.3-9.1-7.2-9.2-14.2-.4-29-1.7-44.4-4.3-5-.8-9.5 3-9.5 8L64 200c0 4.4 3.6 8.1 8 7.5 25.2-3.1 45.9-20.9 53.2-44.6z`]},Za={prefix:`fas`,iconName:`chart-line`,icon:[512,512,[`line-chart`],`f201`,`M64 64c0-17.7-14.3-32-32-32S0 46.3 0 64L0 400c0 44.2 35.8 80 80 80l400 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 416c-8.8 0-16-7.2-16-16L64 64zm406.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L320 210.7 262.6 153.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l73.4-73.4 57.4 57.4c12.5 12.5 32.8 12.5 45.3 0l128-128z`]},Qa={prefix:`fas`,iconName:`gear`,icon:[512,512,[9881,`cog`],`f013`,`M195.1 9.5C198.1-5.3 211.2-16 226.4-16l59.8 0c15.2 0 28.3 10.7 31.3 25.5L332 79.5c14.1 6 27.3 13.7 39.3 22.8l67.8-22.5c14.4-4.8 30.2 1.2 37.8 14.4l29.9 51.8c7.6 13.2 4.9 29.8-6.5 39.9L447 233.3c.9 7.4 1.3 15 1.3 22.7s-.5 15.3-1.3 22.7l53.4 47.5c11.4 10.1 14 26.8 6.5 39.9l-29.9 51.8c-7.6 13.1-23.4 19.2-37.8 14.4l-67.8-22.5c-12.1 9.1-25.3 16.7-39.3 22.8l-14.4 69.9c-3.1 14.9-16.2 25.5-31.3 25.5l-59.8 0c-15.2 0-28.3-10.7-31.3-25.5l-14.4-69.9c-14.1-6-27.2-13.7-39.3-22.8L73.5 432.3c-14.4 4.8-30.2-1.2-37.8-14.4L5.8 366.1c-7.6-13.2-4.9-29.8 6.5-39.9l53.4-47.5c-.9-7.4-1.3-15-1.3-22.7s.5-15.3 1.3-22.7L12.3 185.8c-11.4-10.1-14-26.8-6.5-39.9L35.7 94.1c7.6-13.2 23.4-19.2 37.8-14.4l67.8 22.5c12.1-9.1 25.3-16.7 39.3-22.8L195.1 9.5zM256.3 336a80 80 0 1 0 -.6-160 80 80 0 1 0 .6 160z`]},$a={prefix:`fas`,iconName:`arrow-left`,icon:[512,512,[8592],`f060`,`M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 288 480 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-370.7 0 105.4-105.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z`]};function eo(){let[e,t]=(0,f.useState)(navigator.onLine);return(0,f.useEffect)(()=>{let e=()=>t(!0),n=()=>t(!1);return window.addEventListener(`online`,e),window.addEventListener(`offline`,n),()=>{window.removeEventListener(`online`,e),window.removeEventListener(`offline`,n)}},[]),e}var to=[{to:`/`,label:`Dashboard`,icon:Za,end:!0},{to:`/hutang`,label:`Hutang`,icon:Xa},{to:`/orang`,label:`Orang`,icon:Ja},{to:`/jaringan`,label:`Jaringan`,icon:Ya},{to:`/settings`,label:`Settings`,icon:Qa}];function no(){let e=eo();return(0,S.jsxs)(`div`,{className:`min-h-screen bg-slate-50 flex`,children:[(0,S.jsx)(de,{}),(0,S.jsxs)(`aside`,{className:`hidden sm:flex sm:flex-col w-56 border-r border-slate-200 bg-white shrink-0`,children:[(0,S.jsx)(`div`,{className:`px-5 py-5 border-b border-slate-100`,children:(0,S.jsxs)(`h1`,{className:`font-bold text-slate-800 leading-tight`,children:[`Personal Debt `,(0,S.jsx)(`br`,{}),` Tracker`]})}),(0,S.jsx)(`nav`,{className:`flex-1 p-3 space-y-1`,children:to.map(e=>(0,S.jsxs)(c,{to:e.to,end:e.end,className:({isActive:e})=>`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 ${e?`bg-indigo-50 text-indigo-700`:`text-slate-600 hover:bg-slate-100`}`,children:[(0,S.jsx)(qa,{icon:e.icon,className:`w-4 h-4`}),e.label]},e.to))})]}),(0,S.jsxs)(`div`,{className:`flex-1 flex flex-col min-w-0`,children:[(0,S.jsxs)(`header`,{className:`sm:hidden sticky top-0 z-30 bg-white border-b border-slate-200 px-4 py-3.5 flex items-center justify-between`,children:[(0,S.jsx)(`h1`,{className:`font-bold text-slate-800`,children:`Personal Debt Tracker`}),!e&&(0,S.jsx)(`span`,{className:`text-[10px] text-slate-400 bg-slate-100 rounded-full px-2 py-0.5`,children:`Offline`})]}),(0,S.jsx)(`main`,{className:`flex-1 pb-20 sm:pb-6`,children:(0,S.jsx)(`div`,{className:`max-w-4xl mx-auto w-full`,children:(0,S.jsx)(a,{})})}),(0,S.jsx)(`nav`,{className:`sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 flex items-stretch`,children:to.map(e=>(0,S.jsxs)(c,{to:e.to,end:e.end,className:({isActive:e})=>`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium ${e?`text-indigo-600`:`text-slate-500`}`,children:[(0,S.jsx)(qa,{icon:e.icon,className:`text-base`}),e.label]},e.to))})]}),(0,S.jsx)(le,{}),(0,S.jsx)(ue,{})]})}var ro=`https://eudrlsejbqripatuhkzi.supabase.co`,io=`sb_publishable__FNp0M20e0a9qCagp5RQZQ__JxGnNKv`,ao=!!io,Y=d(ro,io,{auth:{persistSession:!0,autoRefreshToken:!0}});async function oo(){let{data:e}=await Y.auth.getSession();if(e.session)return;let{error:t}=await Y.auth.signInAnonymously();if(t)throw t}function so(e){return e instanceof Error?e.message:typeof e==`object`&&e&&`message`in e?String(e.message):`Terjadi kesalahan yang tidak diketahui.`}function co(){return crypto.randomUUID()}function lo(){return new Date().toISOString()}var uo=new Set,fo=new Set;function po(e){uo.has(e)||(uo.add(e),fo.forEach(e=>e()))}function mo(e){return fo.add(e),()=>{fo.delete(e)}}function ho(e){return(0,f.useSyncExternalStore)(mo,()=>e.every(e=>uo.has(e)))}var go=[],_o=new Map,vo=new Map,yo=new Set;function bo(e){vo.get(e)?.forEach(e=>e())}async function xo(e){let{data:t,error:n}=await Y.from(e).select(`*`);n?(console.error(`Gagal memuat ${e}:`,n),po(e)):(_o.set(e,t??[]),po(e),bo(e))}function So(e,t){let n=_o.get(e)??go;if(t.eventType===`DELETE`){let r=t.old?.id;if(!r){xo(e);return}_o.set(e,n.filter(e=>e.id!==r))}else{let r=t.new;if(!r?.id){xo(e);return}let i=n.slice(),a=i.findIndex(e=>e.id===r.id);a>=0?i[a]=r:i.push(r),_o.set(e,i)}bo(e)}function Co(e){if(yo.has(e))return;yo.add(e),xo(e);let t=!1;Y.channel(`realtime-${e}-shared`).on(`postgres_changes`,{event:`*`,schema:`public`,table:e},t=>So(e,t)).subscribe((n,r)=>{n===`SUBSCRIBED`&&(t&&xo(e),t=!0),(r||n===`CHANNEL_ERROR`||n===`TIMED_OUT`)&&console.error(`Realtime subscription error: ${e}`,n,r)}),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&xo(e)})}function wo(e){(0,f.useEffect)(()=>{Co(e)},[e]);let t=(0,f.useCallback)(t=>{let n=vo.get(e);return n||(n=new Set,vo.set(e,n)),n.add(t),()=>{n.delete(t)}},[e]),n=(0,f.useCallback)(()=>_o.get(e)??go,[e]);return(0,f.useSyncExternalStore)(t,n)}function To(e=!1){let t=wo(`persons`);return(0,f.useMemo)(()=>(e?t:t.filter(e=>!e.deletedAt)).slice().sort((e,t)=>e.name.localeCompare(t.name)),[t,e])}function Eo(){let e=wo(`debts`);return(0,f.useMemo)(()=>e.slice().sort((e,t)=>new Date(t.transactionDate).getTime()-new Date(e.transactionDate).getTime()),[e])}function Do(){return wo(`payments`)}function Oo(e){let t=wo(`persons`);return(0,f.useMemo)(()=>e?t.find(t=>t.id===e):void 0,[t,e])}function ko(){let e=`light`;try{localStorage.getItem(`theme`)===`dark`&&(e=`dark`)}catch{}return{id:`settings`,myPersonId:null,theme:e}}var Ao=ko(),jo=new Set,Mo=!1,No=0,Po=1500;function Fo(e){return jo.add(e),()=>{jo.delete(e)}}function Io(){return Ao}function Lo(e){Ao=e,jo.forEach(e=>e())}function Ro(e){if(e===`dark`||e===`light`)try{document.documentElement.classList.toggle(`dark`,e===`dark`),localStorage.setItem(`theme`,e)}catch{}}async function zo(e=!1){let{data:t,error:n}=await Y.from(`app_settings`).select(`*`).eq(`id`,`settings`).maybeSingle();if(n){console.error(`Gagal memuat settings:`,n),po(`settings`);return}if(po(`settings`),!t||e&&Date.now()-No<Po)return;let r=t;Lo(r),Ro(r.theme)}function Bo(){if(Mo)return;Mo=!0,zo(),Y.channel(`realtime-app_settings-shared`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`app_settings`},()=>{zo(!0)}).subscribe((e,t)=>{(t||e===`CHANNEL_ERROR`||e===`TIMED_OUT`)&&console.error(`Settings subscription error:`,e,t)});let e=()=>{document.visibilityState===`visible`&&zo(!0)};document.addEventListener(`visibilitychange`,e),window.addEventListener(`focus`,e)}function Vo(e){No=Date.now(),Lo({...Ao,...e})}function Ho(){(0,f.useEffect)(()=>{Bo()},[]);let e=(0,f.useSyncExternalStore)(Fo,Io);return(0,f.useMemo)(()=>({...e,updateSettingsLocal:Vo}),[e])}function Uo(){let e=Ho();(0,f.useEffect)(()=>{let t=e.theme===`dark`;document.documentElement.classList.toggle(`dark`,t);try{localStorage.setItem(`theme`,t?`dark`:`light`)}catch{}},[e.theme])}var Wo=new WeakMap;function Go(e){let t=Wo.get(e);if(!t){t=new Map;for(let n of e)t.set(n.debtId,(t.get(n.debtId)??0)+n.amount);Wo.set(e,t)}return t}function Ko(e,t){return Go(t).get(e)??0}function X(e,t){if(e.status===`CANCELLED`)return 0;let n=Ko(e.id,t);return Math.max(0,e.amount-n)}function qo(e,t){if(e.status===`CANCELLED`)return`CANCELLED`;let n=Ko(e.id,t);return n<=0?`ACTIVE`:n>=e.amount?`PAID`:`PARTIAL`}function Jo(e,t,n,r){let i=0,a=0;for(let o of n)o.status!==`CANCELLED`&&(o.debtorId===e&&o.creditorId===t?i+=X(o,r):o.debtorId===t&&o.creditorId===e&&(a+=X(o,r)));return{iOwe:i,owedToMe:a}}function Yo(e,t,n){let r=new Map,i=e=>{let t=r.get(e);return t||(t={iOwe:0,owedToMe:0},r.set(e,t)),t};for(let r of t)r.status!==`CANCELLED`&&(r.debtorId===e&&r.creditorId!==e?i(r.creditorId).iOwe+=X(r,n):r.creditorId===e&&r.debtorId!==e&&(i(r.debtorId).owedToMe+=X(r,n)));let a=new Map;for(let[e,{iOwe:t,owedToMe:n}]of r){let r=t-n;r===0?a.set(e,{amount:0,direction:`SETTLED`}):r>0?a.set(e,{amount:r,direction:`I_OWE`}):a.set(e,{amount:-r,direction:`OWED_TO_ME`})}return a}function Xo(e,t){let n=new Map;for(let r of e){if(r.status===`CANCELLED`)continue;let e=X(r,t);if(e<=0)continue;let[i,a]=[r.debtorId,r.creditorId].sort(),o=`${i}|${a}`,s=n.get(o);s||(s={a:i,b:a,aToB:0,bToA:0},n.set(o,s)),r.debtorId===i?s.aToB+=e:s.bToA+=e}return n}function Zo(e,t){let n=[];for(let{a:r,b:i,aToB:a,bToA:o}of Xo(e,t).values()){if(a===0||o===0)continue;let e=a-o;e===0?n.push({fromId:r,toId:i,amount:0,settled:!0}):e>0?n.push({fromId:r,toId:i,amount:e,settled:!1}):n.push({fromId:i,toId:r,amount:-e,settled:!1})}return n}function Qo(e,t,n,r){let i=new Set(t);i.delete(e);let a=new Map,o=e=>{let t=a.get(e);return t||(t={iOwe:0,owedToMe:0},a.set(e,t)),t};for(let t of n)t.status!==`CANCELLED`&&(t.debtorId===e&&i.has(t.creditorId)?o(t.creditorId).iOwe+=X(t,r):t.creditorId===e&&i.has(t.debtorId)&&(o(t.debtorId).owedToMe+=X(t,r)));let s=0,c=0;for(let{iOwe:e,owedToMe:t}of a.values()){let n=e-t;n>0?s+=n:n<0&&(c+=-n)}return{totalDebt:s,totalReceivable:c}}function $o(e,t){let n=[];for(let{a:r,b:i,aToB:a,bToA:o}of Xo(e,t).values()){let e=a-o;e!==0&&(e>0?n.push({fromId:r,toId:i,amount:e}):n.push({fromId:i,toId:r,amount:-e}))}return n}function es(e){let t=null,n=1/0;for(let r of e){if(!r.dueDate||r.status!==`ACTIVE`&&r.status!==`PARTIAL`)continue;let e=new Date(r.dueDate).getTime();e<n&&(n=e,t=r)}return t}function ts(e,t){return t&&e.groupId?`g:${e.groupId}|${e.creditorId}`:`s:${e.id}`}function ns(e,t){return new Set(e.map(e=>ts(e,t))).size}function rs(e,t,n=!0){let r=[],i=new Map;for(let t of e){let e=ts(t,n),a=i.get(e);a||(a=[],i.set(e,a),r.push(e)),a.push(t)}return r.map(e=>{let n=i.get(e),r=n[0],a=n.length>1,o=n.reduce((e,t)=>e+t.amount,0),s=n.reduce((e,n)=>e+X(n,t),0),c=n.filter(e=>e.status===`PAID`||X(e,t)<=0).length,l;l=a?s<=0?`PAID`:s<o?`PARTIAL`:`ACTIVE`:r.status;let u=n.filter(e=>e.status!==`PAID`&&e.dueDate).map(e=>e.dueDate).sort((e,t)=>new Date(e).getTime()-new Date(t).getTime()),d=a?u[0]??null:r.dueDate??null;return{key:e,linkId:r.id,isGroup:a,debts:n,creditorId:r.creditorId,amount:o,remaining:s,paidCount:c,status:l,transactionDate:r.transactionDate,createdAt:r.createdAt,description:r.description,dueDate:d}})}function is(e,t,n=2){let r=e.debts.map(e=>t(e.debtorId));return`${r.slice(0,n).join(`, `)}${r.length>n?` +${r.length-n}`:``} → ${t(e.creditorId)}`}async function as(e){let{data:t,error:n}=await Y.from(`debts`).select(`*`).eq(`id`,e).maybeSingle();if(n)throw n;return t??void 0}async function os(e){let{data:t,error:n}=await Y.from(`payments`).select(`*`).eq(`debtId`,e);if(n)throw n;return(t??[]).sort((e,t)=>new Date(t.paymentDate).getTime()-new Date(e.paymentDate).getTime())}async function ss(e){let t=lo(),n=e.items.length>1?co():null,r=e.items.map(r=>({id:co(),debtorId:r.debtorId,creditorId:e.creditorId,amount:r.amount,description:e.description?.trim()||void 0,transactionDate:e.transactionDate,dueDate:e.dueDate||null,status:`ACTIVE`,groupId:n,createdAt:t,updatedAt:t})),{error:i}=await Y.from(`debts`).insert(r);if(i)throw i;return r}async function cs(e,t){let[n,r]=await Promise.all([as(e),os(e)]);if(!n)return;let i={...n,...t,description:t.description?.trim()||void 0,dueDate:t.dueDate||null,updatedAt:lo()};i.status=qo(i,r);let{error:a}=await Y.from(`debts`).update(i).eq(`id`,e);if(a)throw a}async function ls(e){let{error:t}=await Y.from(`debts`).update({status:`CANCELLED`,updatedAt:lo()}).eq(`id`,e);if(t)throw t}async function us(e){let{error:t}=await Y.from(`debts`).delete().eq(`id`,e);if(t)throw t}async function ds(e){let t={id:co(),debtId:e.debtId,amount:e.amount,paymentDate:e.paymentDate,notes:e.notes?.trim()||void 0,createdAt:lo()},{data:n,error:r}=await Y.rpc(`add_payment_and_update_debt`,{payment_id:t.id,payment_debt_id:t.debtId,payment_amount:t.amount,payment_date:t.paymentDate,payment_notes:t.notes??null,payment_created_at:t.createdAt});if(r)throw r;return n??t}async function fs(e,t){let{error:n}=await Y.from(`debts`).update({status:`CANCELLED`,updatedAt:lo()}).eq(`groupId`,e).eq(`creditorId`,t).neq(`status`,`PAID`);if(n)throw n}async function ps(e,t){let{error:n}=await Y.from(`debts`).delete().eq(`groupId`,e).eq(`creditorId`,t);if(n)throw n}async function ms(e,t){let{error:n}=await Y.rpc(`settle_all_between`,{person_a:e,person_b:t});if(n)throw n}async function hs(){let{error:e}=await Y.from(`debts`).delete().neq(`id`,``);if(e)throw e}function Z(e){return`Rp`+Math.round(e).toLocaleString(`id-ID`)}function gs(e){let t=e.replace(/[^\d]/g,``);return t?parseInt(t,10):0}var _s=[`Januari`,`Februari`,`Maret`,`April`,`Mei`,`Juni`,`Juli`,`Agustus`,`September`,`Oktober`,`November`,`Desember`],vs=[`Jan`,`Feb`,`Mar`,`Apr`,`Mei`,`Jun`,`Jul`,`Agu`,`Sep`,`Okt`,`Nov`,`Des`];function ys(e,t=!1){if(!e)return`-`;let n=new Date(e);if(isNaN(n.getTime()))return`-`;let r=new Intl.DateTimeFormat(`en-CA`,{year:`numeric`,month:`2-digit`,day:`2-digit`,timeZone:`Asia/Jakarta`}).formatToParts(n),i=r.find(e=>e.type===`year`)?.value,a=parseInt(r.find(e=>e.type===`month`)?.value||`1`,10)-1;return`${parseInt(r.find(e=>e.type===`day`)?.value||`1`,10)} ${(t?vs:_s)[a]} ${i}`}function bs(e){if(!e)return`-`;let t=new Date(e);return isNaN(t.getTime())?`-`:`${new Intl.DateTimeFormat(`id-ID`,{hour:`2-digit`,minute:`2-digit`,hour12:!1,timeZone:`Asia/Jakarta`}).format(t)} WIB`}function xs(e){if(!e)return``;let t=new Date(e);if(isNaN(t.getTime()))return``;let n=new Intl.DateTimeFormat(`en-CA`,{year:`numeric`,month:`2-digit`,day:`2-digit`,timeZone:`Asia/Jakarta`}).formatToParts(t);return`${n.find(e=>e.type===`year`)?.value}-${n.find(e=>e.type===`month`)?.value}-${n.find(e=>e.type===`day`)?.value}`}function Ss(e){return e?new Date(e+`T00:00:00Z`).toISOString():new Date().toISOString()}function Cs(e){if(!e)return null;let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e),n=t?new Date(Number(t[1]),Number(t[2])-1,Number(t[3])):new Date(e);if(isNaN(n.getTime()))return null;n.setHours(0,0,0,0);let r=new Date;r.setHours(0,0,0,0);let i=Math.round((n.getTime()-r.getTime())/864e5);return i<0?{text:`Terlambat ${-i} hari`,color:`red`}:i===0?{text:`Jatuh tempo hari ini`,color:`orange`}:i<=3?{text:`${i} hari lagi`,color:`orange`}:{text:`${i} hari lagi`,color:`slate`}}var ws=[`persons`,`debts`,`payments`,`settings`];function Ts(e=ws,t=0){let n=ho(e),[r,i]=(0,f.useState)(t<=0);return(0,f.useEffect)(()=>{if(t<=0)return;let e=setTimeout(()=>i(!0),t);return()=>clearTimeout(e)},[t]),!(n&&r)}var Es=`bg-slate-200 animate-pulse`;function Q({className:e=``}){return(0,S.jsx)(`div`,{className:`${Es} ${e}`})}function Ds({withButton:e=!0}){return(0,S.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,S.jsx)(Q,{className:`h-7 w-28 rounded`}),e&&(0,S.jsx)(Q,{className:`h-9 w-32 rounded-lg`})]})}function Os({count:e=5,h:t=`h-20`}){return(0,S.jsx)(`div`,{className:`space-y-2`,children:Array.from({length:e}).map((e,n)=>(0,S.jsx)(Q,{className:`${t} rounded-xl`},n))})}var $=`p-4 sm:p-6 space-y-4`;function ks(){return(0,S.jsxs)(`div`,{className:$,children:[(0,S.jsx)(Q,{className:`h-7 w-32 rounded`}),(0,S.jsx)(`div`,{className:`grid grid-cols-2 gap-3`,children:[1,2,3,4].map(e=>(0,S.jsx)(Q,{className:`h-24 rounded-xl`},e))}),(0,S.jsx)(Q,{className:`h-6 w-48 rounded mt-2`}),(0,S.jsx)(Os,{count:3,h:`h-16`})]})}function As(){return(0,S.jsxs)(`div`,{className:$,children:[(0,S.jsx)(Ds,{}),(0,S.jsx)(Q,{className:`h-10 rounded-lg`}),(0,S.jsx)(Q,{className:`h-10 rounded-lg`}),(0,S.jsx)(`div`,{className:`flex gap-2 overflow-hidden`,children:[1,2,3,4].map(e=>(0,S.jsx)(Q,{className:`h-8 w-24 rounded-full shrink-0`},e))}),(0,S.jsx)(Os,{count:5})]})}function js(){return(0,S.jsxs)(`div`,{className:$,children:[(0,S.jsx)(Ds,{}),(0,S.jsx)(Q,{className:`h-10 rounded-lg`}),(0,S.jsx)(Os,{count:5,h:`h-16`})]})}function Ms(){return(0,S.jsxs)(`div`,{className:$,children:[(0,S.jsxs)(`div`,{className:`space-y-2`,children:[(0,S.jsx)(Q,{className:`h-7 w-40 rounded`}),(0,S.jsx)(Q,{className:`h-4 w-56 rounded`})]}),(0,S.jsx)(Q,{className:`h-28 rounded-xl`}),(0,S.jsx)(Q,{className:`h-5 w-40 rounded`}),(0,S.jsx)(Os,{count:3,h:`h-16`})]})}function Ns(){return(0,S.jsxs)(`div`,{className:$,children:[(0,S.jsx)(Q,{className:`h-96 rounded-2xl`}),(0,S.jsx)(Q,{className:`h-5 w-44 rounded`}),(0,S.jsx)(Os,{count:2,h:`h-14`})]})}function Ps(){return(0,S.jsxs)(`div`,{className:$,children:[(0,S.jsx)(Q,{className:`h-7 w-28 rounded`}),(0,S.jsx)(Q,{className:`h-10 rounded`}),(0,S.jsx)(Q,{className:`h-80 rounded-2xl`}),(0,S.jsx)(Os,{count:3,h:`h-11`})]})}function Fs(){return(0,S.jsxs)(`div`,{className:$,children:[(0,S.jsx)(Q,{className:`h-7 w-28 rounded`}),(0,S.jsx)(Q,{className:`h-32 rounded-xl`}),(0,S.jsx)(Q,{className:`h-20 rounded-xl`}),(0,S.jsx)(Q,{className:`h-64 rounded-xl`})]})}function Is(){let e=Eo(),t=Do(),n=To(),r=Ho().myPersonId,i=Ts([`persons`,`debts`,`payments`,`settings`]),a=(0,f.useMemo)(()=>n.map(e=>e.id),[n]),{totalDebt:s,totalReceivable:c}=(0,f.useMemo)(()=>r?Qo(r,a,e,t):{totalDebt:0,totalReceivable:0},[r,a,e,t]),l=(0,f.useMemo)(()=>ns(e.filter(e=>e.status===`ACTIVE`||e.status===`PARTIAL`),!0),[e]),u=(0,f.useMemo)(()=>es(e),[e]),{totalAmount:d,totalRemaining:p}=(0,f.useMemo)(()=>{let n=e.filter(e=>e.status!==`CANCELLED`);return{totalAmount:n.reduce((e,t)=>e+t.amount,0),totalRemaining:n.reduce((e,n)=>e+X(n,t),0)}},[e,t]),m=d>0?Math.min(100,Math.round((d-p)/d*100)):0,h=(0,f.useMemo)(()=>{let e=new Map(n.map(e=>[e.id,e.name]));return t=>e.get(t)??`—`},[n]),g=(0,f.useMemo)(()=>{let n=e.filter(e=>(e.status===`ACTIVE`||e.status===`PARTIAL`)&&e.dueDate),r=[];for(let e of rs(n,t,!0)){let t=Cs(e.dueDate);t&&t.color!==`slate`&&r.push({entry:e,info:t})}return r.sort((e,t)=>new Date(e.entry.dueDate??0).getTime()-new Date(t.entry.dueDate??0).getTime()).slice(0,4)},[e,t]),_=e=>r&&e===r?`Saya`:h(e),y=(0,f.useMemo)(()=>$o(e,t).map(e=>({fromId:e.fromId,toId:e.toId,from:r&&e.fromId===r?`Saya`:h(e.fromId),to:r&&e.toId===r?`Saya`:h(e.toId),amount:e.amount})).sort((e,t)=>t.amount-e.amount).slice(0,5),[e,t,h,r]);async function b(e,t,n,r,i){if(await te({title:`Tandai Lunas?`,message:`Semua hutang antara ${n} dan ${r} (net ${Z(i)}) akan langsung ditandai lunas.`,confirmLabel:`Lunas`}))try{await ms(e,t),v(`✓ Hutang berhasil ditandai lunas`)}catch(e){console.error(`Gagal menandai lunas:`,e),v(`✗ Gagal menandai lunas, coba lagi`)}}if(i)return(0,S.jsx)(ks,{});if(n.length===0)return(0,S.jsx)(`div`,{className:`p-4 sm:p-6`,children:(0,S.jsx)(ce,{title:`Belum ada transaksi`,description:`Mulai catat hutang atau piutang pertama kamu.`,action:(0,S.jsx)(o,{to:`/orang`,children:(0,S.jsx)(w,{children:`+ Tambah Orang`})})})});let x=c-s;return(0,S.jsxs)(`div`,{className:`p-4 sm:p-6 space-y-4`,children:[(0,S.jsx)(`h2`,{className:`text-lg font-semibold text-slate-800`,children:`Dashboard`}),!r&&(0,S.jsx)(C,{className:`p-4 bg-indigo-50 border-indigo-100`,children:(0,S.jsxs)(`p`,{className:`text-sm text-indigo-800`,children:[`Tentukan siapa "Saya" di halaman`,` `,(0,S.jsx)(o,{to:`/settings`,className:`underline font-medium`,children:`Settings`}),` `,`agar ringkasan hutang/piutang lebih akurat.`]})}),r&&(0,S.jsxs)(C,{className:`p-4`,children:[(0,S.jsx)(`p`,{className:`text-xs text-slate-500 mb-1`,children:`Posisi Bersih (Piutang − Hutang)`}),(0,S.jsxs)(`p`,{className:`text-2xl font-bold ${x>0?`text-emerald-600`:x<0?`text-red-600`:`text-slate-800`}`,children:[x>0?`+`:x<0?`−`:``,Z(Math.abs(x))]})]}),(0,S.jsxs)(`div`,{className:`grid grid-cols-2 gap-3`,children:[(0,S.jsxs)(C,{className:`p-4`,children:[(0,S.jsx)(`p`,{className:`text-xs text-slate-500 mb-1`,children:`Total Hutang`}),(0,S.jsx)(`p`,{className:`text-xl font-bold text-red-600`,children:Z(s)})]}),(0,S.jsxs)(C,{className:`p-4`,children:[(0,S.jsx)(`p`,{className:`text-xs text-slate-500 mb-1`,children:`Total Piutang`}),(0,S.jsx)(`p`,{className:`text-xl font-bold text-emerald-600`,children:Z(c)})]}),(0,S.jsxs)(C,{className:`p-4`,children:[(0,S.jsx)(`p`,{className:`text-xs text-slate-500 mb-1`,children:`Transaksi Aktif`}),(0,S.jsx)(`p`,{className:`text-xl font-bold text-slate-800`,children:l})]}),(0,S.jsxs)(C,{className:`p-4`,children:[(0,S.jsx)(`p`,{className:`text-xs text-slate-500 mb-1`,children:`Jatuh Tempo Terdekat`}),(0,S.jsx)(`p`,{className:`text-base font-bold text-slate-800`,children:u?ys(u.dueDate,!0):`-`})]})]}),d>0&&(0,S.jsxs)(C,{className:`p-4`,children:[(0,S.jsxs)(`div`,{className:`flex justify-between text-xs text-slate-500 mb-1.5`,children:[(0,S.jsx)(`span`,{children:`Progres pelunasan`}),(0,S.jsxs)(`span`,{children:[m,`% · sisa `,Z(p)]})]}),(0,S.jsx)(`div`,{className:`h-2 rounded-full bg-slate-100 overflow-hidden`,children:(0,S.jsx)(`div`,{className:`h-full rounded-full bg-emerald-500 transition-all duration-500`,style:{width:`${m}%`}})})]}),g.length>0&&(0,S.jsxs)(`div`,{children:[(0,S.jsxs)(`div`,{className:`flex items-center justify-between mb-2`,children:[(0,S.jsx)(`h3`,{className:`font-semibold text-slate-800 text-sm`,children:`Perlu Perhatian`}),(0,S.jsx)(o,{to:`/hutang`,className:`text-xs text-indigo-600 font-medium`,children:`Lihat semua`})]}),(0,S.jsx)(`div`,{className:`space-y-2`,children:g.map(({entry:e,info:t})=>(0,S.jsx)(o,{to:`/hutang/${e.linkId}`,className:`block`,children:(0,S.jsxs)(C,{className:`p-3.5 hover:border-indigo-200 transition`,children:[(0,S.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,S.jsx)(`p`,{className:`text-sm font-medium text-slate-800 truncate`,children:is(e,_)}),(0,S.jsx)(se,{color:t.color,children:t.text})]}),(0,S.jsxs)(`div`,{className:`flex items-center justify-between mt-1.5`,children:[(0,S.jsxs)(`p`,{className:`text-xs text-slate-500`,children:[e.isGroup?`${e.debts.length} orang · `:``,`jatuh tempo `,ys(e.dueDate,!0)]}),(0,S.jsx)(`p`,{className:`text-sm font-semibold text-slate-800`,children:Z(e.remaining)})]})]})},e.key))})]}),(0,S.jsxs)(`div`,{children:[(0,S.jsxs)(`div`,{className:`flex items-center justify-between mb-2`,children:[(0,S.jsx)(`h3`,{className:`font-semibold text-slate-800 text-sm`,children:`Ringkasan Hutang (Net)`}),(0,S.jsx)(o,{to:`/hutang`,className:`text-xs text-indigo-600 font-medium`,children:`Lihat semua`})]}),y.length===0?(0,S.jsx)(C,{className:`p-4`,children:(0,S.jsx)(ce,{title:`Belum ada transaksi`,description:`Mulai catat hutang atau piutang pertama kamu.`,action:(0,S.jsx)(o,{to:`/hutang`,children:(0,S.jsx)(w,{children:`+ Tambah Hutang`})})})}):(0,S.jsx)(`div`,{className:`space-y-2`,children:y.map((e,t)=>(0,S.jsx)(C,{className:`p-3.5`,children:(0,S.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,S.jsxs)(o,{to:`/hutang`,className:`min-w-0 flex-1`,children:[(0,S.jsxs)(`p`,{className:`text-sm font-medium text-slate-800 truncate`,children:[e.from,` → `,e.to]}),(0,S.jsx)(`p`,{className:`text-sm font-semibold mt-0.5 ${r&&e.fromId===r?`text-red-600`:r&&e.toId===r?`text-emerald-600`:`text-slate-800`}`,children:Z(e.amount)})]}),(0,S.jsx)(w,{variant:`secondary`,className:`!px-3 !py-1.5 !text-xs shrink-0`,onClick:()=>b(e.fromId,e.toId,e.from,e.to,e.amount),children:`✓ Lunas`})]})},t))})]})]})}var Ls=`modulepreload`,Rs=function(e,t){return new URL(e,t).href},zs={},Bs=function(e){return e.pathname.endsWith(`.css`)},Vs=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Hs=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Rs(t,n);let r=s(t),i=Bs(r);return Vs(zs,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Ls,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Us=(0,f.lazy)(()=>Hs(()=>import(`./Debts-C-0piiK8.js`).then(e=>({default:e.Debts})),__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url)),Ws=(0,f.lazy)(()=>Hs(()=>import(`./DebtDetail-D7R-bYu8.js`).then(e=>({default:e.DebtDetail})),__vite__mapDeps([8,1,2,3,4,6,5,7]),import.meta.url)),Gs=(0,f.lazy)(()=>Hs(()=>import(`./Persons-CBVA6rUa.js`).then(e=>({default:e.Persons})),__vite__mapDeps([9,1,2,3,6]),import.meta.url)),Ks=(0,f.lazy)(()=>Hs(()=>import(`./PersonDetail-CKVepD--.js`).then(e=>({default:e.PersonDetail})),__vite__mapDeps([10,1,2,3,4]),import.meta.url)),qs=(0,f.lazy)(()=>Hs(()=>import(`./Network-OaTbXjSL.js`).then(e=>({default:e.Network})),__vite__mapDeps([11,1,2]),import.meta.url)),Js=(0,f.lazy)(()=>Hs(()=>import(`./Settings-HhRgRS68.js`).then(e=>({default:e.Settings})),__vite__mapDeps([12,1,2,7]),import.meta.url));function Ys(e){return(0,S.jsx)(f.Suspense,{fallback:(0,S.jsx)(`div`,{className:`p-4 sm:p-6`}),children:e})}function Xs(){return(0,S.jsx)(`div`,{className:`min-h-screen flex items-center justify-center bg-slate-50 p-6`,children:(0,S.jsxs)(`div`,{className:`max-w-sm text-center space-y-3`,children:[(0,S.jsx)(`div`,{className:`text-3xl`,children:`⚙️`}),(0,S.jsx)(`h1`,{className:`font-semibold text-slate-800`,children:`Config Supabase belum diisi`}),(0,S.jsxs)(`p`,{className:`text-sm text-slate-500`,children:[`Buat file `,(0,S.jsx)(`code`,{className:`bg-slate-100 px-1.5 py-0.5 rounded`,children:`.env`}),` (salin dari`,` `,(0,S.jsx)(`code`,{className:`bg-slate-100 px-1.5 py-0.5 rounded`,children:`.env.example`}),`) lalu isi dengan config Supabase kamu. Lihat README bagian "Setup Supabase" untuk langkah lengkapnya.`]})]})})}function Zs(){return Uo(),ao?(0,S.jsx)(u,{children:(0,S.jsx)(s,{children:(0,S.jsxs)(i,{element:(0,S.jsx)(no,{}),children:[(0,S.jsx)(i,{path:`/`,element:(0,S.jsx)(Is,{})}),(0,S.jsx)(i,{path:`/hutang`,element:Ys((0,S.jsx)(Us,{}))}),(0,S.jsx)(i,{path:`/hutang/:id`,element:Ys((0,S.jsx)(Ws,{}))}),(0,S.jsx)(i,{path:`/orang`,element:Ys((0,S.jsx)(Gs,{}))}),(0,S.jsx)(i,{path:`/orang/:id`,element:Ys((0,S.jsx)(Ks,{}))}),(0,S.jsx)(i,{path:`/jaringan`,element:Ys((0,S.jsx)(qs,{}))}),(0,S.jsx)(i,{path:`/settings`,element:Ys((0,S.jsx)(Js,{}))})]})})}):(0,S.jsx)(Xs,{})}var Qs=(0,p.createRoot)(document.getElementById(`root`));oo().then(()=>{Qs.render((0,S.jsx)(f.StrictMode,{children:(0,S.jsx)(Zs,{})}))}).catch(e=>{console.error(`Gagal login anonim:`,e);let t=e instanceof Error?e.message:`Gagal login ke Supabase.`;Qs.render((0,S.jsx)(`div`,{className:`min-h-screen flex items-center justify-center bg-slate-50 p-6`,children:(0,S.jsxs)(`div`,{className:`max-w-lg space-y-3 rounded-xl bg-white p-6 shadow-sm`,children:[(0,S.jsx)(`h1`,{className:`font-semibold text-slate-800`,children:`Supabase belum siap`}),(0,S.jsx)(`p`,{className:`text-sm text-slate-600`,children:`Aktifkan Anonymous Sign-In di Supabase Authentication, lalu muat ulang halaman.`}),(0,S.jsx)(`p`,{className:`break-words rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700`,children:t})]})}))});export{X as A,Y as B,rs as C,$o as D,Yo as E,To as F,C as G,qa as H,Ho as I,ie as J,ce as K,co as L,Eo as M,Do as N,Zo as O,Oo as P,v as Q,so as R,cs as S,is as T,se as U,$a as V,w as W,oe as X,T as Y,te as Z,fs as _,js as a,us as b,Cs as c,bs as d,Ss as f,ls as g,ds as h,Ms as i,Ko as j,Jo as k,Z as l,xs as m,As as n,Fs as o,gs as p,ae as q,Ps as r,Ts as s,Ns as t,ys as u,ss as v,ns as w,ps as x,hs as y,lo as z};