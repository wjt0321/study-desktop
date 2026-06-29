import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import {
  ArrowLeft,
  Calendar,
  Trophy,
  Flame,
  Star,
  Sunrise,
  BookOpen,
  Calculator,
  Headphones,
  Footprints,
  Heart,
  Filter,
  TrendingUp,
  PieChart as PieChartIcon,
  BarChart3,
  AlertCircle,
} from 'lucide-react'
import { trpc } from '@/lib/trpc'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

const rangeOptions = [
  { value: '7d', label: '最近 7 天' },
  { value: '30d', label: '最近 30 天' },
  { value: 'all', label: '全部' },
] as const

type RangeValue = (typeof rangeOptions)[number]['value']

const subjectFilterOptions = [
  { value: 'all', label: '全部', color: '#34495E' },
  { value: 'morning', label: '晨读', color: '#FF6B6B' },
  { value: 'chinese', label: '语文', color: '#FF8A65' },
  { value: 'math', label: '数学', color: '#45B7D1' },
  { value: 'english', label: '英语', color: '#9B59B6' },
  { value: 'sport', label: '运动', color: '#2ECC71' },
  { value: 'reading', label: '阅读', color: '#FFE066' },
  { value: 'habit', label: '习惯', color: '#F39C12' },
  { value: 'other', label: '其他', color: '#7F8C8D' },
]

const iconMap: Record<string, React.ElementType> = {
  sunrise: Sunrise,
  'book-open': BookOpen,
  calculator: Calculator,
  headphones: Headphones,
  footprints: Footprints,
  star: Star,
  heart: Heart,
}

function formatDateKey(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function getRangeDates(range: RangeValue) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const endDate = formatDateKey(today)
  if (range === 'all') {
    return { startDate: '1970-01-01', endDate }
  }
  const days = range === '7d' ? 7 : 30
  const start = new Date(today)
  start.setDate(start.getDate() - days + 1)
  return { startDate: formatDateKey(start), endDate }
}

function formatDateLabel(dateStr: string) {
  const date = new Date(dateStr + 'T00:00:00')
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  const dateTime = date.getTime()
  const todayTime = today.getTime()
  const yesterdayTime = yesterday.getTime()

  let prefix = ''
  if (dateTime === todayTime) prefix = '今天'
  else if (dateTime === yesterdayTime) prefix = '昨天'

  const weekday = date.toLocaleDateString('zh-CN', { weekday: 'short' })
  return `${dateStr} ${weekday}${prefix ? ` · ${prefix}` : ''}`
}

function formatShortDate(dateStr: string) {
  const parts = dateStr.split('-')
  return `${Number(parts[1])}/${Number(parts[2])}`
}

function formatTime(date: Date | string | null) {
  if (!date) return ''
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
}

export default function ReviewHistory() {
  const { user, isLoading: authLoading } = useAuth()
  const navigate = useNavigate()
  const [range, setRange] = useState<RangeValue>('7d')
  const [subject, setSubject] = useState('all')

  const { startDate, endDate } = useMemo(() => getRangeDates(range), [range])

  const { data: summary, isLoading: summaryLoading } = trpc.checkin.reviewSummary.useQuery(
    { startDate, endDate, subject: subject === 'all' ? undefined : subject },
    { enabled: !!user }
  )

  const { data: history, isLoading: historyLoading } = trpc.checkin.history.useQuery(
    {
      subject: subject === 'all' ? undefined : subject,
      startDate,
      endDate,
    },
    { enabled: !!user }
  )

  const { data: consecutive } = trpc.checkin.consecutive.useQuery(undefined, { enabled: !!user })

  const groupedHistory = useMemo(() => {
    if (!history) return []
    const map = new Map<string, typeof history>()
    history.forEach((item) => {
      if (!map.has(item.checkInDate)) {
        map.set(item.checkInDate, [])
      }
      map.get(item.checkInDate)!.push(item)
    })
    const groups: { date: string; items: typeof history }[] = []
    map.forEach((items, date) => groups.push({ date, items }))
    return groups
  }, [history])

  const subjectDistributionWithColor = useMemo(() => {
    if (!summary) return []
    return summary.subjectDistribution.map((item) => {
      const option = subjectFilterOptions.find((s) => s.value === item.subject)
      return { ...item, color: option?.color ?? '#7F8C8D', label: option?.label ?? item.subject }
    })
  }, [summary])

  const trendData = useMemo(() => {
    if (!summary) return []
    return summary.dailyTrend.map((d) => ({
      ...d,
      shortDate: formatShortDate(d.date),
    }))
  }, [summary])

  const hasData = (summary?.totalCheckIns ?? 0) > 0

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#FFE066] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-[4px] border-[#2C3E50] border-t-transparent" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FFE066] flex flex-col items-center justify-center px-6">
        <p className="text-lg text-[#2C3E50] mb-6">登录后查看学习记录</p>
        <Button
          onClick={() => navigate('/login')}
          className="bg-[#FF6B6B] hover:bg-[#ff5252] text-white font-bold px-8 py-4 rounded-2xl neo-border neo-border-active border-[#2C3E50]"
        >
          去登录
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FFE066] pb-24 lg:pb-8">
      <header className="fixed top-0 left-0 right-0 z-40 bg-white border-b-[3px] border-[#2C3E50]">
        <div className="max-w-lg lg:max-w-5xl mx-auto h-[72px] flex items-center justify-between px-4">
          <button
            onClick={() => navigate('/profile')}
            className="flex items-center gap-2 text-[#2C3E50] font-bold"
          >
            <ArrowLeft className="w-5 h-5" />
            返回
          </button>
          <h1 className="text-lg font-extrabold text-[#2C3E50]">打卡复盘</h1>
          <div className="w-12" />
        </div>
      </header>

      <main className="max-w-lg lg:max-w-5xl mx-auto pt-[96px] px-4">
        {/* Range selector */}
        <div className="bg-white rounded-2xl p-2 border-[3px] border-[#2C3E50] neo-border-sm mb-6 flex">
          {rangeOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setRange(option.value)}
              className={cn(
                'flex-1 py-2.5 rounded-xl text-sm font-bold transition-all',
                range === option.value
                  ? 'bg-[#4ECDC4] text-white'
                  : 'text-[#7F8C8D] hover:bg-gray-50'
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Stats overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <div className="bg-white rounded-2xl p-4 border-[3px] border-[#2C3E50] neo-border-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-[#FF6B6B] rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-[#7F8C8D]">总打卡</span>
            </div>
            <p className="text-2xl font-extrabold text-[#2C3E50]">
              {summary?.totalCheckIns ?? 0}<span className="text-sm font-bold text-[#7F8C8D]">次</span>
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 border-[3px] border-[#2C3E50] neo-border-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-[#4ECDC4] rounded-lg flex items-center justify-center">
                <Trophy className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-[#7F8C8D]">累计积分</span>
            </div>
            <p className="text-2xl font-extrabold text-[#2C3E50]">
              {summary?.totalPoints ?? 0}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 border-[3px] border-[#2C3E50] neo-border-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-[#F39C12] rounded-lg flex items-center justify-center">
                <Flame className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-[#7F8C8D]">连续打卡</span>
            </div>
            <p className="text-2xl font-extrabold text-[#2C3E50]">
              {consecutive ?? 0}<span className="text-sm font-bold text-[#7F8C8D]">天</span>
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 border-[3px] border-[#2C3E50] neo-border-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-[#9B59B6] rounded-lg flex items-center justify-center">
                <Star className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-[#7F8C8D]">日均打卡</span>
            </div>
            <p className="text-2xl font-extrabold text-[#2C3E50]">
              {summary?.dailyTrend && summary.dailyTrend.length > 0
                ? (summary.totalCheckIns / summary.dailyTrend.length).toFixed(1)
                : '0.0'}
            </p>
          </div>
        </div>

        {/* Subject filter */}
        <div className="bg-white rounded-2xl p-4 border-[3px] border-[#2C3E50] neo-border-sm mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="w-4 h-4 text-[#2C3E50]" />
            <span className="text-sm font-extrabold text-[#2C3E50]">按科目筛选</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {subjectFilterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSubject(option.value)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-xs font-bold border-[2px] border-[#2C3E50] transition-all',
                  subject === option.value
                    ? 'text-white -translate-y-0.5'
                    : 'bg-white text-[#2C3E50]'
                )}
                style={
                  subject === option.value
                    ? { backgroundColor: option.color, boxShadow: '2px 2px 0px #2C3E50' }
                    : {}
                }
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {!summaryLoading && !hasData && (
          <div className="bg-white rounded-3xl p-8 neo-border text-center mb-6">
            <div className="w-16 h-16 bg-[#FFF8D6] rounded-full flex items-center justify-center mx-auto mb-4 border-[3px] border-[#2C3E50]">
              <Calendar className="w-8 h-8 text-[#2C3E50]" />
            </div>
            <h2 className="text-xl font-extrabold text-[#2C3E50] mb-2">这个时间段没有打卡记录</h2>
            <p className="text-sm text-[#7F8C8D]">
              换个时间范围或科目看看，去完成今日任务后这里会显示趋势。
            </p>
          </div>
        )}

        {hasData && (
          <>
            {/* Trend chart */}
            <div className="bg-white rounded-3xl p-5 border-[3px] border-[#2C3E50] neo-border mb-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[#45B7D1] rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-white" />
                </div>
                <h2 className="text-lg font-extrabold text-[#2C3E50]">每日打卡趋势</h2>
              </div>
              <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis
                      dataKey="shortDate"
                      tick={{ fontSize: 11, fill: '#7F8C8D', fontWeight: 700 }}
                      axisLine={{ stroke: '#2C3E50' }}
                      tickLine={{ stroke: '#2C3E50' }}
                      interval="preserveStartEnd"
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: '#7F8C8D', fontWeight: 700 }}
                      axisLine={{ stroke: '#2C3E50' }}
                      tickLine={{ stroke: '#2C3E50' }}
                      allowDecimals={false}
                    />
                    <Tooltip
                      contentStyle={{
                        border: '3px solid #2C3E50',
                        borderRadius: '12px',
                        fontWeight: 700,
                      }}
                      formatter={(value: number) => [`${value} 次`, '打卡次数']}
                    />
                    <Line
                      type="monotone"
                      dataKey="count"
                      stroke="#FF6B6B"
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#FF6B6B', stroke: '#2C3E50', strokeWidth: 2 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Subject distribution */}
              <div className="bg-white rounded-3xl p-5 border-[3px] border-[#2C3E50] neo-border">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-[#9B59B6] rounded-lg flex items-center justify-center">
                    <PieChartIcon className="w-4 h-4 text-white" />
                  </div>
                  <h2 className="text-lg font-extrabold text-[#2C3E50]">科目分布</h2>
                </div>
                <div className="h-[220px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={subjectDistributionWithColor}
                        dataKey="count"
                        nameKey="label"
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        stroke="#2C3E50"
                        strokeWidth={2}
                      >
                        {subjectDistributionWithColor.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          border: '3px solid #2C3E50',
                          borderRadius: '12px',
                          fontWeight: 700,
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-2 justify-center mt-2">
                  {subjectDistributionWithColor.map((item) => (
                    <div key={item.subject} className="flex items-center gap-1.5">
                      <span
                        className="w-3 h-3 rounded-full border-[1px] border-[#2C3E50]"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-xs font-bold text-[#2C3E50]">
                        {item.label} {item.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Task ranking */}
              <div className="bg-white rounded-3xl p-5 border-[3px] border-[#2C3E50] neo-border">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-[#4ECDC4] rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-white" />
                  </div>
                  <h2 className="text-lg font-extrabold text-[#2C3E50]">任务完成排行</h2>
                </div>
                <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                  {summary?.taskRankings.slice(0, 8).map((task, index) => {
                    const maxCount = Math.max(...(summary?.taskRankings.map((t) => t.count) ?? [1]))
                    return (
                      <div key={task.taskId} className="flex items-center gap-3">
                        <span className="text-sm font-extrabold text-[#7F8C8D] w-5">
                          {index + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-bold text-[#2C3E50] truncate">
                              {task.title}
                            </span>
                            <span className="text-xs font-bold text-[#7F8C8D] shrink-0">
                              {task.count} 次
                            </span>
                          </div>
                          <div className="h-3 bg-[#FFF8D6] rounded-full border-[2px] border-[#2C3E50] overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${maxCount > 0 ? (task.count / maxCount) * 100 : 0}%`,
                                backgroundColor: task.color,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    )
                  })}
                  {(summary?.taskRankings.length ?? 0) === 0 && (
                    <p className="text-sm text-[#7F8C8D] text-center py-4">暂无任务数据</p>
                  )}
                </div>
              </div>
            </div>

            {/* Low frequency reminder */}
            {summary?.lowFrequencyTasks && summary.lowFrequencyTasks.length > 0 && (
              <div className="bg-white rounded-3xl p-5 border-[3px] border-[#2C3E50] neo-border mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-[#FF6B6B] rounded-lg flex items-center justify-center">
                    <AlertCircle className="w-4 h-4 text-white" />
                  </div>
                  <h2 className="text-lg font-extrabold text-[#2C3E50]">低频任务提醒</h2>
                </div>
                <p className="text-sm text-[#7F8C8D] mb-4">
                  以下任务在当前时间段内还没有打卡记录，可以适当提醒孩子安排：
                </p>
                <div className="flex flex-wrap gap-2">
                  {summary.lowFrequencyTasks.map((task) => {
                    const option = subjectFilterOptions.find((s) => s.value === task.subject)
                    return (
                      <div
                        key={task.taskId}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl border-[2px] border-[#2C3E50]"
                        style={{ backgroundColor: `${task.color}20` }}
                      >
                        <span
                          className="w-3 h-3 rounded-full border-[1px] border-[#2C3E50]"
                          style={{ backgroundColor: task.color }}
                        />
                        <span className="text-sm font-bold text-[#2C3E50]">{task.title}</span>
                        {option && (
                          <span
                            className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white"
                            style={{ backgroundColor: option.color }}
                          >
                            {option.label}
                          </span>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </>
        )}

        {/* History list */}
        <div className="bg-white rounded-3xl p-5 border-[3px] border-[#2C3E50] neo-border mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-[#FF6B6B]" />
            <h2 className="text-lg font-extrabold text-[#2C3E50]">打卡明细</h2>
          </div>

          {historyLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-4 border-[3px] border-[#2C3E50] h-24 animate-pulse"
                />
              ))}
            </div>
          ) : groupedHistory.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sm text-[#7F8C8D]">这个时间段还没有打卡明细</p>
            </div>
          ) : (
            <div className="space-y-6 max-h-[600px] overflow-y-auto pr-1">
              {groupedHistory.map((group) => (
                <section key={group.date}>
                  <h3 className="text-sm font-extrabold text-[#2C3E50] mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#FF6B6B] rounded-full" />
                    {formatDateLabel(group.date)}
                    <span className="text-xs font-bold text-[#7F8C8D] ml-auto">
                      +{group.items.reduce((sum, item) => sum + item.points, 0)} 分
                    </span>
                  </h3>
                  <div className="space-y-3">
                    {group.items.map((item) => {
                      const Icon = iconMap[item.taskIcon ?? ''] ?? Star
                      const subjectOption = subjectFilterOptions.find(
                        (s) => s.value === (item.taskSubject ?? 'other')
                      )
                      return (
                        <div
                          key={item.id}
                          className="bg-[#FFF9E0] rounded-2xl p-3 border-[2px] border-[#2C3E50] flex items-start gap-3"
                        >
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border-[2px] border-[#2C3E50]"
                            style={{ backgroundColor: item.taskColor ?? '#FFE066' }}
                          >
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="font-extrabold text-[#2C3E50] text-sm">
                                  {item.taskTitle ?? '未知任务'}
                                </h4>
                                <div className="flex items-center gap-2 mt-1">
                                  {subjectOption && (
                                    <span
                                      className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white border-[1px] border-[#2C3E50]"
                                      style={{ backgroundColor: subjectOption.color }}
                                    >
                                      {subjectOption.label}
                                    </span>
                                  )}
                                  <span className="text-[10px] font-bold text-[#7F8C8D]">
                                    {formatTime(item.createdAt)}
                                  </span>
                                </div>
                              </div>
                              <span className="text-xs font-bold bg-[#FFE066] text-[#2C3E50] px-2 py-1 rounded-full border-[2px] border-[#2C3E50] shrink-0">
                                +{item.points}
                              </span>
                            </div>
                            {item.note && (
                              <p className="text-xs text-[#7F8C8D] mt-2 bg-white px-3 py-2 rounded-xl border-[2px] border-[#2C3E50]">
                                {item.note}
                              </p>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
