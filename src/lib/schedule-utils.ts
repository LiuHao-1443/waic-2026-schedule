const CATEGORY_COLORS: Record<string, string> = {
  综合论坛: 'bg-blue-50 text-blue-700 border-blue-200',
  大模型与AI基础: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  产业与工业智能化: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  算力与AI芯片: 'bg-violet-50 text-violet-700 border-violet-200',
  机器人与具身智能: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  治理标准与政策: 'bg-slate-100 text-slate-600 border-slate-200',
  教育与人才发展: 'bg-amber-50 text-amber-700 border-amber-200',
  前沿科技与探索: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
  金融与科技投资: 'bg-rose-50 text-rose-700 border-rose-200',
  内容创意与AIGC: 'bg-pink-50 text-pink-700 border-pink-200',
  医疗与生命科学: 'bg-teal-50 text-teal-700 border-teal-200',
  能源与可持续发展: 'bg-lime-50 text-lime-700 border-lime-200',
  女性与多元发展: 'bg-orange-50 text-orange-700 border-orange-200',
}

export function categoryColor(category: string): string {
  return CATEGORY_COLORS[category] ?? 'bg-slate-100 text-slate-600 border-slate-200'
}

const TYPE_COLORS: Record<string, string> = {
  线下聚会: 'bg-sky-50 text-sky-700 border-sky-200',
  大会: 'bg-blue-50 text-blue-700 border-blue-200',
  黑客松: 'bg-emerald-50 text-emerald-700 border-emerald-200',
}

export function typeColor(type: string): string {
  return TYPE_COLORS[type] ?? 'bg-slate-100 text-slate-600 border-slate-200'
}

/** 17 -> '周五' (WAIC 2026 week) */
export const WEEKDAY: Record<number, string> = {
  16: '周四',
  17: '周五',
  18: '周六',
  19: '周日',
  20: '周一',
  21: '周二',
}

export function dayLabel(day: number, date: string): string {
  const w = WEEKDAY[day]
  return w ? `${date} · ${w}` : date
}

/** interval overlap: [aStart,aEnd) vs [bStart,bEnd) */
export function overlaps(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  return aStart < bEnd && bStart < aEnd
}
