import { useLocation, useNavigate } from 'react-router'
import { Home, Trophy, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const tabs = [
  { path: '/', icon: Home, label: '今日' },
  { path: '/achievements', icon: Trophy, label: '成就' },
  { path: '/profile', icon: User, label: '我的' },
]

export default function BottomNav() {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 h-[80px] bg-white border-t-[3px] border-[#2C3E50] pb-[env(safe-area-inset-bottom)] md:sticky md:bottom-auto md:left-auto md:right-auto md:h-auto md:mt-8">
      <div className="max-w-lg mx-auto h-full md:h-auto flex items-center justify-around md:justify-center md:gap-6 md:px-4 md:py-3">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path
          const Icon = tab.icon

          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={cn(
                'flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-2xl transition-all duration-200',
                isActive ? 'bg-[#4ECDC4] -translate-y-1' : 'hover:bg-gray-50'
              )}
            >
              <div
                className={cn(
                  'p-2 rounded-full transition-transform duration-200',
                  isActive ? 'bg-white' : ''
                )}
              >
                <Icon
                  className={cn(
                    'w-6 h-6 transition-colors',
                    isActive ? 'text-[#2C3E50]' : 'text-[#7F8C8D]'
                  )}
                />
              </div>
              <span
                className={cn(
                  'text-xs font-bold transition-colors',
                  isActive ? 'text-[#2C3E50]' : 'text-[#7F8C8D]'
                )}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
