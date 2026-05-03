export function SectionDivider({ fromColor, toColor, type = 'wave' }: { fromColor: string, toColor: string, type?: 'wave' | 'diagonal' }) {
  if (type === 'diagonal') {
    return (
      <div className="w-full relative" style={{ backgroundColor: fromColor, height: '80px' }}>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-full"
        >
          <polygon points="0,100 100,0 100,100" fill={toColor} />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full relative overflow-hidden" style={{ backgroundColor: fromColor, height: '100px' }}>
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute bottom-0 w-full h-[150%]"
      >
        <path
          fill={toColor}
          fillOpacity="1"
          d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,272,576,250.7C672,229,768,160,864,138.7C960,117,1056,144,1152,165.3C1248,187,1344,203,1392,210.7L1440,213L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        ></path>
      </svg>
    </div>
  );
}
