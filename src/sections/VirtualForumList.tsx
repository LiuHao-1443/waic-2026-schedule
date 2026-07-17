import { useEffect, useMemo, useRef, useState } from 'react'
import { useWindowVirtualizer } from '@tanstack/react-virtual'
import type { ForumEvent } from '@/data/events'
import type { GroupMode } from '@/sections/FilterBar'
import {
  DayHeader,
  VenueHeader,
  RoomHeader,
  type VenueGroup,
} from '@/sections/ScheduleBoard'
import { ForumEventCard } from '@/sections/EventCard'

interface DayGroup {
  day: number
  date: string
  items: ForumEvent[]
}

type Row =
  | { key: string; type: 'day'; day: number; date: string; count: number }
  | { key: string; type: 'venue'; venue: string; count: number }
  | { key: string; type: 'room'; room: string; count: number }
  | { key: string; type: 'forum'; e: ForumEvent }

interface VirtualForumListProps {
  mode: GroupMode
  dayGroups: DayGroup[]
  venueGroups: VenueGroup[]
  showDate: boolean
  has: (id: string) => boolean
  toggle: (id: string) => void
}

/** 论坛列表虚拟化：把分组表头与卡片压平成行，只渲染可视区，行高动态测量 */
export function VirtualForumList({
  mode,
  dayGroups,
  venueGroups,
  showDate,
  has,
  toggle,
}: VirtualForumListProps) {
  const rows = useMemo<Row[]>(() => {
    const out: Row[] = []
    if (mode === 'day') {
      for (const g of dayGroups) {
        out.push({ key: `d${g.day}`, type: 'day', day: g.day, date: g.date, count: g.items.length })
        for (const e of g.items) out.push({ key: e.id, type: 'forum', e })
      }
    } else {
      for (const g of venueGroups) {
        out.push({ key: `v${g.venue}`, type: 'venue', venue: g.venue, count: g.count })
        for (const r of g.rooms) {
          out.push({ key: `r${g.venue}|${r.room}`, type: 'room', room: r.short, count: r.items.length })
          for (const e of r.items) out.push({ key: e.id, type: 'forum', e })
        }
      }
    }
    return out
  }, [mode, dayGroups, venueGroups])

  const parentRef = useRef<HTMLDivElement>(null)
  const [scrollMargin, setScrollMargin] = useState(0)
  useEffect(() => {
    if (parentRef.current) setScrollMargin(parentRef.current.offsetTop)
  }, [])

  const virtualizer = useWindowVirtualizer({
    count: rows.length,
    estimateSize: (i) => {
      const t = rows[i].type
      return t === 'forum' ? 112 : t === 'room' ? 56 : 64
    },
    overscan: 10,
    scrollMargin,
  })

  return (
    <div
      ref={parentRef}
      className="relative mt-2"
      style={{ height: virtualizer.getTotalSize() }}
    >
      {virtualizer.getVirtualItems().map((vi) => {
        const row = rows[vi.index]
        return (
          <div
            key={row.key}
            data-index={vi.index}
            ref={virtualizer.measureElement}
            className="absolute left-0 top-0 w-full"
            style={{
              transform: `translateY(${vi.start - virtualizer.options.scrollMargin}px)`,
            }}
          >
            {row.type === 'day' && (
              <div className="pb-3 pt-6">
                <DayHeader day={row.day} date={row.date} count={row.count} />
              </div>
            )}
            {row.type === 'venue' && (
              <div className="pb-3 pt-6">
                <VenueHeader venue={row.venue} count={row.count} />
              </div>
            )}
            {row.type === 'room' && (
              <div className="pb-2 pt-2">
                <RoomHeader room={row.room} count={row.count} />
              </div>
            )}
            {row.type === 'forum' && (
              <div className="pb-3">
                <ForumEventCard
                  e={row.e}
                  starred={has(row.e.id)}
                  onToggle={() => toggle(row.e.id)}
                  showDate={showDate}
                />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
