import { ArrowUpRight, Layers3, ArrowLeftRight, Workflow } from 'lucide-react'

export function NillarVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`nillar-visual ${compact ? 'nillar-compact' : ''}`} aria-label="Nillar: connected software, payments, and business solutions" role="img">
      <div className="nillar-grid" aria-hidden="true" />
      <div className="nillar-visual-top"><span>CONNECTED BY POSSIBILITY</span><ArrowUpRight size={17} aria-hidden="true" /></div>
      <div className="nillar-wordmark">nillar<span>.</span></div>
      <div className="nillar-orbit" aria-hidden="true">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
        <div className="orbit-core"><Layers3 size={26} strokeWidth={1.2} /></div>
        <span className="orbit-node node-one"><ArrowLeftRight size={17} strokeWidth={1.3} /></span>
        <span className="orbit-node node-two"><Workflow size={17} strokeWidth={1.3} /></span>
        <span className="orbit-node node-three"><Layers3 size={17} strokeWidth={1.3} /></span>
      </div>
      <div className="nillar-visual-bottom"><span>Software. Payments. Possibility.</span><span>↗</span></div>
    </div>
  )
}
