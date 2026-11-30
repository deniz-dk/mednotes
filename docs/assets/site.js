(function(){var K='mednotes-theme',d=document.documentElement;
try{var t=localStorage.getItem(K);if(t)d.dataset.theme=t}catch(e){}
window.addEventListener('DOMContentLoaded',function(){var b=document.getElementById('thT');if(!b)return;
b.onclick=function(){var cur=d.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var n=cur==='dark'?'light':'dark';d.dataset.theme=n;try{localStorage.setItem(K,n)}catch(e){}};});})();
