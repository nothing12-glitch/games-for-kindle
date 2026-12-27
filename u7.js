var fs=require("fs");
var CSS="html.ink{-webkit-filter:invert(1);filter:invert(1)}\n";
var SCR="<script>\n(function(){function g(){try{return localStorage.getItem('ink_mode')}catch(e){return null}}\nwindow.toggleInk=function(){var on=g()==='1';try{localStorage.setItem('ink_mode',on?'0':'1')}catch(e){}var c=document.documentElement.className;document.documentElement.className=on?c.replace(' ink',''):c+' ink';};\nif(g()==='1')document.documentElement.className+=' ink';})();\n</script>\n";
var BTN="<button onclick=\"toggleInk()\" aria-label=\"Ink mode\" title=\"Ink / Paper\" style=\"font-size:16px;padding:6px 10px;border:2px solid #000;background:#fff;color:#000;border-radius:6px;cursor:pointer;font-weight:bold\">&#9680;</button>";
function once(s,a){var i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0){throw "anchor not unique: "+a.slice(0,30);}return i;}
function wire(p,btnAnchor){
var s=fs.readFileSync(p,"utf8");
var i=once(s,"</style>");s=s.slice(0,i)+CSS+s.slice(i);
i=once(s,"<body>\n");s=s.slice(0,i+7)+SCR+s.slice(i+7);
i=once(s,btnAnchor);
var j=s.indexOf("</select>",i);if(j<0)throw "no select after btn anchor in "+p;
s=s.slice(0,j+9)+BTN+s.slice(j+9);
fs.writeFileSync(p,s);console.log("wired "+p);}
wire("index.html",'<option value="it" id="lang-it">Italiano</option>');
wire("classic/index.html",'<option value="it">Italiano</option>');
wire("modern/index.html",'<option value="it">Italiano</option>');
var sw=fs.readFileSync("sw.js","utf8");
sw=sw.replace("kindle-games-v5.4","kindle-games-v5.5");
fs.writeFileSync("sw.js",sw);
console.log("U7 OK");
