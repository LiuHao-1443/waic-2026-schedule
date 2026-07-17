import { ExternalLink, MapPin, Star } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { ForumEvent, SideEvent } from '@/data/events'
import { categoryColor, typeColor } from '@/lib/schedule-utils'
import { cn } from '@/lib/utils'

interface BaseProps {
  starred: boolean
  onToggle: () => void
  conflict?: boolean
}

function StarButton({ starred, onToggle }: { starred: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-label={starred ? '移出行程' : '加入行程'}
      className={cn(
        'mt-0.5 shrink-0 rounded-full p-2 transition-colors',
        starred ? 'text-amber-500 hover:text-amber-600' : 'text-slate-300 hover:text-slate-500',
      )}
    >
      <Star className={cn('h-5 w-5', starred && 'fill-amber-400')} />
    </button>
  )
}

function ConflictBadge() {
  return (
    <Badge variant="outline" className="border-amber-300 bg-amber-50 text-amber-700">
      时间冲突
    </Badge>
  )
}

export function ForumEventCard({
  e,
  starred,
  onToggle,
  conflict,
  showDate,
}: BaseProps & { e: ForumEvent; showDate?: boolean }) {
  return (
    <div className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-blue-300">
      <div className="w-16 shrink-0 text-right">
        <div className="text-base font-bold leading-tight text-slate-900">{e.start}</div>
        <div className="text-xs text-slate-400">– {e.end}</div>
        <div className="mt-1 text-[10px] text-slate-300">#{e.no}</div>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold leading-snug text-slate-900">{e.title}</h3>
        </div>
        {e.titleEn && (
          <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">{e.titleEn}</p>
        )}
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {showDate && (
            <Badge
              variant="outline"
              className="border-slate-300 bg-slate-50 font-normal text-slate-600"
            >
              {e.date}
            </Badge>
          )}
          <Badge variant="outline" className={cn('font-normal', categoryColor(e.category))}>
            {e.category}
          </Badge>
          <Badge variant="outline" className="border-slate-200 font-normal text-slate-500">
            <MapPin className="mr-1 h-3 w-3" />
            {e.room}
          </Badge>
          {conflict && <ConflictBadge />}
        </div>
      </div>
      <StarButton starred={starred} onToggle={onToggle} />
    </div>
  )
}

export function SideEventCard({
  e,
  starred,
  onToggle,
  conflict,
}: BaseProps & { e: SideEvent }) {
  return (
    <div className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-violet-300">
      <div className="w-16 shrink-0 text-right">
        <div className="text-sm font-bold leading-tight text-slate-900">
          {e.timeText.split(/[-–]/)[0].trim().slice(0, 8)}
        </div>
        <div className="mt-1 text-[10px] text-slate-400">晚间活动</div>
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold leading-snug text-slate-900">{e.title}</h3>
        <p className="mt-0.5 text-xs text-slate-400">
          {e.timeText}
          {e.organizer && ` · 主办：${e.organizer}`}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <Badge variant="outline" className={cn('font-normal', typeColor(e.type))}>
            {e.type}
          </Badge>
          <Badge variant="outline" className="border-slate-200 font-normal text-slate-500">
            <MapPin className="mr-1 h-3 w-3" />
            {e.venue}
          </Badge>
          {e.tags.slice(0, 3).map((t) => (
            <Badge
              key={t}
              variant="outline"
              className="border-slate-200 font-normal text-slate-400"
            >
              {t}
            </Badge>
          ))}
          {conflict && <ConflictBadge />}
          {e.regUrl && (
            <Button asChild variant="link" size="sm" className="h-auto p-0 text-xs text-blue-600">
              <a href={e.regUrl} target="_blank" rel="noreferrer">
                报名
                <ExternalLink className="ml-0.5 h-3 w-3" />
              </a>
            </Button>
          )}
        </div>
      </div>
      <StarButton starred={starred} onToggle={onToggle} />
    </div>
  )
}
