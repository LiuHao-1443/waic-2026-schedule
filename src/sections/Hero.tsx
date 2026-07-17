import { CalendarDays, MapPin, Sparkles, Users } from 'lucide-react'

interface HeroProps {
  forums: number
  sides: number
  categories: number
  venues: number
}

export function Hero({ forums, sides, categories, venues }: HeroProps) {
  const stats = [
    { icon: CalendarDays, value: forums, label: '官方论坛' },
    { icon: Sparkles, value: sides, label: '同期 Side Events' },
    { icon: Users, value: categories, label: '赛道分类' },
    { icon: MapPin, value: venues, label: '场馆区域' },
  ]
  return (
    <header className="relative overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-5xl px-4 py-10 sm:py-16">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs tracking-wide text-blue-200">
          WAIC 2026 · 上海 · 7月16日 – 7月21日
        </span>
        <h1 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
          WAIC 2026 日程指南
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          世界人工智能大会完整日程：{forums} 场官方论坛 + {sides} 场同期 After Party 与 Side
          Events。按日期、赛道、场馆筛选，搜索中英文标题，收藏生成你的专属行程。
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur"
            >
              <div className="flex items-center gap-2 text-blue-300">
                <s.icon className="h-4 w-4" />
                <span className="text-2xl font-bold text-white">{s.value}</span>
              </div>
              <div className="mt-1 text-xs text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
