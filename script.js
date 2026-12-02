const menu=document.querySelector('.menu');
const nav=document.querySelector('.nav nav');
if(menu&&nav){
 menu.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
  menu.textContent=open?'×':'☰';
 });
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';
 }));
}
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();
const form=document.getElementById('enquiry');
if(form){
 form.addEventListener('submit',e=>{
  e.preventDefault();
  if(!form.reportValidity()) return;
  const d=new FormData(form);
  const phone=d.get('phone')?.trim();
  const region=d.get('countryCode');
  const fullPhone=phone?((region&&region!=='+other'?region+' ':'')+phone):'Not provided';
  const subject=encodeURIComponent('Project enquiry – '+d.get('service'));
  const body=encodeURIComponent(
   'Hello Stratum QS & Estimation,\n\nI would like to enquire about your services.\n\n'+
   'Name: '+d.get('name')+'\n'+
   'Company: '+(d.get('company')||'Not provided')+'\n'+
   'Email: '+d.get('email')+'\n'+
   'Contact number: '+fullPhone+'\n'+
   'Service: '+d.get('service')+'\n\n'+
   'Project details:\n'+d.get('message')+'\n\n'+
   'Please attach any relevant drawings or project documents before sending.\n\nThank you.'
  );
  const note=document.getElementById('formnote');
  if(note) note.textContent='Opening your email application. Please attach your drawings or project documents, review the enquiry and send.';
  window.location.href='mailto:stratumqsestimation@gmail.com?subject='+subject+'&body='+body;
 });
}