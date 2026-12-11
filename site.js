'use strict';
const root=document.querySelector('.v-page');
if(window.matchMedia('(max-width:700px)').matches){document.querySelector('#home').dataset.vSpan='1.3';document.querySelector('#process').dataset.vSpan='1.5';document.querySelector('#contacts').dataset.vSpan='1.4';}
if(window.Vibe) Vibe.mount(root);
const tabs=[...document.querySelectorAll('[data-device]')],symptom=document.querySelector('#symptom'),draft=document.querySelector('#draft'),link=document.querySelector('#device-cta');
let device='телефоном';
function update(){const text=`Здравствуйте! Нужна помощь с ${device}. Проблема: ${symptom.value.toLocaleLowerCase('ru')}.`;draft.textContent=text;link.href='https://t.me/TEXHOGURU?text='+encodeURIComponent(text);}
tabs.forEach(tab=>tab.addEventListener('click',()=>{device=tab.dataset.device;tabs.forEach(t=>{const selected=t===tab;t.classList.toggle('active',selected);t.setAttribute('aria-pressed',String(selected));});update();}));
symptom.addEventListener('change',update);update();
