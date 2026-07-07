const http=require('http');
const math=require('./math');
console.log('Addition:',math.add(10,5));
console.log('Subtraction:',math.subtract(10,5));
http.createServer((req,res)=>{
res.writeHead(200,{'Content-Type':'text/plain'});
if(req.url==='/')res.end('Welcome to My Node.js Server');
else if(req.url==='/about')res.end('This is the About Page');
else res.end('404 Not Found');
}).listen(5000,()=>console.log('Server running on port 5000'));