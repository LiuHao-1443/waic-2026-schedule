import { Building2, CalendarDays, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { WEEKDAY } from '@/lib/schedule-utils'
import { cn } from '@/lib/utils'

export type DayFilter = 'all' | number
export type GroupMode = 'day' | 'venue'

interface FilterBarProps {
  query: string
  onQuery: (v: string) => void
  days: number[]
  showTbd?: boolean
  day: DayFilter
  onDay: (v: DayFilter) => void
  showForumFilters: boolean
  category: string
  onCategory: (v: string) => void
  venue: string
  onVenue: (v: string) => void
  categories: string[]
  venues: string[]
  resultCount: number
  searchPlaceholder: string
  groupMode?: GroupMode
  onGroupMode?: (v: GroupMode) => void
}

export function FilterBar(p: FilterBarProps) {
  const pills: { value: DayFilter; label: string }[] = [
    { value: 'all', label: '全部' },
    ...p.days.map((d) => ({
      value: d as DayFilter,
      label: `7月${d}日${WEEKDAY[d] ? ` ${WEEKDAY[d]}` : ''}`,
    })),
    ...(p.showTbd ? [{ value: 0 as DayFilter, label: '日期待定' }] : []),
  ]

  const groupOptions: { value: GroupMode; label: string; icon: typeof CalendarDays }[] = [
    { value: 'day', label: '按日期', icon: CalendarDays },
    { value: 'venue', label: '按场馆', icon: Building2 },
  ]

  return (
    <div className="mt-3 space-y-3">
      <div className="flex items-center gap-3">
        <div className="relative min-w-0 flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={p.query}
            onChange={(e) => p.onQuery(e.target.value)}
            placeholder={p.searchPlaceholder}
            className="pl-9"
          />
        </div>
        <span className="whitespace-nowrap text-sm text-slate-500">
          共 <span className="font-bold text-slate-900">{p.resultCount}</span> 场
        </span>
      </div>

      <div className="-mx-4 flex flex-nowrap gap-1.5 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {pills.map((pill) => (
          <button
            key={String(pill.value)}
            onClick={() => p.onDay(pill.value)}
            className={cn(
              'shrink-0 rounded-full border px-3 py-1 text-xs transition-colors',
              p.day === pill.value
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400',
            )}
          >
            {pill.label}
          </button>
        ))}
      </div>

      {p.showForumFilters && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="pr-1 text-xs text-slate-400">筛选</span>
          <Select value={p.category} onValueChange={p.onCategory}>
            <SelectTrigger
              size="sm"
              className="gap-1.5 rounded-full border-slate-200 bg-white px-3 py-1 text-xs font-normal text-slate-600 shadow-none hover:border-slate-400 focus-visible:ring-0 data-[size=sm]:h-auto"
            >
              <SelectValue placeholder="全部赛道" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部赛道</SelectItem>
              {p.categories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={p.venue} onValueChange={p.onVenue}>
            <SelectTrigger
              size="sm"
              className="gap-1.5 rounded-full border-slate-200 bg-white px-3 py-1 text-xs font-normal text-slate-600 shadow-none hover:border-slate-400 focus-visible:ring-0 data-[size=sm]:h-auto"
            >
              <SelectValue placeholder="全部场馆" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部场馆</SelectItem>
              {p.venues.map((v) => (
                <SelectItem key={v} value={v}>
                  {v}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {p.groupMode && p.onGroupMode && (
            <div className="flex items-center gap-1.5 sm:ml-auto">
              <span className="pr-1 text-xs text-slate-400">分组</span>
              {groupOptions.map((o) => (
                <button
                  key={o.value}
                  onClick={() => p.onGroupMode!(o.value)}
                  className={cn(
                    'flex items-center gap-1 rounded-full border px-3 py-1 text-xs transition-colors',
                    p.groupMode === o.value
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400',
                  )}
                >
                  <o.icon className="h-3 w-3" />
                  {o.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
