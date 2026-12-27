var fs=require("fs");
var CSS="html.ink{-webkit-filter:invert(1);filter:invert(1)}\n";
var SCR="<script>\n(function(){function g(){try{return localStorage.getItem('ink_mode')}catch(e){return null}}\nwindow.toggleInk=function(){var on=g()==='1';try{localStorage.setItem('ink_mode',on?'0':'1')}catch(e){}var c=document.documentElement.className;document.documentElement.className=on?c.replace(' ink',''):c+' ink';};\nif(g()==='1')document.documentElement.className+=' ink';})();\n</script>\n";
var BTN="<button onclick=\"toggleInk()\" aria-label=\"Ink mode\" title=\"Ink / Paper\" style=\"font-size:16px;padding:6px 10px;border:2px solid #000;background:#fff;color:#000;border-radius:6px;cursor:pointer;font-weight:bold\">&#9680;</button>";
function once(s,a){var i=s.indexOf(a);if(i<0){throw "missing anchor: "+a.slice(0,40);}if(s.indexOf(a,i+1)>=0){throw "not unique: "+a.slice(0,40);}return i;}
var s=fs.readFileSync("index.html","utf8");
s=s.replace("<body>\n"+SCR,"<body>"+SCR); // fix doubled newline leftover from partial run
fs.writeFileSync("index.html",s);
// index.html already has CSS+SCR+? check button
if(s.indexOf("toggleInk")<0)throw "unexpected state index.html";
var i=once(s,"<body>"+SCR);
if(s.indexOf(BTN)<0){var j=once(s,'<option value="it" id="lang-it">Italiano</option>');var k=s.indexOf("</select>",j);if(k<0)throw "no select";s=s.slice(0,k+9)+BTN+s.slice(k+9);fs.writeFileSync("index.html",s);}
console.log("index.html fixed");
function wire(p,btnAnchor){
var t=fs.readFileSync(p,"utf8");
var a=once(t,"</style>");t=t.slice(0,a)+CSS+t.slice(a);
a=once(t,"<body>\n");t=t.slice(0,a+7)+SCR+t.slice(a+7);
a=once(t,btnAnchor);
var k=t.indexOf("</select>",a);if(k<0)throw "no select after anchor in "+p;
t=t.slice(0,k+9)+BTN+t.slice(k+9);
fs.writeFileSync(p,t);console.log("wired "+p);}
wire("classic/index.html",'<option value="it">Italiano</option>');
wire("modern/index.html",'<option value="it">Italiano</option>');
console.log("U7b OK");
