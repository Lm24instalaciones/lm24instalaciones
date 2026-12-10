'use strict';
const form=document.querySelector('#form-presupuesto');
if(form){
  form.hidden=false;
  const service=form.querySelector('#tipo');
  const town=form.querySelector('#municipio');
  const detail=form.querySelector('#detalle');
  const collapseSpaces=s=>s.trim().replace(/\s+/g,' ');
  for(const link of document.querySelectorAll('a[data-service]')){
    link.addEventListener('click',()=>{service.value=link.dataset.service;town.focus({preventScroll:true});});
  }
  town.addEventListener('input',()=>town.setCustomValidity(''));
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const place=collapseSpaces(town.value);
    if(!place){town.setCustomValidity('Indica el municipio.');town.reportValidity();return;}
    const extra=collapseSpaces(detail.value);
    const lines=['Hola, me gustaría pedir un presupuesto a L&M Instalaciones.','Servicio: '+service.value,'Municipio: '+place];
    if(extra)lines.push('Trabajo: '+extra);
    window.location.assign('https://wa.me/34651920389?text='+encodeURIComponent(lines.join('\n')));
  });
}
