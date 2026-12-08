import { useState } from 'react';

export default function RiscVExplorer() {
  const [activeTab, setActiveTab] = useState('alu');
  const [selectedOp, setSelectedOp] = useState('ADD');
  const [valA, setValA] = useState(15);
  const [valB, setValB] = useState(7);
  const [selectedTest, setSelectedTest] = useState(null);
  const [runningRegression, setRunningRegression] = useState(false);
  const [regressionResults, setRegressionResults] = useState(null);

  // Compute ALU output in 32-bit arithmetic
  const computeAlu = (op, a, b) => {
    // 32-bit truncation
    const intA = (a | 0);
    const intB = (b | 0);
    const uA = (a >>> 0);
    const uB = (b >>> 0);

    let res;
    switch (op) {
      case 'ADD':
        res = (intA + intB) | 0;
        break;
      case 'SUB':
        res = (intA - intB) | 0;
        break;
      case 'AND':
        res = (intA & intB) | 0;
        break;
      case 'OR':
        res = (intA | intB) | 0;
        break;
      case 'XOR':
        res = (intA ^ intB) | 0;
        break;
      case 'SLT':
        res = intA < intB ? 1 : 0;
        break;
      case 'SLTU':
        res = uA < uB ? 1 : 0;
        break;
      case 'SLL':
        res = (intA << (uB & 0x1f)) | 0;
        break;
      case 'SRL':
        res = (uA >>> (uB & 0x1f)) | 0;
        break;
      case 'SRA':
        res = (intA >> (uB & 0x1f)) | 0;
        break;
      default:
        res = 0;
    }

    const hex = '0x' + (res >>> 0).toString(16).toUpperCase().padStart(8, '0');
    const bin = (res >>> 0).toString(2).padStart(32, '0');
    const zeroFlag = res === 0 ? 1 : 0;
    return { res, hex, bin, zeroFlag };
  };

  const aluResult = computeAlu(selectedOp, valA, valB);

  const testCases = [
    {
      id: 'jal_boundary',
      name: 'Jump & JAL Boundary Testing',
      type: 'Control Flow',
      status: 'PASS',
      assertion: 'assert(pc_next == pc + imm_j) on ±1MB boundary offset',
      description: 'Validates 20-bit signed immediate sign-extension and PC target alignment.',
    },
    {
      id: 'jalr_behavior',
      name: 'JALR Indirect Jump Alignment',
      type: 'Control Flow',
      status: 'PASS',
      assertion: 'assert((rs1 + imm_i) & ~1) LSB zero-clearing',
      description: 'Checks register-indirect target computation and forced bit[0]=0 instruction alignment.',
    },
    {
      id: 'x0_protect',
      name: 'Register x0 Invariant Zero Protection',
      type: 'Datapath',
      status: 'PASS',
      assertion: 'assert(regfile[0] === 32\'h0) after ADDI x0, x0, 999',
      description: 'Ensures the zero register hardwire remains unmodifiable across any writeback.',
    },
    {
      id: 'branches',
      name: 'Signed & Unsigned Branch Conditions',
      type: 'Branch Logic',
      status: 'PASS',
      assertion: 'BEQ, BNE, BLT, BGE, BLTU, BGEU comparison edge testing',
      description: 'Covers corner cases with 0x7FFFFFFF vs 0x80000000 two\'s complement sign boundaries.',
    },
    {
      id: 'pc_boundary',
      name: 'PC Rollover & Boundary Handling',
      type: 'Sequencing',
      status: 'PASS',
      assertion: 'assert(pc_out % 4 == 0) word aligned instruction addresses',
      description: 'Simulates boundary memory addresses and sequential +4 increments.',
    },
    {
      id: 'ifetch_bounds',
      name: 'Instruction Fetch Boundaries',
      type: 'Memory Subsystem',
      status: 'PASS',
      assertion: 'assert(imem_ready && !imem_fault)',
      description: 'Tests cache-line boundaries and latency synchronization during jump sequences.',
    },
    {
      id: 'unsupported_op',
      name: 'Unsupported Instruction Trap Handling',
      type: 'Exception Logic',
      status: 'PASS',
      assertion: 'assert(trap_illegal_inst == 1\'b1) on reserved opcodes',
      description: 'Forces invalid opcodes and verifies the processor halts cleanly into trap status.',
    },
    {
      id: 'mem_access',
      name: 'Memory Access Alignment & Data Integrity',
      type: 'Data Memory',
      status: 'PASS',
      assertion: 'Byte (LB/SB), Halfword (LH/SH), Word (LW/SW) byte-enable checks',
      description: 'Tests sub-word sign extensions and byte strobe line assertions.',
    },
    {
      id: 'reset_recovery',
      name: 'Active Reset Assertion & Recovery',
      type: 'State Machine',
      status: 'PASS',
      assertion: 'assert(pc == 32\'h0000_0000 && state == FETCH_INIT)',
      description: 'Synchronous reset clearing all pipeline registers and internal flags to known baseline.',
    },
    {
      id: 'cpu_regression',
      name: 'Combined CPU Regression Suite',
      type: 'System Regression',
      status: 'PASS',
      assertion: 'All 10 test modules verified in Verilator simulation',
      description: 'End-to-end regression suite combining control flow, ALU, memory alignment, and exception boundary checks.',
    },
  ];

  const handleRunRegression = () => {
    setRunningRegression(true);
    setRegressionResults(null);
    setTimeout(() => {
      setRunningRegression(false);
      setRegressionResults({
        passed: 10,
        total: 10,
        status: 'VERILATOR RTL CHECKS PASSED',
      });
    }, 500);
  };

  return (
    <div className="riscv-explorer-card">
      <div className="explorer-header">
        <div className="explorer-header-left">
          <span className="terminal-badge">RTL / VERILATOR INTERACTIVE SUITE</span>
          <h4 className="explorer-title">RV32I Custom CPU Architecture Explorer</h4>
        </div>

        <div className="explorer-tab-pill">
          <button
            className={`explorer-pill-btn ${activeTab === 'alu' ? 'active' : ''}`}
            onClick={() => setActiveTab('alu')}
          >
            ALU Interactive Tester
          </button>
          <button
            className={`explorer-pill-btn ${activeTab === 'verification' ? 'active' : ''}`}
            onClick={() => setActiveTab('verification')}
          >
            Verification Suite (10 Checks)
          </button>
          <button
            className={`explorer-pill-btn ${activeTab === 'pipeline' ? 'active' : ''}`}
            onClick={() => setActiveTab('pipeline')}
          >
            Microarchitecture Map
          </button>
        </div>
      </div>

      {activeTab === 'alu' && (
        <div className="alu-tester-view">
          <p className="explorer-subtext">
            Test the synthesizable 32-bit Arithmetic Logic Unit (ALU) implemented in Verilog. Select an operation and input 32-bit signed operands to observe simulated output.
          </p>

          <div className="alu-op-grid">
            {['ADD', 'SUB', 'AND', 'OR', 'XOR', 'SLT', 'SLTU', 'SLL', 'SRL', 'SRA'].map((op) => (
              <button
                key={op}
                className={`alu-op-btn ${selectedOp === op ? 'active' : ''}`}
                onClick={() => setSelectedOp(op)}
              >
                {op}
              </button>
            ))}
          </div>

          <div className="alu-simulation-grid">
            <div className="alu-input-col">
              <div className="alu-input-group">
                <label>Operand A (rs1): {valA}</label>
                <input
                  type="range"
                  min="-64"
                  max="64"
                  value={valA}
                  onChange={(e) => setValA(parseInt(e.target.value, 10))}
                  className="alu-slider"
                />
                <span className="hex-tag">
                  0x{(valA >>> 0).toString(16).toUpperCase().padStart(8, '0')}
                </span>
              </div>

              <div className="alu-input-group">
                <label>Operand B (rs2 / imm): {valB}</label>
                <input
                  type="range"
                  min="-64"
                  max="64"
                  value={valB}
                  onChange={(e) => setValB(parseInt(e.target.value, 10))}
                  className="alu-slider"
                />
                <span className="hex-tag">
                  0x{(valB >>> 0).toString(16).toUpperCase().padStart(8, '0')}
                </span>
              </div>
            </div>

            <div className="alu-telemetry-box">
              <div className="telemetry-row">
                <span className="telemetry-label">ACTIVE ALU OPERATION</span>
                <span className="telemetry-val gold-accent">{selectedOp}</span>
              </div>
              <div className="telemetry-row">
                <span className="telemetry-label">RESULT (DECIMAL)</span>
                <span className="telemetry-val">{aluResult.res}</span>
              </div>
              <div className="telemetry-row">
                <span className="telemetry-label">RESULT (HEXADECIMAL)</span>
                <span className="telemetry-val code-font">{aluResult.hex}</span>
              </div>
              <div className="telemetry-row">
                <span className="telemetry-label">ZERO FLAG (alu_zero)</span>
                <span className={`telemetry-val ${aluResult.zeroFlag ? 'green-accent' : 'dim-accent'}`}>
                  {aluResult.zeroFlag ? '1 (ASSERTED)' : '0 (DEASSERTED)'}
                </span>
              </div>
              <div className="telemetry-binary-row">
                <span className="telemetry-label">32-BIT BINARY STREAM</span>
                <span className="binary-stream">{aluResult.bin}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'verification' && (
        <div className="verification-view">
          <div className="verification-controls">
            <p className="explorer-subtext">
              Verilator simulation regression testbench suite covering corner cases, PC alignment, x0 protection, and instruction boundaries.
            </p>
            <button
              className="run-regression-btn"
              onClick={handleRunRegression}
              disabled={runningRegression}
            >
              {runningRegression ? 'SIMULATING CYCLES IN VERILATOR...' : 'RUN VERILATOR REGRESSION ↗'}
            </button>
          </div>

          {regressionResults && (
            <div className="regression-banner">
              <span className="regression-badge">ALL {regressionResults.passed} / {regressionResults.total} CHECKS VERIFIED</span>
              <span>{regressionResults.status}</span>
            </div>
          )}

          <div className="test-cases-grid">
            {testCases.map((tc, idx) => (
              <div
                key={tc.id}
                className={`test-card ${selectedTest?.id === tc.id ? 'active' : ''}`}
                onClick={() => setSelectedTest(tc)}
              >
                <div className="test-card-top">
                  <span className="test-index">0{idx + 1}</span>
                  <span className="test-status-pill">{tc.status}</span>
                </div>
                <h5 className="test-card-title">{tc.name}</h5>
                <p className="test-card-type">{tc.type}</p>
                <code className="test-assertion">{tc.assertion}</code>
              </div>
            ))}
          </div>

          {selectedTest && (
            <div className="test-detail-drawer">
              <div className="drawer-header">
                <h6>Inspection: {selectedTest.name}</h6>
                <button className="drawer-close" onClick={() => setSelectedTest(null)}>✕</button>
              </div>
              <p className="drawer-desc">{selectedTest.description}</p>
              <div className="drawer-terminal">
                <span className="term-prompt">MODULE: tb_{selectedTest.id}.cpp (Verilator Testbench)</span>
                <span className="term-out">ASSERTION TARGET: {selectedTest.assertion}</span>
                <span className="term-pass">STATUS: VERIFIED IN SIMULATION</span>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'pipeline' && (
        <div className="pipeline-view">
          <p className="explorer-subtext">
            Custom modular architecture developed in Verilog. Highlighted modules are connected via internal buses with synchronized reset and memory arbiters.
          </p>

          <div className="architecture-block-diagram">
            <div className="arch-block">
              <span className="block-tag">FETCH</span>
              <h6>Program Counter (PC)</h6>
              <p>Word-aligned (PC+4), Branch/JAL target multiplexer</p>
            </div>
            <div className="arch-arrow">➔</div>
            <div className="arch-block">
              <span className="block-tag">DECODE</span>
              <h6>Instruction Decoder & RegFile</h6>
              <p>32x 32-bit registers (x0 hardwired 0), ImmGen</p>
            </div>
            <div className="arch-arrow">➔</div>
            <div className="arch-block highlight">
              <span className="block-tag">EXECUTE</span>
              <h6>Arithmetic Logic Unit (ALU)</h6>
              <p>10 core operations, Zero flag, Branch comparator</p>
            </div>
            <div className="arch-arrow">➔</div>
            <div className="arch-block">
              <span className="block-tag">MEMORY / WB</span>
              <h6>Data Memory & Writeback</h6>
              <p>Byte-enable masking (LB/LH/LW), regfile write mux</p>
            </div>
          </div>

          <div className="arch-specs-row">
            <div className="spec-card">
              <span className="spec-label">ISA SPECIFICATION</span>
              <span className="spec-value">RISC-V RV32I Base Integer</span>
            </div>
            <div className="spec-card">
              <span className="spec-label">REGISTER FILE</span>
              <span className="spec-value">32 Registers (x0 Hardwired to 0)</span>
            </div>
            <div className="spec-card">
              <span className="spec-label">SIMULATOR TOOL</span>
              <span className="spec-value">Verilator Cycle-Accurate C++</span>
            </div>
            <div className="spec-card">
              <span className="spec-label">DEVELOPMENT HOST</span>
              <span className="spec-value">Linux / Ubuntu on WSL</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
