// 内置核心英语词典（覆盖四六级高频词、英文面试职场词、海外生活实用词）+ 智能词形还原器

export const CORE_DICTIONARY = {
  // === 面试与职场高频 ===
  background: { phonetic: '/ˈbækɡraʊnd/', pos: 'n.', zh: '个人背景；学历/工作经历', ex: 'Could you tell me about your academic background?' },
  major: { phonetic: '/ˈmeɪdʒər/', pos: 'v./n.', zh: '主修（专业）；专业课', ex: 'I major in Software Engineering.' },
  junior: { phonetic: '/ˈdʒuːniər/', pos: 'n./adj.', zh: '（四年制大学）大三学生；初级的', ex: 'I am currently a junior student.' },
  senior: { phonetic: '/ˈsiːniər/', pos: 'n./adj.', zh: '大四学生；资深的、高级的', ex: 'I often learn from senior engineers.' },
  freshman: { phonetic: '/ˈfreʃmən/', pos: 'n.', zh: '大学一年级新生', ex: 'It has been my goal since freshman year.' },
  sophomore: { phonetic: '/ˈsɒfəmɔːr/', pos: 'n.', zh: '大学二年级学生', ex: 'I joined the robotics club in my sophomore year.' },
  specialize: { phonetic: '/ˈspeʃəlaɪz/', pos: 'v.', zh: '专攻；专门从事（in）', ex: 'I specialize in frontend development.' },
  dive: { phonetic: '/daɪv/', pos: 'v.', zh: '深入探讨（dive into）；跳水', ex: 'Before we dive into the details, please introduce yourself.' },
  spark: { phonetic: '/spɑːk/', pos: 'v./n.', zh: '激发、引发；火花', ex: 'What sparked your interest in this field?' },
  foundation: { phonetic: '/faʊnˈdeɪʃn/', pos: 'n.', zh: '基础；根基', ex: 'That sounds like a solid academic foundation.' },
  solid: { phonetic: '/ˈsɒlɪd/', pos: 'adj.', zh: '扎实的；可靠的；固体的', ex: 'She has solid hands-on experience.' },
  genuine: { phonetic: '/ˈdʒenjuɪn/', pos: 'adj.', zh: '真诚的；真正的', ex: 'I love hearing that kind of genuine motivation.' },
  motivation: { phonetic: '/ˌməʊtɪˈveɪʃn/', pos: 'n.', zh: '动力；动机；积极性', ex: 'My main motivation is to grow in a global team.' },
  sharpen: { phonetic: '/ˈʃɑːpən/', pos: 'v.', zh: '磨练、提升（技能）', ex: 'How do you sharpen your practical skills?' },
  practical: { phonetic: '/ˈpræktɪkl/', pos: 'adj.', zh: '实际的；实战的；实用的', ex: 'Projects give me practical problem-solving skills.' },
  proactive: { phonetic: '/ˌprəʊˈæktɪv/', pos: 'adj.', zh: '积极主动的；未雨绸缪的', ex: 'Being proactive makes a big difference at work.' },
  collaborative: { phonetic: '/kəˈlæbərətɪv/', pos: 'adj.', zh: '协作的；合作的', ex: 'I thrive in a collaborative team culture.' },
  collaborate: { phonetic: '/kəˈlæbəreɪt/', pos: 'v.', zh: '合作；协作（with）', ex: 'I collaborated with three teammates on this app.' },
  reliable: { phonetic: '/rɪˈlaɪəbl/', pos: 'adj.', zh: '靠谱的；值得信赖的', ex: 'My teammates describe me as reliable and supportive.' },
  adaptable: { phonetic: '/əˈdæptəbl/', pos: 'adj.', zh: '适应力强的', ex: 'You need to be adaptable when working abroad.' },
  adapt: { phonetic: '/əˈdæpt/', pos: 'v.', zh: '适应（to）；调整', ex: 'I can quickly adapt to a new work environment.' },
  pursue: { phonetic: '/pəˈsjuː/', pos: 'v.', zh: '追求；从事；攻读', ex: 'What motivates you to pursue a career abroad?' },
  overseas: { phonetic: '/ˌəʊvəˈsiːz/', pos: 'adv./adj.', zh: '在海外；海外的、国外的', ex: 'I am looking for full-time opportunities overseas.' },
  abroad: { phonetic: '/əˈbrɔːd/', pos: 'adv.', zh: '在国外；到国外', ex: 'Working abroad will broaden my horizon.' },
  perspective: { phonetic: '/pəˈspektɪv/', pos: 'n.', zh: '视角；观点；眼界', ex: 'Diverse perspectives drive better innovation.' },
  diverse: { phonetic: '/daɪˈvɜːs/', pos: 'adj.', zh: '多元化的；多种多样的', ex: 'Our London office has a very diverse team.' },
  adjustment: { phonetic: '/əˈdʒʌstmənt/', pos: 'n.', zh: '适应；调整', ex: 'What will be the biggest adjustment for you?' },
  clarify: { phonetic: '/ˈklærəfaɪ/', pos: 'v.', zh: '澄清；确认清楚；阐明', ex: 'Could you clarify your expected graduation date?' },
  clarification: { phonetic: '/ˌklærəfɪˈkeɪʃn/', pos: 'n.', zh: '澄清；说明确认', ex: 'Never hesitate to ask for clarification.' },
  relocate: { phonetic: '/ˌriːləʊˈkeɪt/', pos: 'v.', zh: '搬迁；跨国调动定居', ex: 'Are you ready to relocate after graduation?' },
  relocation: { phonetic: '/ˌriːləʊˈkeɪʃn/', pos: 'n.', zh: '跨国搬迁；安家', ex: 'We provide a one-time relocation allowance.' },
  reassuring: { phonetic: '/ˌriːəˈʃʊərɪŋ/', pos: 'adj.', zh: '令人放心的；让人安心的', ex: 'That is very reassuring to hear.' },
  settle: { phonetic: '/ˈsetl/', pos: 'v.', zh: '安顿下来（settle in/down）；解决', ex: 'Are you settling into your new apartment okay?' },
  ownership: { phonetic: '/ˈəʊnəʃɪp/', pos: 'n.', zh: '主人翁责任感；全权负责（take ownership）', ex: 'I took ownership of the backend API design.' },
  obstacle: { phonetic: '/ˈɒbstəkl/', pos: 'n.', zh: '障碍；难题', ex: 'What was the toughest obstacle you ran into?' },
  hurdle: { phonetic: '/ˈhɜːdl/', pos: 'n.', zh: '难关；障碍', ex: 'Our biggest hurdle was tight timing.' },
  bottleneck: { phonetic: '/ˈbɒtlnek/', pos: 'n.', zh: '瓶颈；卡点', ex: 'We resolved a major performance bottleneck.' },
  troubleshoot: { phonetic: '/ˈtrʌblʃuːt/', pos: 'v.', zh: '排查故障；定位解决问题', ex: 'I enjoy helping teammates troubleshoot bugs.' },
  systematic: { phonetic: '/ˌsɪstəˈmætɪk/', pos: 'adj.', zh: '有条理的；系统性的', ex: 'That is a very systematic approach.' },
  outcome: { phonetic: '/ˈaʊtkʌm/', pos: 'n.', zh: '结果；成效', ex: 'What was the final outcome of the project?' },
  measurable: { phonetic: '/ˈmeʒərəbl/', pos: 'adj.', zh: '可量化的；明显的', ex: 'Always highlight measurable outcomes in interviews.' },
  reflection: { phonetic: '/rɪˈflekʃn/', pos: 'n.', zh: '反思；复盘', ex: 'Having a reflection mindset is impressive.' },
  candidate: { phonetic: '/ˈkændɪdət/', pos: 'n.', zh: '候选人；应聘者', ex: 'Every candidate brings something unique.' },
  strength: { phonetic: '/streŋθ/', pos: 'n.', zh: '优点；强项；力量', ex: 'What is your greatest professional strength?' },
  weakness: { phonetic: '/ˈwiːknəs/', pos: 'n.', zh: '缺点；短板', ex: 'What is an area of weakness you are improving?' },
  tendency: { phonetic: '/ˈtendənsi/', pos: 'n.', zh: '倾向；习惯性做法', ex: 'How did you overcome that tendency?' },
  concrete: { phonetic: '/ˈkɒŋkriːt/', pos: 'adj.', zh: '具体的；实在的', ex: 'Can you share a concrete example?' },
  actionable: { phonetic: '/ˈækʃənəbl/', pos: 'adj.', zh: '可执行的；可落地的', ex: 'That is a smart, actionable tactic.' },
  supervisor: { phonetic: '/ˈsuːpəvaɪzər/', pos: 'n.', zh: '主管；导师；上级', ex: 'My supervisor gave me helpful feedback.' },
  critical: { phonetic: '/ˈkrɪtɪkl/', pos: 'adj.', zh: '批评指正的；至关重要的', ex: 'How do you handle critical feedback?' },
  constructive: { phonetic: '/kənˈstrʌktɪv/', pos: 'adj.', zh: '建设性的；有益的', ex: 'I welcome constructive criticism.' },
  coachability: { phonetic: '/ˌkəʊtʃəˈbɪləti/', pos: 'n.', zh: '可指导性；虚心受教并改进的能力', ex: 'Coachability is a top trait we look for.' },
  priority: { phonetic: '/praɪˈɒrəti/', pos: 'n.', zh: '优先事项；首要任务', ex: 'What would be your top priority in the first 90 days?' },
  prioritize: { phonetic: '/praɪˈɒrətaɪz/', pos: 'v.', zh: '按优先级排序；优先处理', ex: 'I prioritize urgent tasks when deadlines overlap.' },
  expertise: { phonetic: '/ˌekspɜːˈtiːz/', pos: 'n.', zh: '专业知识；专长（不可数）', ex: 'I hope to deepen my domain expertise.' },
  specialist: { phonetic: '/ˈspeʃəlɪst/', pos: 'n.', zh: '专家；专才', ex: 'Would you prefer growing down a specialist track?' },
  mentor: { phonetic: '/ˈmentɔːr/', pos: 'n./v.', zh: '导师；指导新人', ex: 'In three years, I hope to mentor junior interns.' },
  rapport: { phonetic: '/ræˈpɔːr/', pos: 'n.', zh: '融洽关系；互信（注意末尾 t 不发音）', ex: 'Building rapport with colleagues is important.' },
  transition: { phonetic: '/trænˈzɪʃn/', pos: 'n./v.', zh: '过渡；转变', ex: 'Starting remotely ensures a smooth transition.' },
  align: { phonetic: '/əˈlaɪn/', pos: 'v.', zh: '对齐（预期）；保持一致', ex: 'To make sure we are aligned, what are your expectations?' },
  salary: { phonetic: '/ˈsæləri/', pos: 'n.', zh: '薪资；月薪/年薪', ex: 'What are your salary expectations for this role?' },
  compensation: { phonetic: '/ˌkɒmpenˈseɪʃn/', pos: 'n.', zh: '薪酬总包；补偿', ex: 'I evaluate offers by the total compensation package.' },
  transparent: { phonetic: '/trænsˈpærənt/', pos: 'adj.', zh: '透明的；坦诚公开的', ex: 'Thanks for sharing that so transparently.' },
  transparency: { phonetic: '/trænsˈpærənsi/', pos: 'n.', zh: '坦诚；透明度', ex: 'I really appreciate your transparency.' },
  sponsorship: { phonetic: '/ˈspɒnsəʃɪp/', pos: 'n.', zh: '（工作签证）雇主担保；赞助', ex: 'We cover full work visa sponsorship.' },
  sponsor: { phonetic: '/ˈspɒnsər/', pos: 'v./n.', zh: '担保（签证）；担保方', ex: 'We do sponsor work visas for international hires.' },
  allowance: { phonetic: '/əˈlaʊəns/', pos: 'n.', zh: '补贴；津贴', ex: 'Does the offer include a relocation allowance?' },
  stipend: { phonetic: '/ˈstaɪpend/', pos: 'n.', zh: '定额津贴；补助金', ex: 'We provide a $2,500 relocation stipend.' },
  flexible: { phonetic: '/ˈfleksəbl/', pos: 'adj.', zh: '灵活的；可协商的', ex: 'I am flexible depending on the overall benefits.' },
  competing: { phonetic: '/kəmˈpiːtɪŋ/', pos: 'adj.', zh: '竞争性的（competing offer 指手头其他家录用信）', ex: 'Do you have any competing offer deadlines?' },
  onboarding: { phonetic: '/ˈɒnbɔːdɪŋ/', pos: 'n.', zh: '新员工入职引导与培训期', ex: 'Every newcomer gets an onboarding buddy.' },
  sprint: { phonetic: '/sprɪnt/', pos: 'n.', zh: '（敏捷开发）迭代周期；冲刺', ex: 'We plan tasks in two-week sprints.' },
  resonate: { phonetic: '/ˈrezəneɪt/', pos: 'v.', zh: '引起共鸣（with）', ex: 'Your team culture really resonates with me.' },
  authorization: { phonetic: '/ˌɔːθəraɪˈzeɪʃn/', pos: 'n.', zh: '合法许可；授权（work authorization 工作许可）', ex: 'Could you confirm your work authorization status?' },
  transcript: { phonetic: '/ˈtrænskrɪpt/', pos: 'n.', zh: '大学官方成绩单；文字记录', ex: 'Please prepare an official English transcript.' },
  // === 矿业 / 工程 / 安全 / 行为面试 / 生活扩容高频词 (v2.0) ===
  mining: { phonetic: '/ˈmaɪnɪŋ/', pos: 'n./adj.', zh: '采矿；矿业（专业名用 mining engineering）', ex: 'I am a junior majoring in mining engineering.' },
  underground: { phonetic: '/ˌʌndəˈɡraʊnd/', pos: 'adj./adv.', zh: '井下的；地下的', ex: 'Good ventilation is critical for underground safety.' },
  ventilation: { phonetic: '/ˌventɪˈleɪʃn/', pos: 'n.', zh: '矿井通风；空气流通', ex: 'Mine ventilation controls dust and harmful gas levels.' },
  excavation: { phonetic: '/ˌekskəˈveɪʃn/', pos: 'n.', zh: '开挖；掘进开采', ex: 'I logged daily excavation parameters during my internship.' },
  geotechnical: { phonetic: '/ˌdʒiːəʊˈteknɪkl/', pos: 'adj.', zh: '岩土工程的', ex: 'Geotechnical engineers monitor slope stability closely.' },
  slope: { phonetic: '/sləʊp/', pos: 'n.', zh: '边坡；斜坡', ex: 'We spotted a minor anomaly in the slope monitoring data.' },
  blasting: { phonetic: '/ˈblɑːstɪŋ/', pos: 'n.', zh: '爆破作业（drilling and blasting 钻爆）', ex: 'Drilling and blasting must follow strict clearance rules.' },
  drilling: { phonetic: '/ˈdrɪlɪŋ/', pos: 'n.', zh: '钻孔；凿岩', ex: 'I organized daily drilling logs for the site engineer.' },
  borehole: { phonetic: '/ˈbɔːhəʊl/', pos: 'n.', zh: '钻孔；勘探孔', ex: 'We double-checked the borehole depth measurements.' },
  drainage: { phonetic: '/ˈdreɪnɪdʒ/', pos: 'n.', zh: '矿井排水系统', ex: 'Core coursework covers ventilation and drainage systems.' },
  haulage: { phonetic: '/ˈhɔːlɪdʒ/', pos: 'n.', zh: '矿石运输；井下/露天运搬', ex: 'Our team compared two haulage layout options.' },
  roster: { phonetic: '/ˈrɒstər/', pos: 'n.', zh: '轮班表；排班制度（如 FIFO roster）', ex: 'The role runs on an 8-on, 6-off FIFO roster.' },
  fifo: { phonetic: '/ˈfaɪfəʊ/', pos: 'abbr.', zh: '飞入飞出轮班制（Fly-In Fly-Out）', ex: 'I have given the FIFO lifestyle serious thought.' },
  remote: { phonetic: '/rɪˈməʊt/', pos: 'adj.', zh: '偏远的；远程的', ex: 'I am open to starting at a remote mine site.' },
  hazard: { phonetic: '/ˈhæzəd/', pos: 'n.', zh: '安全隐患；危险源', ex: 'Report any ventilation hazard to your supervisor immediately.' },
  compliance: { phonetic: '/kəmˈplaɪəns/', pos: 'n.', zh: '合规；严格遵守规程', ex: 'Strict compliance with safety protocols protects the crew.' },
  protocol: { phonetic: '/ˈprəʊtəkɒl/', pos: 'n.', zh: '规程；规范协议', ex: 'Always follow the site isolation protocol.' },
  mitigate: { phonetic: '/ˈmɪtɪɡeɪt/', pos: 'v.', zh: '降低、缓释（风险/影响）', ex: 'Pre-task checks help mitigate risks proactively.' },
  oversee: { phonetic: '/ˌəʊvəˈsiː/', pos: 'v.', zh: '监督；统筹负责', ex: 'Site supervisors oversee daily shift safety checks.' },
  override: { phonetic: '/ˌəʊvəˈraɪd/', pos: 'v.', zh: '高于；覆盖（优先于）', ex: 'Safety always overrides production targets.' },
  detector: { phonetic: '/dɪˈtektər/', pos: 'n.', zh: '检测仪（gas detector 气体检测仪）', ex: 'Check your calibrated gas detector before going underground.' },
  anomaly: { phonetic: '/əˈnɒməli/', pos: 'n.', zh: '异常数据；反常现象', ex: 'We flagged an anomaly in the displacement reading.' },
  glitch: { phonetic: '/ɡlɪtʃ/', pos: 'n.', zh: '小故障；系统毛病', ex: 'Never assume a warning is just a sensor glitch.' },
  dependable: { phonetic: '/dɪˈpendəbl/', pos: 'adj.', zh: '可靠踏实的', ex: 'I am dependable with daily records and CAD updates.' },
  fatigue: { phonetic: '/fəˈtiːɡ/', pos: 'n.', zh: '疲劳；劳累', ex: 'Fatigue management is vital during night shifts.' },
  handover: { phonetic: '/ˈhændəʊvər/', pos: 'n.', zh: '交接班；工作交接', ex: 'Clear shift handover notes prevent safety blind spots.' },
  matrix: { phonetic: '/ˈmeɪtrɪks/', pos: 'n.', zh: '对比矩阵；表格', ex: 'I built a comparison matrix covering cost, safety, and time.' },
  milestone: { phonetic: '/ˈmaɪlstəʊn/', pos: 'n.', zh: '关键节点；里程碑', ex: 'Which early milestones matter most in the first 90 days?' },
  sustainability: { phonetic: '/səˌsteɪnəˈbɪləti/', pos: 'n.', zh: '可持续发展；环保节能', ex: 'Automation and sustainability are reshaping modern mining.' },
  alignment: { phonetic: '/əˈlaɪnmənt/', pos: 'n.', zh: '对齐；达成一致', ex: 'Early alignment prevents last-minute rework.' },
  prescription: { phonetic: '/prɪˈskrɪpʃn/', pos: 'n.', zh: '处方；处方药', ex: 'I sent the prescription to the pharmacy next door.' },
  antibiotic: { phonetic: '/ˌæntibaɪˈɒtɪk/', pos: 'n.', zh: '抗生素（复数常用 antibiotics）', ex: 'Finish the full course of antibiotics.' },
  deductible: { phonetic: '/dɪˈdʌktəbl/', pos: 'n.', zh: '医保免赔额', ex: 'Does my insurance cover this visit after the deductible?' },
  reimburse: { phonetic: '/ˌriːɪmˈbɜːs/', pos: 'v.', zh: '报销；偿还', ex: 'Can I submit the receipt to reimburse the fee online?' },
  itemized: { phonetic: '/ˈaɪtəmaɪzd/', pos: 'adj.', zh: '分项明细的（itemized receipt 明细发票）', ex: 'I need an itemized receipt for my insurance claim.' },
  generic: { phonetic: '/dʒəˈnerɪk/', pos: 'adj.', zh: '平价仿制的；通用的', ex: 'Ask the pharmacist for a cheaper generic brand.' },
  mechanic: { phonetic: '/məˈkænɪk/', pos: 'n.', zh: '汽修技师；机械师', ex: 'The mechanic checked my brakes and battery.' },
  transmission: { phonetic: '/trænsˈmɪʃn/', pos: 'n.', zh: '变速箱；传动系统', ex: 'It is a brake issue, not the transmission.' },
  brake: { phonetic: '/breɪk/', pos: 'n./v.', zh: '刹车（brake pads 刹车片）', ex: 'I hear a squeaking noise whenever I brake.' },
  squeaking: { phonetic: '/ˈskwiːkɪŋ/', pos: 'adj.', zh: '发出尖锐摩擦异响的', ex: 'There is a squeaking sound from the front wheel.' },
  estimate: { phonetic: '/ˈestɪmət/', pos: 'n./v.', zh: '书面报价单；预估', ex: 'Please send a written estimate before starting repairs.' },
  warranty: { phonetic: '/ˈwɒrənti/', pos: 'n.', zh: '质保；保修期', ex: 'We offer a 12-month warranty on parts and labor.' },
  embassy: { phonetic: '/ˈembəsi/', pos: 'n.', zh: '大使馆（consulate 领事馆）', ex: 'I have a visa interview at the embassy tomorrow.' },
  certified: { phonetic: '/ˈsɜːtɪfaɪd/', pos: 'adj.', zh: '经官方认证的', ex: 'You need a certified English translation of your transcript.' },
  temporary: { phonetic: '/ˈtemprəri/', pos: 'adj.', zh: '临时的；过渡性的', ex: 'My employer arranged temporary accommodation for month one.' },
  deposit: { phonetic: '/dɪˈpɒzɪt/', pos: 'n.', zh: '租房押金；定金', ex: 'How do I protect my rental deposit when moving out?' },
  chore: { phonetic: '/tʃɔːr/', pos: 'n.', zh: '日常家务', ex: 'A simple chore chart keeps shared spaces clean.' },
  compromise: { phonetic: '/ˈkɒmprəmaɪz/', pos: 'n./v.', zh: '折中方案；妥协协商', ex: 'Let us propose a compromise that works for both of us.' },
  flatmate: { phonetic: '/ˈflætmɪt/', pos: 'n.', zh: '合租室友（英澳常用，美式多用 roommate）', ex: 'Open communication keeps life smooth with flatmates.' },
  utility: { phonetic: '/juːˈtɪləti/', pos: 'n.', zh: '水电燃气等公用事业费（常用 utilities）', ex: 'We split the utility bills evenly each month.' },
  enrollment: { phonetic: '/ɪnˈrəʊlmənt/', pos: 'n.', zh: '在读/注册学籍（enrollment certificate 在读证明）', ex: 'You will need an English enrollment certificate.' },

  // === 出国生活高频（海关/租房/银行/超市/餐厅/看病/社交/问路） ===
  customs: { phonetic: '/ˈkʌstəmz/', pos: 'n.', zh: '海关', ex: 'It took twenty minutes to clear airport customs.' },
  declare: { phonetic: '/dɪˈkleər/', pos: 'v.', zh: '向海关申报', ex: 'I have nothing to declare today.' },
  purpose: { phonetic: '/ˈpɜːpəs/', pos: 'n.', zh: '目的；意图', ex: 'What is the purpose of your visit?' },
  accommodation: { phonetic: '/əˌkɒməˈdeɪʃn/', pos: 'n.', zh: '住处；住宿安排（不可数）', ex: 'I booked temporary accommodation for ten days.' },
  toiletries: { phonetic: '/ˈtɔɪlətriz/', pos: 'n.', zh: '洗漱用品（常作复数）', ex: 'I only packed clothes and daily toiletries.' },
  scanner: { phonetic: '/ˈskænər/', pos: 'n.', zh: '扫描仪（指纹/扫码设备）', ex: 'Place your right index finger on the scanner.' },
  furnished: { phonetic: '/ˈfɜːnɪʃt/', pos: 'adj.', zh: '配备家具的（unfurnished 不带家具）', ex: 'This is a fully furnished one-bedroom flat.' },
  flat: { phonetic: '/flæt/', pos: 'n./adj.', zh: '（英式高频）公寓套房；平坦的', ex: 'How much is the monthly rent for this flat?' },
  apartment: { phonetic: '/əˈpɑːtmənt/', pos: 'n.', zh: '（美式高频）公寓套房', ex: 'The apartment is ten minutes from the subway.' },
  utilities: { phonetic: '/juːˈtɪlətiz/', pos: 'n.', zh: '水、电、燃气、暖气等公用事业杂费', ex: 'Are utilities included in the monthly rent?' },
  lease: { phonetic: '/liːs/', pos: 'n./v.', zh: '租房合同；租约', ex: 'Are you looking for a 12-month lease?' },
  tenancy: { phonetic: '/ˈtenənsi/', pos: 'n.', zh: '租赁；租期（tenancy agreement 租房合同）', ex: 'Your deposit is protected in a tenancy scheme.' },
  deposit: { phonetic: '/dɪˈpɒzɪt/', pos: 'n./v.', zh: '押金；存款；存入', ex: 'The security deposit equals five weeks of rent.' },
  clause: { phonetic: '/klɔːz/', pos: 'n.', zh: '合同条款（break clause 提前解约条款）', ex: 'Can we include a six-month break clause?' },
  appliance: { phonetic: '/əˈplaɪəns/', pos: 'n.', zh: '家用电器（冰箱/洗衣机/烤箱等）', ex: 'What happens if a kitchen appliance breaks down?' },
  maintenance: { phonetic: '/ˈmeɪntənəns/', pos: 'n.', zh: '维修保养；账户维护（maintenance fee 管理费）', ex: 'Log a maintenance ticket on our resident portal.' },
  handyman: { phonetic: '/ˈhændimæn/', pos: 'n.', zh: '上门维修工', ex: 'A handyman will come within 48 hours.' },
  soundproofing: { phonetic: '/ˈsaʊndpruːfɪŋ/', pos: 'n.', zh: '隔音效果', ex: 'Double-glazed windows give great soundproofing.' },
  checking: { phonetic: '/ˈtʃekɪŋ/', pos: 'n.', zh: '（美式）活期支票/日常结算账户（checking account）', ex: 'I would like to open a personal checking account.' },
  debit: { phonetic: '/ˈdebɪt/', pos: 'n.', zh: '借记（debit card 储蓄卡/借记卡）', ex: 'Your physical debit card will arrive in five days.' },
  waive: { phonetic: '/weɪv/', pos: 'v.', zh: '免除（手续费/限制条件）', ex: 'We waive the monthly fee with direct deposit.' },
  contactless: { phonetic: '/ˈkɒntæktləs/', pos: 'adj.', zh: '非接触式闪付的（拍卡/手机支付）', ex: 'Can I pay by contactless card?' },
  wire: { phonetic: '/ˈwaɪər/', pos: 'n./v.', zh: '电汇（wire transfer）；电线', ex: 'What is the fee for an international wire transfer?' },
  payroll: { phonetic: '/ˈpeɪrəʊl/', pos: 'n.', zh: '公司工资发放名单/薪资系统', ex: 'Do you need account details for HR payroll?' },
  aisle: { phonetic: '/aɪl/', pos: 'n.', zh: '超市货架通道；飞机过道（注意 s 不发音）', ex: 'Soy sauce is halfway down Aisle 6.' },
  organic: { phonetic: '/ɔːˈɡænɪk/', pos: 'adj.', zh: '有机的', ex: 'Those organic eggs have a member discount.' },
  loyalty: { phonetic: '/ˈlɔɪəlti/', pos: 'n.', zh: '会员积分（loyalty card 超市会员卡）；忠诚', ex: 'Scan your free store loyalty card at checkout.' },
  kiosk: { phonetic: '/ˈkiːɒsk/', pos: 'n.', zh: '自助服务终端机；小亭子', ex: 'The self-checkout kiosks are over there.' },
  override: { phonetic: '/ˌəʊvəˈraɪd/', pos: 'v./n.', zh: '手动改价覆盖；人工干预', ex: 'Let me fix that price override for you.' },
  receipt: { phonetic: '/rɪˈsiːt/', pos: 'n.', zh: '购物小票；收据（注意 p 不发音）', ex: 'Would you like your receipt printed?' },
  reusable: { phonetic: '/ˌriːˈjuːzəbl/', pos: 'adj.', zh: '可重复使用的（reusable bag 环保袋）', ex: 'Do you need any reusable bags today?' },
  detergent: { phonetic: '/dɪˈtɜːdʒənt/', pos: 'n.', zh: '洗衣液；洗涤剂', ex: 'Where can I find laundry detergent?' },
  sparkling: { phonetic: '/ˈspɑːklɪŋ/', pos: 'adj.', zh: '带气泡的（sparkling water 气泡水）', ex: 'Would you like still or sparkling water?' },
  allergy: { phonetic: '/ˈælədʒi/', pos: 'n.', zh: '过敏症', ex: 'Do you have any food or drug allergies?' },
  allergic: { phonetic: '/əˈlɜːdʒɪk/', pos: 'adj.', zh: '对……过敏的（to）', ex: 'I am allergic to peanuts and shellfish.' },
  swap: { phonetic: '/swɒp/', pos: 'v.', zh: '替换；交换（swap A for B 把A换成B）', ex: 'Could I swap the fries for a side salad?' },
  dressing: { phonetic: '/ˈdresɪŋ/', pos: 'n.', zh: '沙拉酱汁', ex: 'Please put the salad dressing on the side.' },
  refill: { phonetic: '/ˈriːfɪl/', pos: 'n./v.', zh: '续杯；添满', ex: 'Could I get a water refill when you have a moment?' },
  napkin: { phonetic: '/ˈnæpkɪn/', pos: 'n.', zh: '餐巾纸', ex: 'Do you need any extra napkins?' },
  portion: { phonetic: '/ˈpɔːʃn/', pos: 'n.', zh: '（食物的）一份、分量', ex: 'The portion here is very generous.' },
  stuffed: { phonetic: '/stʌft/', pos: 'adj.', zh: '（口语）吃得超饱的', ex: 'I am too stuffed for dessert, just the check please!' },
  split: { phonetic: '/splɪt/', pos: 'v.', zh: '分摊（split the bill AA分开结账）', ex: 'Could we split the bill two ways?' },
  clinic: { phonetic: '/ˈklɪnɪk/', pos: 'n.', zh: '诊所；门诊部', ex: 'What brings you into the clinic today?' },
  tonsil: { phonetic: '/ˈtɒnsl/', pos: 'n.', zh: '扁桃体', ex: 'Your tonsils look quite red and inflamed.' },
  inflamed: { phonetic: '/ɪnˈfleɪmd/', pos: 'adj.', zh: '红肿发炎的', ex: 'My throat feels sore and inflamed.' },
  swab: { phonetic: '/swɒb/', pos: 'n.', zh: '拭子采样（throat swab 咽拭子）', ex: 'Let us do a quick throat swab.' },
  penicillin: { phonetic: '/ˌpenɪˈsɪlɪn/', pos: 'n.', zh: '青霉素', ex: 'Are you allergic to penicillin?' },
  prescription: { phonetic: '/prɪˈskrɪpʃn/', pos: 'n.', zh: '医生处方；处方药', ex: 'Pick up your prescription at the pharmacy.' },
  pharmacy: { phonetic: '/ˈfɑːməsi/', pos: 'n.', zh: '药房；药店', ex: 'I sent the prescription to the pharmacy downstairs.' },
  ibuprofen: { phonetic: '/ˌaɪbjuːˈprəʊfən/', pos: 'n.', zh: '布洛芬（常用退烧止痛非处方药）', ex: 'I took over-the-counter ibuprofen last night.' },
  paracetamol: { phonetic: '/ˌpærəˈsiːtəmɒl/', pos: 'n.', zh: '对乙酰氨基酚/扑热息痛（退烧止痛药）', ex: 'Paracetamol helps bring down a fever.' },
  drowsiness: { phonetic: '/ˈdraʊzinəs/', pos: 'n.', zh: '嗜睡；犯困（药物常见副作用）', ex: 'Will this cold medicine cause drowsiness?' },
  reimbursement: { phonetic: '/ˌriːɪmˈbɜːsmənt/', pos: 'n.', zh: '费用报销', ex: 'Keep the itemized receipt for insurance reimbursement.' },
  hydrated: { phonetic: '/haɪˈdreɪtɪd/', pos: 'adj.', zh: '水分充足的（stay hydrated 多喝水）', ex: 'Rest up and stay hydrated!' },
  pastry: { phonetic: '/ˈpeɪstri/', pos: 'n.', zh: '西式糕点；酥皮点心', ex: 'The riverside market has amazing pastries.' },
  commute: { phonetic: '/kəˈmjuːt/', pos: 'n./v.', zh: '上下班通勤（路程）', ex: 'My morning commute takes twenty minutes by metro.' },
  boiler: { phonetic: '/ˈbɔɪlər/', pos: 'n.', zh: '家用供暖热水锅炉', ex: 'The boiler flashed an error code this morning.' },
  plumber: { phonetic: '/ˈplʌmər/', pos: 'n.', zh: '水管维修工（注意 b 不发音）', ex: 'I will be home to let the plumber in.' },
  valve: { phonetic: '/vælv/', pos: 'n.', zh: '阀门', ex: 'I did not want to touch the gas valves myself.' },
  lukewarm: { phonetic: '/ˌluːkˈwɔːm/', pos: 'adj.', zh: '温吞不热的（水不够烫）', ex: 'The shower water is only lukewarm.' },
  floorboard: { phonetic: '/ˈflɔːbɔːd/', pos: 'n.', zh: '木地板条', ex: 'Footsteps travel easily through old floorboards.' },
  routine: { phonetic: '/ruːˈtiːn/', pos: 'adj./n.', zh: '常规的；日常惯例', ex: 'I would like to book a routine dental cleaning.' },
  reschedule: { phonetic: '/ˌriːˈʃedjuːl/', pos: 'v.', zh: '改期；重新安排时间', ex: 'Please give 24 hours notice if you reschedule.' },
  opening: { phonetic: '/ˈəʊpənɪŋ/', pos: 'n.', zh: '可预约的空档名额；职位空缺；开场', ex: 'Do you have any openings after 5 p.m.?' },
  slot: { phonetic: '/slɒt/', pos: 'n.', zh: '时间段；空位（time slot）', ex: 'What is your earliest Saturday morning slot?' },
  transit: { phonetic: '/ˈtrænzɪt/', pos: 'n.', zh: '城市公共交通系统', ex: 'You look lost staring at the transit map.' },
  closure: { phonetic: '/ˈkləʊʒər/', pos: 'n.', zh: '（地铁/道路）临时停运封闭', ex: 'Weekend line closures are confusing today.' },
  suspended: { phonetic: '/səˈspendɪd/', pos: 'adj.', zh: '暂停运营的', ex: 'The Blue Line is suspended for maintenance.' },
  northbound: { phonetic: '/ˈnɔːθbaʊnd/', pos: 'adj./adv.', zh: '往北行驶方向的（同理 southbound/eastbound/westbound）', ex: 'Take the Green Line northbound for two stops.' },
  shuttle: { phonetic: '/ˈʃʌtl/', pos: 'n.', zh: '短途接驳巴士（shuttle bus）', ex: 'Transfer to the free shuttle bus outside Exit C.' },
  lifesaver: { phonetic: '/ˈlaɪfseɪvər/', pos: 'n.', zh: '（口语致谢）救星！帮了大忙的人', ex: 'Thank you so much—you are a real lifesaver!' }
};

// 常见不规则变形映射表
const IRREGULAR_MAP = {
  went: 'go',
  gone: 'go',
  took: 'take',
  taken: 'take',
  ran: 'run',
  came: 'come',
  brought: 'bring',
  bought: 'buy',
  thought: 'think',
  taught: 'teach',
  caught: 'catch',
  paid: 'pay',
  said: 'say',
  made: 'make',
  built: 'build',
  sent: 'send',
  spent: 'spend',
  meant: 'mean',
  kept: 'keep',
  felt: 'feel',
  left: 'leave',
  lost: 'lose',
  won: 'win',
  wrote: 'write',
  written: 'write',
  spoke: 'speak',
  spoken: 'speak',
  chose: 'choose',
  chosen: 'choose',
  grew: 'grow',
  grown: 'grow',
  knew: 'know',
  known: 'know',
  drew: 'draw',
  drawn: 'draw',
  drove: 'drive',
  driven: 'drive',
  ate: 'eat',
  eaten: 'eat',
  gave: 'give',
  given: 'give',
  saw: 'see',
  seen: 'see',
  began: 'begin',
  begun: 'begin',
  children: 'child',
  teeth: 'tooth',
  feet: 'foot',
  men: 'man',
  women: 'woman',
  people: 'person',
  allergies: 'allergy',
  pastries: 'pastry',
  priorities: 'priority',
  tendencies: 'tendency',
  vacancies: 'vacancy'
};

/**
 * 清理并还原英文单词（支持点击带标点的词，自动匹配原型词条）
 */
export function normalizeWord(raw) {
  if (!raw) return '';
  return String(raw)
    .trim()
    .replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, '')
    .toLowerCase();
}

export function getWordCandidates(cleanWord) {
  const w = normalizeWord(cleanWord);
  if (!w) return [];
  const candidates = new Set([w]);

  if (IRREGULAR_MAP[w]) {
    candidates.add(IRREGULAR_MAP[w]);
  }

  // 复数与三单
  if (w.endsWith('ies') && w.length > 4) {
    candidates.add(w.slice(0, -3) + 'y');
  }
  if (w.endsWith('es') && w.length > 3) {
    candidates.add(w.slice(0, -2));
    candidates.add(w.slice(0, -1));
  }
  if (w.endsWith('s') && !w.endsWith('ss') && w.length > 3) {
    candidates.add(w.slice(0, -1));
  }

  // 过去式/分词 -ied, -ed
  if (w.endsWith('ied') && w.length > 4) {
    candidates.add(w.slice(0, -3) + 'y');
  }
  if (w.endsWith('ed') && w.length > 4) {
    const stem = w.slice(0, -2);
    candidates.add(stem);
    candidates.add(w.slice(0, -1)); // e.g., relocated -> relocate
    if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) {
      candidates.add(stem.slice(0, -1)); // e.g., swapped -> swap
    }
  }

  // 现在分词 -ing
  if (w.endsWith('ing') && w.length > 5) {
    const stem = w.slice(0, -3);
    candidates.add(stem);
    candidates.add(stem + 'e'); // e.g., relocating -> relocate, settling -> settle
    if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) {
      candidates.add(stem.slice(0, -1)); // e.g., grabbing -> grab, running -> run
    }
  }

  // 副词 -ly
  if (w.endsWith('ly') && w.length > 4) {
    candidates.add(w.slice(0, -2)); // e.g., transparently -> transparent
    if (w.endsWith('ily')) {
      candidates.add(w.slice(0, -3) + 'y');
    }
  }

  return Array.from(candidates);
}

/**
 * 本地词典查询（同时检索场景内置重点短语）
 */
export function lookupLocalWord(rawWord, currentScenario = null) {
  const clean = normalizeWord(rawWord);
  if (!clean) return null;

  const candidates = getWordCandidates(clean);

  // 1. 检索核心词典
  for (const key of candidates) {
    if (CORE_DICTIONARY[key]) {
      return {
        word: key,
        queried: clean,
        ...CORE_DICTIONARY[key],
        source: 'local'
      };
    }
  }

  // 2. 检索当前场景的重点短语库
  if (currentScenario && Array.isArray(currentScenario.keyPhrases)) {
    const hitPhrase = currentScenario.keyPhrases.find((kp) =>
      kp.phrase.toLowerCase().split(/\s+/).some((part) => normalizeWord(part) === clean)
    );
    if (hitPhrase) {
      return {
        word: hitPhrase.phrase,
        queried: clean,
        phonetic: hitPhrase.phonetic || '',
        pos: 'phrase',
        zh: hitPhrase.meaning,
        ex: hitPhrase.example,
        source: 'scenario'
      };
    }
  }

  return null;
}
