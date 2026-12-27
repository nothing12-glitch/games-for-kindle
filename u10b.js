var fs=require("fs");
function rd(p){return fs.readFileSync(p,"utf8")}
function wr(p,s){fs.writeFileSync(p,s)}
function patch(p,a,b){var s=rd(p);if(s.indexOf(a)<0)throw "MISS "+p+" :: "+a.slice(0,60);wr(p,s.split(a).join(b));}
var r="records.html";
patch(r,'plays:"Total game launches"}','plays:"Total game launches",chart:"Launches by game (top 8)"}');
patch(r,'plays:"Всього запусків ігор"}','plays:"Всього запусків ігор",chart:"Запуски по іграх (топ-8)"}');
patch(r,'plays:"Spielstarts gesamt"}','plays:"Spielstarts gesamt",chart:"Starts pro Spiel (Top 8)"}');
patch(r,'plays:"Łączne uruchomienia gier"}','plays:"Łączne uruchomienia gier",chart:"Uruchomienia gier (top 8)"}');
patch(r,'plays:"Arranques totales de juegos"}','plays:"Arranques totales de juegos",chart:"Arranques por juego (top 8)"}');
patch(r,'plays:"Avvii totali dei giochi"}','plays:"Avvii totali dei giochi",chart:"Avvii per gioco (top 8)"}');
patch(r,"if(v){recCount++;rows+='<tr><td>'+L[lang].games[k]+'</td><td><b>'+v+'</b></td></tr>';}}",
"if(v){recCount++;rows+='<div class=\"rcard\"><b>'+v+'</b><span>'+L[lang].games[k]+'</span></div>';}}");
patch(r,"document.getElementById('rectable').innerHTML=rows?'<table><tr><th>'+L[lang].rec+'</th><th>★</th></tr>'+rows+'</table>':'<p class=\"none\">'+L[lang].none+'</p>';",
"document.getElementById('rectable').innerHTML=rows?'<div>'+rows+'</div>':'<p class=\"none\">'+L[lang].none+'</p>';");
patch(r,"var plays=0,opened=0,fav='',favN=0;",
"var plays=0,opened=0,fav='',favN=0,arr=[];");
patch(r,"if(k&&k.indexOf('play_')===0){opened++;var n=+gLS(k);plays+=n;if(n>favN){favN=n;fav=k.slice(5);}}}}catch(e){}",
"if(k&&k.indexOf('play_')===0){opened++;var n=+gLS(k);plays+=n;if(n>favN){favN=n;fav=k.slice(5);}arr.push([k.slice(5),n]);}}}catch(e){}\narr.sort(function(a,b){return b[1]-a[1];});\nvar top8=arr.slice(0,8),mx=top8.length?top8[0][1]:1,ch='';\nif(top8.length){var bh=26,W=560;\nch='<svg width=\"100%\" viewBox=\"0 0 '+W+' '+(top8.length*bh+6)+'\" role=\"img\">';\nfor(var ci=0;ci<top8.length;ci++){var nm=L[lang].names[top8[ci][0]]||top8[ci][0],bw=Math.round(280*top8[ci][1]/mx),yy=ci*bh+3;\nch+='<text x=\"0\" y=\"'+(yy+15)+'\" class=\"barlab\">'+nm+'</text>';\nch+='<rect x=\"250\" y=\"'+yy+'\" width=\"'+bw+'\" height=\"20\" fill=\"'+(ci===0?'#000':'#666')+'\"></rect>';\nch+='<text x=\"'+(256+bw)+'\" y=\"'+(yy+15)+'\" class=\"barlab\">'+top8[ci][1]+'</text>'}\nch+='</svg>';\ndocument.getElementById('chart').innerHTML=ch;\ndocument.getElementById('h-chart').textContent=L[lang].chart;}");
var sw=rd("sw.js");
sw=sw.replace("kindle-games-v5.7","kindle-games-v5.8");
sw=sw.replace("kindle-games-v5.6","kindle-games-v5.8");
wr("sw.js",sw);
console.log("U10b OK");
