import { useState } from 'react'
import { useNavigate } from 'react-router'
import {
  ArrowLeft,
  Plus,
  RotateCcw,
  Power,
  PowerOff,
  Sunrise,
  BookOpen,
  Calculator,
  Headphones,
  Footprints,
  Star,
  Heart,
  Music,
  Palette,
  Pencil,
  Save,
  X,
} from 'lucide-react'
import { trpc } from '@/lib/trpc'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import type { ScheduleTask } from '@db/schema'
import { cn } from '@/lib/utils'

const iconOptions = [
  { value: 'sunrise', label: '晨读', Icon: Sunrise },
  { value: 'book-open', label: '语文', Icon: BookOpen },
  { value: 'calculator', label: '数学', Icon: Calculator },
  { value: 'headphones', label: '英语', Icon: Headphones },
  { value: 'footprints', label: '运动', Icon: Footprints },
  { value: 'star', label: '阅读', Icon: Star },
  { value: 'heart', label: '习惯', Icon: Heart },
  { value: 'music', label: '兴趣', Icon: Music },
  { value: 'palette', label: '艺术', Icon: Palette },
]

const colorOptions = [
  '#FF6B6B',
  '#FF8A65',
  '#FFE066',
  '#4ECDC4',
  '#45B7D1',
  '#9B59B6',
  '#2ECC71',
  '#F39C12',
  '#34495E',
]

const subjectOptions = [
  { value: 'morning', label: '晨读' },
  { value: 'chinese', label: '语文' },
  { value: 'math', label: '数学' },
  { value: 'english', label: '英语' },
  { value: 'sport', label: '运动' },
  { value: 'reading', label: '阅读' },
  { value: 'habit', label: '习惯' },
  { value: 'other', label: '其他' },
]

type TaskForm = {
  title: string
  description: string
  icon: string
  color: string
  startTime: string
  endTime: string
  subject: string
  points: number
  sortOrder: number
  isActive: boolean
}

const emptyTask: TaskForm = {
  title: '',
  description: '',
  icon: 'star',
  color: '#FFE066',
  startTime: '09:00',
  endTime: '09:30',
  subject: 'other',
  points: 10,
  sortOrder: 0,
  isActive: true,
}

function getIconComponent(icon: string) {
  return iconOptions.find((i) => i.value === icon)?.Icon ?? Star
}

export default function ParentConfig() {
  const { user, isLoading: authLoading } = useAuth()
  const navigate = useNavigate()
  const utils = trpc.useUtils()

  const { data: tasks, isLoading } = trpc.schedule.listAll.useQuery(undefined, {
    enabled: !!user,
  })

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<ScheduleTask | null>(null)
  const [form, setForm] = useState<TaskForm>(emptyTask)
  const [formError, setFormError] = useState<string | null>(null)

  const createTask = trpc.schedule.create.useMutation({
    onSuccess: async () => {
      await utils.schedule.listAll.invalidate()
      await utils.schedule.list.invalidate()
      closeDialog()
    },
  })

  const updateTask = trpc.schedule.update.useMutation({
    onSuccess: async () => {
      await utils.schedule.listAll.invalidate()
      await utils.schedule.list.invalidate()
      closeDialog()
    },
  })

  const deleteTask = trpc.schedule.delete.useMutation({
    onSuccess: async () => {
      await utils.schedule.listAll.invalidate()
      await utils.schedule.list.invalidate()
    },
  })

  const restoreTask = trpc.schedule.restore.useMutation({
    onSuccess: async () => {
      await utils.schedule.listAll.invalidate()
      await utils.schedule.list.invalidate()
    },
  })

  const resetDefaults = trpc.schedule.resetDefaults.useMutation({
    onSuccess: async () => {
      await utils.schedule.listAll.invalidate()
      await utils.schedule.list.invalidate()
    },
  })

  const closeDialog = () => {
    setDialogOpen(false)
    setEditingTask(null)
    setForm(emptyTask)
    setFormError(null)
  }

  const openCreate = () => {
    const nextSortOrder = tasks && tasks.length > 0 ? Math.max(...tasks.map((t) => t.sortOrder)) + 1 : 1
    setForm({ ...emptyTask, sortOrder: nextSortOrder })
    setEditingTask(null)
    setDialogOpen(true)
  }

  const openEdit = (task: ScheduleTask) => {
    setForm({
      title: task.title,
      description: task.description ?? '',
      icon: task.icon,
      color: task.color,
      startTime: task.startTime,
      endTime: task.endTime,
      subject: task.subject,
      points: task.points,
      sortOrder: task.sortOrder,
      isActive: task.isActive,
    })
    setEditingTask(task)
    setDialogOpen(true)
  }

  const handleSave = () => {
    if (!form.title.trim()) {
      setFormError('请填写任务标题')
      return
    }
    if (!form.startTime || !form.endTime) {
      setFormError('请填写开始和结束时间')
      return
    }
    if (form.startTime >= form.endTime) {
      setFormError('结束时间必须晚于开始时间')
      return
    }

    if (editingTask) {
      updateTask.mutate({
        id: editingTask.id,
        title: form.title,
        description: form.description,
        icon: form.icon,
        color: form.color,
        startTime: form.startTime,
        endTime: form.endTime,
        subject: form.subject,
        points: Number(form.points),
        sortOrder: Number(form.sortOrder),
      })
    } else {
      createTask.mutate({
        title: form.title,
        description: form.description,
        icon: form.icon,
        color: form.color,
        startTime: form.startTime,
        endTime: form.endTime,
        subject: form.subject,
        points: Number(form.points),
        sortOrder: Number(form.sortOrder),
      })
    }
  }

  const handleDelete = (id: number) => {
    deleteTask.mutate({ id })
  }

  const handleRestore = (id: number) => {
    restoreTask.mutate({ id })
  }

  const activeTasks = tasks?.filter((t) => t.isActive) ?? []
  const inactiveTasks = tasks?.filter((t) => !t.isActive) ?? []
  const sortedTasks = [...activeTasks, ...inactiveTasks]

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
        <p className="text-lg text-[#2C3E50] mb-6">登录后管理学习计划</p>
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
        <div className="max-w-lg lg:max-w-4xl mx-auto h-[72px] flex items-center justify-between px-4">
          <button
            onClick={() => navigate('/profile')}
            className="flex items-center gap-2 text-[#2C3E50] font-bold"
          >
            <ArrowLeft className="w-5 h-5" />
            返回
          </button>
          <h1 className="text-lg font-extrabold text-[#2C3E50]">家长配置</h1>
          <div className="w-12" />
        </div>
      </header>

      <main className="max-w-lg lg:max-w-4xl mx-auto pt-[96px] px-4">
        {/* Actions */}
        <div className="bg-white rounded-3xl p-5 neo-border mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={openCreate}
              className="flex-1 bg-[#4ECDC4] hover:bg-[#3dbdb5] text-white font-bold py-4 rounded-2xl neo-border neo-border-active border-[#2C3E50]"
            >
              <Plus className="w-5 h-5 mr-2" />
              新增任务
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="outline"
                  className="flex-1 border-[3px] border-[#2C3E50] font-bold text-[#2C3E50] py-4 rounded-2xl hover:bg-[#FFF8D6]"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  恢复默认任务
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="rounded-3xl border-[3px] border-[#2C3E50]">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-[#2C3E50]">恢复默认任务？</AlertDialogTitle>
                  <AlertDialogDescription>
                    这会停用你当前所有任务，并重新生成 6 个预设任务。已有的打卡记录不会丢失。
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="rounded-xl border-[2px] border-[#2C3E50]">
                    取消
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => resetDefaults.mutate()}
                    disabled={resetDefaults.isPending}
                    className="rounded-xl bg-[#FF6B6B] text-white hover:bg-[#ff5252]"
                  >
                    {resetDefaults.isPending ? '恢复中...' : '确认恢复'}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>

        {/* Empty state */}
        {!isLoading && tasks?.length === 0 && (
          <div className="bg-white rounded-3xl p-8 neo-border text-center mb-6">
            <div className="w-16 h-16 bg-[#FFF8D6] rounded-full flex items-center justify-center mx-auto mb-4 border-[3px] border-[#2C3E50]">
              <Plus className="w-8 h-8 text-[#2C3E50]" />
            </div>
            <h2 className="text-xl font-extrabold text-[#2C3E50] mb-2">还没有任务</h2>
            <p className="text-sm text-[#7F8C8D] mb-6">
              首次使用可以一键初始化默认任务，也可以手动添加。
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={() => resetDefaults.mutate()}
                disabled={resetDefaults.isPending}
                className="bg-[#FF6B6B] hover:bg-[#ff5252] text-white font-bold px-6 py-4 rounded-2xl neo-border neo-border-active border-[#2C3E50]"
              >
                {resetDefaults.isPending ? '初始化中...' : '一键初始化默认任务'}
              </Button>
              <Button
                onClick={openCreate}
                variant="outline"
                className="border-[3px] border-[#2C3E50] font-bold text-[#2C3E50] py-4 rounded-2xl"
              >
                手动添加
              </Button>
            </div>
          </div>
        )}

        {/* Task list */}
        {!isLoading && sortedTasks.length > 0 && (
          <div className="space-y-4">
            {sortedTasks.map((task) => {
              const Icon = getIconComponent(task.icon)
              return (
                <div
                  key={task.id}
                  className={cn(
                    'bg-white rounded-2xl p-4 border-[3px] border-[#2C3E50] flex items-start gap-4',
                    !task.isActive && 'opacity-60 bg-gray-50'
                  )}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border-[2px] border-[#2C3E50]"
                    style={{ backgroundColor: task.color }}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-extrabold text-[#2C3E50]">{task.title}</h3>
                        <p className="text-xs text-[#7F8C8D] mt-0.5">
                          {task.startTime} - {task.endTime} · {subjectOptions.find((s) => s.value === task.subject)?.label ?? task.subject} · +{task.points}分
                        </p>
                      </div>
                      {!task.isActive && (
                        <span className="text-[10px] font-bold bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full shrink-0">
                          已停用
                        </span>
                      )}
                    </div>
                    {task.description && (
                      <p className="text-sm text-[#7F8C8D] mt-2 line-clamp-2">{task.description}</p>
                    )}
                    <div className="flex items-center gap-2 mt-3">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEdit(task)}
                        className="border-[2px] border-[#2C3E50] text-[#2C3E50] font-bold rounded-xl h-8"
                      >
                        <Pencil className="w-3.5 h-3.5 mr-1" />
                        编辑
                      </Button>
                      {task.isActive ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(task.id)}
                          disabled={deleteTask.isPending}
                          className="border-[2px] border-[#2C3E50] text-[#FF6B6B] font-bold rounded-xl h-8 hover:bg-[#FF6B6B] hover:text-white"
                        >
                          <PowerOff className="w-3.5 h-3.5 mr-1" />
                          停用
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleRestore(task.id)}
                          disabled={restoreTask.isPending}
                          className="border-[2px] border-[#2C3E50] text-[#2ECC71] font-bold rounded-xl h-8 hover:bg-[#2ECC71] hover:text-white"
                        >
                          <Power className="w-3.5 h-3.5 mr-1" />
                          启用
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>

      {/* Edit/Create Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="rounded-3xl border-[3px] border-[#2C3E50] max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#2C3E50]">
              {editingTask ? '编辑任务' : '新增任务'}
            </DialogTitle>
            <DialogDescription>
              设置任务的时间、积分和科目，完成后会自动同步到今日作息表。
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 py-2">
            {formError && (
              <div className="bg-[#FFEBEE] text-[#FF6B6B] text-sm font-bold px-4 py-3 rounded-xl border-[2px] border-[#FF6B6B]">
                {formError}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="title" className="text-[#2C3E50] font-bold">
                任务标题 <span className="text-[#FF6B6B]">*</span>
              </Label>
              <Input
                id="title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="例如：语文学习"
                className="rounded-xl border-[3px] border-[#2C3E50] focus-visible:ring-[#4ECDC4]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-[#2C3E50] font-bold">
                描述
              </Label>
              <Textarea
                id="description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="简单说明这个任务要做什么"
                className="rounded-xl border-[3px] border-[#2C3E50] focus-visible:ring-[#4ECDC4] min-h-[80px]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="subject" className="text-[#2C3E50] font-bold">
                  科目/类型
                </Label>
                <select
                  id="subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full h-10 rounded-xl border-[3px] border-[#2C3E50] bg-white px-3 text-sm font-bold text-[#2C3E50] focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
                >
                  {subjectOptions.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="points" className="text-[#2C3E50] font-bold">
                  积分
                </Label>
                <Input
                  id="points"
                  type="number"
                  min={0}
                  value={form.points}
                  onChange={(e) => setForm({ ...form, points: Number(e.target.value) })}
                  className="rounded-xl border-[3px] border-[#2C3E50] focus-visible:ring-[#4ECDC4]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startTime" className="text-[#2C3E50] font-bold">
                  开始时间
                </Label>
                <Input
                  id="startTime"
                  type="time"
                  value={form.startTime}
                  onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                  className="rounded-xl border-[3px] border-[#2C3E50] focus-visible:ring-[#4ECDC4]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endTime" className="text-[#2C3E50] font-bold">
                  结束时间
                </Label>
                <Input
                  id="endTime"
                  type="time"
                  value={form.endTime}
                  onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                  className="rounded-xl border-[3px] border-[#2C3E50] focus-visible:ring-[#4ECDC4]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[#2C3E50] font-bold">图标</Label>
              <div className="flex flex-wrap gap-2">
                {iconOptions.map((option) => {
                  const Icon = option.Icon
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setForm({ ...form, icon: option.value })}
                      className={cn(
                        'w-10 h-10 rounded-xl border-[3px] border-[#2C3E50] flex items-center justify-center transition-all',
                        form.icon === option.value ? 'bg-[#4ECDC4] text-white' : 'bg-white text-[#2C3E50]'
                      )}
                      title={option.label}
                    >
                      <Icon className="w-5 h-5" />
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[#2C3E50] font-bold">颜色</Label>
              <div className="flex flex-wrap gap-2">
                {colorOptions.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setForm({ ...form, color })}
                    className={cn(
                      'w-10 h-10 rounded-xl border-[3px] border-[#2C3E50] transition-all',
                      form.color === color ? 'ring-2 ring-offset-2 ring-[#2C3E50]' : ''
                    )}
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="sortOrder" className="text-[#2C3E50] font-bold">
                排序序号
              </Label>
              <Input
                id="sortOrder"
                type="number"
                min={0}
                value={form.sortOrder}
                onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
                className="rounded-xl border-[3px] border-[#2C3E50] focus-visible:ring-[#4ECDC4]"
              />
              <p className="text-xs text-[#7F8C8D]">数字越小排在越前面</p>
            </div>
          </div>

          <div className="flex gap-3 mt-4">
            <Button
              variant="outline"
              onClick={closeDialog}
              className="flex-1 border-[3px] border-[#2C3E50] font-bold text-[#2C3E50] rounded-xl py-4"
            >
              <X className="w-4 h-4 mr-2" />
              取消
            </Button>
            <Button
              onClick={handleSave}
              disabled={createTask.isPending || updateTask.isPending}
              className="flex-1 bg-[#4ECDC4] hover:bg-[#3dbdb5] text-white font-bold rounded-xl neo-border neo-border-active border-[#2C3E50] py-4"
            >
              <Save className="w-4 h-4 mr-2" />
              {createTask.isPending || updateTask.isPending
                ? '保存中...'
                : editingTask
                ? '保存修改'
                : '创建任务'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
