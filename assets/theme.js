// Общая тема для всех будущих страниц платформы.
function readPref(key){try{return localStorage.getItem(key)}catch{return null}}
function savePref(key,value){try{localStorage.setItem(key,value)}catch{}}
function applyTheme(value){document.documentElement.dataset.theme=value;const b=document.getElementById('theme');if(b){b.textContent=value==='dark'?'☀ Светлая':'☾ Тёмная';b.setAttribute('aria-label',value==='dark'?'Включить светлую тему':'Включить тёмную тему')}}
applyTheme(readPref('code-y-theme')==='light'?'light':'dark');
document.addEventListener('DOMContentLoaded',()=>{applyTheme(document.documentElement.dataset.theme);document.getElementById('theme')?.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';applyTheme(next);savePref('code-y-theme',next)})});