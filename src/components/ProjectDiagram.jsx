export default function ProjectDiagram({ type = 'riscv' }) {
  if (type === 'riscv') {
    return (
      <div className="case-diagram-box">
        <div className="diagram-header">
          <span className="diagram-tag">RV32I SINGLE-CYCLE / RTL DATAPATH ARCHITECTURE</span>
          <span className="diagram-spec">32-BIT VERILOG HDL</span>
        </div>
        <svg viewBox="0 0 760 260" fill="none" className="case-diagram-svg">
          {/* Buses */}
          <path d="M90 120 H140" stroke="#c69b51" strokeWidth="2" />
          <path d="M235 120 H275" stroke="#ead09c" strokeWidth="2" />
          <path d="M385 100 H440" stroke="#c69b51" strokeWidth="2" />
          <path d="M385 155 H415 V195 H440" stroke="#c69b51" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d="M540 120 H595" stroke="#ead09c" strokeWidth="2" />
          <path d="M695 120 H730 V235 H330 V165" stroke="rgba(198,155,81,0.55)" strokeWidth="1.5" strokeDasharray="5 3" />
          <path d="M330 65 V30 H65 V85" stroke="#8d2929" strokeWidth="1.5" />

          {/* PC */}
          <rect x="20" y="85" width="70" height="70" rx="4" fill="#171310" stroke="#c69b51" strokeWidth="1.8" />
          <text x="55" y="116" fill="#ead09c" fontSize="11" fontWeight="700" textAnchor="middle">PC</text>
          <text x="55" y="134" fill="#a69b8c" fontSize="8.5" textAnchor="middle">Sync Reset</text>

          {/* Instr Mem */}
          <rect x="140" y="80" width="95" height="80" rx="4" fill="#171310" stroke="#c69b51" strokeWidth="1.8" />
          <text x="187" y="114" fill="#ead09c" fontSize="10.5" fontWeight="700" textAnchor="middle">INSTR MEM</text>
          <text x="187" y="132" fill="#a69b8c" fontSize="8.5" textAnchor="middle">32-bit Fetch</text>

          {/* Control + RegFile */}
          <rect x="275" y="65" width="110" height="45" rx="4" fill="#211b16" stroke="#8d2929" strokeWidth="1.5" />
          <text x="330" y="92" fill="#ead09c" fontSize="10" fontWeight="700" textAnchor="middle">CONTROL UNIT</text>

          <rect x="275" y="120" width="110" height="55" rx="4" fill="#171310" stroke="#c69b51" strokeWidth="1.8" />
          <text x="330" y="144" fill="#ead09c" fontSize="10" fontWeight="700" textAnchor="middle">REG FILE (32x32)</text>
          <text x="330" y="160" fill="#a69b8c" fontSize="8" textAnchor="middle">x0 Hardwired = 0</text>

          {/* Imm Gen */}
          <rect x="275" y="188" width="110" height="36" rx="4" fill="#171310" stroke="rgba(198,155,81,0.6)" strokeWidth="1.4" />
          <text x="330" y="210" fill="#ead09c" fontSize="9.5" fontWeight="600" textAnchor="middle">IMM GEN (I/S/B/U/J)</text>

          {/* ALU */}
          <rect x="440" y="85" width="100" height="90" rx="4" fill="#211b16" stroke="#ead09c" strokeWidth="2" />
          <text x="490" y="122" fill="#ead09c" fontSize="12" fontWeight="800" textAnchor="middle">32-BIT ALU</text>
          <text x="490" y="140" fill="#c69b51" fontSize="8.5" textAnchor="middle">10 Ops · Zero Flag</text>

          {/* Data Mem */}
          <rect x="595" y="80" width="100" height="80" rx="4" fill="#171310" stroke="#c69b51" strokeWidth="1.8" />
          <text x="645" y="114" fill="#ead09c" fontSize="10.5" fontWeight="700" textAnchor="middle">DATA MEM</text>
          <text x="645" y="132" fill="#a69b8c" fontSize="8.5" textAnchor="middle">Byte / Word Align</text>

          {/* Feedback Label */}
          <text x="530" y="248" fill="#c69b51" fontSize="8.5" fontWeight="600" textAnchor="middle">WRITEBACK BUS TO REGISTER FILE</text>
          <text x="195" y="22" fill="#e59a9a" fontSize="8.5" fontWeight="600" textAnchor="middle">BRANCH / JAL / JALR NEXT-PC SELECT</text>
        </svg>
      </div>
    );
  }

  if (type === 'terraguard') {
    return (
      <div className="case-diagram-box">
        <div className="diagram-header">
          <span className="diagram-tag">TERRAGUARD-X CONTROL &amp; TELEOPERATION PIPELINE</span>
          <span className="diagram-spec">ESP32 · WOKWI · WEBOTS</span>
        </div>
        <svg viewBox="0 0 760 240" fill="none" className="case-diagram-svg">
          <path d="M165 115 H225" stroke="#c69b51" strokeWidth="2" />
          <path d="M405 90 H475" stroke="#ead09c" strokeWidth="2" />
          <path d="M405 145 H475" stroke="#8d2929" strokeWidth="2" />
          <path d="M315 55 V80" stroke="#c69b51" strokeWidth="1.6" strokeDasharray="3 2" />
          <path d="M315 160 V190" stroke="#c69b51" strokeWidth="1.6" strokeDasharray="3 2" />

          {/* Operator Commands */}
          <rect x="25" y="75" width="140" height="80" rx="4" fill="#171310" stroke="#c69b51" strokeWidth="1.8" />
          <text x="95" y="106" fill="#ead09c" fontSize="10.5" fontWeight="700" textAnchor="middle">WIRELESS LINK</text>
          <text x="95" y="124" fill="#a69b8c" fontSize="8.5" textAnchor="middle">Commands: F B L R S E X</text>

          {/* Sensors */}
          <rect x="240" y="18" width="150" height="38" rx="4" fill="#171310" stroke="rgba(198,155,81,0.55)" strokeWidth="1.4" />
          <text x="315" y="41" fill="#ead09c" fontSize="9.5" fontWeight="600" textAnchor="middle">ULTRASONIC RANGEFINDER</text>

          {/* ESP32 */}
          <rect x="225" y="80" width="180" height="80" rx="4" fill="#211b16" stroke="#ead09c" strokeWidth="2" />
          <text x="315" y="114" fill="#ead09c" fontSize="12" fontWeight="800" textAnchor="middle">ESP32 CONTROLLER</text>
          <text x="315" y="132" fill="#c69b51" fontSize="8.5" textAnchor="middle">Manual &amp; Auto State Machine</text>

          {/* IMU */}
          <rect x="240" y="190" width="150" height="36" rx="4" fill="#171310" stroke="#8d2929" strokeWidth="1.4" />
          <text x="315" y="212" fill="#e59a9a" fontSize="9.5" fontWeight="600" textAnchor="middle">IMU TILT SAFETY GUARD</text>

          {/* Motor Driver */}
          <rect x="475" y="68" width="245" height="45" rx="4" fill="#171310" stroke="#c69b51" strokeWidth="1.8" />
          <text x="597" y="95" fill="#ead09c" fontSize="10" fontWeight="700" textAnchor="middle">H-BRIDGE DUAL TRACK ACTUATION</text>

          {/* Emergency Brake */}
          <rect x="475" y="125" width="245" height="42" rx="4" fill="#1d1111" stroke="#8d2929" strokeWidth="1.6" />
          <text x="597" y="150" fill="#f3b1b1" fontSize="9.5" fontWeight="700" textAnchor="middle">FAILSAFE BRAKE &amp; COLLISION HALT</text>
        </svg>
      </div>
    );
  }

  // Generic crisp 4-stage architectural diagram for ML / Embedded projects (audio-gat, semi-ml, deepfake, ultrasonic)
  const stageConfigs = {
    'audio-gat': ['AUDIO WAVEFORM', 'SPECTRAL DSP', 'MLP + GAT GRAPH NET', 'CAPTION OUTPUT'],
    'semi-ml': ['DEVICE PARAMETERS', 'FEATURE SCALING', 'RANDOM FOREST / XGBOOST', 'METRIC PREDICTION'],
    deepfake: ['FACIAL INPUT FRAME', 'OPENCV NORMALIZE', 'MOBILENETV2 CNN', 'GRADIO DETECTION UI'],
    ultrasonic: ['ATMEGA328P TRIGGER', 'HC-SR04 40kHz BURST', 'ECHO TIME-OF-FLIGHT', 'PROXIMITY ALERT'],
  };
  const stages = stageConfigs[type] || ['INPUT STAGE', 'PROCESSING CORE', 'VERIFICATION LAYER', 'SYSTEM OUTPUT'];

  return (
    <div className="case-diagram-box">
      <div className="diagram-header">
        <span className="diagram-tag">SYSTEM SIGNAL &amp; DATA FLOW ARCHITECTURE</span>
        <span className="diagram-spec">MODULAR PIPELINE</span>
      </div>
      <svg viewBox="0 0 760 150" fill="none" className="case-diagram-svg">
        {stages.map((label, idx) => {
          const x = 22 + idx * 188;
          return (
            <g key={label}>
              <rect
                x={x}
                y="38"
                width="156"
                height="74"
                rx="4"
                fill={idx === 2 ? '#211b16' : '#171310'}
                stroke={idx === 2 ? '#ead09c' : '#c69b51'}
                strokeWidth={idx === 2 ? '2' : '1.4'}
              />
              <text x={x + 14} y="60" fill="#c69b51" fontSize="9" fontWeight="700">
                STAGE 0{idx + 1}
              </text>
              <text x={x + 78} y="86" fill="#eee8dd" fontSize="9.5" fontWeight="700" textAnchor="middle">
                {label}
              </text>
              {idx < 3 && (
                <path
                  d={`M${x + 156} 75 H${x + 188}`}
                  stroke="#ead09c"
                  strokeWidth="1.8"
                  strokeDasharray="3 2"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
