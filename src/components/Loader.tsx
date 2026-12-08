const Loader = () => (
  <div
    style={{ background: "#0b0b0b" }}
    className="h-screen w-screen flex items-center justify-center"
  >
    <svg
      viewBox="0 0 800 500"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: 600, maxWidth: "90%" }}
    >
      <defs>
        <linearGradient id="chipGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2d2d2d" />
          <stop offset="100%" stopColor="#0f0f0f" />
        </linearGradient>
        <linearGradient id="textGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eeeeee" />
          <stop offset="100%" stopColor="#888888" />
        </linearGradient>
        <style>{`
          .trace-bg { stroke: #252525; stroke-width: 2; fill: none; }
          .trace-flow { stroke-width: 2; fill: none; stroke-dasharray: 40 400; stroke-dashoffset: 438; animation: flow 3s linear infinite; }
          .blue { stroke: #399fff; }
          .blue2 { stroke: #4fc3ff; }
          @keyframes flow { to { stroke-dashoffset: 0; } }
        `}</style>
      </defs>
      <g>
        <path d="M100 100 H200 V210 H326" className="trace-bg" />
        <path d="M100 100 H200 V210 H326" className="trace-flow blue" />
        <path d="M700 90 H560 V210 H474" className="trace-bg" />
        <path d="M700 90 H560 V210 H474" className="trace-flow blue2" />
      </g>
      <rect
        x="330" y="190" width="140" height="100" rx="20" ry="20"
        fill="url(#chipGradient)" stroke="#222" strokeWidth="3"
      />
      <text x="400" y="240" fontSize="22" fill="url(#textGradient)"
        textAnchor="middle" dominantBaseline="middle">
        Loading
      </text>
    </svg>
  </div>
);

export default Loader;
