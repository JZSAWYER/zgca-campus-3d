import {build} from 'esbuild'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
const result = await build({entryPoints:['src/main.js'],minify:true,write:false,bundle:true,target:['es2020'],legalComments:'none',charset:'utf8'})
let html=fs.readFileSync('src/page.html','utf8').replace('/*CSS*/',()=>fs.readFileSync('src/style.css','utf8')).replace('/*APP*/',()=>result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script'))
const offline=process.argv.includes('--offline')
const pictures={}
// Rebuilt Zone C core, θ sunken plaza, C6 pavilion, C1–C3 apartment plaza & Zone D sunken atrium stations
// open directly in live 3D WebGL so outdated pre-rebuild static JPEGs do not mask the updated 3D geometry.
const panoramas=[
 'skywalk',
 'tea','lift','teacorner','teastairs','tearoom',
 'mallwalk','stores','joy'
]
// Only the 2:1 images are viewable panoramas. A missing station fails the
// build instead of leaving an unexplained gap in the navigation.
for(const id of panoramas.sort()){
 const path='media/'+id+'.jpg', data=fs.readFileSync(path)
 pictures[id]=offline?'data:image/jpeg;base64,'+data.toString('base64'):'./'+path+'?v='+createHash('sha256').update(data).digest('hex').slice(0,10)
}
const resultPath=offline?(process.argv[process.argv.indexOf('--offline')+1]||'ZGCA-Campus.html'):'index.html'
html=html.replace('<script>window.onerror',()=>'<script>window.pictures='+JSON.stringify(pictures)+'</script>\n<script>window.onerror')
if(!offline)html=html.replace('</head>',`<script>
const initial=location.hash.slice(1)||'entry'
const files=${JSON.stringify(pictures)}
if(location.protocol!=="file:"&&Object.hasOwnProperty.call(files,initial)){
 const hint=document.createElement('link')
 hint.rel='preload';hint.as='image';hint.href=files[initial]
 document.head.append(hint)
}
</script></head>`)
fs.writeFileSync(resultPath,html)
