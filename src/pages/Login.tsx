import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router'

export default function Login() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#FFE066]">
      <Card className="w-full max-w-md rounded-3xl border-[3px] border-[#2C3E50]">
        <CardHeader className="text-center">
          <CardTitle>家庭自用模式已开启</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-center text-sm text-[#2C3E50]">
          <p>这个项目已经切成免登录版本，适合家里自己使用。</p>
          <p>直接返回首页，就可以查看四升五暑期计划并进行打卡。</p>
          <Button className="w-full" size="lg" onClick={() => navigate('/')}>
            返回首页
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
