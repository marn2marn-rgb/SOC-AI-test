// Mock 数据 - Dashboard 相关

export const riskTrendData = [
  { time: '00:00', value: 25 },
  { time: '02:00', value: 18 },
  { time: '04:00', value: 22 },
  { time: '06:00', value: 35 },
  { time: '08:00', value: 52 },
  { time: '10:00', value: 68 },
  { time: '12:00', value: 45 },
  { time: '14:00', value: 72 },
  { time: '16:00', value: 85 },
  { time: '18:00', value: 63 },
  { time: '20:00', value: 48 },
  { time: '22:00', value: 32 },
]

export const alertStats = {
  total: 127,
  high: 18,
  medium: 45,
  low: 64,
  resolved: 86,
}

export const attackTrendData = [
  { name: '勒索软件', value: 35, color: '#ff4757' },
  { name: '钓鱼攻击', value: 28, color: '#ffb800' },
  { name: 'DDoS', value: 22, color: '#00d4ff' },
  { name: 'SQL注入', value: 15, color: '#9d4edd' },
  { name: '其他', value: 27, color: '#374151' },
]

export const agentStatus = {
  AlertAnalysis: { status: 'online', task: '正在分析告警 #127', uptime: '2h 34m' },
  ThreatIntel: { status: 'online', task: '更新威胁情报数据库', uptime: '5h 12m' },
  Decision: { status: 'processing', task: '生成响应决策中...', uptime: '1h 08m' },
  Response: { status: 'online', task: '等待新指令', uptime: '3h 45m' },
  Report: { status: 'warning', task: '正在生成安全报告', uptime: '0h 56m' },
}

export const realtimeLogs = [
  { id: 1, time: '20:45:32', level: 'INFO', source: 'AlertAnalysis', message: '成功解析告警数据' },
  { id: 2, time: '20:45:31', level: 'INFO', source: 'ThreatIntel', message: '获取到 3 条新的威胁情报' },
  { id: 3, time: '20:45:30', level: 'WARNING', source: 'Decision', message: '检测到高威胁级别告警' },
  { id: 4, time: '20:45:29', level: 'INFO', source: 'Response', message: 'SSH连接已建立' },
  { id: 5, time: '20:45:28', level: 'INFO', source: 'Report', message: '开始生成安全报告' },
]

export const threatTimeline = [
  {
    id: 1,
    time: '20:45:00',
    type: '攻击检测',
    level: '高',
    description: '检测到文件加密行为',
    details: 'T1486 - 数据加密',
  },
  {
    id: 2,
    time: '20:44:58',
    type: '威胁分析',
    level: '高',
    description: 'AI分析完成，识别为勒索软件',
    details: '威胁等级: 高 | 安全评分: 25/100',
  },
  {
    id: 3,
    time: '20:44:55',
    type: '决策生成',
    level: '中',
    description: '生成自动响应策略',
    details: '建议措施: 隔离主机、停止进程、恢复文件',
  },
  {
    id: 4,
    time: '20:44:52',
    type: '响应执行',
    level: '中',
    description: 'SSH远程处置已启动',
    details: '执行系统检查和恢复操作',
  },
]

export const alerts = [
  {
    id: 1,
    type: '勒索软件',
    level: '高',
    source: '文件系统监控',
    description: '检测到异常文件加密行为',
    time: '2024-01-15 20:45:00',
    status: '未处理',
    ip: '192.168.1.100',
  },
  {
    id: 2,
    type: 'SQL注入',
    level: '高',
    source: 'WAF',
    description: '检测到SQL注入攻击尝试',
    time: '2024-01-15 20:42:00',
    status: '处理中',
    ip: '203.0.113.42',
  },
  {
    id: 3,
    type: '钓鱼邮件',
    level: '中',
    source: '邮件网关',
    description: '拦截到可疑钓鱼邮件',
    time: '2024-01-15 20:38:00',
    status: '已解决',
    ip: '198.51.100.23',
  },
  {
    id: 4,
    type: 'DDoS攻击',
    level: '高',
    source: '流量分析',
    description: '检测到异常流量峰值',
    time: '2024-01-15 20:35:00',
    status: '未处理',
    ip: '203.0.113.100',
  },
]