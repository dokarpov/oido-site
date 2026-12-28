// OIDO-9. Node 24 + Playwright. Pass a Framer export of OidoFieldReview.tsx.
// No requests leave the browser. The browser context is disposable.
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {stripTypeScriptTypes} from 'node:module'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)('playwright')
const s=readFileSync(process.argv[2],'utf8')
const model=s.slice(s.indexOf('type TillPayment'),s.indexOf('function BillDesk'))+s.slice(s.indexOf('function tillStore('),s.indexOf('function Till('))
const js=stripTypeScriptTypes(model)+'\nwindow.save=tillStore'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:process.env.CHROMIUM_FLAGS?.split(' ')||[]})
try{
 const ctx=await browser.newContext()
 await ctx.route('**/*',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><title>Till test</title>'}))
 await ctx.addInitScript({content:js})
 const a=await ctx.newPage(),b=await ctx.newPage()
 const url='https://till.test/'
 await Promise.all([a.goto(url),b.goto(url)])
 const call=(tab,...args)=>tab.evaluate(args=>window.save(...args),args)
 const read=async tab=>(await call(tab)).rows[1]
 const id='W-725'
 const race=await Promise.all([a,b].map(tab=>call(tab,id,1,'card',0,3000)))
 assert.equal(race.filter(x=>x.changed).length,1)
 await a.reload()
 assert.equal((await read(a)).due,4854)
 assert.equal((await call(b,id,1,'cash',8000)).changed,false)
 await call(b,id,2,'unknown',0,1000)
 await b.reload()
 assert.equal((await read(a)).held,1000)
 assert.equal((await call(b,id,3,'cash',5000)).changed,false)
 assert.equal((await call(a,'',0,'reset',0,0,'1,3')).changed,false)
 await call(a,id,3,'released')
 await call(b,id,4,'cancel')
 assert.equal((await read(a)).due,4854)
 await call(a,id,5,'cash',5000)
 await b.reload()
 const paid=await read(b)
 assert.equal(paid.status,'paid')
 assert.deepEqual(paid.payments.map(p=>[p.method,p.amount,p.received-p.amount]),[['Card',3000,0],['Cash',4854,146]])
 assert.equal((await call(a,'',0,'reset',0,0,'1,5')).changed,false)
 assert.equal((await call(a,'',0,'reset',0,0,'1,6')).changed,true)
 assert.equal((await read(b)).due,7854)
 assert.equal((await call(b,id,1,'card')).changed,false)
 console.log('13 storage assertions passed')
}finally{await browser.close()}