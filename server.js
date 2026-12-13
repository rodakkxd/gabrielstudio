const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, 'public');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2','.txt':'text/plain'};
const files = new Set(fs.readdirSync(root));
const port = Number(process.env.PORT || 3210);
http.createServer((req,res)=>{
  const url = req.url.split('?')[0];
  const file = url === '/' ? 'index.html' : url.slice(1);
  if (!files.has(file)) return res.writeHead(404).end();
  fs.readFile(path.join(root,file),(error,data)=>{
    if(error) return res.writeHead(500).end();
    res.writeHead(200,{'Content-Type':types[path.extname(file)]});
    res.end(data);
  });
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
