import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, Sunrise, BookOpen, Calculator, Headphones, Footprints, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { ScheduleTask } from '@db/schema'

const iconMap: Record<string, React.ElementType> = {
  sunrise: Sunrise,
  'book-open': BookOpen,
  calculator: Calculator,
  headphones: Headphones,
  footprints: Footprints,
  star: Star,
}

interface CheckInModalProps {
  task?: ScheduleTask
  onConfirm: () => void
  onCancel: () => void
  isLoading: boolean
}

export default function CheckInModal({
  task,
  onConfirm,
  onCancel,
  isLoading,
}: CheckInModalProps) {
  const [showSuccess, setShowSuccess] = useState(false)

  if (!task) return null

  const Icon = iconMap[task.icon] ?? Star

  const handleConfirm = async () => {
    await onConfirm()
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
    }, 1500)
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-end justify-center bg-black/40 lg:items-center lg:px-4"
        onClick={onCancel}
      >
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-lg bg-white rounded-t-3xl border-t-[3px] border-[#2C3E50] p-6 lg:rounded-3xl lg:border-[3px] lg:max-h-[85vh] lg:overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Success animation overlay */}
          {showSuccess && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center z-10 bg-white/90 rounded-t-3xl"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.3, 1] }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-[#4ECDC4] rounded-full flex items-center justify-center mx-auto mb-4 border-[3px] border-[#2C3E50]">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <p className="text-xl font-extrabold text-[#2C3E50]">签到成功!</p>
                <p className="text-lg font-bold text-[#FF6B6B]">+{task.points} 积分</p>
              </motion.div>
            </motion.div>
          )}

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-extrabold text-[#2C3E50]">确认签到</h3>
            <button
              onClick={onCancel}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <X className="w-5 h-5 text-[#2C3E50]" />
            </button>
          </div>

          {/* Task info */}
          <div className="flex items-center gap-4 mb-6 p-4 bg-[#FFF9E0] rounded-2xl border-[2px] border-[#2C3E50]">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center border-[3px] border-[#2C3E50]"
              style={{ backgroundColor: task.color }}
            >
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h4 className="text-lg font-extrabold text-[#2C3E50]">{task.title}</h4>
              <p className="text-sm text-[#7F8C8D]">{task.description}</p>
              <p className="text-sm font-bold text-[#FF6B6B] mt-1">
                {task.startTime} - {task.endTime}
              </p>
            </div>
          </div>

          {/* Note input */}
          <div className="mb-6">
            <label className="text-sm font-bold text-[#2C3E50] mb-2 block">
              备注（可选）
            </label>
            <textarea
              className="w-full p-3 rounded-xl border-[2px] border-[#2C3E50] bg-white text-sm text-[#2C3E50] placeholder:text-[#7F8C8D] focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] resize-none"
              rows={2}
              placeholder="今天学到了什么？"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onCancel}
              className="flex-1 py-4 rounded-2xl border-[3px] border-[#2C3E50] font-bold text-[#2C3E50] hover:bg-gray-50"
            >
              取消
            </Button>
            <Button
              onClick={handleConfirm}
              disabled={isLoading}
              className="flex-1 py-4 rounded-2xl bg-[#4ECDC4] hover:bg-[#3dbdb5] text-white font-bold text-lg neo-border-sm neo-border-sm-active border-[#2C3E50]"
            >
              {isLoading ? '签到中...' : `确认完成 (+${task.points}分)`}
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
