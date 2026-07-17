import { useMemo, useState } from 'react'
import { SearchX, Star } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  forumEvents,
  sideEvents,
  forumCategories,
  forumVenues,
} from '@/data/events'
import { useFavorites } from '@/hooks/use-favorites'
import { Hero } from '@/sections/Hero'
import { FilterBar, type DayFilter, type GroupMode } from '@/sections/FilterBar'
import { DaySection, groupByDay, groupByVenueRoom } from '@/sections/ScheduleBoard'
import { SideEventCard } from '@/sections/EventCard'
import { VirtualForumList } from '@/sections/VirtualForumList'
import { Itinerary } from '@/sections/Itinerary'
import '../App.css'

const FORUM_DAYS = [17, 18, 19, 20]
const SIDE_DAYS = [16, 17, 18, 19, 20, 21]

function EmptyResult() {
  return (
    <div className="mt-16 flex flex-col items-center text-center">
      <SearchX className="h-10 w-10 text-slate-300" />
      <p className="mt-3 text-sm text-slate-400">没有符合条件的活动，换个筛选条件试试</p>
    </div>
  )
}

export default function Home() {
  const [tab, setTab] = useState('forums')
  const [query, setQuery] = useState('')
  const [day, setDay] = useState<DayFilter>('all')
  const [category, setCategory] = useState('all')
  const [venue, setVenue] = useState('all')
  const [groupMode, setGroupMode] = useState<GroupMode>('day')
  const { favs, toggle, has, clear } = useFavorites()

  const q = query.trim().toLowerCase()

  const filteredForums = useMemo(
    () =>
      forumEvents.filter(
        (e) =>
          (day === 'all' || e.day === day) &&
          (category === 'all' || e.category === category) &&
          (venue === 'all' || e.venue === venue) &&
          (!q ||
            e.title.toLowerCase().includes(q) ||
            e.titleEn.toLowerCase().includes(q) ||
            e.room.toLowerCase().includes(q) ||
            e.category.toLowerCase().includes(q)),
      ),
    [day, category, venue, q],
  )

  const filteredSides = useMemo(
    () =>
      sideEvents.filter(
        (e) =>
          (day === 'all' || e.day === day) &&
          (!q ||
            e.title.toLowerCase().includes(q) ||
            e.organizer.toLowerCase().includes(q) ||
            e.venue.toLowerCase().includes(q) ||
            e.tags.some((t) => t.toLowerCase().includes(q))),
      ),
    [day, q],
  )

  const forumGroups = useMemo(() => groupByDay(filteredForums), [filteredForums])
  const forumVenueGroups = useMemo(() => groupByVenueRoom(filteredForums), [filteredForums])
  const sideGroups = useMemo(() => groupByDay(filteredSides), [filteredSides])

  const onTab = (v: string) => {
    setTab(v)
    setDay('all')
    setQuery('')
    setCategory('all')
    setVenue('all')
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Hero forums={175} sides={38} categories={13} venues={7} />

      <div className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 sm:bg-white/90 sm:backdrop-blur">
        <div className="mx-auto max-w-5xl px-4 py-3">
          <Tabs value={tab} onValueChange={onTab}>
            <TabsList className="grid w-full grid-cols-3 sm:inline-flex sm:w-auto">
              <TabsTrigger value="forums" className="gap-1.5">
                官方论坛
                <span className="rounded-full bg-slate-200 px-1.5 text-[10px] font-semibold text-slate-600">
                  175
                </span>
              </TabsTrigger>
              <TabsTrigger value="sides" className="gap-1.5">
                同期活动
                <span className="rounded-full bg-slate-200 px-1.5 text-[10px] font-semibold text-slate-600">
                  38
                </span>
              </TabsTrigger>
              <TabsTrigger value="favs" className="gap-1.5">
                <Star className="h-3.5 w-3.5" />
                我的行程
                <span className="rounded-full bg-amber-100 px-1.5 text-[10px] font-semibold text-amber-700">
                  {favs.length}
                </span>
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {tab === 'forums' && (
            <FilterBar
              query={query}
              onQuery={setQuery}
              days={FORUM_DAYS}
              day={day}
              onDay={setDay}
              showForumFilters
              category={category}
              onCategory={setCategory}
              venue={venue}
              onVenue={setVenue}
              categories={forumCategories}
              venues={forumVenues}
              resultCount={filteredForums.length}
              searchPlaceholder="搜索论坛名称（中/英文）、赛道或会议室…"
              groupMode={groupMode}
              onGroupMode={setGroupMode}
            />
          )}
          {tab === 'sides' && (
            <FilterBar
              query={query}
              onQuery={setQuery}
              days={SIDE_DAYS}
              showTbd
              day={day}
              onDay={setDay}
              showForumFilters={false}
              category={category}
              onCategory={setCategory}
              venue={venue}
              onVenue={setVenue}
              categories={forumCategories}
              venues={forumVenues}
              resultCount={filteredSides.length}
              searchPlaceholder="搜索活动名称、主办方、标签…"
            />
          )}
        </div>
      </div>

      <main className="mx-auto max-w-5xl px-4 pb-20">
        {tab === 'forums' &&
          (filteredForums.length === 0 ? (
            <EmptyResult />
          ) : (
            <VirtualForumList
              mode={groupMode}
              dayGroups={forumGroups}
              venueGroups={forumVenueGroups}
              showDate={day === 'all'}
              has={has}
              toggle={toggle}
            />
          ))}

        {tab === 'sides' &&
          (sideGroups.length === 0 ? (
            <EmptyResult />
          ) : (
            <>
              <p className="mt-6 rounded-lg border border-blue-100 bg-blue-50 px-4 py-2.5 text-xs leading-relaxed text-blue-700">
                以下为社区与机构自发组织的同期活动（After Party、Meetup、酒会等），非官方论坛，需单独报名；信息以主办方发布为准。
              </p>
              {sideGroups.map((g) => (
                <DaySection key={g.day} day={g.day} date={g.date} count={g.items.length}>
                  {g.items.map((e) => (
                    <SideEventCard
                      key={e.id}
                      e={e}
                      starred={has(e.id)}
                      onToggle={() => toggle(e.id)}
                    />
                  ))}
                </DaySection>
              ))}
            </>
          ))}

        {tab === 'favs' && <Itinerary favs={favs} toggle={toggle} clear={clear} />}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-6 text-xs leading-relaxed text-slate-400">
          <p>
            数据来源：
            <a href="https://waic-guide.waytoagi.com/#schedule" target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">
              WAIC 2026 访客指南
            </a>
            {' · '}
            <a href="https://waic.waytoagi.com/" target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">
              WaytoAGI Side Events
            </a>
            {' · 整理时间 2026-07-17'}
          </p>
          <p className="mt-1">
            本站为非官方参观辅助工具，最终日程与入场安排以{' '}
            <a href="https://www.worldaic.com.cn/" target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">
              WAIC 官网
            </a>{' '}
            与 Hi WAIC APP 当日发布为准。
          </p>
        </div>
      </footer>
    </div>
  )
}
