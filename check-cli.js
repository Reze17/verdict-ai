const fs=require('node:fs'), assert=require('node:assert/strict'), path=require('node:path')
const {execFileSync}=require('node:child_process')
const cwd=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'verdict-'))
const mock=path.join(cwd,'mock.js')
fs.writeFileSync(mock,`global.fetch=async(url,{body})=>{
const {model,messages}=JSON.parse(body)
require('node:assert')(messages.length===2&&messages.every(m=>m.content))
return {ok:true,json:async()=>({choices:[{message:{content:model==='classifier'?'Pass':'{}'}}]})}
}`)
function run(...args){
execFileSync(process.execPath,['-r',mock,path.join(__dirname,'run.js'),...args],{cwd,env:{API_KEY:'fake',BASE_URL:'https://example.invalid'}})
return JSON.parse(fs.readFileSync(path.join(cwd,args[0]+'.json')))
}
assert.deepEqual(run('demo'),require('./demo.json'))
assert.deepEqual(run('live','a','b','c'),Array.from({length:60},()=>['{}','{}','{}']))
assert.deepEqual(run('triage','classifier').results.map(r=>[r.correct,r.total]),[[3,12],[3,12]])
console.log('Demo reproduced. Mock model and triage checks passed.')
