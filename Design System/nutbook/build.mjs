import { execFileSync } from 'node:child_process'
import { copyFileSync, cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const design=fileURLToPath(new URL('../',import.meta.url))
const stage=fileURLToPath(new URL('../../tmp/mari-nutbook-source/',import.meta.url))
const source=join(design,'Base nutbook','sml-ui')
const app=join(stage,'apps','nutbook')
const reuse=process.argv.includes('--reuse')
const output=join(design,'public','nutbook')
const pnpm=(args,cwd)=>process.platform==='win32'
  ?execFileSync('cmd.exe',['/d','/c','pnpm',...args],{cwd,stdio:'inherit'})
  :execFileSync('pnpm',args,{cwd,stdio:'inherit'})
if(!reuse){
  mkdirSync(stage,{recursive:true})
  const archive=join(stage,'source.tar')
  execFileSync('git',['-C',source,'archive','--format=tar','--output='+archive,'HEAD','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','tsconfig.base.json','packages','apps/nutbook'],{stdio:'inherit'})
  execFileSync('tar',['-xf',archive,'-C',stage],{stdio:'inherit'})
  pnpm(['install','--frozen-lockfile','--ignore-scripts','--registry','https://registry.npmjs.org'],stage)
  pnpm(['--filter','@smartleader/ui-tokens','build'],stage)
  pnpm(['--filter','@smartleader/ui','build'],stage)
}
if(!existsSync(join(stage,'packages','components','dist','index.js')))throw new Error('Execute o comando sem --reuse para preparar o workspace.')
for(const file of ['catalog.tsx','mari-theme.css'])copyFileSync(join(design,'nutbook',file),join(app,'src',file))
copyFileSync(join(design,'src','tokens.css'),join(app,'src','mari-tokens.css'))
for(const font of ['Alexandria.ttf','Inter.ttf'])copyFileSync(join(design,'src','assets','fonts',font),join(app,'src',font))
cpSync(join(design,'public','font-licenses'),join(app,'public','font-licenses'),{recursive:true})
writeFileSync(join(app,'index.html'),'<!doctype html><html lang="pt-BR" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Componentes Nutbook · Mari Mou</title></head><body><div id="root"></div><script type="module" src="./src/catalog.tsx"></script></body></html>')
writeFileSync(join(app,'vite.mari.config.mjs'),`import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  base: './',
  plugins: [{
    name: 'mari-nutbook-local-assets',
    enforce: 'pre',
    transform(code,id){
      if(!id.includes('/src/') || !id.endsWith('.tsx'))return
      const rewritten=code.replaceAll('"/assets/','"./assets/').replaceAll("'/assets/","'./assets/").replaceAll('\`/assets/','\`./assets/')
      return rewritten===code?undefined:rewritten
    },
  },react()],
  build: { outDir:'dist-mari' },
})
`)
execFileSync(process.execPath,[join(app,'node_modules','vite','bin','vite.js'),'build','--config','vite.mari.config.mjs','--logLevel','error'],{cwd:app,stdio:'inherit'})
cpSync(join(app,'dist-mari'),output,{recursive:true})
writeFileSync(join(output,'available.json'),JSON.stringify({catalog:'nutbook'}))
console.log('Catálogo disponível no Design System em /nutbook/index.html.')
