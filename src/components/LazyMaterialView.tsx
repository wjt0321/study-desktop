import { useState } from 'react'
import { FileText, ChevronDown, Loader2, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { MaterialSection, StudyMaterial } from '@/lib/studyMaterialsSummer4to5'

interface LazyMaterialViewProps {
  taskId: string
}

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

export default function LazyMaterialView({ taskId }: LazyMaterialViewProps) {
  const [material, setMaterial] = useState<StudyMaterial | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [expandedExtra, setExpandedExtra] = useState(false)

  const loadMaterial = async () => {
    if (material || loading) return
    setLoading(true)
    setError(null)
    try {
      const module = await import('@/lib/studyMaterialsSummer4to5')
      const found = module.studyMaterialsSummer4to5.find((m) => m.taskId === taskId)
      setMaterial(found ?? null)
    } catch {
      setError('材料加载失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  if (!material && !loading && !error) {
    return (
      <div className="mt-3">
        <button
          onClick={loadMaterial}
          className="w-full py-2.5 rounded-xl border-[2px] border-[#2C3E50] bg-[#FFF8D6] text-[#2C3E50] text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#FFE066] transition-colors neo-border-sm-active"
          style={{ boxShadow: '2px 2px 0px #2C3E50' }}
        >
          <FileText className="w-4 h-4" />
          查看学习材料
        </button>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="mt-3 flex items-center justify-center gap-2 py-4 rounded-xl border-[2px] border-dashed border-[#CBD5E0] bg-white/50 text-sm font-bold text-[#7F8C8D]">
        <Loader2 className="w-4 h-4 animate-spin" />
        正在加载学习材料...
      </div>
    )
  }

  if (error) {
    return (
      <div className="mt-3 flex flex-col items-center gap-2 py-4 rounded-xl border-[2px] border-[#FF6B6B] bg-[#FFEBEE] text-sm font-bold text-[#FF6B6B]">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
        <button
          onClick={loadMaterial}
          className="px-4 py-1.5 rounded-lg bg-white border-[2px] border-[#2C3E50] text-[#2C3E50] text-xs"
        >
          重试
        </button>
      </div>
    )
  }

  if (!material || material.sections.length === 0) {
    return (
      <div className="mt-3 py-3 rounded-xl border-[2px] border-dashed border-[#CBD5E0] bg-white/50 text-xs font-bold text-[#7F8C8D] text-center">
        暂无学习材料
      </div>
    )
  }

  const primarySection = material.sections[0]
  const extraSections = material.sections.slice(1)

  return (
    <div className="mt-3">
      <div className="flex items-center gap-1.5 text-xs font-bold text-[#2C3E50] mb-2">
        <FileText className="w-3.5 h-3.5" />
        <span>学习材料</span>
      </div>
      <div className="space-y-3 bg-white/70 rounded-xl p-3 border border-[#2C3E50]/10">
        <div>
          <h4 className="text-xs font-extrabold text-[#2C3E50] mb-1.5">{primarySection.title}</h4>
          <MaterialSectionView section={primarySection} />
        </div>

        {expandedExtra &&
          extraSections.map((section, index) => (
            <div key={`${taskId}-extra-${index}`}>
              <h4 className="text-xs font-extrabold text-[#2C3E50] mb-1.5">{section.title}</h4>
              <MaterialSectionView section={section} />
            </div>
          ))}
      </div>

      {extraSections.length > 0 && (
        <button
          onClick={() => setExpandedExtra((prev) => !prev)}
          className="mt-2 flex items-center gap-1 text-xs font-bold text-[#2C3E50] hover:underline"
        >
          <span>{expandedExtra ? '收起其余材料' : `展开其余 ${extraSections.length} 项材料`}</span>
          <ChevronDown
            className={cn(
              'w-3.5 h-3.5 transition-transform duration-200',
              expandedExtra && 'rotate-180'
            )}
          />
        </button>
      )}
    </div>
  )
}
