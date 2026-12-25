import {readFileSync, writeFileSync,mkdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const read=file=>readFileSync('src/'+file,'utf8')
const client=['catalog.js','engine.js','icons.js','app.js'].map(name=>read(name).replace(/^export /gm,'')).join('\n')
const html=read('index.html').replace('/*STYLE*/',()=>read('style.css')).replace('/*APP*/',()=>"'use strict';\n"+client)
mkdirSync('worker',{recursive:true})
writeFileSync('worker/index.js',read('server.js')+'\nexport default handler('+JSON.stringify(html)+')\n')
if(process.argv[2])writeFileSync(process.argv[2],html.replace("const inBrowser=location.protocol==='https:'||location.protocol==='http:'","const inBrowser=false"))

