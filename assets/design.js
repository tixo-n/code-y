// Выбор оформления главной страницы независимо от светлой/тёмной темы.
(function(){
  'use strict';
  const key='code-y-design';
  const root=document.documentElement;
  function apply(value){
    const powder=value==='powder';
    if(powder) root.dataset.design='powder';
    else delete root.dataset.design;
    const button=document.getElementById('design');
    if(button){
      button.setAttribute('aria-pressed',String(powder));
      button.setAttribute('aria-label','Пудрово-графитовый дизайн');
      button.title=powder?'Вернуть классический дизайн':'Попробовать пудрово-графитовый дизайн';
    }
  }
  apply(readPref(key));
  document.addEventListener('DOMContentLoaded',()=>{
    const button=document.getElementById('design');
    apply(root.dataset.design);
    button?.addEventListener('click',()=>{
      const next=root.dataset.design==='powder'?'classic':'powder';
      apply(next);
      savePref(key,next);
    });
  });
})();
