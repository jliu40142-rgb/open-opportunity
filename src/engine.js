// Times with offsets are instants. Day-only strings are organizer dates, NOT a guessed end-of-day instant.
export const day = (ts=Date.now()) => new Date(+ts+28800000).toISOString().slice(0,10)
export const localDay = date => date && (date.length===10 ? date : day(Date.parse(date)))
export const diff = (a,b) => Math.round((Date.parse(a)-Date.parse(b))/86400000)
export function pretty(date,year=false) {
  if(!date) return '日期待定'
  const d=localDay(date)
  return (year ? d.slice(0,4)+' 年 ' : '')+Number(d.slice(5,7))+' 月 '+Number(d.slice(-2))+' 日'+
    (date.length===10?'':' '+new Date(Date.parse(date)+28800000).toISOString().slice(11,16))
}
export function timing(row,now=Date.now()){
  const today=day(now)
  const over=d=>d.length===10 ? d<today : Date.parse(d)<=now
  const remaining=d=>diff(localDay(d),today)
  const end=row.end
  if(end && over(end))return {state:'closed',title:row.kick?'已开赛':'已截止',d:end,left:remaining(end)}
  if(row.open && (row.open.length===10?row.open>today:!over(row.open)))
    return {state:'soon',title:'即将开放',d:row.open,left:remaining(row.open)}
  if(row.kick)return {state:'contest',title:'即将开赛',d:end,left:remaining(end)}
  if(!end) return {state:'check',title:'时间待核实'}
  return {state:row.open||row.active?'open':'dated',title:row.open||row.active?'进行中':'已知截止日',d:end,left:remaining(end)}
}
export const grades=['大一','大二','大三','大四','硕士']
export const baseProfile={grade:1,hours:5,travel:'待确定',interests:['人工智能','校园社区','开源开发']}
export function match(row,p,now=Date.now()) {
  const t=timing(row,now), problems=[], checks=[], reasons=[]
  const hits=row.tags.filter(tag=>p.interests.includes(tag))
  if(row.min>p.grade) problems.push('申请时须至少读到'+grades[row.min-1]+'，当前为'+grades[p.grade-1])
  if(row.undergrad && p.grade===5) problems.push('仅限本科及以下年级')
  if(row.penultimate){
    if(p.grade<3) problems.push('按四年制本科估算，尚未进入倒数第二学年')
    else checks.push('按实际学制核对是否为倒数第二学年和预计毕业日期')
  }
  if(row.hours>p.hours) problems.push('要求每周 '+row.hours+' 小时，超过你的 '+p.hours+' 小时预算')
  else if(row.hours) reasons.push('每周 '+row.hours+' 小时，在你的时间预算内')
  if(row.travel && p.travel!=='可出境') checks.push(p.travel==='不出境'?'包含境外线下安排，先问能否远程':'境外行程需确认出行条件与时间')
  if(row.id==='grok') checks.push('大陆高校资格未明确，需向主办方确认')
  else if(row.id==='github') checks.push('核对账号使用时长和距毕业时间')
  else if(row.id==='hli') checks.push('活动日年龄有明确限制')
  else if(row.id==='ms') checks.push('需要核实创业主体资格')
  else if(row.verify) checks.push('还有身份、地区或其他限制待确认')
  if(row.kind) checks.push('非人工核对条目，请打开原文确认')
  if(hits.length)reasons.unshift('符合兴趣 · '+hits.join('、'))
  if(row.mode==='线上')reasons.push('可在线参与')
  const rank=(t.state==='closed'?-500:0)-(problems.length?160:0)
    +(t.state==='open'?40:t.state==='dated'?26:t.state==='soon'?23:8)
    +hits.length*19+(row.hours&&row.hours<=p.hours?4:0)
    +(row.mode==='线上'?3:0)+(t.left>=0&&t.left<=7?6:0)
    -(row.travel&&p.travel==='不出境'?36:0)-(row.kind?6:0)
  return {row,t,problems,checks,reasons,rank}
}

// Small on-device multinomial Naive Bayes model. Equal priors and additive smoothing.
// Character bigrams for Chinese, whole tokens for English. Never infers eligibility.
const training={
  '校园大使':['校园大使 校园代表 学生大使 大使招募 学生社群 校园负责人 组织线下工作坊 运营大学技术社区','campus ambassador student ambassadors campus lead leaders student chapter community organizer campus experts'],
  '黑客松':['黑客松 黑客马拉松 编程马拉松 极客挑战 通宵开发 组队做产品 两天原型 开发者马拉松 黑客松','hackathon hackathons buildathon hackfest devpost hack hacking demo prototype build weekend hacks'],
  '竞赛':['大学生竞赛 参赛队伍 创新挑战赛 数学建模大赛 作品提交 比赛 算法竞赛 程序设计大赛 创业比赛','competition contest competitions challenge tournament contests student prize'],
  '开源':['开源贡献 开源社区 开源项目 导师指导 代码贡献 代码仓库 开源实习 新手开发者 合并请求 编程之夏','open source opensource git mentorship contributor contributing contributors github pull request gsoc'],
  '科研':['实验室科研 暑期科研 暑研 科学研究 学术研究 科研实习 招聘研究助理 暑期实验室 论文 导师课题','research internship lab laboratory fellow research internship academic paper undergraduate fellowship'],
  '交流':['国际交流 留学交换 暑期学校 访学 海外交流 领导力峰会 交换生 夏校 青年论坛 全球青年 奖学金','exchange summit leadership conference youth scholarship international exchange study abroad summer school']
}
function tokens(text){
  const runs=text.toLowerCase().match(/[a-z0-9]+|[\u3400-\u9fff]+/g)||[]
  return runs.flatMap(w=>/^[a-z0-9]/.test(w)?[w]:Array.from({length:w.length-1},(_,i)=>w.slice(i,i+2)))
}
const vocab=new Set()
const classes=Object.entries(training).map(([label,examples])=>{
  const ts=tokens(examples.join(' ')), counts=new Map()
  for(const t of ts){vocab.add(t);counts.set(t,(counts.get(t)||0)+1)}
  return {label,counts,n:ts.length}
})
export function classify(text) {
  const ts=tokens(text).filter(t=>vocab.has(t)&&t!=='student'&&t!=='学生')
  if(!ts.length) return ''
  const scores=classes.map(c=>({label:c.label,score:ts.reduce((a,t)=>a+Math.log(((c.counts.get(t)||0)+0.2)/(c.n+0.2*vocab.size)),0)}))
  scores.sort((a,b)=>b.score-a.score)
  return scores[0].score-scores[1].score>0.38?scores[0].label:''
}
export function readNotice(text) {
  const url=text.match(/https:\/\/[^\s<>"，。；、）】]+/)?.[0]?.replace(/[).,;]+$/,'')||''
  const name=(text.replace(url,'').trim().split(/\n/)[0]||'').slice(0,94)
  const candidates=[...text.matchAll(/(20\d\d)\s*[年.\/-]\s*(\d{1,2})\s*[月.\/-]\s*(\d{1,2})日?/g)]
  const ds=candidates.filter(m=>/截止|deadline|due by|closes?/i.test(text.slice(Math.max(0,m.index-16),m.index)+text.slice(m.index+m[0].length,m.index+m[0].length+10)))
  const m=ds.length===1?ds[0]:null
  let end=m?[m[1],m[2].padStart(2,'0'),m[3].padStart(2,'0')].join('-'):''
  if(end && (!Number.isFinite(Date.parse(end)) || new Date(end).toISOString().slice(0,10)!==end)) end=''
  return {url,name,end,group:classify(text)}
}
export function cleanUrl(raw){
  if(!URL.canParse(raw))return ''
  const u=new URL(raw)
  return u.protocol==='https:'&&!u.username&&!u.password?u.href:''
}
export const keyOf=url=>new URL(url).hostname.endsWith('.devpost.com')?new URL(url).hostname:
  new URL(url).origin+new URL(url).pathname.replace(/\/$/,'')
export function mergeRows(...lists){
  const unique=new Map()
  for(const row of lists.flat()) {
    const k=keyOf(row.url)
    if(!unique.has(k)) unique.set(k,row)
  }
  return [...unique.values()]
}
export function search(entries,query){
  const q=query.trim().toLowerCase()
  if(!q)return entries
  const online=/线上|远程|不出国|不用出国|online|remote/.test(q)
  const solo=/单人|一个人|独立参赛|solo/.test(q)
  const ai=/人工智能|大模型|\bai\b/.test(q)
  const group=classify(q.replace(/单人参赛|独立参赛|一个人参加/g,""))
  const textMatches=entry=>[entry.row.name,entry.row.org,entry.row.group,entry.row.place,entry.row.mode,entry.row.summary,...entry.row.tags].join(' ').toLowerCase().includes(q)
  const literal=entries.filter(textMatches)
  if(literal.length && !online && !solo && !ai) return literal
  if(!(online||solo||ai||group))return literal
  const terms=q.replace(/online|remote|solo|\bai\b/g,' ').match(/[a-z0-9+.#-]{2,}/g)||[]
  return entries.filter(e=>{
    const r=e.row
    return (!online||r.mode==='线上')&&(!solo||r.solo)&&(!ai||r.tags.includes('人工智能')||/\bai\b/i.test(r.name))&&
      (!group||r.group===group||textMatches(e))&&terms.every(t=>classify(t)||[r.name,r.org].join(' ').toLowerCase().includes(t))
  })
}

const escapeICS=s=>s.replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/[;,]/g,'\\$&')
const stamp=d=>new Date(d).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')
function fold(line){
  const encoder=new TextEncoder()
  let n=0,out=''
  for(const c of line){
    const len=encoder.encode(c).length
    if(n+len>75){out+='\r\n ';n=1}
    n+=len;out+=c
  }
  return out
}
export function ics(r,now=Date.now()){
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//OpenOpportunity//Radar//ZH','CALSCALE:GREGORIAN']
  for(const [when,label] of [[r.open,'开放'],[r.end,r.kick?'开赛':'截止']]){
    if(!when|| (when.length===10?when<day(now):Date.parse(when)<=now))continue
    const isDay=when.length===10
    const title=r.name+' · '+label+(isDay?'（时刻待核实）':'')
    lines.push('BEGIN:VEVENT','UID:'+r.id+'-'+(when===r.open?'open':'end')+'@openopportunity','DTSTAMP:'+stamp(now),
      isDay?'DTSTART;VALUE=DATE:'+when.replaceAll('-',''):'DTSTART:'+stamp(when),
      'SUMMARY:'+escapeICS(title),'DESCRIPTION:'+escapeICS(r.tip+'\n'+r.url),'URL:'+r.url,
      'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:'+escapeICS(title),'END:VALARM','END:VEVENT')
  }
  lines.push('END:VCALENDAR')
  return lines.map(fold).join('\r\n')+'\r\n'
}
