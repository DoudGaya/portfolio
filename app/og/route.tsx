import { ImageResponse } from 'next/og'
import { site } from '@/lib/site'

export const runtime = 'edge'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const title = (searchParams.get('title') || 'Building ideas into things that matter.').slice(0, 110)
  const description = (searchParams.get('description') || 'Founder. Technologist. A builder at heart.').slice(0, 180)
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', background: '#f8f7f4', color: '#202020', padding: '56px 65px', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}><div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 58, height: 58, border: '1px solid #77766f', borderRadius: 4, fontSize: 32, fontFamily: 'serif' }}>ag.</div><div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}><div style={{ fontSize: 22 }}>{site.name}</div><div style={{ fontSize: 14, color: '#686861' }}>FOUNDER & TECHNOLOGIST</div></div></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}><div style={{ fontSize: title.length > 65 ? 51 : 69, lineHeight: 1.1, letterSpacing: '-2px', maxWidth: 1010 }}>{title}</div><div style={{ fontSize: 23, lineHeight: 1.5, color: '#686861', maxWidth: 990 }}>{description}</div></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #d8d7d1', paddingTop: 22, fontSize: 16, color: '#686861' }}><div>Technology · Entrepreneurship · Public impact</div><div>{new URL(site.url).hostname}</div></div>
    </div>,
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800' } },
  )
}
