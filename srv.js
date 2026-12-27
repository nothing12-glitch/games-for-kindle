var http=require('http'),fs=require('fs'),path=require('path');
http.createServer(function(q,s){
  var f=decodeURIComponent(q.url.split('?')[0]);if(f==='/')f='/index.html';
  var p=path.join(process.cwd(),f);
  fs.readFile(p,function(e,d){if(e){s.writeHead(404);s.end();return;}
    var t=/\.html$/.test(p)?'text/html':/\.css$/.test(p)?'text/css':'application/octet-stream';
    s.writeHead(200,{'Content-Type':t+'; charset=utf-8'});s.end(d);});
}).listen(8901);
