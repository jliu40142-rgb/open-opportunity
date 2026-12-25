import {createServer} from 'node:http'
const arg=process.argv.indexOf('--port')
const port=Number(arg>0?process.argv[arg+1]:process.env.PORT)||3000
const site = await import('../worker/index.js')
createServer(async (req,res)=>{
 const path=new URL(req.url,'http://'+req.headers.host)
 const request=new Request(path,{method:req.method,headers:req.headers,...(req.method==='POST'?{body:req,duplex:'half'}:{})})
 const response=await site.default.fetch(request,{XAI_API_KEY:process.env.XAI_API_KEY,XAI_MODEL:process.env.XAI_MODEL})
 res.writeHead(response.status,Object.fromEntries(response.headers))
 res.end(new Uint8Array(await response.arrayBuffer()))
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port))
