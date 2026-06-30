import { useAuth } from '@/hooks/useAuth'
import { Flame } from 'lucide-react'
import { trpc } from '@/lib/trpc'
import ExitButton from '@/components/ExitButton'

export default function Header() {
  const { user } = useAuth()
  const { data: consecutive } = trpc.checkin.consecutive.useQuery(undefined, {
    enabled: !!user,
  })

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[72px] bg-[#FFE066] border-b-[3px] border-[#2C3E50]">
      <div className="max-w-lg mx-auto h-full flex items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Logo" className="w-10 h-10" />
          <h1 className="text-xl font-extrabold text-[#2C3E50] tracking-tight">
            快乐暑期
          </h1>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Streak badge */}
          {user && (
            <div className="flex items-center gap-1 bg-[#FF6B6B] text-white px-3 py-1 rounded-full border-[2px] border-[#2C3E50] neo-border-sm">
              <Flame className="w-4 h-4" />
              <span className="text-sm font-bold">{consecutive ?? 0}天</span>
            </div>
          )}

          {/* Exit */}
          <ExitButton />

          {/* Avatar */}
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.name ?? 'User'}
              className="w-10 h-10 rounded-full border-[3px] border-[#2C3E50] object-cover"
            />
          ) : (
            <img
              src="/avatar.png"
              alt="Avatar"
              className="w-10 h-10 rounded-full border-[3px] border-[#2C3E50] object-cover"
            />
          )}
        </div>
      </div>
    </header>
  )
}
