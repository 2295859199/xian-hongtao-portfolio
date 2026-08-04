export const stats = [
  { value: '06', label: '机械类赛事荣誉', note: '国家 / 省级 / 国际赛道' },
  { value: '01', label: '国赛晋级资格', note: '智能制造赛全国总决赛' },
  { value: '100s', label: '复杂装配规模', note: '数百零件级装配体' },
  { value: '04', label: '目标岗位方向', note: '结构 / 建模 / 自动化 / 科创' },
]

export const experience = [
  {
    period: '2026.03 — 至今',
    role: '结构负责人',
    org: '数字孪生球形果蔬分拣机械臂 · 校级大创项目',
    description: '主导机械臂整机结构、非标零件与夹具设计，完成大型装配轻量化、干涉检查及虚实联动结构适配。',
  },
  {
    period: '2025.09 — 至今',
    role: '智能制造工程专业 · 本科',
    org: '天津理工大学',
    description: '系统学习机械制图、机械设计基础、智能制造系统、机器人技术与自动控制原理。',
  },
]

export const projects = [
  {
    number: '01',
    title: '数字孪生球形果蔬分拣机械臂',
    category: '2026.03 – 至今 · 项目结构负责人',
    image: '/projects/digital-twin-sorting-line.png',
    imageClass: 'project-digital-twin',
    alt: '数字孪生球形果蔬分拣机械臂与输送产线三维渲染',
    description: '基于球形果蔬自动分拣流程，完成机械臂、分拣夹具与输送产线的结构研发及数字孪生适配。',
    details: [
      '负责整机结构方案、分拣夹具非标设计，使用 SolidWorks 完成整机装配建模、干涉检查与模型轻量化优化',
      '完成机械臂结构适配 Unity 数字孪生平台',
      '优化冗余结构与装配约束，解决大型装配卡顿问题，提升模型仿真与实体加工可行性',
    ],
    tags: ['SolidWorks', '数字孪生', 'Unity', '夹具设计', '装配优化'],
  },
  {
    number: '02',
    title: '非标自动化设备研发',
    category: 'Automation · Mechanical Design · SolidWorks',
    image: '/projects/automation-equipment.png',
    imageClass: 'project-equipment',
    alt: '非标自动化设备整机三维结构设计模型',
    description: '面向自动化产线需求，完成从整机结构、标准件选型到工程交付资料的完整机械研发工作。',
    details: [
      '完成非标自动化机架、传动机构、机器人整机三维结构设计',
      '铝型材、导轨、气动元件、拖链等 FA 标准件选型与建模',
      '输出全套国标零件图、装配工程图，完成公差标注，编制完整 BOM 物料清单',
    ],
    tags: ['非标机架', '传动机构', 'FA 标准件', '国标工程图', 'BOM'],
  },
]

export const strengths = [
  { number: '01', title: '机械结构设计', text: '非标机构、自动化设备布局、机械臂结构与夹具设计，兼顾装配逻辑与可制造性。', tags: ['非标设计', '传动机构', '夹具'] },
  { number: '02', title: '三维建模与优化', text: '参数化与曲面建模、数百零件级复杂装配、干涉检查、过约束排查与模型轻量化。', tags: ['SolidWorks', '曲面', '大型装配'] },
  { number: '03', title: '工程制图标准化', text: '独立完成国标零件图、装配图、剖视图、尺寸公差与 BOM 物料清单输出。', tags: ['CAD', '国标制图', 'BOM'] },
  { number: '04', title: '数字孪生与控制', text: '具备 Unity、MQTT、Python、Arduino、ROS 与机器人仿真的基础研发能力。', tags: ['Unity', 'Python', 'Arduino'] },
]

export const courses = ['机械制图', '机械设计基础', '机器人技术', '自动控制原理', 'CAD 三维建模', '智能制造系统']

export const toolGroups = [
  { number: '01', title: 'SolidWorks', subtitle: '三维建模与装配', items: ['参数化建模', '曲面造型', '大型装配', '工程图'] },
  { number: '02', title: 'AutoCAD / 中望 CAD', subtitle: '机械制图与标准化', items: ['国标制图', '零件图', '装配图', '公差标注'] },
  { number: '03', title: 'Python / Arduino / ROS', subtitle: '编程与控制基础', items: ['Python', '单片机', 'ROS 基础', '自动化脚本'] },
  { number: '04', title: 'Unity / 数字孪生', subtitle: '虚实联动与仿真', items: ['Unity', '数字孪生', '机器人仿真', '结构适配'] },
]

export const credentials = [
  { label: 'LANGUAGE', value: 'CET-4 · 528 分', note: '大学英语四级' },
  { label: 'MEASUREMENT', value: '游标卡尺', note: '加工测量实操' },
  { label: 'FABRICATION', value: '3D 打印机', note: '快速成型实操' },
  { label: 'EXECUTION', value: '动手调试与问题排查', note: '团队协作与快速上手' },
]

export const awards = [
  { title: '中国大学生机械工程创新创意大赛·智能制造赛 区域二等奖（晋级全国总决赛）' },
  { title: '第十九届“高教杯”先进成图大赛（天津赛区）机械类个人一等奖' },
  {
    title: '第十九届“高教杯”先进成图大赛国际赛道个人三等奖',
    certificate: {
      src: '/certificates/gaojiaobei-international-individual-third-prize.png',
      alt: '冼弘涛第十九届高教杯先进成图大赛国际赛道个人三等奖获奖证书',
      heading: '国际赛道个人三等奖证书',
    },
  },
  { title: '第十九届“高教杯”先进成图大赛国际赛道团体二等奖' },
  { title: '第十九届“高教杯”先进成图大赛机械类个人二等奖' },
  { title: '第十九届“高教杯”先进成图大赛团体三等奖' },
]
