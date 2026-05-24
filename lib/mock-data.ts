// Dashboard Mock Data
export const riskTrendData = [
  { time: '00:00', risk: 25 },
  { time: '04:00', risk: 30 },
  { time: '08:00', risk: 45 },
  { time: '12:00', risk: 60 },
  { time: '16:00', risk: 75 },
  { time: '20:00', risk: 55 },
  { time: '24:00', risk: 40 },
]

export const alertStats = {
  critical: 8,
  high: 24,
  medium: 56,
  low: 128,
  total: 216,
}

export const attackTrendData = [
  { month: '1月', ddos: 12, sql: 8, xss: 5, phishing: 3 },
  { month: '2月', ddos: 18, sql: 12, xss: 8, phishing: 5 },
  { month: '3月', ddos: 15, sql: 10, xss: 6, phishing: 7 },
  { month: '4月', ddos: 22, sql: 15, xss: 10, phishing: 8 },
  { month: '5月', ddos: 28, sql: 18, xss: 12, phishing: 10 },
  { month: '6月', ddos: 25, sql: 14, xss: 9, phishing: 12 },
]

export const recentLogs = [
  { id: 1, time: '14:32:15', level: 'CRITICAL', source: 'IDS', message: '检测到DDoS攻击行为，目标IP: 192.168.1.100' },
  { id: 2, time: '14:31:45', level: 'HIGH', source: 'WAF', message: 'SQL注入尝试被阻断，来源IP: 10.0.0.88' },
  { id: 3, time: '14:31:12', level: 'MEDIUM', source: 'EDR', message: '异常文件修改: /etc/hosts' },
  { id: 4, time: '14:30:58', level: 'HIGH', source: 'SIEM', message: '可疑登录行为，用户: admin' },
  { id: 5, time: '14:30:22', level: 'CRITICAL', source: 'IDS', message: '端口扫描活动，来源: 203.0.113.45' },
  { id: 6, time: '14:29:55', level: 'MEDIUM', source: 'HIDS', message: '进程异常终止: suspicious.exe' },
  { id: 7, time: '14:29:30', level: 'LOW', source: 'FW', message: '防火墙规则变更: 允许端口 8080' },
  { id: 8, time: '14:28:58', level: 'HIGH', source: 'WAF', message: 'XSS攻击尝试被拦截' },
]

export const timelineEvents = [
  {
    id: 1,
    time: '14:32:15',
    type: 'attack',
    severity: 'critical',
    title: 'DDoS攻击检测',
    description: '检测到大规模DDoS攻击流量，峰值达到5Gbps',
    agent: 'Alert Analysis Agent'
  },
  {
    id: 2,
    time: '14:31:00',
    type: 'analysis',
    severity: 'high',
    title: '威胁情报匹配',
    description: '恶意IP 203.0.113.45 已被列入威胁情报黑名单',
    agent: 'Threat Intelligence Agent'
  },
  {
    id: 3,
    time: '14:30:15',
    type: 'decision',
    severity: 'high',
    title: '自动阻断决策',
    description: 'Decision Agent 确认攻击行为，触发自动响应',
    agent: 'Decision Agent'
  },
  {
    id: 4,
    time: '14:30:45',
    type: 'response',
    severity: 'medium',
    title: 'IP封禁执行',
    description: '成功封禁恶意IP 203.0.113.45，防护已生效',
    agent: 'Response Agent'
  },
]

export const agents = [
  {
    id: 'alert-analysis',
    name: 'Alert Analysis Agent',
    status: 'active',
    currentTask: '分析告警 #ALERT-2024-0524-001',
    lastActive: '14:32:15',
    processedToday: 156,
    accuracy: 98.5,
  },
  {
    id: 'threat-intel',
    name: 'Threat Intelligence Agent',
    status: 'active',
    currentTask: '查询IP信誉: 203.0.113.45',
    lastActive: '14:31:45',
    processedToday: 89,
    accuracy: 99.2,
  },
  {
    id: 'decision',
    name: 'Decision Agent',
    status: 'processing',
    currentTask: '评估威胁等级',
    lastActive: '14:32:00',
    processedToday: 67,
    accuracy: 97.8,
  },
  {
    id: 'response',
    name: 'Response Agent',
    status: 'idle',
    currentTask: '等待决策指令',
    lastActive: '14:30:45',
    processedToday: 42,
    accuracy: 100,
  },
  {
    id: 'report',
    name: 'Report Agent',
    status: 'idle',
    currentTask: '生成日报',
    lastActive: '14:28:00',
    processedToday: 12,
    accuracy: 100,
  },
]