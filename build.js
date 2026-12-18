import {cpSync,readFileSync} from 'node:fs'
import {createServer} from 'node:http'
cpSync('src','dist',{recursive:true})
if(process.argv.includes('serve'))createServer((req,res)=>{
 const file=req.url==='/'?'index.html':req.url.slice(1)
 if(!['index.html','main.js','lib.js'].includes(file))return res.writeHead(404).end()
 res.setHeader('Content-Type',file.endsWith('js')?'text/javascript':'text/html')
 res.end(readFileSync('dist/'+file))
}).listen(5173,'127.0.0.1')
