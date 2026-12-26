// Общая палитра Код Y, независимо от светлой/тёмной темы.
(function(){
 'use strict';
 const palettes=[{"key":"classic","name":"Космос","colors":["#201d40","#6840cb","#c5a5ff"]},{"key":"powder","name":"Пудра и графит","colors":["#303238","#d9afae","#f4f0eb"]},{"key":"emerald","name":"Изумруд и шампань","colors":["#103c38","#539d8c","#e4d2b0"]},{"key":"cobalt","name":"Электрик и коралл","colors":["#2448db","#ee796f","#f4f6fc"]},{"key":"sage","name":"Шалфей и песок","colors":["#465e50","#a8b9a1","#d9c5a7"]},{"key":"ice","name":"Графит и бирюза","colors":["#171f28","#62ddd7","#e1fffc"]}];
 const root=document.documentElement;
 const key='code-y-design';
 function readPref(k){try{return localStorage.getItem(k)}catch{return null}}
 function savePref(k,v){try{localStorage.setItem(k,v)}catch{}}
 const selected=()=>palettes.find(p=>p.key===root.dataset.design)||palettes[0];
 function apply(value){
   const palette=palettes.find(p=>p.key===value)||palettes[0];
   if(palette.key==='classic') delete root.dataset.design;
   else root.dataset.design=palette.key;
   const control=document.getElementById('design');
   if(control){
      control.style.setProperty('--swatch','linear-gradient(135deg,'+palette.colors[0]+' 0 33%, '+palette.colors[1]+' 33% 66%, '+palette.colors[2]+' 66% 100%)');
      control.setAttribute('aria-label','Палитра: '+palette.name);
      control.title='Выбранная палитра: '+palette.name;
   }
   document.querySelectorAll('.palette-choice').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.palette===palette.key)));
 }
 apply(readPref(key));
 document.addEventListener('DOMContentLoaded',()=>{
   const control=document.getElementById('design');
   const panel=document.getElementById('palette-panel');
   const options=document.getElementById('palette-options');
   if(!control||!panel||!options) return;
   function close(restoreFocus=false){
      panel.hidden=true;control.setAttribute('aria-expanded','false');
      if(restoreFocus)control.focus();
   }
   function open(){
      panel.hidden=false;control.setAttribute('aria-expanded','true');
      [...options.children].find(button=>button.dataset.palette===selected().key)?.focus();
   }
   for(const palette of palettes){
      const button=document.createElement('button');
      button.type='button';button.className='palette-choice';button.dataset.palette=palette.key;
      const samples=document.createElement('span');
      samples.className='palette-samples';samples.setAttribute('aria-hidden','true');
      for(const color of palette.colors){
         const sample=document.createElement('span');sample.style.backgroundColor=color;samples.append(sample);
      }
      const label=document.createElement('span');label.textContent=palette.name;
      const check=document.createElement('span');check.className='palette-check';check.setAttribute('aria-hidden','true');check.textContent='✓';
      button.append(samples,label,check);
      button.addEventListener('click',()=>{apply(palette.key);savePref(key,palette.key);close(true)});
      options.append(button);
   }
   control.addEventListener('click',()=>panel.hidden?open():close(true));
   document.addEventListener('click',event=>{if(!panel.hidden&&!panel.contains(event.target)&&!control.contains(event.target))close()});
   document.addEventListener('keydown',event=>{
      if(!panel.hidden&&event.key==='Escape'){event.preventDefault();close(true)}
   });
   panel.addEventListener('keydown',event=>{
      const choices=[...options.children];const index=choices.indexOf(document.activeElement);
      if(index<0)return;
      const next=event.key==='ArrowDown'?(index+1)%choices.length:event.key==='ArrowUp'?(index+choices.length-1)%choices.length:event.key==='Home'?0:event.key==='End'?choices.length-1:-1;
      if(next>=0){event.preventDefault();choices[next].focus()}
   });
   apply(selected().key);
   window.addEventListener('storage',event=>{if(event.key===key||event.key===null)apply(readPref(key))});
 });
})();
