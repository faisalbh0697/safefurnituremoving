export function WavyDivider({ variant = "hero" }: { variant?: "hero" | "orange" }) {
  if (variant === "orange") {
    return (
      <div className="relative h-16 overflow-hidden sm:h-24" aria-hidden>
        <svg
          className="absolute inset-0 h-full w-full text-brand"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
        >
          <path
            fill="currentColor"
            d="M0,36 C120,12 240,60 360,36 C480,12 600,60 720,36 C840,12 960,60 1080,36 C1200,12 1320,60 1440,36 L1440,80 L0,80 Z"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="pointer-events-none relative -mt-px h-12 overflow-hidden sm:h-16" aria-hidden>
      <svg
        className="absolute bottom-0 left-0 h-full w-full text-white"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,48 C240,80 480,8 720,32 C960,56 1200,16 1440,40 L1440,80 L0,80 Z"
        />
      </svg>
      <svg
        className="absolute bottom-0 left-0 h-full w-full text-brand"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          opacity="0.35"
          d="M0,56 C280,16 520,72 760,40 C1000,8 1240,48 1440,24 L1440,80 L0,80 Z"
        />
      </svg>
    </div>
  );
}
