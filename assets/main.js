/* Shared layout, theme, motion and chart helpers for every page. */

/* SHOW_CV: set to true to show the "CV" buttons. cv.pdf stays in the repository either way. */
const SHOW_CV = false;

const PROFILE = {
  name: "Mst. Sazia Tahosin",
  email: "saziatahsin457@gmail.com",
  scholar: "https://scholar.google.com/citations?user=8areZzsAAAAJ&hl=en",
  orcid: "https://orcid.org/0009-0006-2027-7148",
  researchgate: "https://www.researchgate.net/profile/Mst-Sazia-Tahosin",
  linkedin: "https://www.linkedin.com/in/saziatahosin/",
  github: "https://github.com/saziatahosin"
};

/* Phosphor (interface) and Simple Icons (profile logos), via Iconify. All use currentColor. */
const ICON_SVG = {
 "scan": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M224 40v40a8 8 0 0 1-16 0V48h-32a8 8 0 0 1 0-16h40a8 8 0 0 1 8 8M80 208H48v-32a8 8 0 0 0-16 0v40a8 8 0 0 0 8 8h40a8 8 0 0 0 0-16m136-40a8 8 0 0 0-8 8v32h-32a8 8 0 0 0 0 16h40a8 8 0 0 0 8-8v-40a8 8 0 0 0-8-8M40 88a8 8 0 0 0 8-8V48h32a8 8 0 0 0 0-16H40a8 8 0 0 0-8 8v40a8 8 0 0 0 8 8m40-16h96a8 8 0 0 1 8 8v96a8 8 0 0 1-8 8H80a8 8 0 0 1-8-8V80a8 8 0 0 1 8-8m8 96h80V88H88Z\"/></svg>",
 "eye": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M247.31 124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57 61.26 162.88 48 128 48S61.43 61.26 36.34 86.35C17.51 105.18 9 124 8.69 124.76a8 8 0 0 0 0 6.5c.35.79 8.82 19.57 27.65 38.4C61.43 194.74 93.12 208 128 208s66.57-13.26 91.66-38.34c18.83-18.83 27.3-37.61 27.65-38.4a8 8 0 0 0 0-6.5M128 192c-30.78 0-57.67-11.19-79.93-33.25A133.5 133.5 0 0 1 25 128a133.3 133.3 0 0 1 23.07-30.75C70.33 75.19 97.22 64 128 64s57.67 11.19 79.93 33.25A133.5 133.5 0 0 1 231.05 128c-7.21 13.46-38.62 64-103.05 64m0-112a48 48 0 1 0 48 48a48.05 48.05 0 0 0-48-48m0 80a32 32 0 1 1 32-32a32 32 0 0 1-32 32\"/></svg>",
 "lock": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M128 112a28 28 0 0 0-8 54.83V184a8 8 0 0 0 16 0v-17.17a28 28 0 0 0-8-54.83m0 40a12 12 0 1 1 12-12a12 12 0 0 1-12 12m80-72h-32V56a48 48 0 0 0-96 0v24H48a16 16 0 0 0-16 16v112a16 16 0 0 0 16 16h160a16 16 0 0 0 16-16V96a16 16 0 0 0-16-16M96 56a32 32 0 0 1 64 0v24H96Zm112 152H48V96h160z\"/></svg>",
 "baby": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M92 140a12 12 0 1 1 12-12a12 12 0 0 1-12 12m72-24a12 12 0 1 0 12 12a12 12 0 0 0-12-12m-12.27 45.23a45 45 0 0 1-47.46 0a8 8 0 0 0-8.54 13.54a61 61 0 0 0 64.54 0a8 8 0 0 0-8.54-13.54M232 128A104 104 0 1 1 128 24a104.11 104.11 0 0 1 104 104m-16 0a88.11 88.11 0 0 0-84.09-87.91C120.32 56.38 120 71.88 120 72a8 8 0 0 0 16 0a8 8 0 0 1 16 0a24 24 0 0 1-48 0c0-.73.13-14.3 8.46-30.63A88 88 0 1 0 216 128\"/></svg>",
 "heartbeat": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M72 144H32a8 8 0 0 1 0-16h35.72l13.62-20.44a8 8 0 0 1 13.32 0l25.34 38l9.34-14A8 8 0 0 1 136 128h24a8 8 0 0 1 0 16h-19.72l-13.62 20.44a8 8 0 0 1-13.32 0L88 126.42l-9.34 14A8 8 0 0 1 72 144M178 40c-20.65 0-38.73 8.88-50 23.89C116.73 48.88 98.65 40 78 40a62.07 62.07 0 0 0-62 62v2.25a8 8 0 1 0 16-.5V102a46.06 46.06 0 0 1 46-46c19.45 0 35.78 10.36 42.6 27a8 8 0 0 0 14.8 0c6.82-16.67 23.15-27 42.6-27a46.06 46.06 0 0 1 46 46c0 53.61-77.76 102.15-96 112.8c-10.83-6.31-42.63-26-66.68-52.21a8 8 0 1 0-11.8 10.82c31.17 34 72.93 56.68 74.69 57.63a8 8 0 0 0 7.58 0C136.21 228.66 240 172 240 102a62.07 62.07 0 0 0-62-62\"/></svg>",
 "translate": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"m247.15 212.42l-56-112a8 8 0 0 0-14.31 0l-21.71 43.43A88 88 0 0 1 108 126.93A103.65 103.65 0 0 0 135.69 64H160a8 8 0 0 0 0-16h-56V32a8 8 0 0 0-16 0v16H32a8 8 0 0 0 0 16h87.63A87.76 87.76 0 0 1 96 116.35a87.7 87.7 0 0 1-19-31a8 8 0 1 0-15.08 5.34A103.6 103.6 0 0 0 84 127a87.55 87.55 0 0 1-52 17a8 8 0 0 0 0 16a103.46 103.46 0 0 0 64-22.08a104.2 104.2 0 0 0 51.44 21.31l-26.6 53.19a8 8 0 0 0 14.31 7.16L148.94 192h70.11l13.79 27.58A8 8 0 0 0 240 224a8 8 0 0 0 7.15-11.58M156.94 176L184 121.89L211.05 176Z\"/></svg>",
 "globe": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m0 16a87.5 87.5 0 0 1 48 14.28V74l-22.17 25.74l-31.47 4.26l-.31-.22l-19.67-12.86a16 16 0 0 0-22.51 4.18l-20.94 31.3a16 16 0 0 0-2.7 8.81L56 171.44l-3.27 2.15A88 88 0 0 1 128 40M62.29 186.47l2.52-1.65A16 16 0 0 0 72 171.53l.21-36.23L93.17 104a4 4 0 0 0 .32.22l19.67 12.87a15.94 15.94 0 0 0 11.35 2.77l31.49-4.27a16 16 0 0 0 10-5.41l22.17-25.76A16 16 0 0 0 192 74v-6.33A87.87 87.87 0 0 1 211.77 155l-16.14-14.76a16 16 0 0 0-16.93-3l-30.46 12.65a16.08 16.08 0 0 0-9.68 12.45l-2.39 16.19a16 16 0 0 0 11.77 17.81L169.4 202l2.36 2.37a87.88 87.88 0 0 1-109.47-17.9M185 195l-4.3-4.31a16 16 0 0 0-7.26-4.18L152 180.85l2.39-16.19L184.84 152L205 170.48A88.4 88.4 0 0 1 185 195\"/></svg>",
 "mail": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M224 48H32a8 8 0 0 0-8 8v136a16 16 0 0 0 16 16h176a16 16 0 0 0 16-16V56a8 8 0 0 0-8-8m-20.57 16L128 133.15L52.57 64ZM216 192H40V74.19l82.59 75.71a8 8 0 0 0 10.82 0L216 74.19z\"/></svg>",
 "arrowUR": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M200 64v104a8 8 0 0 1-16 0V83.31L69.66 197.66a8 8 0 0 1-11.32-11.32L172.69 72H88a8 8 0 0 1 0-16h104a8 8 0 0 1 8 8\"/></svg>",
 "arrowR": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"m221.66 133.66l-72 72a8 8 0 0 1-11.32-11.32L196.69 136H40a8 8 0 0 1 0-16h156.69l-58.35-58.34a8 8 0 0 1 11.32-11.32l72 72a8 8 0 0 1 0 11.32\"/></svg>",
 "menu": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M224 128a8 8 0 0 1-8 8H40a8 8 0 0 1 0-16h176a8 8 0 0 1 8 8M40 72h176a8 8 0 0 0 0-16H40a8 8 0 0 0 0 16m176 112H40a8 8 0 0 0 0 16h176a8 8 0 0 0 0-16\"/></svg>",
 "close": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M205.66 194.34a8 8 0 0 1-11.32 11.32L128 139.31l-66.34 66.35a8 8 0 0 1-11.32-11.32L116.69 128L50.34 61.66a8 8 0 0 1 11.32-11.32L128 116.69l66.34-66.35a8 8 0 0 1 11.32 11.32L139.31 128Z\"/></svg>",
 "doc": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"m213.66 82.34l-56-56A8 8 0 0 0 152 24H56a16 16 0 0 0-16 16v176a16 16 0 0 0 16 16h144a16 16 0 0 0 16-16V88a8 8 0 0 0-2.34-5.66M160 51.31L188.69 80H160ZM200 216H56V40h88v48a8 8 0 0 0 8 8h48zm-42.34-61.66a8 8 0 0 1 0 11.32l-24 24a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L120 164.69V120a8 8 0 0 1 16 0v44.69l10.34-10.35a8 8 0 0 1 11.32 0\"/></svg>",
 "scholar": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M5.242 13.769L0 9.5L12 0l12 9.5l-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269M12 10a7 7 0 1 0 0 14a7 7 0 0 0 0-14\"/></svg>",
 "orcid": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12s12-5.372 12-12S18.628 0 12 0M7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947m-.722 3.038h1.444v10.041H6.647zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025c0 2.578-2.016 5.025-5.325 5.025h-3.919zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722c0-2.016-1.284-3.722-4.097-3.722z\"/></svg>",
 "rg": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M19.586 0q-1.226.001-2.073.565q-.846.565-1.213 1.68a3 3 0 0 0-.112.437a8 8 0 0 0-.078.53a9 9 0 0 0-.05.727q-.014.423-.013 1.016a31.121 31.123 0 0 0 .014 1.017a9 9 0 0 0 .05.727a8 8 0 0 0 .077.53h-.005a3 3 0 0 0 .113.438q.368 1.114 1.214 1.68q.847.564 2.075.564c.8 0 1.536-.213 2.105-.603c.57-.39.94-.916 1.175-1.65c.076-.235.135-.558.177-.93a11 11 0 0 0 .043-1.207v-.82q0-.142-.14-.142h-3.064q-.14 0-.14.141v.956q0 .14.14.14h1.666q.084.001.084.086c0 .36 0 .62-.036.865c-.038.244-.1.447-.147.606c-.108.385-.348.664-.638.876s-.738.35-1.227.35c-.545 0-.901-.15-1.21-.353c-.306-.203-.517-.454-.67-.915a3 3 0 0 1-.147-.762a17.366 17.367 0 0 1-.034-.656q-.015-.39-.014-.939a26.401 26.403 0 0 1 .014-.938a16 16 0 0 1 .035-.656a3.2 3.2 0 0 1 .148-.76a1.9 1.9 0 0 1 .742-1.01c.344-.244.593-.352 1.137-.352c.508 0 .815.096 1.144.303c.33.207.528.492.764.925q.069.141.198.07l1.044-.43q.113-.072.042-.199a3.6 3.6 0 0 0-.466-.742a3 3 0 0 0-.679-.607a3.3 3.3 0 0 0-.903-.41A4 4 0 0 0 19.586 0M8.217 5.836c-1.69 0-3.036.086-4.297.086c-1.146 0-2.291 0-3.007-.029v.831l1.088.2c.744.144 1.174.488 1.174 2.264v11.288c0 1.777-.43 2.12-1.174 2.263l-1.088.2v.832c.773-.029 2.12-.086 3.465-.086c1.29 0 2.951.057 3.667.086v-.831l-1.49-.2c-.773-.115-1.174-.487-1.174-2.264v-4.784c.688.057 1.29.057 2.206.057c1.748 3.123 3.41 5.472 4.355 6.56c.86 1.032 2.177 1.691 3.839 1.691c.487 0 1.003-.086 1.318-.23v-.744c-1.031 0-2.063-.716-2.808-1.518c-1.26-1.376-2.95-3.582-4.355-6.074c2.32-.545 4.04-2.722 4.04-4.9c0-3.208-2.492-4.698-5.758-4.698zm-.515 1.29c2.406 0 3.839 1.26 3.839 3.552c0 2.263-1.547 3.782-4.097 3.782c-.974 0-1.404-.03-2.063-.086v-7.19c.66-.059 1.547-.059 2.32-.059z\"/></svg>",
 "linkedin": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037c-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85c3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.06 2.06 0 0 1-2.063-2.065a2.064 2.064 0 1 1 2.063 2.065m1.782 13.019H3.555V9h3.564zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z\"/></svg>",
 "github": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 .297c-6.63 0-12 5.373-12 12c0 5.303 3.438 9.8 8.205 11.385c.6.113.82-.258.82-.577c0-.285-.01-1.04-.015-2.04c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729c1.205.084 1.838 1.236 1.838 1.236c1.07 1.835 2.809 1.305 3.495.998c.108-.776.417-1.305.76-1.605c-2.665-.3-5.466-1.332-5.466-5.93c0-1.31.465-2.38 1.235-3.22c-.135-.303-.54-1.523.105-3.176c0 0 1.005-.322 3.3 1.23c.96-.267 1.98-.399 3-.405c1.02.006 2.04.138 3 .405c2.28-1.552 3.285-1.23 3.285-1.23c.645 1.653.24 2.873.12 3.176c.765.84 1.23 1.91 1.23 3.22c0 4.61-2.805 5.625-5.475 5.92c.42.36.81 1.096.81 2.22c0 1.606-.015 2.896-.015 3.286c0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12\"/></svg>",
 "sun": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M120 40V16a8 8 0 0 1 16 0v24a8 8 0 0 1-16 0m72 88a64 64 0 1 1-64-64a64.07 64.07 0 0 1 64 64m-16 0a48 48 0 1 0-48 48a48.05 48.05 0 0 0 48-48M58.34 69.66a8 8 0 0 0 11.32-11.32l-16-16a8 8 0 0 0-11.32 11.32Zm0 116.68l-16 16a8 8 0 0 0 11.32 11.32l16-16a8 8 0 0 0-11.32-11.32M192 72a8 8 0 0 0 5.66-2.34l16-16a8 8 0 0 0-11.32-11.32l-16 16A8 8 0 0 0 192 72m5.66 114.34a8 8 0 0 0-11.32 11.32l16 16a8 8 0 0 0 11.32-11.32ZM48 128a8 8 0 0 0-8-8H16a8 8 0 0 0 0 16h24a8 8 0 0 0 8-8m80 80a8 8 0 0 0-8 8v24a8 8 0 0 0 16 0v-24a8 8 0 0 0-8-8m112-88h-24a8 8 0 0 0 0 16h24a8 8 0 0 0 0-16\"/></svg>",
 "moon": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M233.54 142.23a8 8 0 0 0-8-2a88.08 88.08 0 0 1-109.8-109.8a8 8 0 0 0-10-10a104.84 104.84 0 0 0-52.91 37A104 104 0 0 0 136 224a103.1 103.1 0 0 0 62.52-20.88a104.84 104.84 0 0 0 37-52.91a8 8 0 0 0-1.98-7.98m-44.64 48.11A88 88 0 0 1 65.66 67.11a89 89 0 0 1 31.4-26A106 106 0 0 0 96 56a104.11 104.11 0 0 0 104 104a106 106 0 0 0 14.92-1.06a89 89 0 0 1-26.02 31.4\"/></svg>",
 "pause": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M200 32h-40a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h40a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16m0 176h-40V48h40ZM96 32H56a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h40a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16m0 176H56V48h40Z\"/></svg>",
 "play": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M232.4 114.49L88.32 26.35a16 16 0 0 0-16.2-.3A15.86 15.86 0 0 0 64 39.87v176.26A15.94 15.94 0 0 0 80 232a16.07 16.07 0 0 0 8.36-2.35l144.04-88.14a15.81 15.81 0 0 0 0-27ZM80 215.94V40l143.83 88Z\"/></svg>"
};
const icon = (name, cls="") => `<span class="ico${cls?" "+cls:""}">${ICON_SVG[name]}</span>`;

function paintIcons(root=document){
  root.querySelectorAll("[data-icon]").forEach(el => { el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)); el.removeAttribute("data-icon"); });
  root.querySelectorAll("[data-icon-end]").forEach(el => { el.insertAdjacentHTML("beforeend", icon(el.dataset.iconEnd)); el.removeAttribute("data-icon-end"); });
}

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = { get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} } };
const root = document.documentElement;
if(!reduce) root.classList.add("motion");

/* Motion can be paused by the visitor; the choice is remembered. */
const Motion = {
  paused: store.get("motion-paused")==="1",
  subs: [],
  on(fn){ this.subs.push(fn); },
  set(p){ this.paused = p; store.set("motion-paused", p?"1":"0"); root.classList.toggle("paused", p); this.subs.forEach(f => f(p)); }
};
root.classList.toggle("paused", Motion.paused);

(function layout(){
  const here = (location.pathname.split("/").pop() || "index.html").replace(".html","") || "index";
  const links = [["index","Home"],["research","Research"],["publications","Publications"],["about","About"],["contact","Contact"]];

  const skip = document.createElement("a");
  skip.className = "skip"; skip.href = "#main"; skip.textContent = "Skip to content";

  const nav = document.createElement("header");
  nav.className = "nav";
  nav.innerHTML = `<div class="wrap">
    <a class="brand" href="index.html"><img src="assets/logo.svg" alt="" width="32" height="32"><span>Sazia Tahosin</span></a>
    <nav aria-label="Main">
      <ul id="menu">${links.map(([h,t]) => `<li><a href="${h}.html"${here===h?' aria-current="page"':""}>${t}</a></li>`).join("")}${SHOW_CV?'<li><a href="cv.pdf" target="_blank" rel="noopener">CV</a></li>':""}</ul>
    </nav>
    <button class="icon-btn theme-btn" id="themeBtn" type="button">${icon("moon","i-moon")}${icon("sun","i-sun")}</button>
    <button class="icon-btn burger" id="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="menu">${icon("menu")}</button>
  </div>`;
  const glow = document.createElement("div");
  glow.className = "cursor-glow"; glow.setAttribute("aria-hidden","true");
  document.body.prepend(skip, nav, glow);

  const foot = document.createElement("footer");
  foot.className = "foot";
  const socials = [["mailto:"+PROFILE.email,"Email","mail"],[PROFILE.scholar,"Google Scholar","scholar"],[PROFILE.orcid,"ORCID","orcid"],[PROFILE.researchgate,"ResearchGate","rg"],[PROFILE.linkedin,"LinkedIn","linkedin"],[PROFILE.github,"GitHub","github"]];
  foot.innerHTML = `<div class="wrap row">
      <a class="brand" href="index.html"><img src="assets/logo.svg" alt="" width="32" height="32"><span>Mst. Sazia Tahosin</span></a>
      <ul class="socials">${socials.map(([h,t,ic]) => `<li><a href="${h}" aria-label="${t}"${h.startsWith("mailto")?"":' target="_blank" rel="noopener noreferrer"'}>${icon(ic)}</a></li>`).join("")}</ul>
    </div>
    <div class="wrap row" style="margin-top:20px"><small>© ${new Date().getFullYear()} Mst. Sazia Tahosin · University of Southern Queensland</small><small>Publication data from <a class="tl" href="https://openalex.org" target="_blank" rel="noopener noreferrer">OpenAlex</a></small></div>`;
  document.body.append(foot);

  if(!SHOW_CV) document.querySelectorAll(".cv-link").forEach(el => el.remove());
  document.querySelectorAll('a[data-mail]').forEach(a => a.href = "mailto:"+PROFILE.email);
  paintIcons();

  const themeBtn = document.getElementById("themeBtn");
  const syncThemeBtn = () => {
    const light = root.dataset.theme==="light";
    themeBtn.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    themeBtn.setAttribute("aria-pressed", String(light));
  };
  syncThemeBtn();
  themeBtn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme==="light" ? "dark" : "light";
    store.set("theme", root.dataset.theme);
    syncThemeBtn();
    dispatchEvent(new Event("themechange"));
  });

  const menu = document.getElementById("menu"), burger = document.getElementById("burger");
  const setOpen = open => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    burger.innerHTML = icon(open ? "close" : "menu");
  };
  burger.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
  menu.addEventListener("click", e => { if(e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", e => { if(e.key==="Escape" && menu.classList.contains("open")){ setOpen(false); burger.focus(); } });
  matchMedia("(min-width: 821px)").addEventListener("change", e => { if(e.matches) setOpen(false); });
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), {passive:true});

  /* pointer: the glow trails the cursor, and featured-paper cards light up under it */
  if(!reduce && matchMedia("(hover: hover) and (pointer: fine)").matches){
    let x = innerWidth/2, y = innerHeight/2, gx = x, gy = y, raf = 0;
    const step = () => { gx += (x-gx)*.18; gy += (y-gy)*.18; glow.style.transform = `translate(${gx}px,${gy}px)`; raf = (Math.abs(x-gx)+Math.abs(y-gy) > .5) ? requestAnimationFrame(step) : 0; };
    addEventListener("pointermove", e => {
      x = e.clientX; y = e.clientY; glow.classList.add("on");
      if(!raf) raf = requestAnimationFrame(step);
      const card = e.target.closest && e.target.closest(".paper");
      if(card){ const r = card.getBoundingClientRect(); card.style.setProperty("--mx",(x-r.left)+"px"); card.style.setProperty("--my",(y-r.top)+"px"); }
    }, {passive:true});
    document.documentElement.addEventListener("pointerleave", () => glow.classList.remove("on"));
  }

  observeReveals();
  timelineFill();
})();

/* fade-and-rise sections once as they enter the viewport */
function observeReveals(scope=document){
  const els = scope.querySelectorAll("[data-reveal]:not(.in), .label:not(.in), .viz:not(.in), .spark:not(.in)");
  if(reduce || !("IntersectionObserver" in window)){ els.forEach(el => el.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if(!e.isIntersecting) return;
    const el = e.target; el.classList.add("in"); io.unobserve(el);
    // hand the element back to its own hover transitions once the reveal has played
    if(el.hasAttribute("data-reveal")) setTimeout(() => el.removeAttribute("data-reveal"), 1400);
  }), {threshold:.15, rootMargin:"0px 0px -40px 0px"});
  els.forEach(el => io.observe(el));
}

/* the timeline's teal line fills as its section scrolls through the viewport */
function timelineFill(){
  const lines = [...document.querySelectorAll(".timeline")];
  if(reduce || !lines.length) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    for(const t of lines){
      const r = t.getBoundingClientRect(), mid = innerHeight*.6;
      t.style.setProperty("--p", Math.max(0, Math.min(1, (mid - r.top) / r.height)).toFixed(3));
    }
  };
  addEventListener("scroll", () => { if(!ticking){ ticking = true; requestAnimationFrame(update); } }, {passive:true});
  update();
}

/* counts a number up from its current value; equal-width digits keep it from jiggling */
function countTo(el, target){
  if(!el || target==null) return;
  const from = parseInt(el.textContent.replace(/[^0-9]/g,""),10) || 0;
  if(reduce || from===target){ el.textContent = Number(target).toLocaleString(); return; }
  const start = performance.now(), dur = 1400;
  (function tick(t){
    const p = Math.min(1,(t-start)/dur), v = Math.round(from + (target-from)*(1-Math.pow(1-p,4)));
    el.textContent = v.toLocaleString();
    if(p<1) requestAnimationFrame(tick);
  })(start);
}

/* rotating research-focus line with progress dots; honours the pause control */
function focusRotator(box, nav, every=4000){
  if(!box) return;
  const lines = [...box.children]; let i = 0, timer = 0;
  nav.style.setProperty("--dur", every+"ms");
  nav.innerHTML = lines.map((l,k) => `<button type="button" class="dot" aria-label="Show focus ${k+1}: ${l.textContent}"></button>`).join("")
    + `<button type="button" class="pause-btn" data-pause></button>`;
  const dots = [...nav.querySelectorAll(".dot")];
  function show(n){
    lines.forEach((l,k) => { l.classList.toggle("out", k===i && n!==i); l.classList.toggle("on", k===n); l.setAttribute("aria-hidden", String(k!==n)); });
    setTimeout(() => lines.forEach((l,k) => { if(k!==n) l.classList.remove("out"); }), 750);
    dots.forEach((d,k) => { d.removeAttribute("aria-current"); if(k===n){ void d.offsetWidth; d.setAttribute("aria-current","true"); } });
    i = n;
  }
  const run = () => { clearInterval(timer); if(!reduce && !Motion.paused) timer = setInterval(() => show((i+1)%lines.length), every); };
  dots.forEach((d,k) => d.addEventListener("click", () => { show(k); run(); }));
  Motion.on(run);
  show(0); run();
  bindPauseButtons(nav);
}

/* any [data-pause] button toggles all looping motion on the page */
function bindPauseButtons(scope=document){
  const paint = b => { b.innerHTML = icon(Motion.paused?"play":"pause") + (Motion.paused ? "Play motion" : "Pause motion"); b.setAttribute("aria-pressed", String(Motion.paused)); };
  scope.querySelectorAll("[data-pause]").forEach(b => {
    if(reduce){ b.remove(); return; }
    paint(b);
    b.addEventListener("click", () => Motion.set(!Motion.paused));
    Motion.on(() => paint(b));
  });
}

/* hero network: drifting nodes in the accent colour that reach toward the pointer */
function neuralCanvas(canvas){
  if(!canvas) return;
  const ctx = canvas.getContext("2d"), host = canvas.parentElement;
  let W, H, pts = [], mouse = {x:-999, y:-999}, rgb = "45,212,191", raf = 0, visible = true;
  const DPR = Math.min(devicePixelRatio||1, 2);
  const readColor = () => { rgb = getComputedStyle(root).getPropertyValue("--accent-rgb").trim() || rgb; };
  function size(){
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W*DPR; canvas.height = H*DPR; ctx.setTransform(DPR,0,0,DPR,0,0);
    const n = Math.min(80, Math.floor(W*H/17000));
    pts = Array.from({length:n}, () => ({x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3, r:Math.random()*1.4+.8}));
  }
  function frame(){
    ctx.clearRect(0,0,W,H);
    const moving = !reduce && !Motion.paused;
    for(const p of pts){
      if(moving){ p.x += p.vx; p.y += p.vy; }
      if(p.x<0||p.x>W) p.vx *= -1; if(p.y<0||p.y>H) p.vy *= -1;
      const dx = p.x-mouse.x, dy = p.y-mouse.y, d = Math.hypot(dx,dy);
      if(moving && d<120 && d>0){ p.x += dx/d*.6; p.y += dy/d*.6; }
    }
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
      const a = pts[i], b = pts[j], d = Math.hypot(a.x-b.x, a.y-b.y);
      if(d<130){ ctx.strokeStyle = `rgba(${rgb},${(1-d/130)*.22})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); }
    }
    for(const p of pts){
      const d = Math.hypot(p.x-mouse.x, p.y-mouse.y), near = d<180;
      if(near){ ctx.strokeStyle = `rgba(${rgb},${(1-d/180)*.5})`; ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(mouse.x,mouse.y); ctx.stroke(); }
      ctx.fillStyle = `rgba(${rgb},${near ? .95 : .55})`; ctx.beginPath(); ctx.arc(p.x, p.y, near ? p.r+1.2 : p.r, 0, 7); ctx.fill();
    }
    raf = (moving || mouse.x>-999) && visible ? requestAnimationFrame(frame) : 0;
  }
  const kick = () => { if(!raf && visible) raf = requestAnimationFrame(frame); };
  readColor(); size(); frame();
  addEventListener("resize", () => { size(); kick(); });
  addEventListener("themechange", () => { readColor(); kick(); });
  host.addEventListener("pointermove", e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX-r.left; mouse.y = e.clientY-r.top; kick(); });
  host.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; kick(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }).observe(canvas);
  document.addEventListener("visibilitychange", () => { visible = !document.hidden; kick(); });
  Motion.on(kick);
}

/* one shared tooltip for chart marks (hover and keyboard focus) */
const Tip = {
  el: null,
  show(html, x, y){
    if(!this.el){ this.el = document.createElement("div"); this.el.className = "tip"; this.el.setAttribute("role","status"); document.body.append(this.el); }
    this.el.innerHTML = html; this.el.classList.add("on");
    const w = this.el.offsetWidth, h = this.el.offsetHeight;
    this.el.style.left = Math.max(8, Math.min(innerWidth-w-8, x - w/2)) + "px";
    this.el.style.top = Math.max(8, y - h - 12) + "px";
  },
  hide(){ if(this.el) this.el.classList.remove("on"); }
};
function bindTips(scope){
  scope.querySelectorAll("[data-tip]").forEach(el => {
    const at = e => { const r = el.getBoundingClientRect(); Tip.show(el.dataset.tip, e && e.clientX!=null ? e.clientX : r.left + r.width/2, r.top + (el.dataset.tipTop ? +el.dataset.tipTop : 0)); };
    el.addEventListener("pointermove", at); el.addEventListener("focus", () => at());
    el.addEventListener("pointerleave", () => Tip.hide()); el.addEventListener("blur", () => Tip.hide());
  });
}
