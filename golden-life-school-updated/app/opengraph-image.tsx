import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Golden Life Public School, Kazipur, Sirajganj'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#12306B', color: '#fff', fontFamily: 'Georgia, serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 150, height: 150, borderRadius: 75, border: '5px solid #B8892B', fontSize: 62, fontWeight: 'bold', color: '#B8892B', marginBottom: 36 }}>GL</div>
        <div style={{ fontSize: 64, fontWeight: 'bold', textAlign: 'center' }}>Golden Life Public School</div>
        <div style={{ width: 220, height: 5, background: '#B8892B', margin: '28px 0' }} />
        <div style={{ fontSize: 34, color: '#D9E2F2' }}>Paikartali, Kazipur, Sirajganj</div>
        <div style={{ fontSize: 28, color: '#B8892B', marginTop: 14 }}>Play to Class 10 · Est. 2015</div>
      </div>
    ),
    size
  )
}
