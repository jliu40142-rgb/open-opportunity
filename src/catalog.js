// Source review date. A date without a time always stays a calendar date.
export const reviewed = '2026-12-25'
export const groups = ['校园大使','黑客松','竞赛','开源','科研','交流']
export const interests = ['人工智能','校园社区','开源开发','应用开发','数学建模','科研','创业','国际交流']
export const catalog = [
  {
    id:'grok', name:'Grok Campus Lead', org:'Grok', group:'校园大使', mode:'混合', place:'校园 · 旧金山', support:'启动会差旅', tags:['人工智能','校园社区','国际交流'],
    open:'2026-12-14', end:'2027-01-05', event:'春季招募', hours:5, travel:true, verify:true,
    summary:'在学校组织 AI 工作坊和黑客松，入选者可获活动经费支持及旧金山启动会差旅资助。',
    rule:'面向在校大学生，每周投入 5 小时，需完成申请并同意行为准则。官网未说明中国大陆高校是否可参加，也未明确能否远程出席启动会。',
    tip:'先向主办方确认地区资格与缺席启动会的处理方式。官网只写了 1 月 5 日，别等到最后一天。',
    tasks:['核实高校地区限制与启动会出席要求','写一份 5 小时内可执行的校园工作坊方案','准备真实作品链接并完成官方申请'],
    url:'https://grok.com/campus-leads'
  },
  {
    id:'sw',name:'全国大学生软件创新大赛',org:'示范性软件学院联盟',group:'竞赛',mode:'混合',place:'中国',support:'免报名费',tags:['人工智能','应用开发'],
    open:'2026-10-30',end:'2027-01-15T18:00:00+08:00',event:'第 20 届 · 报名及初赛作品',source:'西安交通大学软件学院通知',
    summary:'围绕学习、日常、影像或健康场景开发 AI 应用。报名和初赛作品同步截止。',
    rule:'面向普通高校在籍学生。每支队伍含 1 名队长、最多 3 名其他学生和 2 名指导教师。允许跨校组队，每人限一队。决赛差旅食宿自理。',
    tip:'先找校内负责老师确认校内节点和证明格式。通知中的 18:00 按中国当地时间处理。',
    tasks:['查看赛题及技术要求，确定组队分工','准备参赛证明和声明','在报名截止前提交初赛作品'],
    url:'https://se.xjtu.edu.cn/info/1102/4079.htm'
  },
  {
    id:'cosmo',name:'Cosmo Hacks 2026',org:'Cosmo Hacks',group:'黑客松',mode:'线上',place:'线上',support:'免费参赛',tags:['校园社区','应用开发'],
    open:'2026-12-19T10:00:00-06:00',end:'2027-01-18T16:00:00-06:00',event:'College+ 组',solo:true,
    summary:'给学生或社区做一款能用的工具。支持单人参赛，作品要有公开仓库和 2 至 3 分钟演示。',
    rule:'面向 13 岁及以上学生，大学组队员须来自同组别，1 至 4 人。要求在规定时段内创作。可用 AI 辅助，但要能解释实现和 AI 的贡献。',
    tip:'以一次真实试用串起演示。保留修改记录，逐项列清自己完成和 AI 辅助的部分。时间按美中标准时间换算。',
    tasks:['核对分组和作品起始时间','提交公开 GitHub 仓库并注明外部资源','附上 2 至 3 分钟演示视频'],
    url:'https://cosmohacks.devpost.com/rules'
  },
  {
    id:'forge',name:'ForgeHacks December 2026',org:'ForgeHacks',group:'黑客松',mode:'线上',place:'线上',support:'免费参赛',tags:['人工智能','应用开发'],solo:true,
    open:'2026-12-20T12:00:00-05:00',end:'2026-12-27T12:00:00-05:00',event:'作品提交',
    summary:'用 AI 解决一个实际问题。重点是作品本身如何利用 AI，以及你能否解释技术选择。',
    rule:'在校学生 1 至 4 人组队，适用最低年龄与地区限制。作品主要部分应在比赛期间完成，既有项目须说明新增部分。',
    tip:'优先缩小范围，演示一个完整的使用流程。仅用 AI 写代码不能代替作品里的 AI 功能。',
    tasks:['核对地区和参赛时段','记录本次新增功能与模型输入输出','检查评委能否访问代码和演示'],
    url:'https://forgehacks-december-2026.devpost.com/rules'
  },
  {
    id:'agent',name:'Open Agentic Web Challenge',org:'Cognizant',group:'黑客松',mode:'线上',place:'线上',tags:['人工智能','开源开发','应用开发'],solo:true,
    open:'2026-11-11T20:00:00-08:00',end:'2027-01-11T08:00:00-08:00',event:'作品提交',verify:true,
    summary:'让 AI 智能体也能操作你的网站。参赛站点需要公开访问，并符合指定的开放网络规范。',
    rule:'参赛者需达到居住地法定成年年龄并满足地区要求。必须对照比赛启动时发布的规范，不能只提交项目介绍。',
    tip:'先选一个智能体能独立完成的任务，再逐条比对标准。演示站点不要放入任何账号密钥。',
    tasks:['核对地区和参赛身份限制','按规范实现一个可复现的网页任务','测试公开链接并按规则提交'],
    url:'https://cognizant-agenticweb.devpost.com/rules'
  },
  {
    id:'syntax',name:'Syntax Hacks 2026',org:'Syntax Hacks',group:'黑客松',mode:'线上',place:'线上',tags:['应用开发'],solo:true,support:'免费参赛',
    active:true,end:'2027-01-17T17:00:00-05:00',event:'作品提交',
    summary:'从网站到游戏，主题和技术栈不限。适合第一次把软件作品部署上线的学生。',
    rule:'面向年满 13 岁的高中及大学生，1 至 4 人。代码、设计和内容都需在赛事规定时段内完成，必须标注第三方资源以及 AI 的用途。',
    tip:'先查比赛起始时间。评委要能打开在线演示和附带运行说明的公开代码链接。',
    tasks:['对照规则确认开工日期','准备公开演示、仓库与 README','注明外部素材、依赖和 AI 工具'],
    url:'https://syntax-hacks-2026.devpost.com/rules'
  },
  {
    id:'ecom',name:'全国大学生电子商务三创赛',org:'三创赛',group:'竞赛',mode:'混合',place:'中国',tags:['创业','应用开发'],
    open:'2026-11-01',end:'2027-01-20',event:'第 17 届 · 团队报名',source:'上海工程技术大学通知',verify:true,
    summary:'把产品做成有用户、有验证过程的创业方案。3 至 5 人组队，学校审核通过后报名才生效。',
    rule:'适用于普通高校全日制在校学生，专业不限。此处为高校发布的赛事时间，所在学校的校内截止日可能更早。',
    tip:'先查本校教务或团委的通知，确认校赛负责人和参赛赛道。',
    tasks:['确认本校是否组织和本校截止日','组建 3 至 5 人团队并完成个人注册','由队长提交，跟进校内审核'],
    url:'https://www.sues.edu.cn/9a/bc/c271a301756/page.htm'
  },
  {
    id:'twilio',name:'Twilio Voice AI Hackathon',org:'Twilio',group:'黑客松',mode:'线上',place:'线上',tags:['人工智能','应用开发'],solo:true,verify:true,
    open:'2026-12-01T09:00:00-08:00',end:'2027-01-25T17:00:00-08:00',event:'注册与提交',
    summary:'用 Twilio 的语音技术构建能实时对话的 AI 助手，展示一段真实的交互过程。',
    rule:'需达到居住地法定成年年龄并满足地区条件。必须按规则使用指定的 Twilio 技术，试用账号不能使用所有功能。',
    tip:'先核对服务在所在地是否可用，再验证试用额度和实际成本。',
    tasks:['阅读地区限制和产品要求','测通一个语音交互回合','整理演示和提交材料'],
    url:'https://twilio.devpost.com/rules'
  },
  {
    id:'comap',name:'MCM / ICM 2027',org:'COMAP',group:'竞赛',mode:'线上',place:'线上',tags:['数学建模'],solo:true,undergrad:true,
    end:'2027-01-28T15:00:00-05:00',event:'美赛 · 注册截止',
    summary:'与同校同学用数学模型回答开放问题，最终提交论文。每队注册费 100 美元。',
    rule:'本科及以下同校学生 1 至 3 人，每人一队，由本校顾问在截止前完成注册。此处标注的时间是注册节点，不是论文提交节点。',
    tip:'向学院询问是否统一组织和报销。注意主办方对工具使用和独立完成的规定。',
    tasks:['落实同校顾问与组员','核实校内报名截止和费用','由顾问完成注册并留存队号'],
    url:'https://contest.comap.com/undergraduate/contests/mcm/instructions.php'
  },
  {
    id:'ms',name:'Microsoft Imagine Cup 2027',org:'Microsoft',group:'竞赛',mode:'待核实',place:'国际赛事',tags:['人工智能','创业'],verify:true,
    open:'2026-11-02',end:'2027-02-28',event:'创业项目申请',
    summary:'面向创业团队的产品竞赛。申请涉及公司信息、Azure 订阅和账户资格验证。',
    rule:'需要获授权的代表注册，准备创业团队信息、业务验证材料以及有效 Azure 订阅 ID。仅有在校身份不能据此判断资格。',
    tip:'先核对官方规则里的主体、赛道与地区条件，完成账户审核后再准备参赛内容。',
    tasks:['确认创业主体和赛道资格','申请并等待账户验证','核对 Azure 信息与演示材料'],
    url:'https://imaginecup.microsoft.com/default.aspx'
  },
  {
    id:'apple',name:'Swift Student Challenge',org:'Apple',group:'竞赛',mode:'线上',place:'线上',tags:['应用开发'],solo:true,
    open:'2027-02-08',end:'2027-02-28T23:59:00-08:00',event:'2027 作品提交',
    summary:'用 Swift 做一个能让评委亲手体验的应用。2027 年可面向不同 Apple 平台创作。',
    rule:'中国大陆最低年龄为 14 岁。需符合学生身份要求，注册 Apple 开发者账号，且不得是全职开发者。另有限制以当期条款为准。',
    tip:'核实开发工具和可用设备，提交前断网测试核心体验。',
    tasks:['核对账号、设备及学生资格','完成独立作品并标明外部资源','按要求打包并测试后提交'],
    url:'https://developer.apple.com/swift-student-challenge/policy/',more:'https://developer.apple.com/swift-student-challenge/'
  },
  {
    id:'google',name:'Google Summer of Code',org:'Google',group:'开源',mode:'线上',place:'远程',support:'项目津贴',tags:['开源开发'],solo:true,
    open:'2027-03-15T18:00:00Z',end:'2027-03-30T18:00:00Z',event:'2027 贡献者申请',
    summary:'在导师指导下为开源社区完成一个项目。这里跟踪的是个人贡献者申请期。',
    rule:'注册时至少 18 岁，面向学生或开源新手。还须符合当地工作资格、地区与过往参与次数等要求。各项目规模和津贴不同。',
    tip:'2 月 18 日 UTC 公布组织名单后，先读贡献指南，再和维护者讨论提案。',
    tasks:['筛选两个组织并阅读贡献指南','和导师交流，验证一个小改动','提交包括时间表和交付物的提案'],
    url:'https://developers.google.com/open-source/gsoc/timeline?hl=zh-cn',more:'https://developers.google.com/open-source/gsoc/faq'
  },
  {
    id:'sun',name:'SunnyHacks Jan 2027',org:'SunnyHacks',group:'黑客松',mode:'线上',place:'线上',tags:['应用开发'],solo:true,support:'免费参赛',
    open:'2027-01-25',end:'2027-01-31T23:45:00-08:00',event:'作品提交',
    summary:'做一个帮人开启新年计划的小工具。可以预先想点子，作品须从 1 月 25 日起开始制作。',
    rule:'13 岁及以上的学生可 1 至 4 人组队，适用 Devpost 地区例外条款。允许使用开源库和 AI 编程工具。',
    tip:'不要把已完成的产品直接参赛，先核对官方开工时区。',
    tasks:['核对资格并记录允许开工的时间','在允许时间内完成原型','按规则提交项目和团队信息'],
    url:'https://sunnyhacks-jan-2027.devpost.com/rules'
  },
  {
    id:'github',name:'GitHub Campus Experts',org:'GitHub',group:'校园大使',mode:'混合',place:'校园',tags:['开源开发','校园社区'],verify:true,
    event:'官方文档列出每年 7 月开放，具体批次待核实',
    summary:'在校园建设技术社区。需要至少半年 GitHub 使用经历，以及一份视频简历。',
    rule:'年满 18 岁，高校在读，毕业前剩余时间超过一年，GitHub 账号已使用至少 6 个月，并通过 Student Developer Pack 验证。',
    tip:'先核实当前入口是否开放。现在就能整理一场校园活动的招募、执行和复盘记录。',
    tasks:['核实账号年限与学生认证','汇总一次真实社区经历','确认申请窗口并准备视频简历'],
    url:'https://docs.github.com/en/education/about-github-education/use-github-at-your-educational-institution/applying-to-be-a-github-campus-expert'
  },
  {
    id:'lfx',name:'LFX Mentorship',org:'Linux Foundation',group:'开源',mode:'待核实',place:'按项目',tags:['开源开发'],event:'各导师项目单独招募',solo:true,
    summary:'挑一个真实的开源维护任务，在导师指导下贡献代码。部分项目有津贴。',
    rule:'开始时至少 18 岁，需符合所在地工作资格和其他限制。曾完成或正在参加其他 Linux Foundation 导师项目者受限。',
    tip:'从项目页的前置任务入手，逐项确认技术要求、预计工时与资助情况。',
    tasks:['找出可报名项目和时间','按要求完成前置任务','准备贡献记录并提交'],
    url:'https://mentorship.linuxfoundation.org/docs/getting-started/faq',more:'https://mentorship.linuxfoundation.org/docs/mentees/apply-to-a-program'
  },
  {
    id:'outreachy',name:'Outreachy Internships',org:'Outreachy',group:'开源',mode:'线上',place:'远程',tags:['开源开发'],hours:30,verify:true,
    event:'北半球学生关注 5 至 8 月批次',
    summary:'参与远程开源实习。需在实习期内至少连续 42 天没有课程或考试。',
    rule:'项目面向在当地科技行业中经历代表性不足或系统性偏见等情况的人。每周 30 小时，北半球高校学生有批次限制，下一期需核对新规。',
    tip:'把校历与实习日期放在一起核对，再判断是否满足连续空闲要求。',
    tasks:['阅读完整资格说明','对照校历确认连续空闲时间','关注下一期初申通知'],
    url:'https://www.outreachy.org/apply/eligibility/'
  },
  {
    id:'epfl',name:'Summer@EPFL',org:'EPFL',group:'科研',mode:'线下',place:'瑞士',tags:['科研','国际交流'],min:2,travel:true,
    event:'下一轮日期待确认',
    summary:'在瑞士实验室参加暑期科研项目，申请时必须已完成本科第一学年。',
    rule:'本科二年级及以上，面向计算机、通信、电气等相关专业。博士生不符合条件。每年一次，具体日期请看当期通知。',
    tip:'先找研究方向和相关论文，等年级达标再投递。',
    tasks:['确认年级和专业要求','选择相关实验室','准备成绩单和研究动机'],
    url:'https://summer.epfl.ch/'
  },
  {
    id:'kaust',name:'KAUST VSRP',org:'KAUST',group:'科研',mode:'线下',place:'沙特阿拉伯',tags:['科研','国际交流'],min:3,travel:true,
    event:'按实验室课题开放',
    summary:'进入实验室开展 2 至 6 个月的研究，按课题申请。面向 STEM 专业的高年级学生。',
    rule:'限本科三、四年级以及硕士生。还要满足学业成绩、语言和具体项目要求。',
    tip:'按日程和先修能力选课题，确认能否整段时间在实验室参加研究。',
    tasks:['核对年级及先修课程','对照项目说明评估能力','联系校内推荐人并提交申请'],
    url:'https://admissions.kaust.edu.sa/study/internships'
  },
  {
    id:'mbzuai',name:'MBZUAI MGRIP',org:'MBZUAI',group:'科研',mode:'线下',place:'阿布扎比',tags:['人工智能','科研','国际交流'],penultimate:true,travel:true,support:'全额资助',
    open:'2027-01-01T08:00:00+04:00',end:'2027-02-28T17:00:00+04:00',event:'2027 暑期科研',
    summary:'四周驻校 AI 科研项目。要求申请人处于当前学位的倒数第二学年。',
    rule:'STEM 本科或硕士倒数第二年，预计 2027 年 9 月后完成学位，CGPA 达 3.5/4.0 或等效水平。核实英语成绩与豁免要求。',
    tip:'按实际学制判断学年。先筛选研究课题，再确认语言考试是否被接受。',
    tasks:['核对年级、毕业时间和成绩','筛选研究课题并准备英文材料','核实语言证明后投递'],
    url:'https://mbzuai.ac.ae/academics/pathway-programs/mbzuai-global-research-internship-program'
  },
  {
    id:'hli',name:'Hansen Leadership Institute',org:'HLI',group:'交流',mode:'线下',place:'美国',tags:['国际交流','校园社区'],min:2,travel:true,verify:true,
    active:true,end:'2027-01-15T23:55:00-08:00',event:'国际生申请',
    summary:'国际学生领导力交流。申请时需已完成至少一年大学课程，推荐信也须按时送达。',
    rule:'2027 年 7 月 1 日年龄应为 20 至 25 岁，并已完成至少一学年的大学学习。此处为国际生批次。',
    tip:'先算活动当日的年龄，给推荐人充足的写作时间。',
    tasks:['核对活动日年龄和在校经历','邀请推荐人','确认推荐信和申请均已送达'],
    url:'https://hansenleadershipinstitute.org/apply-now/',more:'https://hansenleadershipinstitute.org/faq/'
  }
]
