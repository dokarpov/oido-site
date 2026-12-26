// OIDO-9 · Session-only Framer logic snapshot. Run with node <this-file>.
// Optional argument: exported OidoFieldReview.tsx. Fails if the tested logic differs.
// No terminal, network, persistent storage or real payment.
import { readFileSync } from "node:fs"
import { strictEqual } from "node:assert"

function model() {
const tillSeed=[
 {id:"W-728",table:"Mesa 14",due:82000,rev:1,status:"open",method:"",received:0},
 {id:"W-725",table:"Mesa 25",due:7854,rev:1,status:"open",method:"",received:0}
].map(b=>({...b,total:b.due,held:0,payments:[]}))
function tenderCents(raw=""){
 const v=raw.trim().replace(",",".")
 if(!/^\d{1,6}(\.\d{1,2})?$/.test(v))return -1
 const [whole,fraction=""]=v.split(".")
 return Number(whole)*100+Number(fraction.padEnd(2,"0"))
}
function tillChange(rows=tillSeed,id="",rev=0,event="",amount=0,share=0){
 const b=rows.find(x=>x.id===id)
 if(!b||b.rev!==rev||b.status==="paid")return rows
 const pending=b.status==="pending"
 if(pending ? !["resolved","released"].includes(event) : !["card","cash","unknown","cancel","decline"].includes(event))return rows
 const part=pending?b.held:share===0?b.due:share
 if(!Number.isSafeInteger(part)||part<=0||part>b.due)return rows
 if(event==="cash"&&(!Number.isSafeInteger(amount)||amount<part||amount>99999999))return rows
 const success=["resolved","cash","card"].includes(event)
 const method=event==="cash"?"Cash":"Card"
 const received=event==="cash"?amount:part
 const payments=success?[...b.payments,{rev,amount:part,method,received}]:b.payments
 const due=b.due-(success?part:0)
 const status=event==="unknown"?"pending":due===0?"paid":"open"
 return rows.map(x=>x.id!==id?x:{...x,rev:x.rev+1,status,due,held:status==="pending"?part:0,payments,method:payments.length>1?"Split":payments[0]?.method||"",received:success?received:b.received})
}
function tillMatch(q="",b=tillSeed[0]){
 const term=q.trim().toLowerCase().replace(",",".").replace(/€/g,"").trim()
 return (b.table+" "+b.id+" "+(b.due/100).toFixed(2)+" "+(b.total/100).toFixed(2)).toLowerCase().includes(term)
}
return { tillSeed, tenderCents, tillChange, tillMatch }
}

if (process.argv[2]) {
 const source=readFileSync(process.argv[2],"utf8")
 const fragment=source.slice(source.indexOf("const tillSeed"),source.indexOf("function BillDesk")).replace(" as TillPayment[]","").trim()
 const code=model.toString()
 strictEqual(fragment,code.slice(code.indexOf("const tillSeed"),code.indexOf("return { tillSeed")).trim())
}

const { tillSeed, tenderCents, tillChange, tillMatch }=model()
let n=0
function check(value,msg){if(!value)throw Error(msg);n++}
const apply=(rows,event,amount=0,part=0,rev=rows[1].rev)=>tillChange(rows,"W-725",rev,event,amount,part)
const first=apply(tillSeed,"card",0,3000)
check(first[1].due===4854&&first[1].payments.length===1,"first share")
check(first[0]===tillSeed[0],"table isolation")
check(apply(first,"cash",7854,7854,1)===first,"stale revision")
check(apply(first,"cash",4853)===first,"insufficient cash")
for(const v of [-1,4855,1.1,NaN])check(apply(first,"card",0,v)===first,"invalid share")
for(const e of ["cancel","decline"]){const b=apply(first,e)[1];check(b.due===4854&&b.payments.length===1&&b.status==="open",e)}
const hold=apply(first,"unknown",0,1000)
check(hold[1].held===1000&&hold[1].due===4854,"unknown")
for(const e of ["card","cash","unknown"])check(apply(hold,e,5000)===hold,"lock")
const resolved=apply(hold,"resolved")
check(resolved[1].due===3854&&apply(resolved,"resolved")===resolved,"resolve once")
const release=apply(hold,"released")
check(release[1].due===4854&&release[1].held===0,"release")
const end=apply(release,"cash",5000)
const bill=end[1],last=bill.payments[1]
check(last.received-last.amount===146&&bill.due===0&&bill.status==="paid","change")
check(bill.payments.reduce((a,p)=>a+p.amount,0)===7854,"conservation")
check(apply(end,"card")===end,"duplicate")
check(tenderCents("30,00")===3000&&tenderCents("3.003")===-1,"decimal")
check(tillMatch("78,54",first[1])&&tillMatch("48.54",first[1]),"search")
console.log(n, "cashier assertions passed")
