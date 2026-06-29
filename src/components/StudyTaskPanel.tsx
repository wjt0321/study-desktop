import { useEffect, useMemo, useState } from 'react'
import {
  AlertCircle,
  BookOpen,
  Calculator,
  Check,
  ChevronDown,
  Clock,
  FileText,
  Headphones,
  Heart,
  Lightbulb,
  MapPin,
  RotateCcw,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { StudyTask } from '@/lib/studyPlanSummer4to5'
import type { ScheduleTask } from '@db/schema'
import { studyMaterialsSummer4to5 } from '@/lib/studyMaterialsSummer4to5'
import type { MaterialSection } from '@/lib/studyMaterialsSummer4to5'

type SubjectConfig = {
  key: 'chinese' | 'math' | 'english' | 'habit'
  label: string
  icon: React.ElementType
  color: string
  bg: string
}

const subjectConfigs: SubjectConfig[] = [
  { key: 'chinese', label: '语文', icon: BookOpen, color: '#FF6B6B', bg: '#FFF5F3' },
  { key: 'math', label: '数学', icon: Calculator, color: '#45B7D1', bg: '#EEF8FF' },
  { key: 'english', label: '英语', icon: Headphones, color: '#9B59B6', bg: '#F5F0FF' },
  { key: 'habit', label: '习惯', icon: Heart, color: '#2ECC71', bg: '#EAFBF0' },
]

const TOTAL_WEEKS = 6
const DAYS_PER_WEEK = 5
const TOTAL_DAYS = TOTAL_WEEKS * DAYS_PER_WEEK
export const STUDY_PLAN_START_DATE = '2026-07-01'
export const STUDY_PLAN_STORAGE_KEY = 'study-plan-selected-week-day'

type SelectionSource = 'auto' | 'manual'

interface StoredSelection {
  week: number
  day: number
  source: SelectionSource
}

interface StudyTaskPanelProps {
  tasks: StudyTask[]
  scheduleTasks: ScheduleTask[]
  completedTaskIds: Set<number>
  onCheckIn: (taskId: number, note: string) => void
  startDate?: string
}

function parseDateKey(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day, 0, 0, 0, 0)
}

function getTodayKey(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getAutoWeekDay(startDate: string): { week: number; day: number } {
  const start = parseDateKey(startDate)
  const today = parseDateKey(getTodayKey())
  const diffMs = today.getTime() - start.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays < 0) {
    return { week: 1, day: 1 }
  }
  if (diffDays >= TOTAL_DAYS) {
    return { week: TOTAL_WEEKS, day: DAYS_PER_WEEK }
  }

  return {
    week: Math.floor(diffDays / DAYS_PER_WEEK) + 1,
    day: (diffDays % DAYS_PER_WEEK) + 1,
  }
}

function readStoredSelection(): StoredSelection | null {
  try {
    const raw = localStorage.getItem(STUDY_PLAN_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as StoredSelection
    if (
      typeof parsed.week === 'number' &&
      typeof parsed.day === 'number' &&
      parsed.week >= 1 &&
      parsed.week <= TOTAL_WEEKS &&
      parsed.day >= 1 &&
      parsed.day <= DAYS_PER_WEEK
    ) {
      return parsed
    }
  } catch {
    // ignore parse error
  }
  return null
}

function writeStoredSelection(week: number, day: number, source: SelectionSource) {
  try {
    localStorage.setItem(
      STUDY_PLAN_STORAGE_KEY,
      JSON.stringify({ week, day, source })
    )
  } catch {
    // ignore storage error
  }
}

function clearStoredSelection() {
  try {
    localStorage.removeItem(STUDY_PLAN_STORAGE_KEY)
  } catch {
    // ignore storage error
  }
}

function findMappedScheduleTask(
  subject: StudyTask['subject'],
  studyTask: StudyTask,
  scheduleTasks: ScheduleTask[]
): ScheduleTask | undefined {
  if (subject === 'chinese') {
    return scheduleTasks.find((t) => t.subject === 'chinese')
  }
  if (subject === 'math') {
    return scheduleTasks.find((t) => t.subject === 'math')
  }
  if (subject === 'english') {
    return scheduleTasks.find((t) => t.subject === 'english')
  }

  const title = studyTask.title
  if (
    title.includes('运动') ||
    title.includes('跳绳') ||
    title.includes('球类') ||
    title.includes('户外')
  ) {
    return scheduleTasks.find((t) => t.subject === 'sport')
  }
  if (title.includes('晨读')) {
    return scheduleTasks.find((t) => t.subject === 'morning')
  }
  if (title.includes('阅读')) {
    return scheduleTasks.find((t) => t.subject === 'reading')
  }
  return scheduleTasks.find((t) => t.subject === 'reading')
}

function buildMaterialsMap() {
  const map = new Map<string, MaterialSection[]>()
  studyMaterialsSummer4to5.forEach((item) => {
    map.set(item.taskId, item.sections)
  })
  return map
}

const materialsMap = buildMaterialsMap()

function MaterialSectionView({ section }: { section: MaterialSection }) {
  if (section.type === 'poem' || section.type === 'text' || section.type === 'template') {
    return (
      <div className="whitespace-pre-wrap text-sm leading-relaxed text-[#2C3E50]">
        {section.content}
      </div>
    )
  }

  if (section.type === 'list' || section.type === 'checklist' || section.type === 'questions') {
    return (
      <ol className="space-y-1.5 text-sm text-[#2C3E50]">
        {section.items?.map((item, index) => (
          <li key={index} className="flex gap-2">
            {section.type === 'questions' ? (
              <span className="font-extrabold shrink-0">{index + 1}.</span>
            ) : (
              <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2C3E50]" />
            )}
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ol>
    )
  }

  if (section.type === 'dialogue') {
    return (
      <div className="whitespace-pre-wrap text-sm leading-relaxed text-[#2C3E50] italic">
        {section.content}
      </div>
    )
  }

  return null
}

export default function StudyTaskPanel({
  tasks,
  scheduleTasks,
  completedTaskIds,
  onCheckIn,
  startDate = STUDY_PLAN_START_DATE,
}: StudyTaskPanelProps) {
  const [selectedWeek, setSelectedWeek] = useState(1)
  const [selectedDay, setSelectedDay] = useState(1)
  const [selectionSource, setSelectionSource] = useState<SelectionSource>('auto')
  const [selectedSubject, setSelectedSubject] = useState<'chinese' | 'math' | 'english' | 'habit'>('chinese')
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())
  const [expandedMaterialIds, setExpandedMaterialIds] = useState<Set<string>>(new Set())
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    const stored = readStoredSelection()
    if (stored && stored.source === 'manual') {
      setSelectedWeek(stored.week)
      setSelectedDay(stored.day)
      setSelectionSource('manual')
    } else {
      const auto = getAutoWeekDay(startDate)
      setSelectedWeek(auto.week)
      setSelectedDay(auto.day)
      setSelectionSource('auto')
    }
    setIsHydrated(true)
  }, [startDate])

  const handleWeekChange = (week: number) => {
    setSelectedWeek(week)
    setSelectionSource('manual')
    writeStoredSelection(week, selectedDay, 'manual')
  }

  const handleDayChange = (day: number) => {
    setSelectedDay(day)
    setSelectionSource('manual')
    writeStoredSelection(selectedWeek, day, 'manual')
  }

  const handleResetToAuto = () => {
    const auto = getAutoWeekDay(startDate)
    setSelectedWeek(auto.week)
    setSelectedDay(auto.day)
    setSelectionSource('auto')
    clearStoredSelection()
  }

  const todayTasks = useMemo(() => {
    return tasks.filter((task) => task.week === selectedWeek && task.day === selectedDay)
  }, [tasks, selectedWeek, selectedDay])

  const taskMap = useMemo(() => {
    const map = new Map<string, StudyTask>()
    todayTasks.forEach((task) => map.set(task.subject, task))
    return map
  }, [todayTasks])

  const mappingMap = useMemo(() => {
    const map = new Map<string, ScheduleTask | undefined>()
    subjectConfigs.forEach((config) => {
      const studyTask = taskMap.get(config.key)
      if (studyTask) {
        map.set(config.key, findMappedScheduleTask(config.key, studyTask, scheduleTasks))
      }
    })
    return map
  }, [taskMap, scheduleTasks])

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const toggleMaterialExpand = (id: string) => {
    setExpandedMaterialIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const hasAnyScheduleTask = scheduleTasks.length > 0
  const autoToday = useMemo(() => getAutoWeekDay(startDate), [startDate])

  const renderTaskCard = (config: SubjectConfig) => {
    const task = taskMap.get(config.key)
    const Icon = config.icon
    const isExpanded = task ? expandedIds.has(task.id) : false
    const isMaterialExpanded = task ? expandedMaterialIds.has(task.id) : false
    const mappedTask = task ? mappingMap.get(config.key) : undefined
    const isCompleted = mappedTask ? completedTaskIds.has(mappedTask.id) : false
    const materials = task ? materialsMap.get(task.id) : undefined
    const primaryMaterial = materials?.[0]
    const extraMaterials = materials?.slice(1) ?? []

    if (!task) {
      return (
        <div
          key={config.key}
          className="rounded-2xl p-4 border-[2px] border-dashed border-[#CBD5E0] bg-[#F8F9FA]"
        >
          <p className="text-sm text-[#7F8C8D]">今日暂无{config.label}任务</p>
        </div>
      )
    }

    return (
      <div
        key={task.id}
        className={cn(
          'rounded-2xl border-[2px] border-[#2C3E50] overflow-hidden transition-opacity',
          isCompleted && 'opacity-70'
        )}
        style={{ backgroundColor: config.bg }}
      >
        <div className="p-4">
          <div className="flex items-start gap-3">
            <div
              className={cn(
                'w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border-[2px] border-[#2C3E50]',
                isCompleted && 'grayscale'
              )}
              style={{ backgroundColor: config.color }}
            >
              <Icon className="w-5 h-5 text-white" />
            </div>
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
                <span className="flex items-center gap-1 text-xs font-bold text-[#7F8C8D] shrink-0">
                  <Clock className="w-3 h-3" />
                  {task.expectedMinutes} 分钟
                </span>
              </div>
              <p className="text-sm text-[#2C3E50] mt-1 leading-relaxed">{task.objective}</p>
            </div>
          </div>

          {task.steps.length > 0 && (
            <div className="mt-3">
              <button
                onClick={() => toggleExpand(task.id)}
                className="flex items-center gap-1 text-xs font-bold text-[#2C3E50] hover:underline"
              >
                <span>查看步骤</span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 transition-transform duration-200',
                    isExpanded && 'rotate-180'
                  )}
                />
              </button>
              {isExpanded && (
                <ol className="mt-2 space-y-2 text-sm text-[#2C3E50] bg-white/60 rounded-xl p-3 border border-[#2C3E50]/10">
                  {task.steps.map((step, index) => (
                    <li key={index} className="flex gap-2">
                      <span className="font-extrabold text-[#2C3E50] shrink-0">{index + 1}.</span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}

          {primaryMaterial && (
            <div className="mt-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#2C3E50]">
                <FileText className="w-3.5 h-3.5" />
                <span>学习材料</span>
              </div>
              <div className="mt-2 space-y-3 bg-white/70 rounded-xl p-3 border border-[#2C3E50]/10">
                <div>
                  <h4 className="text-xs font-extrabold text-[#2C3E50] mb-1.5">
                    {primaryMaterial.title}
                  </h4>
                  <MaterialSectionView section={primaryMaterial} />
                </div>

                {isMaterialExpanded &&
                  extraMaterials.map((section, index) => (
                    <div key={`${task.id}-extra-${index}`}>
                      <h4 className="text-xs font-extrabold text-[#2C3E50] mb-1.5">
                        {section.title}
                      </h4>
                      <MaterialSectionView section={section} />
                    </div>
                  ))}
              </div>

              {extraMaterials.length > 0 && (
                <button
                  onClick={() => toggleMaterialExpand(task.id)}
                  className="mt-2 flex items-center gap-1 text-xs font-bold text-[#2C3E50] hover:underline"
                >
                  <span>{isMaterialExpanded ? '收起其余材料' : `展开其余 ${extraMaterials.length} 项材料`}</span>
                  <ChevronDown
                    className={cn(
                      'w-3.5 h-3.5 transition-transform duration-200',
                      isMaterialExpanded && 'rotate-180'
                    )}
                  />
                </button>
              )}
            </div>
          )}

          {task.parentTip && (
            <div className="mt-3 flex gap-2 text-xs text-[#7F8C8D] bg-white/50 rounded-xl p-3">
              <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{task.parentTip}</span>
            </div>
          )}

          {task.resources && task.resources.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {task.resources.map((resource, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-1 rounded-lg bg-white/80 border border-[#2C3E50]/10 text-xs font-bold text-[#2C3E50]"
                >
                  {resource.label}
                </span>
              ))}
            </div>
          )}

          <div className="mt-4">
            {!hasAnyScheduleTask || !mappedTask ? (
              <button
                disabled
                className="w-full py-2.5 rounded-xl border-[2px] border-[#CBD5E0] bg-[#F8F9FA] text-sm font-bold text-[#7F8C8D] flex items-center justify-center gap-2"
              >
                <AlertCircle className="w-4 h-4" />
                请先初始化每日任务
              </button>
            ) : isCompleted ? (
              <button
                disabled
                className="w-full py-2.5 rounded-xl border-[2px] border-[#2C3E50] bg-[#4ECDC4] text-white text-sm font-bold flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                已完成 · +{mappedTask.points} 分
              </button>
            ) : (
              <button
                onClick={() =>
                  onCheckIn(
                    mappedTask.id,
                    `${config.label}：${task.title} 完成打卡`
                  )
                }
                className="w-full py-2.5 rounded-xl border-[2px] border-[#2C3E50] bg-white text-[#2C3E50] text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#FFE066] transition-colors neo-border-sm-active"
                style={{ boxShadow: '2px 2px 0px #2C3E50' }}
              >
                <Check className="w-4 h-4" />
                标记完成 · +{mappedTask.points} 分
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-3xl p-5 pb-8 neo-border mb-6 lg:mb-0 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:pb-24">
      <div className="flex items-center gap-2 mb-2">
        <Lightbulb className="w-5 h-5 text-[#FF6B6B]" />
        <h2 className="text-xl font-extrabold text-[#2C3E50]">今日学习任务</h2>
      </div>

      {isHydrated && (
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {selectionSource === 'auto' ? (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#E9F7FF] border border-[#2C3E50]/10 text-xs font-bold text-[#2C3E50]">
                <MapPin className="w-3 h-3" />
                自动定位 · 今天是第 {autoToday.week} 周第 {autoToday.day} 天
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FFF8D6] border border-[#2C3E50]/10 text-xs font-bold text-[#2C3E50]">
                <RotateCcw className="w-3 h-3" />
                已恢复上次选择
              </span>
            )}
          </div>
          {selectionSource === 'manual' && (
            <button
              onClick={handleResetToAuto}
              className="text-xs font-bold text-[#7F8C8D] hover:text-[#2C3E50] underline underline-offset-2"
            >
              回到今天
            </button>
          )}
        </div>
      )}

      {!hasAnyScheduleTask && (
        <div className="mb-4 flex items-start gap-2 rounded-2xl bg-[#FFF8D6] border-[2px] border-[#2C3E50] p-3 text-sm text-[#2C3E50]">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#FF6B6B]" />
          <span>
            还没有初始化每日任务，点击下方“一键生成今日任务”后，这里才能打卡加分。
          </span>
        </div>
      )}

      {/* 周切换 */}
      <div className="mb-3">
        <p className="text-xs font-bold text-[#7F8C8D] mb-2">选择周次</p>
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: TOTAL_WEEKS }, (_, i) => i + 1).map((week) => (
            <button
              key={week}
              onClick={() => handleWeekChange(week)}
              className={cn(
                'px-3 py-2 rounded-full border-[2px] border-[#2C3E50] text-sm font-bold transition-all',
                selectedWeek === week
                  ? 'bg-[#FF6B6B] text-white'
                  : 'bg-white text-[#2C3E50] hover:bg-[#FFF8D6]'
              )}
            >
              第 {week} 周
            </button>
          ))}
        </div>
      </div>

      {/* 日切换 */}
      <div className="mb-4">
        <p className="text-xs font-bold text-[#7F8C8D] mb-2">选择日期</p>
        <div className="grid grid-cols-5 gap-2">
          {Array.from({ length: DAYS_PER_WEEK }, (_, i) => i + 1).map((day) => (
            <button
              key={day}
              onClick={() => handleDayChange(day)}
              className={cn(
                'flex-1 py-2 rounded-xl border-[2px] border-[#2C3E50] text-sm font-bold transition-all',
                selectedDay === day
                  ? 'bg-[#FFE066] text-[#2C3E50]'
                  : 'bg-white text-[#2C3E50] hover:bg-[#FFF8D6]'
              )}
            >
              第 {day} 天
            </button>
          ))}
        </div>
      </div>

      {/* 中大屏学科 tab */}
      <div className="hidden md:block mb-4">
        <p className="text-xs font-bold text-[#7F8C8D] mb-2">选择科目</p>
        <div className="grid grid-cols-4 gap-2">
          {subjectConfigs.map((config) => {
            const Icon = config.icon
            return (
              <button
                key={config.key}
                onClick={() => setSelectedSubject(config.key)}
                className={cn(
                  'flex items-center justify-center gap-1.5 py-2.5 rounded-xl border-[2px] border-[#2C3E50] text-sm font-bold transition-all',
                  selectedSubject === config.key
                    ? 'text-white'
                    : 'bg-white text-[#2C3E50] hover:bg-[#FFF8D6]'
                )}
                style={
                  selectedSubject === config.key
                    ? { backgroundColor: config.color }
                    : undefined
                }
              >
                <Icon className="w-4 h-4" />
                {config.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* 任务卡片：小屏全部显示，中大屏只显示选中科目 */}
      <div className="space-y-4 md:space-y-0">
        {subjectConfigs.map((config) => {
          const isDesktopSelected = selectedSubject === config.key
          return (
            <div
              key={config.key}
              className={cn(
                'block md:hidden',
                isDesktopSelected && 'md:block'
              )}
            >
              {renderTaskCard(config)}
            </div>
          )
        })}
      </div>
    </div>
  )
}
