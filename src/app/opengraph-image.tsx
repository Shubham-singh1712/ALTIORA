import { ImageResponse } from 'next/og';

export const alt = 'ALTIORA — Creative Web & Digital Studio';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#080808',
          color: '#F1EEE8',
          padding: '72px 84px',
          border: '1px solid rgba(197, 166, 106, 0.25)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              border: '2px solid #C5A66A',
              transform: 'rotate(45deg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: '10px',
                height: '10px',
                backgroundColor: '#C5A66A',
              }}
            />
          </div>
          <span
            style={{
              fontSize: '20px',
              letterSpacing: '0.28em',
              color: '#C5A66A',
              textTransform: 'uppercase',
            }}
          >
            ALTIORA · Creative Web Studio
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '64px',
              lineHeight: 1.08,
              fontWeight: 600,
              letterSpacing: '-0.03em',
              maxWidth: '940px',
            }}
          >
            Websites That Move Businesses Forward.
          </div>
          <div
            style={{
              fontSize: '24px',
              color: '#B8B3A8',
              maxWidth: '820px',
              lineHeight: 1.4,
            }}
          >
            Custom websites, online stores, branding, and digital experiences built to earn trust and bring in more enquiries.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(241, 238, 232, 0.14)',
            paddingTop: '24px',
            fontSize: '18px',
            color: '#8A857C',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          <span>Hotels · Schools · Clinics · Startups · Retail · Advisors</span>
          <span style={{ color: '#C5A66A' }}>reachaltiora@gmail.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
