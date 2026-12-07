import { type Article } from '@/lib/mdx'

// Official Canyon wordmark, extracted from canyon.com's icon sprite.
function CanyonWordmark({ width }: { width: number }) {
  const height = (width * 49) / 348.2
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 348.2 49"
      fill="#111111"
    >
      <path d="M235.7 15.2c-3.4-4.1-2.8-6.3 1.1-5.8 2.6.4 11.2 4.8 19.1 14.4l10.4 12.6c3.9 4.7 5.7 8.3 6.5 12.3h9.4c-1-5.8-3.2-11-10.1-19.4l-7.3-8.9C254.7 8.1 242.7 0 229.6 0c-10 0-11.6 8.3-3.3 18.4l14.2 17.1c5.1 6.2 9.8 11 11.9 12.6h14.5C262 45 256 39.3 251.7 34.3l-16-19.1zM55.6 1.3 80 48.5h10.1L71.6 14h.3l35.7 34.8h12.8L70.5 1.3H55.6zm242-.4 38.7 45.2h-.3L279.6 1h-11.4l39.7 47.2h11.3l-22.8-25.6h-.1l32.2 26h19.7L308.2 1 297.6.9zm-168.9.3 38.6 45.2h-.3L110.7 1.2H99.3L139 48.4h11.3l-23.2-25.6h.3l32.2 26h19.7l-40-47.6h-10.6zm87.4 34.3L200.2 1.1h-9.8l11.8 23.6h-.3L170.5 1.1h-13.9l49.3 36.3 9.5 11.2h11.9l-11.2-13.1zM51.1 49H61c-.7-4.5-2.6-8.8-5.6-12.2H44.6c3.9 4.6 5.6 8.2 6.5 12.2m-9.5-30.8H29.3c-6-5.5-11.5-8.2-13.5-8.4-3.9-.5-4.5 1.7-1.1 5.8l16 19.2c4.3 5 10.3 10.7 15.2 13.8H31.6c-.1 0-.1 0-.2-.1-2.1-1.6-6.8-6.5-11.9-12.6L5.4 18.8C-3 8.6-1.3.4 8.6.4c12.2 0 23.4 7 33 17.8" />
    </svg>
  )
}

// Rendered to PNG by next/og; keep styles within Satori's flexbox subset.
export function IronmanSeriesSocialCard({ article }: { article: Article }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        background: '#ECE5D9',
        color: '#111111',
        padding: '44px 60px 36px',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 21,
          fontWeight: 700,
          letterSpacing: '6px',
          textTransform: 'uppercase',
        }}
      >
        <span>Road to Ironman</span>
        <span>Part 001</span>
      </div>
      <div style={{ display: 'flex', flex: 1, marginTop: 26 }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            width: 500,
          }}
        >
          <div
            style={{
              fontSize: 104,
              fontWeight: 900,
              letterSpacing: '-3px',
              lineHeight: 0.95,
              textTransform: 'uppercase',
            }}
          >
            Swim.
          </div>
          <div style={{ display: 'flex', margin: '14px 0' }}>
            <CanyonWordmark width={380} />
          </div>
          <div
            style={{
              fontSize: 104,
              fontWeight: 900,
              letterSpacing: '-3px',
              lineHeight: 0.95,
              textTransform: 'uppercase',
            }}
          >
            Run.
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            flex: 1,
            paddingLeft: 56,
            borderLeft: '2px solid #111111',
            marginLeft: 56,
          }}
        >
          <div
            style={{
              fontSize: 20,
              letterSpacing: '4px',
              textTransform: 'uppercase',
              color: '#555045',
              marginBottom: 18,
            }}
          >
            {article.topic}
          </div>
          <div
            style={{
              fontSize: 37,
              fontWeight: 800,
              lineHeight: 1.18,
              letterSpacing: '-0.5px',
            }}
          >
            {article.title}
          </div>
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          borderTop: '2px solid #111111',
          paddingTop: 18,
          fontSize: 19,
          fontWeight: 700,
          letterSpacing: '2.5px',
          textTransform: 'uppercase',
        }}
      >
        <span>New Town Triathlon · July 2027</span>
        <span>Curve Shift · Drew Russell</span>
      </div>
    </div>
  )
}
