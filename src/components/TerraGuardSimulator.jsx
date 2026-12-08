import { useState, useEffect, useCallback } from 'react';

export default function TerraGuardSimulator() {
  const [activeCommand, setActiveCommand] = useState('S');
  const [mode, setMode] = useState('MANUAL');
  const [telemetry, setTelemetry] = useState({
    leftTrackDir: 'STOP',
    rightTrackDir: 'STOP',
    tiltSafety: 'NOMINAL',
    statusText: 'IDLE (MOTORS HALTED)',
  });
  const [logs, setLogs] = useState([
    'ESP32 tracked rover command state model initialized.',
    '7-Command protocol active: F, B, L, R, S, E, X.',
    'Prototype design target: ₹3,000–₹4,000 educational platform.',
  ]);

  const addLog = useCallback((msg) => {
    setLogs((prev) => [...prev.slice(-4), msg]);
  }, []);

  const executeCommand = useCallback((cmdKey) => {
    setActiveCommand(cmdKey);

    switch (cmdKey) {
      case 'F':
        setMode('MANUAL');
        setTelemetry({
          leftTrackDir: 'FWD',
          rightTrackDir: 'FWD',
          tiltSafety: 'MONITORED',
          statusText: 'DRIVING FORWARD (DUAL TRACK SYNC)',
        });
        addLog("CMD 'F' -> Dual tracks forward in sync");
        break;
      case 'B':
        setMode('MANUAL');
        setTelemetry({
          leftTrackDir: 'REV',
          rightTrackDir: 'REV',
          tiltSafety: 'MONITORED',
          statusText: 'REVERSING TRACKS SIMULTANEOUSLY',
        });
        addLog("CMD 'B' -> Dual tracks reverse");
        break;
      case 'L':
        setMode('MANUAL');
        setTelemetry({
          leftTrackDir: 'REV',
          rightTrackDir: 'FWD',
          tiltSafety: 'MONITORED',
          statusText: 'PIVOT LEFT (COUNTER-ROTATION)',
        });
        addLog("CMD 'L' -> Counter-rotating tracks (pivot left)");
        break;
      case 'R':
        setMode('MANUAL');
        setTelemetry({
          leftTrackDir: 'FWD',
          rightTrackDir: 'REV',
          tiltSafety: 'MONITORED',
          statusText: 'PIVOT RIGHT (COUNTER-ROTATION)',
        });
        addLog("CMD 'R' -> Counter-rotating tracks (pivot right)");
        break;
      case 'S':
        setMode('MANUAL');
        setTelemetry({
          leftTrackDir: 'STOP',
          rightTrackDir: 'STOP',
          tiltSafety: 'NOMINAL',
          statusText: 'NORMAL HALT / COASTING',
        });
        addLog("CMD 'S' -> Motors coast stop");
        break;
      case 'E':
        setMode('FAILSAFE');
        setTelemetry({
          leftTrackDir: 'BRAKE',
          rightTrackDir: 'BRAKE',
          tiltSafety: 'LOCKED',
          statusText: 'EMERGENCY BRAKE ENGAGED (FAILSAFE)',
        });
        addLog("CMD 'E' -> Emergency brake engaged");
        break;
      case 'X':
        setMode('AUTONOMOUS');
        setTelemetry({
          leftTrackDir: 'AUTO',
          rightTrackDir: 'AUTO',
          tiltSafety: 'ACTIVE GUARD',
          statusText: 'AUTONOMOUS OBSTACLE AVOIDANCE MODE',
        });
        addLog("CMD 'X' -> Autonomous ultrasonic obstacle avoidance mode");
        break;
      default:
        break;
    }
  }, [addLog]);

  // Keyboard controls for convenience
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.toUpperCase();
      if (['F', 'B', 'L', 'R', 'S', 'E', 'X'].includes(key)) {
        executeCommand(key);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [executeCommand]);

  return (
    <div className="terraguard-simulator-card">
      <div className="sim-header">
        <div>
          <span className="terminal-badge">WOKWI COMMAND PROTOCOL PREVIEW</span>
          <h4 className="sim-title">TERRAGUARD-X Control &amp; Motion State</h4>
        </div>
        <div className="budget-tag">
          <span>BUDGET TARGET</span>
          <strong>₹3,000 – ₹4,000</strong>
        </div>
      </div>

      <p className="sim-subtext">
        Interactive state preview demonstrating the planned ESP32 control command set (F, B, L, R, S, E, X). Click any button or press the corresponding key.
      </p>

      <div className="sim-main-grid">
        {/* Rover Visual HUD */}
        <div className="rover-visual-hud">
          <div className="hud-overlay-header">
            <span className="hud-pill live-dot">PROTOTYPE STATE MODEL</span>
            <span className="hud-mode-pill">{mode}</span>
          </div>

          <div className="rover-graphic-frame">
            {/* Tracked Chassis SVG */}
            <svg
              className="rover-svg"
              viewBox="0 0 240 180"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Left Track */}
              <rect
                x="20"
                y="25"
                width="42"
                height="130"
                rx="14"
                fill="#1c1712"
                stroke={telemetry.leftTrackDir !== 'STOP' ? '#C69B51' : 'rgba(198,155,81,0.3)'}
                strokeWidth="2.5"
              />
              {/* Left Track Treads */}
              {[38, 55, 72, 89, 106, 123, 140].map((yPos, i) => (
                <line
                  key={`l-${i}`}
                  x1="22"
                  y1={yPos}
                  x2="60"
                  y2={yPos}
                  stroke="#EAD09C"
                  strokeWidth="2"
                  strokeDasharray={telemetry.leftTrackDir !== 'STOP' && telemetry.leftTrackDir !== 'BRAKE' ? '4 2' : 'none'}
                />
              ))}

              {/* Right Track */}
              <rect
                x="178"
                y="25"
                width="42"
                height="130"
                rx="14"
                fill="#1c1712"
                stroke={telemetry.rightTrackDir !== 'STOP' ? '#C69B51' : 'rgba(198,155,81,0.3)'}
                strokeWidth="2.5"
              />
              {/* Right Track Treads */}
              {[38, 55, 72, 89, 106, 123, 140].map((yPos, i) => (
                <line
                  key={`r-${i}`}
                  x1="180"
                  y1={yPos}
                  x2="218"
                  y2={yPos}
                  stroke="#EAD09C"
                  strokeWidth="2"
                  strokeDasharray={telemetry.rightTrackDir !== 'STOP' && telemetry.rightTrackDir !== 'BRAKE' ? '4 2' : 'none'}
                />
              ))}

              {/* Main Electronics Hull */}
              <rect
                x="68"
                y="40"
                width="104"
                height="100"
                rx="8"
                fill="#15120f"
                stroke="#C69B51"
                strokeWidth="2"
              />

              {/* Internal Circuit Details */}
              <rect
                x="84"
                y="55"
                width="72"
                height="45"
                rx="4"
                fill="#241c14"
                stroke="rgba(198,155,81,0.5)"
                strokeWidth="1"
              />
              <text
                x="120"
                y="82"
                fill="#EAD09C"
                fontSize="10"
                fontWeight="700"
                textAnchor="middle"
                fontFamily="Manrope, sans-serif"
              >
                ESP32 CORE
              </text>

              {/* Front Ultrasonic Sensor "Eyes" */}
              <circle
                cx="100"
                cy="32"
                r="9"
                fill="#100e0d"
                stroke="#C69B51"
                strokeWidth="2"
              />
              <circle
                cx="140"
                cy="32"
                r="9"
                fill="#100e0d"
                stroke="#C69B51"
                strokeWidth="2"
              />

              {/* Ultrasonic Wave Cone when in Autonomous mode */}
              {mode === 'AUTONOMOUS' && (
                <path
                  d="M100 20 L80 5 M120 18 L120 0 M140 20 L160 5"
                  stroke="#EAD09C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.8"
                />
              )}

              {/* Status text inside rover */}
              <text
                x="120"
                y="125"
                fill={activeCommand === 'E' ? '#8D2929' : '#C69B51'}
                fontSize="8"
                letterSpacing="1"
                textAnchor="middle"
                fontFamily="DM Sans, sans-serif"
                fontWeight="600"
              >
                {activeCommand === 'E' ? 'EMERGENCY STOP' : `CMD: '${activeCommand}'`}
              </text>
            </svg>

            <div className="rover-hud-data">
              <div className="hud-data-point">
                <span>LEFT TRACK</span>
                <strong>{telemetry.leftTrackDir}</strong>
              </div>
              <div className="hud-data-point">
                <span>RIGHT TRACK</span>
                <strong>{telemetry.rightTrackDir}</strong>
              </div>
              <div className="hud-data-point">
                <span>TILT GUARD</span>
                <strong>{telemetry.tiltSafety}</strong>
              </div>
              <div className="hud-data-point">
                <span>ROVER STATE</span>
                <strong>{telemetry.statusText}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Command Matrix & Terminal */}
        <div className="rover-controls-col">
          <div className="control-keypad">
            <span className="control-keypad-title">COMMAND PROTOCOL PAD</span>
            <div className="keypad-layout">
              <div className="keypad-top">
                <button
                  className={`key-btn ${activeCommand === 'F' ? 'active' : ''}`}
                  onClick={() => executeCommand('F')}
                  title="Forward (F)"
                >
                  <span className="key-letter">F</span>
                  <span className="key-label">FORWARD</span>
                </button>
              </div>

              <div className="keypad-mid">
                <button
                  className={`key-btn ${activeCommand === 'L' ? 'active' : ''}`}
                  onClick={() => executeCommand('L')}
                  title="Left Pivot (L)"
                >
                  <span className="key-letter">L</span>
                  <span className="key-label">LEFT</span>
                </button>

                <button
                  className={`key-btn ${activeCommand === 'S' ? 'active' : ''}`}
                  onClick={() => executeCommand('S')}
                  title="Stop (S)"
                >
                  <span className="key-letter">S</span>
                  <span className="key-label">STOP</span>
                </button>

                <button
                  className={`key-btn ${activeCommand === 'R' ? 'active' : ''}`}
                  onClick={() => executeCommand('R')}
                  title="Right Pivot (R)"
                >
                  <span className="key-letter">R</span>
                  <span className="key-label">RIGHT</span>
                </button>
              </div>

              <div className="keypad-bottom">
                <button
                  className={`key-btn ${activeCommand === 'B' ? 'active' : ''}`}
                  onClick={() => executeCommand('B')}
                  title="Backward (B)"
                >
                  <span className="key-letter">B</span>
                  <span className="key-label">BACK</span>
                </button>
              </div>

              <div className="keypad-special-row">
                <button
                  className={`key-btn special-btn ${activeCommand === 'X' ? 'active' : ''}`}
                  onClick={() => executeCommand('X')}
                  title="Autonomous Roam (X)"
                >
                  <span className="key-letter">X</span>
                  <span className="key-label">AUTO ROAM</span>
                </button>

                <button
                  className={`key-btn danger-btn ${activeCommand === 'E' ? 'active' : ''}`}
                  onClick={() => executeCommand('E')}
                  title="Emergency Failsafe (E)"
                >
                  <span className="key-letter">E</span>
                  <span className="key-label">E-STOP</span>
                </button>
              </div>
            </div>
          </div>

          {/* Mini Command Log */}
          <div className="rover-console-box">
            <div className="console-head">
              <span>COMMAND PROTOCOL LOG</span>
              <span className="console-live-pulse" />
            </div>
            <div className="console-logs">
              {logs.map((line, idx) => (
                <div key={idx} className="log-line">
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="sim-pipeline-footer">
        <span className="pipeline-title">DEVELOPMENT PIPELINE:</span>
        <div className="pipeline-steps">
          <div className="pipeline-step">
            <span className="step-num">01</span>
            <strong>Wokwi</strong>
            <span>Firmware & Serial Test</span>
          </div>
          <span className="step-divider">➔</span>
          <div className="pipeline-step">
            <span className="step-num">02</span>
            <strong>Webots</strong>
            <span>Tracked Physics & Kinematics</span>
          </div>
          <span className="step-divider">➔</span>
          <div className="pipeline-step">
            <span className="step-num">03</span>
            <strong>Physical Hardware</strong>
            <span>Tracked Chassis & Field Prototyping</span>
          </div>
        </div>
      </div>
    </div>
  );
}
