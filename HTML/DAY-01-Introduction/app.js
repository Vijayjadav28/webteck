let http=require('http');
const fs=require('fs');

http.createServer(function (req,res){
res.writeHead(200,{'content-type':'text/html'});
res.end("hello word")
}).listen(8080);


fs.readFile('demo.txt','utf8',(err,data)=>{
    console.log(data);
})