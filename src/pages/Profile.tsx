import { useAuth } from '@/hooks/useAuth'
import { trpc } from '@/lib/trpc'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import { Button } from '@/components/ui/button'
import { LogIn, LogOut, User, Calendar, Trophy, Flame, Star, Settings, History } from 'lucide-react'
import { useNavigate } from 'react-router'
import { motion } from 'framer-motion'

export default function Profile() {
  const { user, isLoading: authLoading, logout } = useAuth()
  const navigate = useNavigate()

  const { data: stats } = trpc.checkin.stats.useQuery(undefined, {
    enabled: !!user,
  })
  const { data: consecutive } = trpc.checkin.consecutive.useQuery(undefined, {
    enabled: !!user,
  })
  const { data: totalPoints } = trpc.points.total.useQuery(undefined, {
    enabled: !!user,
  })
  const { data: userAchievements } = trpc.achievement.myAchievements.useQuery(undefined, {
    enabled: !!user,
  })

  const handleLogout = () => {
    logout()
    window.location.reload()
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
        <img src="/avatar.png" alt="Avatar" className="w-32 h-32 mb-6" />
        <p className="text-lg text-[#2C3E50] mb-6">登录后管理你的学习计划</p>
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
        {/* User card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 neo-border mb-6"
        >
          <div className="flex items-center gap-4">
            <img
              src={user.avatar ?? '/avatar.png'}
              alt={user.name ?? 'User'}
              className="w-20 h-20 rounded-full border-[4px] border-[#2C3E50] object-cover"
            />
            <div>
              <h2 className="text-xl font-extrabold text-[#2C3E50]">
                {user.name ?? '学习者'}
              </h2>
              <p className="text-sm text-[#7F8C8D] mt-1">四升五 · 家庭暑期学习计划</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs font-bold bg-[#FFE066] text-[#2C3E50] px-2 py-1 rounded-full border-[2px] border-[#2C3E50]">
                  Lv.{Math.floor((totalPoints ?? 0) / 100) + 1}
                </span>
                <span className="text-xs font-bold bg-[#4ECDC4] text-white px-2 py-1 rounded-full border-[2px] border-[#2C3E50]">
                  {userAchievements?.length ?? 0} 徽章
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 gap-3 mb-6"
        >
          <div className="bg-white rounded-2xl p-4 border-[3px] border-[#2C3E50] neo-border-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-[#FF6B6B] rounded-lg flex items-center justify-center">
                <Flame className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-[#7F8C8D]">连续签到</span>
            </div>
            <p className="text-2xl font-extrabold text-[#2C3E50]">
              {consecutive ?? 0}<span className="text-sm font-bold text-[#7F8C8D]">天</span>
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 border-[3px] border-[#2C3E50] neo-border-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-[#4ECDC4] rounded-lg flex items-center justify-center">
                <Star className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-[#7F8C8D]">总积分</span>
            </div>
            <p className="text-2xl font-extrabold text-[#2C3E50]">
              {totalPoints ?? 0}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 border-[3px] border-[#2C3E50] neo-border-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-[#45B7D1] rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-[#7F8C8D]">总签到</span>
            </div>
            <p className="text-2xl font-extrabold text-[#2C3E50]">
              {stats?.totalCheckIns ?? 0}<span className="text-sm font-bold text-[#7F8C8D]">次</span>
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 border-[3px] border-[#2C3E50] neo-border-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-[#FFE066] rounded-lg flex items-center justify-center">
                <Trophy className="w-4 h-4 text-[#2C3E50]" />
              </div>
              <span className="text-xs font-bold text-[#7F8C8D]">徽章数</span>
            </div>
            <p className="text-2xl font-extrabold text-[#2C3E50]">
              {userAchievements?.length ?? 0}<span className="text-sm font-bold text-[#7F8C8D]">个</span>
            </p>
          </div>
        </motion.div>

        {/* Learning focus */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl p-6 border-[3px] border-[#2C3E50] neo-border mb-6"
        >
          <h3 className="text-lg font-extrabold text-[#2C3E50] mb-4">四升五学习重点</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#FF6B6B] rounded-lg flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-bold text-[#2C3E50] text-sm">语文</p>
                <p className="text-xs text-[#7F8C8D]">阅读理解、写作练习、古诗词背诵、快乐读书吧</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#45B7D1] rounded-lg flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-bold text-[#2C3E50] text-sm">数学</p>
                <p className="text-xs text-[#7F8C8D]">小数乘除法、简易方程、多边形面积、计算训练</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#9B59B6] rounded-lg flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-bold text-[#2C3E50] text-sm">英语</p>
                <p className="text-xs text-[#7F8C8D]">单词积累、语法基础、听读训练、分级阅读</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Recent achievements */}
        {userAchievements && userAchievements.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl p-6 border-[3px] border-[#2C3E50] neo-border mb-6"
          >
            <h3 className="text-lg font-extrabold text-[#2C3E50] mb-4">最近解锁</h3>
            <div className="space-y-3">
              {userAchievements.slice(0, 5).map((ua) => (
                <div
                  key={ua.id}
                  className="flex items-center gap-3 p-3 bg-[#FFF9E0] rounded-xl"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center border-[2px] border-[#2C3E50]"
                    style={{ backgroundColor: ua.achievementColor ?? '#4ECDC4' }}
                  >
                    <Trophy className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-[#2C3E50] text-sm">{ua.achievementName}</p>
                    <p className="text-xs text-[#7F8C8D]">{ua.achievementDescription}</p>
                  </div>
                  <span className="text-xs font-bold text-[#FF6B6B]">+{ua.achievementPoints}分</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mb-4"
        >
          <Button
            onClick={() => navigate('/history')}
            className="w-full py-4 rounded-2xl bg-[#4ECDC4] hover:bg-[#3dbdb5] text-white font-bold neo-border neo-border-active border-[#2C3E50] transition-colors"
          >
            <History className="w-5 h-5 mr-2" />
            打卡复盘
          </Button>
        </motion.div>

        {/* Parent config */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-4"
        >
          <Button
            onClick={() => navigate('/parent-config')}
            className="w-full py-4 rounded-2xl bg-[#45B7D1] hover:bg-[#3aa8c2] text-white font-bold neo-border neo-border-active border-[#2C3E50] transition-colors"
          >
            <Settings className="w-5 h-5 mr-2" />
            家长配置
          </Button>
        </motion.div>

        {/* Logout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full py-4 rounded-2xl border-[3px] border-[#2C3E50] font-bold text-[#FF6B6B] hover:bg-[#FF6B6B] hover:text-white transition-colors"
          >
            <LogOut className="w-5 h-5 mr-2" />
            退出登录
          </Button>
        </motion.div>
      </main>

      <BottomNav />
    </div>
  )
}
