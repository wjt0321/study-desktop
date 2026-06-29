import { useAuth } from '@/hooks/useAuth'
import { trpc } from '@/providers/trpc'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import { Button } from '@/components/ui/button'
import { LogIn, Lock, Award, Sunrise, Calculator, BookOpen, Star, Headphones, Footprints, Trophy, CheckCircle } from 'lucide-react'
import { useNavigate } from 'react-router'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const iconMap: Record<string, React.ElementType> = {
  sunrise: Sunrise,
  calculator: Calculator,
  'book-open': BookOpen,
  star: Star,
  headphones: Headphones,
  footprints: Footprints,
  trophy: Trophy,
  'check-circle': CheckCircle,
}

export default function Achievements() {
  const { user, isLoading: authLoading } = useAuth()
  const navigate = useNavigate()

  const { data: allAchievements } = trpc.achievement.list.useQuery(undefined, {
    enabled: !!user,
  })
  const { data: userAchievements } = trpc.achievement.myAchievements.useQuery(undefined, {
    enabled: !!user,
  })

  const unlockedIds = new Set(userAchievements?.map((ua) => ua.achievementId) ?? [])

  const getSubjectIcon = (subject: string | null) => {
    switch (subject) {
      case 'morning': return <Sunrise className="w-4 h-4" />
      case 'math': return <Calculator className="w-4 h-4" />
      case 'reading': return <BookOpen className="w-4 h-4" />
      case 'chore': return <Star className="w-4 h-4" />
      case 'english': return <Headphones className="w-4 h-4" />
      case 'sport': return <Footprints className="w-4 h-4" />
      default: return <Award className="w-4 h-4" />
    }
  }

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
        <img src="/logo.png" alt="Logo" className="w-24 h-24 mb-6" />
        <p className="text-lg text-[#2C3E50] mb-6">登录后查看你的成就徽章</p>
        <Button
          onClick={() => navigate('/login')}
          className="bg-[#FF6B6B] hover:bg-[#ff5252] text-white font-bold px-8 py-4 rounded-2xl neo-border neo-border-active border-[#2C3E50]"
        >
          <LogIn className="w-5 h-5 mr-2" />
          登录
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FFE066] pb-24 lg:pb-0">
      <Header />

      <main className="max-w-lg mx-auto pt-[88px] px-4 lg:pb-12">
        {/* Header section */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-extrabold text-[#2C3E50] mb-2">成就徽章墙</h2>
          <p className="text-sm text-[#7F8C8D]">
            已解锁 {unlockedIds.size} / {allAchievements?.length ?? 0} 个徽章
          </p>

          {/* Progress bar */}
          <div className="mt-3 mx-auto w-48 h-3 bg-white rounded-full border-[2px] border-[#2C3E50] overflow-hidden">
            <div
              className="h-full bg-[#4ECDC4] rounded-full transition-all duration-500"
              style={{
                width: `${allAchievements?.length ? (unlockedIds.size / allAchievements.length) * 100 : 0}%`,
              }}
            />
          </div>
        </div>

        {/* Badges image */}
        <div className="mb-6">
          <img
            src="/badges.png"
            alt="Badges"
            className="w-full rounded-2xl border-[3px] border-[#2C3E50] bg-white"
          />
        </div>

        {/* Achievement grid */}
        <div className="grid grid-cols-2 gap-3">
          {allAchievements?.map((achievement, index) => {
            const isUnlocked = unlockedIds.has(achievement.id)
            const Icon = iconMap[achievement.icon] ?? Award

            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={cn(
                  'relative rounded-2xl p-4 border-[3px] border-[#2C3E50] overflow-hidden',
                  isUnlocked ? 'bg-white' : 'bg-gray-100'
                )}
                style={
                  isUnlocked
                    ? { boxShadow: '4px 4px 0px #2C3E50' }
                    : {}
                }
              >
                {/* Lock overlay */}
                {!isUnlocked && (
                  <div className="absolute inset-0 bg-gray-200/60 flex items-center justify-center z-10 rounded-2xl">
                    <Lock className="w-8 h-8 text-[#7F8C8D]" />
                  </div>
                )}

                {/* Stamp animation for newly unlocked */}
                {isUnlocked && (
                  <motion.div
                    initial={{ scale: 3, opacity: 0, rotate: -15 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{
                      type: 'spring',
                      damping: 12,
                      stiffness: 200,
                    }}
                    className="absolute top-2 right-2 w-8 h-8 bg-[#FF6B6B] rounded-full flex items-center justify-center border-[2px] border-[#2C3E50] z-10"
                  >
                    <CheckCircle className="w-4 h-4 text-white" />
                  </motion.div>
                )}

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 border-[3px] border-[#2C3E50]"
                  style={{
                    backgroundColor: isUnlocked ? achievement.color : '#E5E7EB',
                  }}
                >
                  <Icon
                    className={cn(
                      'w-7 h-7',
                      isUnlocked ? 'text-white' : 'text-gray-400'
                    )}
                  />
                </div>

                {/* Info */}
                <h3 className="font-extrabold text-[#2C3E50] text-sm mb-1">
                  {achievement.name}
                </h3>
                <p className="text-xs text-[#7F8C8D] mb-2 line-clamp-2">
                  {achievement.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs font-bold text-[#7F8C8D]">
                    {getSubjectIcon(achievement.requirementSubject)}
                    <span>
                      {achievement.requirementType === 'streak' ? '连续' : '累计'}
                      {achievement.requirementValue}
                      {achievement.requirementType === 'streak' ? '天' : '次'}
                    </span>
                  </div>
                  <span className="text-xs font-extrabold text-[#FF6B6B]">
                    +{achievement.points}分
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Empty state */}
        {(!allAchievements || allAchievements.length === 0) && (
          <div className="text-center py-12">
            <Award className="w-16 h-16 text-[#7F8C8D] mx-auto mb-4" />
            <p className="text-lg font-bold text-[#7F8C8D]">暂无成就徽章</p>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  )
}
