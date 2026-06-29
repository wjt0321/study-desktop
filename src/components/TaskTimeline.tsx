import { Check, Sunrise, BookOpen, Calculator, Headphones, Footprints, Star } from 'lucide-react'
import type { ScheduleTask } from '@db/schema'
import { cn } from '@/lib/utils'

const iconMap: Record<string, React.ElementType> = {
  sunrise: Sunrise,
  'book-open': BookOpen,
  calculator: Calculator,
  headphones: Headphones,
  footprints: Footprints,
  star: Star,
}

interface TaskTimelineProps {
  tasks: ScheduleTask[]
  completedTaskIds: Set<number>
  onCheckIn: (taskId: number) => void
}

export default function TaskTimeline({
  tasks,
  completedTaskIds,
  onCheckIn,
}: TaskTimelineProps) {
  const currentHour = new Date().getHours()
  const currentMinute = new Date().getMinutes()
  const currentTime = currentHour * 60 + currentMinute

  const getTimeMinutes = (timeStr: string) => {
    const [h, m] = timeStr.split(':').map(Number)
    return h * 60 + m
  }

  return (
    <div className="mb-8">
      <h2 className="text-xl font-extrabold text-[#2C3E50] mb-4 flex items-center gap-2">
        <span className="w-2 h-2 bg-[#FF6B6B] rounded-full" />
        今日作息表
      </h2>

      <div className="relative pl-6">
        {/* Timeline line */}
        <div className="absolute left-[11px] top-2 bottom-2 w-[3px] bg-[#2C3E50] rounded-full" />

        <div className="space-y-4">
          {tasks.map((task) => {
            const Icon = iconMap[task.icon] ?? Star
            const isCompleted = completedTaskIds.has(task.id)
            const startMin = getTimeMinutes(task.startTime)
            const endMin = getTimeMinutes(task.endTime)
            const isCurrent = currentTime >= startMin && currentTime <= endMin

            return (
              <div key={task.id} className="relative">
                {/* Dot on timeline */}
                <div
                  className={cn(
                    'absolute -left-6 top-4 w-6 h-6 rounded-full border-[3px] border-[#2C3E50] flex items-center justify-center z-10',
                    isCompleted ? 'bg-[#4ECDC4]' : isCurrent ? 'bg-[#FF6B6B] animate-breathe' : 'bg-white'
                  )}
                >
                  {isCompleted && <Check className="w-3 h-3 text-white" />}
                </div>

                {/* Card */}
                <button
                  onClick={() => onCheckIn(task.id)}
                  disabled={isCompleted}
                  className={cn(
                    'w-full text-left rounded-2xl p-4 border-[3px] border-[#2C3E50] transition-all duration-200',
                    isCompleted
                      ? 'bg-gray-50 opacity-60'
                      : isCurrent
                      ? 'bg-white ring-2 ring-[#FF6B6B]'
                      : 'bg-white neo-border-sm-active',
                    !isCompleted && 'hover:translate-x-1'
                  )}
                  style={
                    !isCompleted && !isCurrent
                      ? { boxShadow: '3px 3px 0px #2C3E50' }
                      : {}
                  }
                >
                  <div className="flex items-start gap-3">
                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border-[2px] border-[#2C3E50]"
                      style={{ backgroundColor: task.color }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className={cn(
                            'font-extrabold text-[#2C3E50]',
                            isCompleted && 'line-through text-[#7F8C8D]'
                          )}
                        >
                          {task.title}
                        </h3>
                        <span className="text-xs font-bold text-[#7F8C8D] shrink-0">
                          {task.startTime} - {task.endTime}
                        </span>
                      </div>
                      <p
                        className={cn(
                          'text-sm mt-1',
                          isCompleted ? 'text-[#7F8C8D] line-through' : 'text-[#7F8C8D]'
                        )}
                      >
                        {task.description}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className={cn(
                            'text-xs font-bold px-2 py-0.5 rounded-full',
                            isCompleted
                              ? 'bg-[#4ECDC4] text-white'
                              : 'bg-[#FFE066] text-[#2C3E50]'
                          )}
                        >
                          +{task.points}分
                        </span>
                        {isCurrent && (
                          <span className="text-xs font-bold text-[#FF6B6B] animate-pulse">
                            进行中
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
