import { useMemo } from 'react'
import { CalendarX, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { forumEvents, sideEvents, type ForumEvent, type SideEvent } from '@/data/events'
import { DaySection, groupByDay } from '@/sections/ScheduleBoard'
import { ForumEventCard, SideEventCard } from '@/sections/EventCard'
import { overlaps } from '@/lib/schedule-utils'

interface FavEntry {
  id: string
  kind: 'forum' | 'side'
  day: number
  date: string
  startMin: number | null
  endMin: number | null
  forum?: ForumEvent
  side?: SideEvent
}

interface ItineraryProps {
  favs: string[]
  toggle: (id: string) => void
  clear: () => void
}

export function Itinerary({ favs, toggle, clear }: ItineraryProps) {
  const entries = useMemo<FavEntry[]>(() => {
    const out: FavEntry[] = []
    for (const id of favs) {
      const f = forumEvents.find((e) => e.id === id)
      if (f) {
        out.push({ id, kind: 'forum', day: f.day, date: f.date, startMin: f.startMin, endMin: f.endMin, forum: f })
        continue
      }
      const s = sideEvents.find((e) => e.id === id)
      if (s) {
        out.push({ id, kind: 'side', day: s.day, date: s.date, startMin: s.startMin, endMin: s.endMin, side: s })
      }
    }
    return out.sort(
      (a, b) =>
        (a.day || 99) - (b.day || 99) ||
        (a.startMin ?? 9999) - (b.startMin ?? 9999) ||
        a.id.localeCompare(b.id),
    )
  }, [favs])

  const conflictIds = useMemo(() => {
    const set = new Set<string>()
    for (let i = 0; i < entries.length; i++) {
      for (let j = i + 1; j < entries.length; j++) {
        const a = entries[i]
        const b = entries[j]
        if (a.day !== b.day || a.day === 0) continue
        if (a.startMin == null || b.startMin == null) continue
        // 未公布结束时间的活动按 2 小时估算
        const aEnd = a.endMin ?? a.startMin + 120
        const bEnd = b.endMin ?? b.startMin + 120
        if (overlaps(a.startMin, aEnd, b.startMin, bEnd)) {
          set.add(a.id)
          set.add(b.id)
        }
      }
    }
    return set
  }, [entries])

  if (entries.length === 0) {
    return (
      <div className="mt-16 flex flex-col items-center text-center">
        <CalendarX className="h-12 w-12 text-slate-300" />
        <h2 className="mt-4 text-lg font-semibold text-slate-700">行程还是空的</h2>
        <p className="mt-1 max-w-sm text-sm text-slate-400">
          在「官方论坛」或「同期活动」里点击卡片右侧的星标，把感兴趣的活动加入行程；时间冲突的活动会自动标出。
        </p>
      </div>
    )
  }

  const groups = groupByDay(entries)

  return (
    <div>
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          已收藏 <span className="font-bold text-slate-900">{entries.length}</span> 场活动
          {conflictIds.size > 0 && (
            <span className="ml-2 text-amber-600">· {conflictIds.size} 场存在时间冲突</span>
          )}
        </p>
        <Button variant="outline" size="sm" onClick={clear} className="text-slate-500">
          <Trash2 className="mr-1 h-3.5 w-3.5" />
          清空
        </Button>
      </div>
      {groups.map((g) => (
        <DaySection key={g.day} day={g.day} date={g.date} count={g.items.length}>
          {g.items.map((e) =>
            e.kind === 'forum' ? (
              <ForumEventCard
                key={e.id}
                e={e.forum!}
                starred
                onToggle={() => toggle(e.id)}
                conflict={conflictIds.has(e.id)}
              />
            ) : (
              <SideEventCard
                key={e.id}
                e={e.side!}
                starred
                onToggle={() => toggle(e.id)}
                conflict={conflictIds.has(e.id)}
              />
            ),
          )}
        </DaySection>
      ))}
    </div>
  )
}
