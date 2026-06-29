import { useMemo, useState, Suspense, lazy } from 'react'
import { format } from 'date-fns'
import { Sparkles, BookOpen, Calculator, Headphones, Heart, Loader2 } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { trpc } from '@/lib/trpc'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import TaskTimeline from '@/components/TaskTimeline'
import CheckInModal from '@/components/CheckInModal'
import { Button } from '@/components/ui/button'
import { buildDefaultTasks, studyPlan } from '@/lib/studyPlan'

const StudyTaskPanel = lazy(() => import('@/components/StudyTaskPanel'))

function StudyTaskPanelSkeleton() {
  return (
    <div className="bg-white rounded-3xl p-5 pb-8 neo-border mb-6 lg:mb-0">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-5 h-5 rounded bg-[#FFE066]" />
        <div className="h-6 w-32 rounded bg-[#FFE066]" />
      </div>
      <div className="flex items-center justify-between mb-4">
        <div className="h-6 w-48 rounded bg-[#FFF8D6]" />
        <div className="h-4 w-16 rounded bg-gray-100" />
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-10 w-16 rounded-full bg-[#FFF8D6]" />
        ))}
      </div>
      <div className="grid grid-cols-5 gap-2 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-10 rounded-xl bg-[#FFF8D6]" />
        ))}
      </div>
      <div className="flex items-center justify-center gap-2 py-8 rounded-2xl border-[2px] border-dashed border-[#CBD5E0] bg-[#F8F9FA] text-sm font-bold text-[#7F8C8D]">
        <Loader2 className="w-4 h-4 animate-spin" />
        正在加载学习任务...
      </div>
    </div>
  )
}

export default function Home() {
  const { user } = useAuth()
  const today = format(new Date(), 'yyyy-MM-dd')

  const { data: tasks } = trpc.schedule.list.useQuery(undefined, {
    enabled: !!user,
  })
  const { data: todayCheckIns } = trpc.checkin.list.useQuery(
    { date: today },
    { enabled: !!user }
  )
  const { data: totalPoints } = trpc.points.total.useQuery(undefined, {
    enabled: !!user,
  })
  const { data: consecutive } = trpc.checkin.consecutive.useQuery(undefined, {
    enabled: !!user,
  })

  const [selectedTask, setSelectedTask] = useState<number | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [selectedWeek, setSelectedWeek] = useState(0)

  const completedTaskIds = useMemo(() => {
    return new Set(todayCheckIns?.map((ci) => ci.taskId) ?? [])
  }, [todayCheckIns])

  const progress = useMemo(() => {
    if (!tasks || tasks.length === 0) return 0
    return Math.round((completedTaskIds.size / tasks.length) * 100)
  }, [tasks, completedTaskIds])

  const weeklyPlan = studyPlan[selectedWeek]
  const defaultTasks = useMemo(() => buildDefaultTasks(), [])

  const utils = trpc.useUtils()
  const createTask = trpc.schedule.create.useMutation({
    onSuccess: async () => {
      await utils.schedule.list.invalidate()
    },
  })
  const createCheckIn = trpc.checkin.create.useMutation({
    onSuccess: async () => {
      await Promise.all([
        utils.checkin.list.invalidate({ date: today }),
        utils.checkin.stats.invalidate(),
        utils.checkin.consecutive.invalidate(),
        utils.points.total.invalidate(),
        utils.points.history.invalidate(),
      ])
    },
  })

  const initializeTasks = async () => {
    for (let index = 0; index < defaultTasks.length; index += 1) {
      await createTask.mutateAsync({
        ...defaultTasks[index],
        sortOrder: index + 1,
      })
    }
  }

  const confirmCheckIn = async () => {
    if (!selectedTask || !tasks) return
    const task = tasks.find((item) => item.id === selectedTask)
    if (!task) return

    await createCheckIn.mutateAsync({
      taskId: task.id,
      date: today,
      points: task.points,
      note: `${task.title} 完成打卡`,
    })

    setShowModal(false)
    setSelectedTask(null)
  }

  const handleCheckIn = (taskId: number) => {
    setSelectedTask(taskId)
    setShowModal(true)
  }

  const handleStudyTaskCheckIn = async (taskId: number, note: string) => {
    const task = tasks?.find((item) => item.id === taskId)
    if (!task) return

    await createCheckIn.mutateAsync({
      taskId,
      date: today,
      points: task.points,
      note,
    })
  }

  const weeklyPlanCard = (
    <div className="bg-white rounded-3xl p-5 neo-border">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-5 h-5 text-[#FF6B6B]" />
        <h2 className="text-xl font-extrabold text-[#2C3E50]">6 周学习安排</h2>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {studyPlan.map((week, index) => (
          <button
            key={week.week}
            onClick={() => setSelectedWeek(index)}
            className={`px-3 py-2 rounded-full border-[2px] border-[#2C3E50] text-sm font-bold ${
              selectedWeek === index ? 'bg-[#FF6B6B] text-white' : 'bg-white text-[#2C3E50]'
            }`}
          >
            第 {week.week} 周
          </button>
        ))}
      </div>

      <div className="bg-[#FFF8D6] rounded-2xl p-4 border-[2px] border-[#2C3E50] mb-4">
        <h3 className="text-lg font-extrabold text-[#2C3E50]">{weeklyPlan.title}</h3>
        <p className="text-sm text-[#2C3E50] mt-2">{weeklyPlan.focus}</p>
      </div>

      <div className="space-y-4">
        <section className="bg-[#FFF5F3] rounded-2xl p-4 border-[2px] border-[#2C3E50]">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-4 h-4 text-[#FF6B6B]" />
            <h4 className="font-extrabold text-[#2C3E50]">语文</h4>
          </div>
          <ul className="space-y-1 text-sm text-[#2C3E50]">
            {weeklyPlan.chinese.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </section>

        <section className="bg-[#EEF8FF] rounded-2xl p-4 border-[2px] border-[#2C3E50]">
          <div className="flex items-center gap-2 mb-2">
            <Calculator className="w-4 h-4 text-[#45B7D1]" />
            <h4 className="font-extrabold text-[#2C3E50]">数学</h4>
          </div>
          <ul className="space-y-1 text-sm text-[#2C3E50]">
            {weeklyPlan.math.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </section>

        <section className="bg-[#F5F0FF] rounded-2xl p-4 border-[2px] border-[#2C3E50]">
          <div className="flex items-center gap-2 mb-2">
            <Headphones className="w-4 h-4 text-[#9B59B6]" />
            <h4 className="font-extrabold text-[#2C3E50]">英语</h4>
          </div>
          <ul className="space-y-1 text-sm text-[#2C3E50]">
            {weeklyPlan.english.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </section>

        <section className="bg-[#EAFBF0] rounded-2xl p-4 border-[2px] border-[#2C3E50]">
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-4 h-4 text-[#2ECC71]" />
            <h4 className="font-extrabold text-[#2C3E50]">习惯与健康</h4>
          </div>
          <ul className="space-y-1 text-sm text-[#2C3E50]">
            {weeklyPlan.habits.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )

  const scheduleCard = !tasks?.length ? (
    <div className="bg-white rounded-3xl p-5 neo-border">
      <h2 className="text-xl font-extrabold text-[#2C3E50] mb-2">初始化每日任务</h2>
      <p className="text-sm text-[#2C3E50] mb-4">
        我已经预置了适合四升五暑期使用的 6 个日常任务，首次使用点一下就能开始。
      </p>
      <Button
        onClick={initializeTasks}
        disabled={createTask.isPending}
        className="bg-[#FF6B6B] hover:bg-[#ff5252] text-white font-bold px-6 py-4 rounded-2xl neo-border neo-border-active border-[#2C3E50]"
      >
        {createTask.isPending ? '正在初始化...' : '一键生成今日任务'}
      </Button>
    </div>
  ) : (
    <div>
      <TaskTimeline
        tasks={tasks}
        completedTaskIds={completedTaskIds}
        onCheckIn={handleCheckIn}
      />
    </div>
  )

  return (
    <div className="min-h-screen bg-[#FFE066] pb-24 lg:pb-0">
      <Header />

      <main className="max-w-lg lg:max-w-7xl mx-auto pt-[88px] px-4 lg:pb-12">
        {/* 顶部进度总览 */}
        <div className="bg-white rounded-3xl p-5 neo-border mb-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-[#7F8C8D] mb-1">四升五暑期学习计划</p>
              <h1 className="text-2xl font-extrabold text-[#2C3E50]">你好，{user?.name ?? '小朋友'}</h1>
              <p className="text-sm text-[#2C3E50] mt-2">
                这版已经切成家庭自用模式，不需要登录，打开就能直接学习和打卡。
              </p>
            </div>
            <div className="w-[86px] h-[86px] rounded-full border-[3px] border-[#2C3E50] bg-[#FFF8D6] flex items-center justify-center text-center shrink-0">
              <div>
                <p className="text-2xl font-extrabold text-[#2C3E50]">{progress}%</p>
                <p className="text-[10px] font-bold text-[#7F8C8D]">今日进度</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-5 text-center">
            <div className="bg-[#FFF8D6] rounded-2xl p-3 border-[2px] border-[#2C3E50]">
              <p className="text-xs text-[#7F8C8D]">今日进度</p>
              <p className="text-xl font-extrabold text-[#2C3E50]">{progress}%</p>
            </div>
            <div className="bg-[#E9F7FF] rounded-2xl p-3 border-[2px] border-[#2C3E50]">
              <p className="text-xs text-[#7F8C8D]">累计积分</p>
              <p className="text-xl font-extrabold text-[#2C3E50]">{totalPoints ?? 0}</p>
            </div>
            <div className="bg-[#EAFBF0] rounded-2xl p-3 border-[2px] border-[#2C3E50]">
              <p className="text-xs text-[#7F8C8D]">连续打卡</p>
              <p className="text-xl font-extrabold text-[#2C3E50]">{consecutive ?? 0}天</p>
            </div>
          </div>
        </div>

        {/* 桌面端三栏 / 手机端单列 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* 左栏：周学习计划 */}
          <div className="order-2 lg:order-1">{weeklyPlanCard}</div>

          {/* 中栏：今日学习任务 */}
          <div className="order-1 lg:order-2">
            <Suspense fallback={<StudyTaskPanelSkeleton />}>
              <StudyTaskPanel
                scheduleTasks={tasks ?? []}
                completedTaskIds={completedTaskIds}
                onCheckIn={handleStudyTaskCheckIn}
              />
            </Suspense>
          </div>

          {/* 右栏：今日作息表 */}
          <div className="order-3">{scheduleCard}</div>
        </div>
      </main>

      {showModal && selectedTask && (
        <CheckInModal
          task={tasks?.find((task) => task.id === selectedTask)}
          onConfirm={confirmCheckIn}
          onCancel={() => {
            setShowModal(false)
            setSelectedTask(null)
          }}
          isLoading={createCheckIn.isPending}
        />
      )}

      <BottomNav />
    </div>
  )
}
