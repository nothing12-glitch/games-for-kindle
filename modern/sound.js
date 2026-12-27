var KBSnd=(function(){
var actx=null;
function on(){try{return localStorage.getItem('sound_on')!=='0'}catch(e){return true}}
function beep(f,d){if(!on())return;try{if(!actx)actx=new (window.AudioContext||window.webkitAudioContext)();
var o=actx.createOscillator(),g=actx.createGain();o.type='square';o.frequency.value=f;g.gain.value=.15;
o.connect(g);g.connect(actx.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+d);o.stop(actx.currentTime+d)}catch(e){}}
function click(){beep(520,.04)}
function win(){beep(880,.09);setTimeout(function(){beep(1320,.14)},90)}
function bad(){beep(220,.18)}
function repaint(){var b=document.getElementById('kb-sndbtn');if(b)b.textContent=on()?'\uD83D\uDD0A':'\uD83D\uDD07'}
function toggle(){try{localStorage.setItem('sound_on',on()?'0':'1')}catch(e){}repaint();click()}
function mkbtn(){if(document.getElementById('kb-sndbtn'))return;var b=document.createElement('button');
b.id='kb-sndbtn';b.setAttribute('aria-label','Sound on or off');
b.style.cssText='position:fixed;top:8px;right:8px;z-index:99;font-size:16px;padding:6px 9px;border:2px solid #000;background:#fff;color:#000;border-radius:6px;cursor:pointer;line-height:1';
b.onclick=toggle;document.body.appendChild(b);repaint()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mkbtn);else mkbtn();
return {beep:beep,click:click,win:win,bad:bad,on:on};})();
