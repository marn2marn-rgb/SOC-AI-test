import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

export function getThreatLevelColor(level: string): string {
  const colors = {
    '高': 'text-status-error',
    '中': 'text-status-warning',
    '低': 'text-status-success',
  }
  return colors[level as keyof typeof colors] || 'text-neon-blue'
}

export function getThreatLevelBg(level: string): string {
  const colors = {
    '高': 'bg-status-error/20 border-status-error/30',
    '中': 'bg-status-warning/20 border-status-warning/30',
    '低': 'bg-status-success/20 border-status-success/30',
  }
  return colors[level as keyof typeof colors] || 'bg-neon-blue/20 border-neon-blue/30'
}