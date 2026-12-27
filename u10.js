var fs=require("fs");
function rd(p){return fs.readFileSync(p,"utf8")}
function wr(p,s){fs.writeFileSync(p,s)}
function patch(p,a,b){var s=rd(p);if(s.indexOf(a)<0)throw "MISS "+p+" :: "+a.slice(0,60);wr(p,s.split(a).join(b));}
var r="records.html";
// css
patch(r,"a.btn{display:inline-block;margin-top:25px;",
".rcard{display:inline-block;vertical-align:top;width:31%;min-width:150px;border:2px solid #000;border-radius:8px;padding:10px 6px;margin:4px;text-align:center;background:#f9f9f9}\n.rcard b{font-size:26px;display:block}\n.rcard span{font-size:13px;color:#333}\n.barlab{font-size:13px;font-family:Georgia,serif}\na.btn{display:inline-block;margin-top:25px;");
// body sections
patch(r,'<h2 id="h-stats"></h2>\n<div id="statsblock"></div>',
'<h2 id="h-stats"></h2>\n<div id="statsblock"></div>\n<h2 id="h-chart"></h2>\n<div id="chart"></div>');
// dict chart key x6
patch(r,'plays:"Total game launches"}','plays:"Total game launches",chart:"Launches by game (top 8)"}');
patch(r,'plays:"Загальні запуски ігор"}','plays:"Загальні запуски ігор",chart:"Запуски по іграх (топ-8)"}');
// find other 4 languages actual plays texts
var s=rd(r);
function addChart(anchor,text){patch(r,anchor,anchor.replace('"}','",chart:"'+text+'"}'));}
// de pl es it — detect via search
var lines=s.split("\n");
for(var li=0;li<lines.length;li++){
 var ln=lines[li];
 if(ln.indexOf('plays:"')>=0&&ln.indexOf('chart:')<0){
  var langKey=ln.indexOf("de:")===0?"de":ln.indexOf("pl:")===0?"pl":ln.indexOf("es:")===0?"es":ln.indexOf("it:")===0?"it":null;
  if(!langKey)continue;
  var m={de:"Starts pro Spiel (Top 8)",pl:"Uruchomienia gier (top 8)",es:"Partidas por juego (top 8)",it:"Avvii per gioco (top 8)"}[langKey];
  lines[li]=ln.replace(/plays:"([^"]*)"\}/,'plays:"$1",chart:"'+m+'"}');
 }
}
fs.writeFileSync(r,lines.join("\n"));
// rows as cards
patch(r,"if(v){recCount++;rows+='<tr><td>'+L[lang].games[k]+'</td><td><b>'+v+'</b></td></tr>';}}",
"if(v){recCount++;rows+='<div class=\"rcard\"><b>'+v+'</b><span>'+L[lang].games[k]+'</span></div>';}}");
patch(r,"document.getElementById('rectable').innerHTML=rows?'<table><tr><th>'+L[lang].rec+'</th><th>★</th></tr>'+rows+'</table>':'<p class=\"none\">'+L[lang].none+'</p>';",
"document.getElementById('rectable').innerHTML=rows?'<div>'+rows+'</div>':'<p class=\"none\">'+L[lang].none+'</p>';");
// chart build: extend play_ loop + svg
patch(r,"var plays=0,opened=0,fav='',favN=0;",
"var plays=0,opened=0,fav='',favN=0,arr=[];");
patch(r,"if(k&&k.indexOf('play_')===0){opened++;var n=+gLS(k);plays+=n;if(n>favN){favN=n;fav=k.slice(5);}}}}catch(e){}",
"if(k&&k.indexOf('play_')===0){opened++;var n=+gLS(k);plays+=n;if(n>favN){favN=n;fav=k.slice(5);}arr.push([k.slice(5),n]);}}}catch(e){}\narr.sort(function(a,b){return b[1]-a[1];});\nvar top8=arr.slice(0,8),mx=top8.length?top8[0][1]:1,ch='';\nif(top8.length){var bh=26,pad=2,W=560;\nch='<svg width=\"100%\" viewBox=\"0 0 '+W+' '+(top8.length*bh+6)+'\" role=\"img\">';\nfor(var ci=0;ci<top8.length;ci++){var nm=L[lang].names[top8[ci][0]]||top8[ci][0],bw=Math.round(300*top8[ci][1]/mx),yy=ci*bh+3;\nch+='<text x=\"0\" y=\"'+(yy+15)+'\" class=\"barlab\">'+nm+'</text>';\nch+='<rect x=\"200\" y=\"'+yy+'\" width=\"'+bw+'\" height=\"20\" fill=\"'+(ci===0?'#000':'#777')+'\"></rect>';\nch+='<text x=\"'+(204+bw)+'\" y=\"'+(yy+15)+'\" class=\"barlab\">'+top8[ci][1]+'</text>';}\nch+='</svg>';\ndocument.getElementById('chart').innerHTML=ch;\ndocument.getElementById('h-chart').textContent=L[lang].chart;}");
// sw
var sw=rd("sw.js");
sw=sw.replace("kindle-games-v5.7","kindle-games-v5.8");
wr("sw.js",sw);
console.log("U10 OK");
