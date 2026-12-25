import test from 'node:test'
import assert from 'node:assert/strict'
import {catalog,groups} from '../src/catalog.js'
import {baseProfile,match,search,day,timing,ics,localDay,pretty,readNotice,cleanUrl,mergeRows,classify} from '../src/engine.js'
import {handler,feedRows,feeds,grokRows} from '../src/server.js'
const today=Date.parse('2026-12-25T13:00:00Z')
const get=id=>catalog.find(x=>x.id===id)
const ranked=catalog.map(c=>match(c,baseProfile,today)).sort((a,b)=>b.rank-a.rank)
test('catalog links, task lists and date ranges are complete',()=>{
  assert.equal(catalog.length,20)
  assert.equal(mergeRows(catalog,catalog).length,20)
  assert.equal(new Set(catalog.map(r=>r.id)).size,20)
  for(const r of catalog){
    assert.ok(cleanUrl(r.url))
    assert.ok(groups.includes(r.group))
    assert.equal(r.tasks.length,3)
    if(r.open)assert.ok(Date.parse(r.open)<Date.parse(r.end))
    if(r.end)assert.ok(Number.isFinite(Date.parse(r.end)))
    if(r.more)assert.ok(cleanUrl(r.more))
  }
})
test('Beijing rollover and exact offsets including Pacific Standard Time',()=>{
  assert.equal(day(Date.parse('2026-12-31T16:00:00Z')),'2027-01-01')
  assert.equal(localDay(get('apple').end),'2027-03-01')
  assert.equal(pretty(get('google').end),'3 月 31 日 02:00')
  assert.equal(pretty(get('forge').end),'12 月 28 日 01:00')
})
test('dates without times do not expire at midnight of the listed day',()=>{
  assert.equal(timing(get('grok'),today).left,11)
  assert.equal(timing(get('grok'),Date.parse('2027-01-05T15:59:59Z')).state,'open')
  assert.equal(timing(get('grok'),Date.parse('2027-01-05T16:00:00Z')).state,'closed')
  assert.equal(timing(get('epfl'),today).state,'check')
  assert.equal(timing(get('comap'),today).state,'dated')
})
test('exact boundary behavior for open and close',()=>{
  const r=get('google')
  assert.equal(timing(r,Date.parse(r.open)-1).state,'soon')
  assert.equal(timing(r,Date.parse(r.open)).state,'open')
  assert.equal(timing(r,Date.parse(r.end)).state,'closed')
})
test('unknown location is not a confirmed match',()=>{
  assert.equal(ranked[0].row.id,'grok')
  assert.ok(ranked[0].checks.some(x=>x.includes('大陆高校')))
  assert.ok(match(get('grok'),{...baseProfile,hours:3},today).problems.length)
  assert.ok(match(get('epfl'),baseProfile,today).problems.length)
  assert.equal(match(get('epfl'),{...baseProfile,grade:2},today).problems.length,0)
})
test('honors compound search and names',()=>{
  const data=search(ranked,'线上 AI 黑客松')
  assert.equal(data.length,3)
  assert.ok(data.every(e=>e.row.mode==='线上'&&e.row.group==='黑客松'&&e.row.tags.includes('人工智能')))
  assert.equal(search(ranked,'Grok')[0].row.id,'grok')
  assert.equal(search(ranked,'no-such-topic-847').length,0)
})
test('in-device topic classifier can abstain',()=>{
  for(const [text,label] of [['大学校园大使招募','校园大使'],['Join a student hackathon','黑客松'],['开源项目','开源'],['暑期科研','科研'],['青年论坛交流','交流'],['数学建模竞赛','竞赛'],['XYY123','']])assert.equal(classify(text),label)
})
test('notice parsing ignores invalid dates, missing years and bare start dates',()=>{
  assert.equal(readNotice('AI 竞赛\n2027年2月30日截止').end,'')
  assert.equal(readNotice('申请截止 1月6日').end,'')
  assert.equal(readNotice('活动 2027年1月1日').end,'')
  assert.equal(readNotice('截止 2027-02-18 或截止 2027-02-20').end,'')
  const record=readNotice('春季校园大使\n截止 2027年1月5日\nhttps://example.org/abc。')
  assert.equal(record.end,'2027-01-05')
  assert.equal(record.url,'https://example.org/abc')
})
test('reject unsafe links',()=>{
  for(const value of ['http://untrusted','javascript:alert(1)','data:text/plain,abc','https://user:pass@example.com','bad'])assert.equal(cleanUrl(value),'')
})
test('iCalendar uses UTC for instants and preserves date-only fields',()=>{
  const g=ics(get('grok'),today)
  assert.match(g,/DTSTART;VALUE=DATE:20270105/)
  assert.equal(g.match(/BEGIN:VEVENT/g).length,1)
  assert.match(g,/TRIGGER:-P1D/)
  assert.ok(g.split('\r\n').every(l=>Buffer.byteLength(l)<=75))
  const google=ics(get('google'),today)
  assert.match(google,/DTSTART:20270330T180000Z/)
  assert.equal(google.match(/BEGIN:VEVENT/g).length,2)
})
test('deduplication preserves editorial data on repeat scans',()=>{
  const h={id:123,title:'Example',open_state:'open',url:'https://cosmohacks.devpost.com/',submission_period_dates:'Dec 19, 2026 - Jan 18, 2027',displayed_location:{location:'Online'}}
  const r=feedRows('devpost',{hackathons:[h,{...h,url:'https://example.org/'},{...h,open_state:'closed'}]},today)
  assert.equal(r.length,1)
  assert.equal(r[0].end,'2027-01-18')
  assert.equal(mergeRows(catalog,r).length,20)
  assert.equal(mergeRows(catalog,r).find(x=>x.id==='cosmo').end,get('cosmo').end)
  const [other]=feedRows('devpost',{hackathons:[{...h,submission_period_dates:'Dec 19 - 30, 2026'}]},today)
  assert.equal(other.open,'2026-12-19')
})
test('algorithm contest starts are not application deadlines',()=>{
  const sample={id:1,name:'Contest',phase:'BEFORE',startTimeSeconds:today/1000+600,durationSeconds:7200}
  const records=feedRows('codeforces',{status:'OK',result:[sample,{...sample,phase:'FINISHED'}]},today)
  assert.equal(records.length,1)
  assert.equal(timing(records[0],today).state,'contest')
  assert.match(ics(records[0],today),/开赛/)
})
test('one failed source does not discard the other',async t=>{
  t.mock.method(globalThis,'fetch',async url=>url.includes('devpost')?new Response('',{status:503}):Response.json({status:'OK',result:[]}))
  const result=await feeds(today)
  assert.equal(result[0].error,'HTTP 503')
  assert.deepEqual(result[1].rows,[])
})
test('no-key configuration hides the paid option, and wrong origin is rejected',async()=>{
  const worker=handler('test')
  const base='https://example.org/api/'
  assert.deepEqual(await (await worker.fetch(new Request(base+'config'))).json(),{grok:false})
  assert.equal((await worker.fetch(new Request(base+'grok',{method:'POST'}))).status,503)
  assert.equal((await worker.fetch(new Request(base+'grok',{method:'POST'}),{XAI_API_KEY:'test-value'})).status,403)
})
test('model records validate links and dates, without calling a paid service',()=>{
  const sample={name:'Demo',group:'科研',url:'https://example.org/lab',summary:'摘要',rule:'待核实',end:'2027-02-30'}
  const list=grokRows({output:[{type:'message',content:[{type:'output_text',text:JSON.stringify([sample,{...sample,url:'javascript:alert(0)'}])}]}]},today)
  assert.equal(list.length,1)
  assert.equal(list[0].end,'')
  assert.equal(list[0].kind,'Grok')
})
