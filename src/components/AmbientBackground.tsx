import React from 'react'

export const AmbientBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural coordinate grid */}
      <div className="bg-architectural-grid absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_20%,black_30%,transparent_100%)]" />

      {/* Warm champagne atmospheric wash — top right */}
      <div
        className="absolute -top-48 right-[-10%] h-[36rem] w-[36rem] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(224, 177, 90, 0.13) 0%, rgba(224, 177, 90, 0.03) 45%, transparent 72%)',
        }}
      />

      {/* Cool ice-cyan atmospheric rim — mid/left */}
      <div
        className="absolute top-[28%] -left-40 h-[34rem] w-[34rem] rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(91, 184, 255, 0.095) 0%, rgba(91, 184, 255, 0.02) 48%, transparent 75%)',
        }}
      />

      {/* Deep bottom warm counterweight */}
      <div
        className="absolute bottom-[-12rem] right-[18%] h-[30rem] w-[42rem] rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(224, 177, 90, 0.075) 0%, transparent 70%)',
        }}
      />

      {/* Film grain overlay */}
      <div className="bg-film-grain absolute inset-0" />

      {/* Top vignette hairline */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(224,177,90,0.3) 50%, transparent 100%)',
        }}
      />
    </div>
  )
}
