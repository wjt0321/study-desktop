import { useMemo } from 'react'
import { Sunrise, BookOpen, Calculator, Headphones, Footprints, Star } from 'lucide-react'
import type { ScheduleTask } from '@db/schema'

const iconMap: Record<string, React.ElementType> = {
  sunrise: Sunrise,
  'book-open': BookOpen,
  calculator: Calculator,
  headphones: Headphones,
  footprints: Footprints,
  star: Star,
}

interface RingProgressProps {
  progress: number
  tasks: ScheduleTask[]
  completedTaskIds: Set<number>
  onNodeClick: (taskId: number) => void
}

export default function RingProgress({
  progress,
  tasks,
  completedTaskIds,
  onNodeClick,
}: RingProgressProps) {
  const size = 280
  const strokeWidth = 12
  const radius = (size - strokeWidth) / 2
  const center = size / 2
  const circumference = 2 * Math.PI * radius

  const nodes = useMemo(() => {
    if (tasks.length === 0) return []
    const gap = circumference / tasks.length
    return tasks.map((task, i) => {
      const offset = gap * i
      const Icon = iconMap[task.icon] ?? Star
      const isCompleted = completedTaskIds.has(task.id)
      return { task, offset, Icon, isCompleted }
    })
  }, [tasks, completedTaskIds, circumference])

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      {/* Background circle */}
      <svg
        width={size}
        height={size}
        className="absolute inset-0"
        style={{ transform: 'rotate(-90deg)' }}
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#4ECDC4"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (circumference * progress) / 100}
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-extrabold text-[#2C3E50]">{progress}%</span>
        <span className="text-xs font-bold text-[#7F8C8D] mt-1">今日进度</span>
      </div>

      {/* Task nodes */}
      {nodes.map(({ task, Icon, isCompleted }, i) => {
        const angle = (360 / tasks.length) * i - 90
        const rad = (angle * Math.PI) / 180
        const nodeRadius = radius + 4
        const x = center + nodeRadius * Math.cos(rad)
        const y = center + nodeRadius * Math.sin(rad)

        return (
          <button
            key={task.id}
            onClick={() => onNodeClick(task.id)}
            className={`absolute w-12 h-12 rounded-full border-[3px] border-[#2C3E50] flex items-center justify-center transition-all duration-300 ${
              isCompleted
                ? 'bg-[#4ECDC4] scale-110'
                : 'bg-white hover:scale-105'
            }`}
            style={{
              left: x - 24,
              top: y - 24,
              boxShadow: isCompleted
                ? '0 0 12px rgba(78, 205, 196, 0.6)'
                : '3px 3px 0px #2C3E50',
            }}
            title={task.title}
          >
            <Icon
              className={`w-5 h-5 ${isCompleted ? 'text-white' : 'text-[#2C3E50]'}`}
            />
            {isCompleted && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF6B6B] rounded-full border-[2px] border-white flex items-center justify-center">
                <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}
          </button>
        )
      })}
    </div>
  )
}
