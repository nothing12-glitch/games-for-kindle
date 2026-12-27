var fs=require("fs");
var CSS="html.ink{-webkit-filter:invert(1);filter:invert(1)}\n";
var SCR="<script>\n(function(){function g(){try{return localStorage.getItem('ink_mode')}catch(e){return null}}\nwindow.toggleInk=function(){var on=g()==='1';try{localStorage.setItem('ink_mode',on?'0':'1')}catch(e){}var c=document.documentElement.className;document.documentElement.className=on?c.replace(' ink',''):c+' ink';};\nif(g()==='1')document.documentElement.className+=' ink';})();\n</script>\n";
var BTN="<button onclick=\"toggleInk()\" aria-label=\"Ink mode\" title=\"Ink / Paper\" style=\"font-size:16px;padding:6px 10px;border:2px solid #000;background:#fff;color:#000;border-radius:6px;cursor:pointer;font-weight:bold\">&#9680;</button>";
function once(s,a){var i=s.indexOf(a);if(i<0)throw "missing: "+a.slice(0,50);if(s.indexOf(a,i+1)>=0)throw "dup: "+a.slice(0,50);return i;}
function wire(p,bodyAnchor,selAnchor){
var s=fs.readFileSync(p,"utf8");
var a=once(s,"</style>");s=s.slice(0,a)+CSS+s.slice(a);
a=once(s,bodyAnchor);s=s.slice(0,a+bodyAnchor.length)+SCR+s.slice(a+bodyAnchor.length);
a=once(s,selAnchor);
var k=s.indexOf("</select>",a);if(k<0)throw "no select in "+p;
s=s.slice(0,k+9)+BTN+s.slice(k+9);
fs.writeFileSync(p,s);console.log("wired "+p);}
wire("index.html","<body>\n\n<header","<option value=\"it\" id=\"lang-it\">Italiano</option>");
wire("classic/index.html","<body>\n<div class=\"language-selector\">","<option value=\"it\">Italiano</option>");
wire("modern/index.html","<body>\n<div class=\"language-selector\">","<option value=\"it\">Italiano</option>");
var sw=fs.readFileSync("sw.js","utf8");
sw=sw.replace("kindle-games-v5.4","kindle-games-v5.5");
fs.writeFileSync("sw.js",sw);
console.log("U7c OK");
