import type { ReactNode } from 'react'
import { Building2, MapPin } from 'lucide-react'
import type { ForumEvent } from '@/data/events'
import { dayLabel } from '@/lib/schedule-utils'

/* ---------- 纯表头行（供 Section 与虚拟列表共用） ---------- */

export function DayHeader({ day, date, count }: { day: number; date: string; count: number }) {
  return (
    <div className="flex items-center gap-3">
      <h2 className="whitespace-nowrap text-lg font-bold text-slate-900">
        {dayLabel(day, date)}
      </h2>
      <span className="whitespace-nowrap rounded-full bg-slate-900 px-2 py-0.5 text-xs font-medium text-white">
        {count} 场
      </span>
      <div className="h-px flex-1 bg-slate-200" />
    </div>
  )
}

export function VenueHeader({ venue, count }: { venue: string; count: number }) {
  return (
    <div className="flex items-center gap-3">
      <Building2 className="h-4 w-4 shrink-0 text-slate-400" />
      <h2 className="whitespace-nowrap text-lg font-bold text-slate-900">{venue}</h2>
      <span className="whitespace-nowrap rounded-full bg-blue-600 px-2 py-0.5 text-xs font-medium text-white">
        {count} 场
      </span>
      <div className="h-px flex-1 bg-slate-200" />
    </div>
  )
}

export function RoomHeader({ room, count }: { room: string; count: number }) {
  return (
    <div className="flex items-center gap-2">
      <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
      <h3 className="whitespace-nowrap text-sm font-semibold text-slate-700">{room}</h3>
      <span className="whitespace-nowrap rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
        {count} 场
      </span>
      <div className="h-px flex-1 bg-slate-100" />
    </div>
  )
}

/* ---------- 分组 Section（普通列表用） ---------- */

export function DaySection({
  day,
  date,
  count,
  children,
}: {
  day: number
  date: string
  count: number
  children: ReactNode
}) {
  return (
    <section>
      <div className="mb-3 mt-8">
        <DayHeader day={day} date={date} count={count} />
      </div>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

export function VenueSection({
  venue,
  count,
  children,
}: {
  venue: string
  count: number
  children: ReactNode
}) {
  return (
    <section>
      <div className="mb-3 mt-8">
        <VenueHeader venue={venue} count={count} />
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

export function RoomSection({
  room,
  count,
  children,
}: {
  room: string
  count: number
  children: ReactNode
}) {
  return (
    <div>
      <div className="mb-2">
        <RoomHeader room={room} count={count} />
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  )
}

/* ---------- 分组工具 ---------- */

export function groupByDay<T extends { day: number; date: string }>(
  items: T[],
): { day: number; date: string; items: T[] }[] {
  const map = new Map<number, { day: number; date: string; items: T[] }>()
  for (const it of items) {
    const g = map.get(it.day)
    if (g) g.items.push(it)
    else map.set(it.day, { day: it.day, date: it.date, items: [it] })
  }
  return [...map.values()].sort((a, b) => (a.day || 99) - (b.day || 99))
}

export interface VenueGroup {
  venue: string
  count: number
  rooms: { room: string; short: string; items: ForumEvent[] }[]
}

/** 两级分组：场馆 → 厅/会议室。输入需已按日期+时间排序，组内保持该顺序。 */
export function groupByVenueRoom(items: ForumEvent[]): VenueGroup[] {
  const vmap = new Map<string, Map<string, ForumEvent[]>>()
  for (const it of items) {
    let rmap = vmap.get(it.venue)
    if (!rmap) {
      rmap = new Map()
      vmap.set(it.venue, rmap)
    }
    const arr = rmap.get(it.room)
    if (arr) arr.push(it)
    else rmap.set(it.room, [it])
  }
  return [...vmap.entries()]
    .map(([venue, rmap]) => {
      const rooms = [...rmap.entries()]
        .map(([room, roomItems]) => {
          const stripped = room.replace(/^上海市?/, '')
          const short =
            stripped.startsWith(venue) && stripped.length > venue.length
              ? stripped.slice(venue.length)
              : room
          return { room, short, items: roomItems }
        })
        .sort((a, b) => a.short.localeCompare(b.short, 'zh', { numeric: true }))
      const count = rooms.reduce((n, r) => n + r.items.length, 0)
      return { venue, count, rooms }
    })
    .sort((a, b) => b.count - a.count || a.venue.localeCompare(b.venue, 'zh'))
}
