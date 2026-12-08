export default function FloatingVisuals() {
  return (
    <div className="welcome-environment" aria-hidden="true">
      {/* CINEMA CAMERA RIG SVG */}
      <div className="floating-rig floating-camera-rig">
        <svg
          viewBox="0 0 200 160"
          className="cinema-rig-svg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Top Handle */}
          <path
            d="M50 40 H140 V48 H60 L50 40Z"
            fill="#211b16"
            stroke="#C69B51"
            strokeWidth="1.5"
          />
          <rect x="75" y="30" width="50" height="10" rx="3" fill="#171310" stroke="#EAD09C" strokeWidth="1" />

          {/* Camera Main Body */}
          <rect
            x="50"
            y="48"
            width="90"
            height="70"
            rx="6"
            fill="linear-gradient(135deg, #241d17, #120f0d)"
            stroke="#C69B51"
            strokeWidth="2"
          />

          {/* Side Plate / Battery Mount */}
          <rect x="35" y="58" width="15" height="50" rx="3" fill="#171310" stroke="rgba(198,155,81,0.5)" strokeWidth="1" />

          {/* Matte Box / Anamorphic Lens */}
          <polygon
            points="140,58 185,42 185,124 140,108"
            fill="linear-gradient(90deg, #1c1712, #292017)"
            stroke="#C69B51"
            strokeWidth="2"
          />
          <rect x="140" y="65" width="12" height="36" fill="#120f0d" stroke="#EAD09C" strokeWidth="1" />
          <ellipse cx="185" cy="83" rx="4" ry="38" fill="none" stroke="#EAD09C" strokeWidth="1.5" />

          {/* Viewfinder Monitor */}
          <rect x="70" y="20" width="45" height="28" rx="3" fill="#0d0b0a" stroke="#C69B51" strokeWidth="1.5" />
          <rect x="74" y="24" width="37" height="20" rx="1" fill="#1a1510" stroke="rgba(234,208,156,0.5)" strokeWidth="0.8" />
          <circle cx="110" cy="28" r="2" fill="#8D2929" /> {/* Tally LED */}

          {/* Detail Knobs & Screws */}
          <circle cx="65" cy="65" r="5" fill="#C69B51" />
          <circle cx="65" cy="85" r="4" fill="#171310" stroke="#EAD09C" strokeWidth="1" />
          <line x1="90" y1="75" x2="120" y2="75" stroke="#EAD09C" strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
        <span className="floating-caption">CINEMATOGRAPHY RIG</span>
      </div>

      {/* 3-AXIS GIMBAL STABILIZER SVG */}
      <div className="floating-rig floating-gimbal-rig">
        <svg
          viewBox="0 0 160 200"
          className="gimbal-rig-svg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Yaw Axis Base & Handle */}
          <rect x="72" y="125" width="16" height="60" rx="4" fill="#1c1712" stroke="#C69B51" strokeWidth="1.5" />
          <circle cx="80" cy="140" r="4" fill="#EAD09C" />
          <line x1="72" y1="155" x2="88" y2="155" stroke="#C69B51" strokeWidth="1" />
          <line x1="72" y1="165" x2="88" y2="165" stroke="#C69B51" strokeWidth="1" />

          {/* Pan Motor Arm */}
          <path
            d="M80 125 C80 105 115 105 115 85"
            stroke="#C69B51"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="115" cy="85" r="8" fill="#241d17" stroke="#EAD09C" strokeWidth="2" />

          {/* Roll Motor Ring */}
          <path
            d="M115 85 C115 55 45 55 45 75"
            stroke="#C69B51"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="45" cy="75" r="8" fill="#241d17" stroke="#EAD09C" strokeWidth="2" />

          {/* Tilt Motor & Camera Cradle */}
          <path
            d="M45 75 C45 95 75 95 85 95"
            stroke="#C69B51"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <rect x="68" y="75" width="30" height="22" rx="3" fill="#120f0d" stroke="#EAD09C" strokeWidth="1.2" />
        </svg>
        <span className="floating-caption">3-AXIS GIMBAL STABILIZER</span>
      </div>

      {/* CUSTOM RISC-V 32-BIT MICROCHIP */}
      <div className="environment-chip">
        <svg
          width="66"
          height="66"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Chip Outer Substrate */}
          <rect
            x="23"
            y="23"
            width="54"
            height="54"
            rx="5"
            stroke="#C69B51"
            strokeWidth="2"
            fill="#18130e"
          />

          {/* Silicon Core Die */}
          <rect
            x="32"
            y="32"
            width="36"
            height="36"
            rx="2"
            fill="#C69B51"
            fillOpacity="0.12"
            stroke="#EAD09C"
            strokeOpacity="0.8"
          />

          {/* Bus Lines */}
          <path
            d="M42 43H58M42 50H58M42 57H53"
            stroke="#EAD09C"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Gold Pinout Pins */}
          <path
            d="M32 12V23M43 12V23M57 12V23M68 12V23M32 77V88M43 77V88M57 77V88M68 77V88M12 32H23M12 43H23M12 57H23M12 68H23M77 32H88M77 43H88M77 57H88M77 68H88"
            stroke="#C69B51"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>

        <span>RISC-V / 32-BIT</span>
      </div>

      {/* AMBIENT LIGHT LINES */}
      <div className="environment-light-line environment-light-line-one" />
      <div className="environment-light-line environment-light-line-two" />
    </div>
  );
}
