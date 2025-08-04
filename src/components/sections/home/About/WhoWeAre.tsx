import React from 'react';

const WhoWeAre: React.FC = () => {
  const buttonHoverEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const arrow = button.querySelector('.who-we-are-arrow') as HTMLElement;

    // Expand padding to the right for hover effect
    button.style.paddingRight = '3.5em'; // enough to accommodate the arrow
    if (arrow) {
      arrow.style.opacity = '1';
      arrow.style.transform = 'translateX(0)';
    }
  };

  const buttonHoverLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const arrow = button.querySelector('.who-we-are-arrow') as HTMLElement;

    // Reset to original padding
    button.style.paddingRight = '2.2em';
    if (arrow) {
      arrow.style.opacity = '0';
      arrow.style.transform = 'translateX(-1em)';
    }
  };

  return (
    <section
      style={{
        width: '100%',
        background: '#FFFFFF',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '96px 0', // Instead of fixed height
      }}
    >
      <div
        style={{
          width: 1200,
          display: 'flex',
          gap: 24,
        }}
      >
        {/* Title column */}
        <div style={{ width: 486 }}>
          <h2
            style={{
              fontFamily: 'Switzer, sans-serif',
              fontSize: 40,
              lineHeight: '120%',
              fontWeight: 400,
              color: '#000000',
              margin: 0,
            }}
          >
            Who we are?!
          </h2>
        </div>

        {/* Content + Button column */}
        <div
          style={{
            width: 690,
            display: 'flex',
            flexDirection: 'column',
            gap: 40,
          }}
        >
          <p
            style={{
              fontFamily: 'Switzer, sans-serif',
              fontSize: 24,
              lineHeight: '140%',
              fontWeight: 400,
              color: '#1A1A1A',
              margin: 0,
            }}
          >
            Borderless Creatives is a global design studio built for the future,
            crafted with cost-effective experiences. We blend strategy,
            storytelling, and aesthetics, powered by cross-border team. This isn't
            just an agency. It's a new model for creative collaboration. Simple.
            Efficient. And Borderless!
          </p>

          {/* CTA Button */}
          <button
            onMouseEnter={buttonHoverEnter}
            onMouseLeave={buttonHoverLeave}
            style={{
              alignSelf: 'flex-start',
              background: '#000000',
              color: '#FFFFFF',
              fontFamily: 'Switzer, sans-serif',
              fontSize: 18,
              fontWeight: 500,
              lineHeight: '120%',
              padding: '0.75em 2.2em',
              borderRadius: 999,
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease-in-out',
              whiteSpace: 'nowrap',
              height: '48px',
            }}
          >
            <span style={{ marginRight: '1.5em' }}>MORE ABOUT US</span>
            <span
              className="who-we-are-arrow"
              style={{
                position: 'absolute',
                right: '1.8em',
                display: 'inline-flex',
                opacity: 0,
                transform: 'translateX(-1em)',
                transition: 'opacity 0.3s ease-in-out, transform 0.3s ease-in-out',
              }}
              aria-hidden="true"
            >
              <img
                src="/assets/images/icons/Rightchevron.svg"
                alt="chevron"
                style={{
                  width: '16px',
                  height: '16px',
                  filter: 'brightness(0) invert(1)',
                }}
              />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
