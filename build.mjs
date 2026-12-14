import {build} from 'esbuild'
import fs from 'node:fs'
const result = await build({entryPoints:['src/main.js'],minify:true,write:false,bundle:true,target:['es2020'],legalComments:'none',charset:'utf8'})
let html=fs.readFileSync('src/page.html','utf8').replace('/*CSS*/',()=>fs.readFileSync('src/style.css','utf8')).replace('/*APP*/',()=>result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script'))
const offline=process.argv.includes('--offline')
const pictures={}
for(const f of fs.readdirSync('media').filter(x=>['entry','square','joy','d5','bridge','dglass','c2','sign','court'].includes(x.split('.')[0])&&x.endsWith('.jpg'))){
 const path='media/'+f
 pictures[f.split('.')[0]]=offline?'data:image/jpeg;base64,'+fs.readFileSync(path).toString('base64'):'./'+path
}
const resultPath=offline?(process.argv[process.argv.indexOf('--offline')+1]||'ZGCA-Campus.html'):'index.html'
html=html.replace('<script>window.onerror',()=>'<script>window.pictures='+JSON.stringify(pictures)+'</script>\n<script>window.onerror')
if(!offline)html=html.replace('</head>',`<script>
const initial=location.hash.slice(1)||'entry'
if(${JSON.stringify(Object.keys(pictures))}.includes(initial)){
 const hint=document.createElement('link')
 hint.rel='preload';hint.as='image';hint.href='./media/'+initial+'.jpg'
 document.head.append(hint)
}
</script></head>`)
fs.writeFileSync(resultPath,html)
