"use strict";
const box=document.querySelector(".filterbox"), search=document.querySelector("#search"), groups=[...document.querySelectorAll("[data-group]")], buttons=[...document.querySelectorAll("[data-index]")], count=document.querySelector("#count"), empty=document.querySelector("#no-results");
box.hidden=false;
let selected="all";
const normalize=s=>s.toLowerCase().replaceAll("ё","е").trim();
function filter(){
 const q=normalize(search.value); let hits=0;
 box.querySelector(".reset").hidden = !(search.value || selected!=="all");
 for(const group of groups){
  let match=false;
  for(const dish of group.querySelectorAll("[data-dish]")){
   const category=group.dataset.group, groupsText=group.querySelector("h2").textContent;
   const opts=[...dish.querySelectorAll("option")];
   const tokens=normalize(dish.textContent+" "+groupsText);
   const show=(selected==="all"||selected===category)&&q.split(/\s+/).every(t=>tokens.includes(t));
   dish.hidden=!show; if(show){match=true;hits+=opts.length||1;}
  }
  group.hidden=!match;
 }
 for(const button of buttons)button.setAttribute("aria-pressed",button.dataset.index===selected);
 count.textContent="Позиций: "+hits;
 empty.hidden=hits>0;
}
for(const button of buttons)button.addEventListener("click",()=>{selected=button.dataset.index;filter()});
search.addEventListener("input",filter);
box.querySelector(".reset").addEventListener("click",()=>{search.value="";selected="all";filter();search.focus()});
for(const size of document.querySelectorAll("[data-size]"))size.addEventListener("change",()=>{size.closest("[data-dish]").querySelector("output").textContent=size.value+" ₽"});
filter();
/* Use a top-layer listbox when supported; preserve a complete native fallback. */
let openedWeight = null;
if (typeof HTMLElement.prototype.showPopover === "function") {
 document.querySelectorAll("select[data-size]").forEach((select, index) => {
  const original = select.closest("label");
  const field = document.createElement("div");
  field.className = "thumb";
  const caption = document.createElement("span");
  caption.className = "weight-label";
  caption.textContent = "Порция";
  caption.id = "weight-label-" + index;
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "weight-trigger";
  trigger.setAttribute("role", "combobox");
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-label", select.getAttribute("aria-label").replace(/размер$/i, "вес порции"));
  let text = document.createElement("span");
  trigger.append(text);
  trigger.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>');
  const popup = document.createElement("div");
  popup.className = "weight-popup";
  popup.id = "weight-popup-" + index;
  popup.setAttribute("popover", "manual");
  popup.setAttribute("role", "listbox");
  popup.setAttribute("aria-labelledby", caption.id);
  trigger.setAttribute("aria-controls", popup.id);
  const detail = document.createElement("span");
  detail.className = "weight-detail";
  const options = Array.from(select.options, (option, i) => {
   const item = document.createElement("div");
   item.className = "weight-option";
   item.id = popup.id + "-" + i;
   item.setAttribute("role", "option");
   item.textContent = option.textContent.trim();
   item.addEventListener("pointermove", () => highlight(i, false));
   item.addEventListener("click", () => choose(i));
   popup.append(item);
   return item;
  });
  let active = 0;
  const isOpen = () => trigger.getAttribute("aria-expanded") === "true";
  const sync = () => {
   text.textContent = select.selectedOptions[0].textContent.trim();
   detail.textContent = select.selectedOptions[0].dataset.quantity || "";
   detail.hidden = !detail.textContent;
   if(detail.hidden) trigger.removeAttribute("aria-describedby");
   else trigger.setAttribute("aria-describedby", detail.id);
   options.forEach((item, i) => item.setAttribute("aria-selected", String(i === select.selectedIndex)));
  };
  const place = () => {
   const rect = trigger.getBoundingClientRect();
   if(rect.bottom < 0 || rect.top > innerHeight) { close(false); return; }
   const panelHeight = popup.offsetHeight;
   const top = rect.bottom + panelHeight + 12 > innerHeight && rect.top > panelHeight + 12
    ? rect.top - panelHeight - 6 : Math.min(rect.bottom + 6, innerHeight - panelHeight - 6);
   popup.style.top = Math.max(6, top) + "px";
   popup.style.left = Math.min(rect.left, innerWidth - popup.offsetWidth - 6) + "px";
  };
  function highlight(i, scroll = true) {
   active = Math.max(0, Math.min(options.length - 1, i));
   options.forEach((item, k) => item.classList.toggle("active", k === active));
   trigger.setAttribute("aria-activedescendant", options[active].id);
   if (scroll && popup.scrollHeight > popup.clientHeight) {
    const item = options[active];
    if (item.offsetTop < popup.scrollTop) popup.scrollTop = item.offsetTop;
    if (item.offsetTop + item.offsetHeight > popup.scrollTop + popup.clientHeight)
     popup.scrollTop = item.offsetTop + item.offsetHeight - popup.clientHeight;
   }
  }
  function open(i = select.selectedIndex) {
   if(openedWeight && openedWeight.close !== close) openedWeight.close(false);
   popup.style.width = Math.max(108, trigger.getBoundingClientRect().width) + "px";
   popup.showPopover();
   trigger.setAttribute("aria-expanded", "true");
   openedWeight = { close, place, field };
   place(); highlight(i);
  }
  function close(focus) {
   if(!isOpen()) return;
   popup.hidePopover();
   trigger.setAttribute("aria-expanded", "false");
   trigger.removeAttribute("aria-activedescendant");
   if(openedWeight && openedWeight.close === close) openedWeight = null;
   if(focus) trigger.focus({preventScroll:true});
  }
  function choose(i) {
   select.selectedIndex = i;
   select.dispatchEvent(new Event("change", { bubbles: true }));
   close(true);
  }
  trigger.addEventListener("click", () => isOpen() ? close(false) : open());
  trigger.addEventListener("keydown", e => {
   let handled = true;
   if(e.key==="ArrowDown" || e.key==="ArrowUp"){
    if(!isOpen()) open();
    else highlight(active + (e.key==="ArrowDown" ? 1 : -1));
   } else if(e.key==="Home" || e.key==="End"){
    const target = e.key==="Home" ? 0 : options.length - 1;
    if(!isOpen()) open(target); else highlight(target);
   } else if(e.key==="Enter" || e.key===" "){
    if(isOpen()) choose(active); else open();
   } else if(e.key==="Escape" && isOpen()) close(true);
   else if(e.key==="Tab" && isOpen()){close(false);handled=false;}
   else handled=false;
   if(handled)e.preventDefault();
  });
  detail.id = "weight-detail-" + index;
  field.append(caption, trigger, detail, popup);
  original.after(field);
  original.hidden = true;
  select.addEventListener("change", sync);
  sync();
 });
 document.addEventListener("pointerdown", e => {
  if(openedWeight && !openedWeight.field.contains(e.target)) openedWeight.close(false);
 }, true);
 window.addEventListener("scroll", () => openedWeight?.place(), {passive:true,capture:true});
 window.addEventListener("resize", () => openedWeight?.close(false));
}
