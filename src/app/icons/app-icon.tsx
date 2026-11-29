import { ImageResponse } from 'next/og';

/** Placeholder application icon until the official logo is supplied. Colours match the design tokens. */
export function appIcon(size: number) {
  const ring = (scale: number, offset: number, fill = false) => (
    <div
      style={{
        position: 'absolute',
        width: size * scale,
        height: size * scale,
        left: (size - size * scale) / 2,
        top: size * offset,
        borderRadius: size,
        border: `${Math.max(1, size * 0.025)}px solid #FEF9EF`,
        background: fill ? '#FEF9EF' : 'transparent',
        display: 'flex',
      }}
    />
  );
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#99582A' }}>
        {ring(0.64, 0.18)}
        {ring(0.38, 0.38)}
        {ring(0.14, 0.56, true)}
      </div>
    ),
    { width: size, height: size },
  );
}
