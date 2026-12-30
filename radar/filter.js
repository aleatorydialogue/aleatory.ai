'use strict';
const form=document.querySelector('form');
const cards=Array.from(document.querySelectorAll('article'));
const fields=document.querySelector('#criteria');
const toggle=form.querySelector('button');
const search=form.querySelector('input');
function filter(){
  let count=0;
  const selected=Array.from(fields.querySelectorAll('select')).filter(x=>x.value);
  for (const el of cards){
    el.hidden=!(el.textContent.toLowerCase().includes(search.value.trim().toLowerCase()) &&
      selected.every(x=>el.dataset[x.name]===x.value));
    count+=Number(!el.hidden);
  }
  toggle.textContent='Filters'+(selected.length?' ('+selected.length+')':'')+(fields.hidden?' +':' −');
  document.querySelector('[role=status]').textContent=count+' release'+(count===1?'':'s');
  document.querySelector('#empty').hidden=count>0;
}
form.hidden=false;
form.addEventListener('submit',e=>e.preventDefault());
form.addEventListener('input',filter);
form.addEventListener('reset',()=>setTimeout(filter,0));
toggle.onclick=()=>{fields.hidden=!fields.hidden;toggle.setAttribute('aria-expanded',String(!fields.hidden));filter();};
filter();
