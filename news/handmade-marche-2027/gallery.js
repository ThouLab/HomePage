"use strict";
const viewer=document.getElementById('viewer');
const large=document.getElementById('large-photo');
let opener=null;
document.querySelectorAll('.photo').forEach(button=>button.addEventListener('click',()=>{opener=button;const image=button.querySelector('img');large.src=image.src;large.alt=image.alt;viewer.showModal();}));
function closeViewer(){viewer.close();if(opener)opener.focus();}
viewer.querySelector('.close').addEventListener('click',closeViewer);
viewer.addEventListener('click',event=>{if(event.target===viewer)closeViewer();});
viewer.addEventListener('close',()=>{large.removeAttribute('src');});
