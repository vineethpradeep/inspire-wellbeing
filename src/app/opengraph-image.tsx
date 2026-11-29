import { ImageResponse } from 'next/og';

export const alt = 'Inspire Wellbeing: movement and sound-based wellbeing workshops';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#F5EDE1', color: '#2A2B2F' }}>
        <div style={{ fontSize: 110, display: 'flex' }}>Inspire Wellbeing</div>
        <div style={{ fontSize: 36, marginTop: 24, display: 'flex' }}>Movement and sound-based wellbeing workshops.</div>
      </div>
    ),
    size,
  );
}
