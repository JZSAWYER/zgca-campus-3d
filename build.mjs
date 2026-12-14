import {build} from 'esbuild'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
const result = await build({entryPoints:['src/main.js'],minify:true,write:false,bundle:true,target:['es2020'],legalComments:'none',charset:'utf8'})
let html=fs.readFileSync('src/page.html','utf8').replace('/*CSS*/',()=>fs.readFileSync('src/style.css','utf8')).replace('/*APP*/',()=>result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script'))
const offline=process.argv.includes('--offline')
const pictures={}
for(const f of fs.readdirSync('media').filter(x=>['entry','square','joy','d5','bridge','c2','d3','flags','skywalk','dwalk','mallwalk','stores','dining','library','pool','tearoom','lecture','studio','tea','c52','court','shops','police'].includes(x.split('.')[0])&&x.endsWith('.jpg'))){
 const path='media/'+f, data=fs.readFileSync(path)
 pictures[f.split('.')[0]]=offline?'data:image/jpeg;base64,'+data.toString('base64'):'./'+path+'?v='+createHash('sha256').update(data).digest('hex').slice(0,10)
}
const resultPath=offline?(process.argv[process.argv.indexOf('--offline')+1]||'ZGCA-Campus.html'):'index.html'
html=html.replace('<script>window.onerror',()=>'<script>window.pictures='+JSON.stringify(pictures)+'</script>\n<script>window.onerror')
if(!offline)html=html.replace('</head>',`<script>
const initial=location.hash.slice(1)||'entry'
const files=${JSON.stringify(pictures)}
if(Object.hasOwnProperty.call(files,initial)){
 const hint=document.createElement('link')
 hint.rel='preload';hint.as='image';hint.href=files[initial]
 document.head.append(hint)
}
</script></head>`)
fs.writeFileSync(resultPath,html)
