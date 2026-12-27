var fs=require("fs");
function rd(p){return fs.readFileSync(p,"utf8")}
function wr(p,s){fs.writeFileSync(p,s)}
function must(s,a,p){if(s.indexOf(a)<0)throw "MISS "+p+" :: "+a.slice(0,50);}
var NS='<noscript><div style="border:3px solid #000;padding:12px;margin:10px 0;background:#eee"><b>JavaScript is switched off.</b><br>English: interactive parts of this page need JavaScript, but every quest, riddle and story page works without it. Українською: інтерактив потребує JavaScript, проте всі квести, загадки та історії працюють і без нього.</div></noscript>';
var BIG="<script>(function(){var v=null;try{v=localStorage.getItem('big_text')}catch(e){}if(v==='1')document.documentElement.className+=' big';window.toggleBig=function(){var on=null;try{on=localStorage.getItem('big_text')}catch(e){}var is=on==='1';try{localStorage.setItem('big_text',is?'0':'1')}catch(e){}var c=document.documentElement.className;document.documentElement.className=is?c.replace(' big',''):c+' big';};})();</script>";
var BIGBTN="<button onclick=\"toggleBig()\" aria-label=\"Big text\" title=\"Big text\" style=\"font-size:16px;padding:6px 10px;border:2px solid #000;background:#fff;color:#000;border-radius:6px;cursor:pointer;font-weight:bold\">A+</button>";
var BIGCSS="html.big body{font-size:27px;line-height:1.75}html.big button,html.big a.btn,html.big a.choice{font-size:20px}\n";
function noscript(p,anchor){var s=rd(p);if(s.indexOf("<noscript>")>=0){console.log(p+" has noscript");return;}must(s,anchor,p);s=s.replace(anchor,anchor+NS);wr(p,s);console.log("noscript "+p);}
function big(p,btnAnchor){
var s=rd(p);
must(s,"</style>",p);s=s.replace("</style>",BIGCSS+"</style>");
if(s.indexOf("toggleBig")<0){must(s,"<body>",p);var i=s.indexOf("<body>")+6;s=s.slice(0,i)+BIG+s.slice(i);}
if(btnAnchor){must(s,btnAnchor,p);s=s.replace(btnAnchor,btnAnchor+BIGBTN);}
wr(p,s);console.log("bigtext "+p);}
noscript("index.html","<body>");
noscript("classic/index.html","<body>");
noscript("modern/index.html","<body>");
noscript("records.html","<body>");
noscript("stats.html","<body>");
noscript("guide.html","<body>");
big("classic/index.html",'title="Ink / Paper" style="font-size:16px;padding:6px 10px;border:2px solid #000;background:#fff;color:#000;border-radius:6px;cursor:pointer;font-weight:bold">&#9680;</button>');
big("modern/index.html",'title="Ink / Paper" style="font-size:16px;padding:6px 10px;border:2px solid #000;background:#fff;color:#000;border-radius:6px;cursor:pointer;font-weight:bold">&#9680;</button>');
big("records.html",null);
big("stats.html",null);
big("guide.html",null);
var sw=rd("sw.js");
sw=sw.replace("kindle-games-v5.10","kindle-games-v5.11");
wr("sw.js",sw);
console.log("U13 OK");
