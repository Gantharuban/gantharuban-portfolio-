/**
 * Authentic portfolio data for Gantharuban S
 * Strictly adheres to verified information:
 * - No CGPA
 * - No academic years in event descriptions
 * - Accurate titles and roles for RYZEN DYNAMICS and Campus TV
 * - Accurate RISC-V and TERRAGUARD-X project details
 */

export const personalInfo = {
  name: 'Gantharuban S',
  shortName: 'GS',
  institution: 'Chennai Institute of Technology',
  degree: 'B.E. Electronics & Communication Engineering',
  tagline:
    'Electronics & Communication Engineering Student | Aspiring VLSI Engineer | Technical Explorer | Creative Media Enthusiast',
  welcomeRoleLine: 'Engineer. Creator. Innovator.',
  welcomeIntro:
    'A multidisciplinary mind exploring processor design, autonomous systems, artificial intelligence, visual storytelling, and creative technology.',
  supportingIntro:
    'A multidisciplinary mind exploring processor design, autonomous systems, artificial intelligence, visual storytelling, and creative technology.',
  personalityKeywords: ['EXPERIMENTAL', 'CREATIVE', 'SELF-DRIVEN'],
  email: 'gantharuban3@gmail.com',
  linkedin: 'https://linkedin.com/in/gantharuban-s-8b917332b',
  heroImage: '/images/hero-character.png',
};

export const impactStats = [
  {
    id: 'projects',
    value: 15,
    suffix: '+',
    label: 'PROJECTS ACROSS ENGINEERING & CREATIVE DOMAINS',
    detail: 'Spanning RISC-V RTL, ESP32 robotics, ML research, and visual brand production.',
  },
  {
    id: 'events',
    value: 100,
    suffix: '+',
    label: 'EVENTS ACROSS COORDINATION AND MEDIA',
    detail: 'Combined contributions across event coordination, Campus TV shoots, and institutional fests.',
  },
  {
    id: 'courses',
    value: 20,
    suffix: '+',
    label: 'MICROCHIP INTERNSHIP COURSES COMPLETED',
    detail: 'Approximately 35 Professional Development Hours across PIC, AVR, ARM Cortex-M & CAN FD.',
  },
  {
    id: 'identities',
    value: 2,
    suffix: '',
    label: 'DISTINCT CREATIVE AND TECHNICAL IDENTITIES',
    detail: 'Hardware architecture & silicon rigor unified with visual direction & storytelling.',
  },
];

export const technicalSkills = [
  {
    category: 'Electronics & Engineering',
    summary:
      'Strong theoretical and laboratory foundation in electronic hardware, analog/digital signals and circuit theory.',
    items: [
      {
        name: 'ECE Fundamentals',
        description: 'Electronic devices, circuit analysis, signals, and systems.',
      },
      {
        name: 'Digital Electronics',
        description: 'Logic gates, Boolean reduction, combinational circuits, and sequential timing.',
      },
      {
        name: 'Digital Logic Design',
        description: 'Synchronous state machines, register logic, and timing analysis.',
      },
    ],
  },
  {
    category: 'VLSI & Computer Architecture',
    summary:
      'Passionate focus on processor microarchitecture, datapath engineering, and RISC-V ISA implementations.',
    items: [
      {
        name: 'VLSI Engineering Fundamentals',
        description: 'CMOS fundamentals, digital logic synthesis principles, and propagation delays.',
      },
      {
        name: 'Processor Design',
        description: 'Datapath architecture, instruction decoding, control unit state machines, and ALU logic.',
      },
      {
        name: 'Computer Architecture',
        description: 'Instruction sets, memory hierarchy, register files, and bus interfaces.',
      },
      {
        name: 'RISC-V Architecture',
        description: 'RV32I base integer instruction set, immediate generation, and branch execution.',
      },
    ],
  },
  {
    category: 'Programming & Verification',
    summary:
      'Rigorous hardware description and low-level software verification using cycle-accurate tooling.',
    items: [
      {
        name: 'C / C++ Fundamentals',
        description: 'Low-level systems programming, memory management, and hardware interfacing.',
      },
      {
        name: 'Verilog / SystemVerilog',
        description: 'Synthesizable RTL module authoring, behavioral modeling, and testbenches.',
      },
      {
        name: 'RTL Design',
        description: 'Modular hardware design, synchronous clocking, and register transfers.',
      },
      {
        name: 'Simulation & Verification',
        description: 'Cycle-accurate simulation using Verilator and automated regression testing.',
      },
    ],
  },
  {
    category: 'Embedded Systems & Robotics',
    summary:
      'Hands-on development of sensor-driven embedded microcontrollers and robotic mobility platforms.',
    items: [
      {
        name: 'ESP32 & Microcontrollers',
        description: 'Dual-core MCU programming, GPIOs, hardware timers, and FreeRTOS tasks.',
      },
      {
        name: 'Embedded Systems',
        description: 'Firmware design, interrupt routines, peripheral drivers, and low-latency control.',
      },
      {
        name: 'Internet of Things (IoT)',
        description: 'Connected telemetry nodes, remote monitoring, and sensor integration.',
      },
      {
        name: 'Robotics & Motor Control',
        description: 'H-bridge driver interfacing, DC geared motors, and tracked chassis dynamics.',
      },
      {
        name: 'Sensors & Interfacing',
        description: 'Ultrasonic rangefinders, IMU sensors, tilt detection, and I2C/SPI/UART buses.',
      },
      {
        name: 'Wireless Communication',
        description: 'Wi-Fi, Bluetooth/BLE, and serial telemetry protocols for mobile robotics.',
      },
    ],
  },
  {
    category: 'AI & Emerging Technologies',
    summary:
      'Exploring algorithmic intelligence, computer vision, and autonomous decision systems.',
    items: [
      {
        name: 'Artificial Intelligence Fundamentals',
        description: 'Neural network representations, MLP architectures, and data pipelines.',
      },
      {
        name: 'Computer Vision Concepts',
        description: 'Feature extraction, image classification with CNNs, and OpenCV processing.',
      },
      {
        name: 'Autonomous Systems',
        description: 'Obstacle avoidance heuristics, telemetry interpretation, and fail-safe logic.',
      },
    ],
  },
];

export const technicalProjects = [
  {
    id: 'riscv-cpu',
    number: '01',
    title: 'Custom 32-bit RISC-V Processor Design & Verification',
    category: 'Computer Architecture / Digital Design / Processor Engineering',
    status: 'RTL Design & Simulation Verified',
    overview:
      'A custom 32-bit RISC-V (RV32I) processor implementation engineered using synthesizable Verilog RTL and verified with cycle-accurate simulation in Verilator. Built to explore microarchitecture, instruction decoding, and boundary condition testing in a Linux/WSL environment.',
    problem:
      'Understanding real-world CPU architecture requires moving beyond textbook theory into actual hardware implementation—handling instruction boundary conditions, register x0 immutability, branching edge cases, and systematic verification suite design.',
    proposedSolution:
      'Architected a clean modular RV32I Verilog RTL datapath paired with an automated C++ Verilator testbench that compiles the RTL into cycle-accurate simulation binaries for exhaustive boundary verification.',
    systemArchitecture:
      'Modular Fetch-Decode-Execute-Memory-Writeback architecture linking a synchronous Program Counter, Instruction Memory, Main/ALU Decoders, 32-word Register File (hardwired x0 = 0), Immediate Generator (I/S/B/U/J formats), 10-op ALU, and Byte-Addressable Data Memory.',
    myContribution:
      'Authored the Verilog RTL modules for control decoding, ALU logic, immediate sign-extension, register file zero-protection, and built the 10-module Verilator verification suite executing regression checks.',
    methodology:
      '1. Defined RV32I instruction encoding tables and control signal truth tables. 2. Implemented individual Verilog RTL modules and interconnected datapath buses. 3. Compiled RTL via Verilator under Linux/WSL. 4. Executed standalone unit checks and combined CPU regression sweeps.',
    workingPrinciple:
      'On each clock cycle, the PC addresses Instruction Memory; the fetched 32-bit instruction is decoded into register addresses and control signals; operands pass through the ALU or memory address adder; and conditional branch/jump logic resolves the next PC target.',
    verifiedResults: [
      'Passed all 10 RTL verification test scenarios inside Verilator simulation without warnings.',
      'Validated JAL/JALR jump targets, aligned memory reads/writes, illegal opcode traps, and x0 zero protection.',
      'Verified 10 core ALU operations across signed and unsigned 32-bit edge cases.',
    ],
    diagramType: 'riscv',
    hasInteractiveLab: true,
    techStack: ['Verilog HDL', 'RISC-V (RV32I)', 'Verilator', 'Linux / WSL', 'C++ Testbench'],
    implementationAreas: [
      'Control Unit (Main Decoder & ALU Decoder)',
      'Arithmetic Logic Unit (ALU)',
      '32-Word Register File (Hardwired x0 Zero Protection)',
      'Program Counter (PC) & Branch Logic',
      'Instruction Fetch & Instruction Memory',
      'Data Memory & Memory Access Validation',
      'Immediate Generation (I, S, B, U, J types)',
      'Jump & Jump Register (JAL / JALR) Logic',
      'Reset Logic & Pipeline State Synchronization',
      'CPU Verification Suite & Regression Tests',
    ],
    aluOperations: [
      { op: 'ADD', desc: 'Signed/unsigned addition' },
      { op: 'SUB', desc: 'Two\'s complement subtraction' },
      { op: 'AND', desc: 'Bitwise logical AND' },
      { op: 'OR', desc: 'Bitwise logical OR' },
      { op: 'XOR', desc: 'Bitwise logical XOR' },
      { op: 'SLT', desc: 'Set on less than (signed)' },
      { op: 'SLTU', desc: 'Set on less than (unsigned)' },
      { op: 'SLL', desc: 'Shift left logical' },
      { op: 'SRL', desc: 'Shift right logical' },
      { op: 'SRA', desc: 'Shift right arithmetic' },
    ],
    verificationDetails: [
      'Jump and JAL boundary execution tests',
      'JALR register-offset target verification',
      'Register x0 invariant zero protection',
      'Signed and unsigned conditional branch verification',
      'Program counter (PC) rollover & boundary conditions',
      'Instruction fetch boundaries & misalignment handling',
      'Unsupported / illegal instruction trap validation',
      'Memory access alignment & data integrity checks',
      'Active reset assertion and recovery validation',
      'Combined CPU regression suite execution',
    ],
    honestNote:
      'Developed as an academic and exploratory engineering implementation focusing on processor design and verification principles. Not commercial-grade fabricated silicon.',
  },
  {
    id: 'terraguard-x',
    number: '02',
    title: 'TERRAGUARD-X',
    category: 'Embedded Systems / Robotics / Autonomous Surveillance',
    status: 'Active Prototype & Development Initiative',
    overview:
      'A compact, non-weaponised tracked robotics platform exploring autonomous agricultural surveillance, wildlife monitoring heuristics, wireless teleoperation, tilt safety, and obstacle avoidance—engineered around an accessible ₹3,000–₹4,000 hardware budget.',
    problem:
      'Prohibitive robotics hardware costs prevent students and small-scale agricultural R&D teams from experimenting with rugged tracked mobility, motor fail-safes, obstacle monitoring, and virtual-to-physical simulation workflows.',
    proposedSolution:
      'Designed an ESP32-controlled tracked rover architecture validated step-by-step across Wokwi circuit emulation and Webots physics dynamics before physical chassis integration.',
    systemArchitecture:
      'ESP32 microcontroller orchestrating dual H-bridge geared motor channels, differential track steering, ultrasonic obstacle rangefinding, IMU tilt rollover thresholding, and serial wireless telemetry commands (F/B/L/R/S/E/X).',
    myContribution:
      'Defined the differential track kinematics, designed the 7-command wireless control protocol, built virtual circuit tests in Wokwi, explored terrain dynamics in Webots, and documented hardware BOM optimization.',
    methodology:
      '1. Virtual Firmware & Protocol Testing in Wokwi. 2. Rigid-body track traction and center-of-gravity exploration in Webots. 3. Incremental physical chassis assembly, H-bridge wiring, and safety threshold validation.',
    workingPrinciple:
      'Operator telemetry or autonomous obstacle logic drives complementary PWM signals to left and right track actuators. If the IMU detects unsafe pitch/roll angles or an emergency brake command (E) is issued, motor drivers immediately assert fail-safe braking.',
    verifiedResults: [
      'Validated 7-command wireless state machine (F/B/L/R/S/E/X) inside Wokwi firmware simulation.',
      'Modeled tracked platform friction and obstacle collision responses inside Webots physics simulation.',
      'Ongoing physical integration and field validation—presented honestly as an active prototype.',
    ],
    diagramType: 'terraguard',
    hasInteractiveLab: true,
    budgetTarget: '₹3,000 – ₹4,000',
    techStack: [
      'ESP32 MCU',
      'Wokwi Simulation',
      'Webots Dynamics',
      'Embedded C++',
      'Dual Geared Motors',
      'Tracked Chassis',
    ],
    architecture: [
      'ESP32 microcontroller running real-time control routines',
      'Wireless telemetry link for remote operator interaction',
      'Dual high-torque geared motors with differential tracked steering',
      'Front-facing ultrasonic obstacle detection sensor',
      'IMU-based tilt monitoring for rollover safety prevention',
      'Dual-mode operation: Manual remote control and Autonomous roam',
      'Instantaneous emergency stop command with motor braking',
    ],
    developmentApproach: [
      {
        stage: '01 / Wokwi',
        desc: 'Firmware logic, serial telemetry protocol, and motor PWM validation in virtual environment.',
      },
      {
        stage: '02 / Webots',
        desc: 'Physics modeling of tracked friction, center of gravity, and collision mechanics.',
      },
      {
        stage: '03 / Physical Hardware',
        desc: 'Custom tracked chassis fabrication, H-bridge wiring, battery power regulation, and field testing.',
      },
    ],
    commands: [
      { key: 'F', name: 'Forward', action: 'Drives both tracks forward in sync' },
      { key: 'B', name: 'Backward', action: 'Reverses both tracks simultaneously' },
      { key: 'L', name: 'Left', action: 'Counter-rotates left track for pivot turn' },
      { key: 'R', name: 'Right', action: 'Counter-rotates right track for pivot turn' },
      { key: 'S', name: 'Stop', action: 'Normal coasting motor halt' },
      { key: 'E', name: 'Emergency Stop', action: 'Immediate high-priority motor braking' },
      { key: 'X', name: 'Autonomous Mode', action: 'Sensor-driven obstacle avoidance routing' },
    ],
    honestNote:
      'Presented authentically as an evolving educational prototype and hands-on robotics development initiative.',
  },
  {
    id: 'audio-captioning',
    number: '03',
    title: 'Enhanced Automatic Audio Captioning System',
    category: 'Deep Learning / Audio Intelligence',
    status: 'Research Co-Author (Published at IEEE ICSES 2026)',
    overview:
      'Investigated audio captioning architectures using Multi-Layer Perceptrons (MLP) and Graph Attention Networks (GAT) for acoustic feature representation and descriptive caption generation. Published at IEEE ICSES 2026.',
    problem:
      'Standard audio processing models often struggle to capture structural relationships between overlapping acoustic events when generating coherent natural language captions.',
    proposedSolution:
      'Explored combining Multi-Layer Perceptron (MLP) projection layers with Graph Attention Networks (GAT) to model relational weights across temporal acoustic segments before sequence decoding.',
    systemArchitecture:
      'Audio DSP Feature Extraction -> Spectral Frame Embeddings -> MLP Feature Transformation -> Graph Attention Network (GAT) Relational Weighting -> Textual Caption Decoder.',
    myContribution:
      'Co-authored the academic research manuscript, contributed to exploring neural representation experiments, and collaborated on documenting architectural findings for IEEE ICSES 2026 submission.',
    methodology:
      'Acoustic spectral preprocessing, comparative representation experiments with MLP and GAT layers, qualitative caption evaluation, and peer-reviewed academic publication.',
    workingPrinciple:
      'Audio recordings are converted into spectral feature sequences; graph nodes represent localized acoustic events; GAT self-attention weights inter-event dependencies to preserve context during caption generation.',
    verifiedResults: [
      'Research paper co-authored and accepted/published at IEEE ICSES 2026.',
      'Demonstrated structured acoustic relationship modeling using GAT + MLP pipelines.',
    ],
    diagramType: 'audio-gat',
    hasInteractiveLab: false,
    techStack: ['Python', 'MLP', 'Graph Attention Networks (GAT)', 'PyTorch', 'Audio DSP'],
    honestNote: 'Co-authored academic paper published at IEEE ICSES 2026.',
  },
  {
    id: 'semiconductor-ml',
    number: '04',
    title: 'Semiconductor Device Performance Prediction',
    category: 'Machine Learning / Materials Modeling',
    status: 'Predictive Modeling Project',
    overview:
      'Explored regression-based machine learning approaches (including Random Forest and XGBoost) to model and predict electrical characteristics and performance metrics of semiconductor devices.',
    problem:
      'Evaluating device parameter sensitivities across semiconductor characteristics can be time-intensive using repeated physics-only sweeps during early exploratory analysis.',
    proposedSolution:
      'Evaluated tree-based ensemble regression models (Random Forest and XGBoost) trained on device physical and geometric input parameters to approximate target performance behaviors.',
    systemArchitecture:
      'Device Parameter Dataset -> Exploratory Cleaning & Scaling (Pandas/Scikit-learn) -> Parallel Ensemble Training (Random Forest & XGBoost) -> Comparative Regression Error Evaluation.',
    myContribution:
      'Built the Python data preprocessing workflow, trained Random Forest and XGBoost baseline models, and analyzed how physical semiconductor features correlate with predicted device metrics.',
    methodology:
      'Dataset preparation, train/test partitioning, hyperparameter comparison between bagging (Random Forest) and gradient boosting (XGBoost), and feature-importance inspection.',
    workingPrinciple:
      'Decision tree ensembles learn non-linear mappings between input semiconductor parameters and target electrical metrics by partitioning feature space and aggregating leaf predictions.',
    verifiedResults: [
      'Completed exploratory comparative regression pipeline contrasting Random Forest and XGBoost behavior.',
      'Connected ECE semiconductor theory with practical Python ML modeling.',
    ],
    diagramType: 'semi-ml',
    hasInteractiveLab: false,
    techStack: ['Python', 'Scikit-learn', 'XGBoost', 'Random Forest', 'Pandas'],
    honestNote: 'Exploratory data science project connecting machine learning to electronic device physics.',
  },
  {
    id: 'deepfake-detection',
    number: '05',
    title: 'Deepfake Image Detection',
    category: 'Computer Vision / AI Security',
    status: 'Working Prototype',
    overview:
      'Developed a deep learning image classification system using MobileNetV2 transfer learning to detect facial image manipulations and synthetic deepfakes, deployed with an interactive Gradio web interface.',
    problem:
      'Synthetic facial manipulations increasingly challenge visual verification, creating a need for lightweight, accessible image screening prototypes.',
    proposedSolution:
      'Applied transfer learning atop lightweight MobileNetV2 convolutional backbones combined with a clean Gradio web UI so users can upload and evaluate test images interactively.',
    systemArchitecture:
      'Input Image Preprocessing (OpenCV) -> MobileNetV2 Feature Extractor -> Custom Classification Head (TensorFlow/Keras) -> Real-Time Confidence Output via Gradio UI.',
    myContribution:
      'Implemented the MobileNetV2 transfer-learning notebook/training pipeline, handled OpenCV image normalization, and wired the inference function to a Gradio web frontend.',
    methodology:
      'Dataset preparation, MobileNetV2 backbone fine-tuning, binary classification training in TensorFlow/Keras, and interactive browser UI deployment with Gradio.',
    workingPrinciple:
      'Depthwise separable convolutions extract high-frequency spatial texture anomalies across facial regions, passing feature vectors through a classification head to score authentic vs. manipulated samples.',
    verifiedResults: [
      'Working end-to-end interactive classification prototype accessible via Gradio interface.',
      'Demonstrates lightweight edge-friendly CNN inference architecture.',
    ],
    diagramType: 'deepfake',
    hasInteractiveLab: false,
    techStack: ['TensorFlow', 'Keras', 'MobileNetV2', 'Gradio', 'OpenCV'],
    honestNote: 'Computer vision project exploring synthetic media classification.',
  },
  {
    id: 'obstacle-detection',
    number: '06',
    title: 'Ultrasonic Obstacle Detection Module',
    category: 'Embedded Systems / Hardware Prototyping',
    status: 'Hardware Implementation',
    overview:
      'Constructed a real-time obstacle detection and proximity alert module using an HC-SR04 ultrasonic transducer and microcontroller with low-level Embedded C pulse-timing routines.',
    problem:
      'Reliable short-range physical obstacle awareness requires deterministic microsecond pulse-width timing and hardware threshold calibration without relying on heavy compute.',
    proposedSolution:
      'Interfaced an HC-SR04 ultrasonic sensor module with an Arduino/ATmega328P controller using precision echo-duration measurement to trigger hardware proximity indicators.',
    systemArchitecture:
      'ATmega328P / Arduino Trigger GPIO -> HC-SR04 Ultrasonic Transmitter Burst -> Echo Reflection Capture -> Time-of-Flight Distance Calculation -> Threshold Alert Actuation.',
    myContribution:
      'Wired the physical transducer breadboard circuit, authored the Embedded C trigger/echo timing logic, and calibrated distance thresholds under physical room conditions.',
    methodology:
      'Hardware circuit assembly, 10µs trigger pulse generation, echo duration timing, speed-of-sound conversion, and physical distance test calibration.',
    workingPrinciple:
      'A 10-microsecond pulse triggers an 8-cycle 40 kHz acoustic burst; the controller times the return echo pulse width and converts elapsed microseconds into centimeter proximity measurements.',
    verifiedResults: [
      'Verified real-time physical obstacle proximity detection on Arduino hardware.',
      'Served as a practical building block toward autonomous sensing concepts used in TERRAGUARD-X.',
    ],
    diagramType: 'ultrasonic',
    hasInteractiveLab: false,
    techStack: ['Arduino / ATmega328P', 'Embedded C', 'HC-SR04 Transducer'],
    honestNote: 'Fundamental hardware prototype for sensor timing and physical actuation.',
  },
];

export const professionalExperience = [
  {
    organization: 'RYZEN DYNAMICS',
    position: 'Digital Media & Brand Development Associate',
    category: 'Physical AI & Autonomous Systems Startup',
    period: 'OCTOBER 2025 – PRESENT',
    location: 'Tamil Nadu, India',
    overview:
      'Contribute to creative brand strategy, digital communication, and visual identity for an emerging Physical AI and autonomous robotics startup.',
    myResponsibilities: [
      'Planning and scheduling engaging social media content across official brand channels',
      'Designing promotional posters, announcements, and key institutional communiqués',
      'Writing captions, technical explainers, and promotional copy aligned with brand voice',
      'Developing brand identity concepts and cohesive visual communication systems',
      'Creating visual concepts for external presentations and ecosystem touchpoints',
      'Conceived and designed the original RYZEN mascot from imagination, leveraging AI-assisted creative tools',
    ],
    startupProfile: {
      established: 'October 2025 in Tamil Nadu',
      domain:
        'Physical AI, Autonomous Systems, Agricultural Technology, Robotics, and R&D.',
      flagshipDirection:
        'Developing an autonomous agricultural surveillance rover engineered to detect, monitor, and deter animal threats in farmlands using AI, Computer Vision, thermal/night vision, and autonomous mobility.',
      milestones: [
        {
          title: '₹3 Lakh EDII-TN Innovation Voucher',
          detail:
            'Awarded by the Entrepreneurship Development and Innovation Institute - Tamil Nadu (EDII-TN).',
        },
        {
          title: 'Pre-Incubation at CITIL',
          detail:
            'Selected for pre-incubation support at Chennai Institute of Technology Innovation and Incubation Lab.',
        },
        {
          title: 'Collaboration with CITBIF',
          detail:
            'Engaged in strategic partnership with CIT Business Incubation Forum for startup acceleration.',
        },
        {
          title: 'Recognition by Deputy CM of Maharashtra',
          detail:
            'Commended by the Hon. Deputy Chief Minister of Maharashtra for agricultural robotics innovation.',
        },
        {
          title: 'Pune International Agri Hackathon 2025',
          detail:
            'Selected to showcase agricultural AI surveillance capabilities at the premier hackathon.',
        },
        {
          title: 'Two Letters of Intent (LOIs)',
          detail:
            'Secured two commercial Letters of Intent within the company\'s first year of operation.',
        },
      ],
    },
  },
  {
    organization: 'Microchip Technology',
    position: 'Virtual Intern – Embedded Systems',
    category: 'Semiconductor & Embedded Learning',
    period: 'MAY – JUNE 2026',
    location: 'Remote',
    overview:
      'Completed comprehensive technical coursework through Microchip University, developing in-depth understanding of microcontroller architectures, embedded C, and automotive communication standards.',
    myResponsibilities: [
      'Completed 20+ specialized Microchip University courses across microcontroller families',
      'Studied PIC, AVR, and ARM Cortex-M microarchitectures and hardware registers',
      'Implemented Embedded C firmware exercises and debugged in MPLAB X IDE',
      'Covered industrial communication protocols including BLE, CAN, and CAN FD',
      'Earned approximately 35 Professional Development Hours (PDH)',
    ],
  },
  {
    organization: 'DVPL Infocom Network',
    position: 'Networking Intern',
    category: 'Telecommunications & Infrastructure',
    period: '2024',
    location: 'Tamil Nadu, India',
    overview:
      'Gained practical infrastructure exposure to enterprise networking, fiber-optic distribution systems, and hardware routing devices.',
    myResponsibilities: [
      'Studied enterprise LAN, WAN, and FTTH (Fiber-to-the-Home) deployment architecture',
      'Observed configuration and troubleshooting of commercial routers and managed switches',
      'Inspected fiber-optic cable splicing, optical power measuring, and distribution nodes',
      'Reinforced core TCP/IP networking concepts, routing protocols, and DNS configuration',
    ],
  },
];

export const creativeCapabilities = [
  {
    discipline: 'Cinematography',
    description:
      'Translating emotion and momentum into visual frames through deliberate composition, lighting, and camera movement.',
    skills: [
      { name: 'Visual Storytelling', desc: 'Crafting narrative progression and pacing through imagery' },
      { name: 'Camera Operation', desc: 'Operating cinema and mirrorless camera systems in dynamic environments' },
      { name: 'Shot Composition', desc: 'Applying symmetry, leading lines, negative space, and depth layering' },
      { name: 'Framing & Aspect Ratios', desc: 'Widescreen and editorial composition balancing visual proportions and depth' },
      { name: 'Event Coverage', desc: 'Capturing live event atmosphere, technical showcases, and cultural moments' },
      { name: 'Visual Direction', desc: 'Guiding lighting tone, scene mood, and aesthetic uniformity' },
    ],
  },
  {
    discipline: 'Video Editing',
    description:
      'Pacing, rhythm, and seamless post-production assembly that enhances the impact of visual narratives.',
    skills: [
      { name: 'CapCut Post-Production', desc: 'Efficient cutting, audio-beat synchronization, and stylized transitions' },
      { name: 'Video Editing Principles', desc: 'Match cuts, J/L cuts, narrative sequencing, and color accents' },
      { name: 'Short-Form Video', desc: 'High-impact social formats with immediate narrative hooks' },
      { name: 'Visual Storytelling in Post', desc: 'Structuring multi-camera footage into engaging reels' },
    ],
  },
  {
    discipline: 'Graphic Design',
    description:
      'Designing compelling typography, posters, and announcements that command attention and communicate clarity.',
    skills: [
      { name: 'Canva Design Suite', desc: 'Rapid layout prototyping, brand consistency, and social collateral' },
      { name: 'Adobe Photoshop', desc: 'Image compositing, texture layering, retouches, and visual assets' },
      { name: 'Promotional Posters', desc: 'High-visibility event announcements and keynote posters' },
      { name: 'Announcement Design', desc: 'Informative social cards balancing hierarchy and brand styling' },
      { name: 'Visual Communication', desc: 'Distilling complex event details into accessible visual graphics' },
    ],
  },
  {
    discipline: 'Digital Content & Brand Communication',
    description:
      'Fusing creative curiosity with strategic storytelling to shape brand awareness and audience engagement.',
    skills: [
      { name: 'Content Planning', desc: 'Developing thematic editorial calendars and release strategies' },
      { name: 'Caption & Copy Writing', desc: 'Writing authentic, resonant copy tailored for student and professional reach' },
      { name: 'Promotional Content', desc: 'Multi-channel promotional campaigns across digital touchpoints' },
      { name: 'Brand Visual Concepts', desc: 'Original concept art, color schemes, and brand character creation' },
    ],
  },
];

export const campusTvExperience = {
  role: 'Campus TV Event Coordinator',
  organization: 'Campus TV',
  period: '2024 – PRESENT',
  aboutClub:
    'Campus TV is a college media and creative organisation dedicated to showcasing campus life, documenting technical and cultural events, and helping the community experience activities happening across Chennai Institute of Technology.',
  involvement: [
    'Event coordination and logistics for media coverage of campus symposiums and festivals',
    'Media-related activities during live campus video shoots and production workflows',
    'Interviewing students, guest speakers, participants, and event organizers',
    'Supporting comprehensive documentation of campus life and student milestones',
  ],
  mediaNotice:
    'Note: In strict compliance with institutional guidelines, internal Campus TV footage recorded on college devices is not published without formal administrative clearance. Neutral compositions and editorial insights are featured here.',
};

export const eventLeadership = [
  {
    title: 'Televerse 2025',
    year: '2025',
    role: 'Events Head',
    category: 'Technical Symposium',
    contribution:
      'Held primary responsibility as Events Head for the event, overseeing student coordination, schedule alignment, and execution across domains.',
  },
  {
    title: 'Vidyutrenz 2025',
    year: '2025',
    role: 'Domain Lead',
    category: 'Technical Fest',
    contribution:
      'Led the assigned domain responsibilities while working closely under senior organizers for the department\'s annual symposium.',
  },
  {
    title: 'Takshashila 2025',
    year: '2025',
    role: 'Events Domain Team Member',
    category: 'Cultural Festival',
    contribution:
      'Contributed actively with the events team under senior organizers for the college\'s grand annual cultural festival.',
  },
  {
    title: 'Televerse 2024',
    year: '2024',
    role: 'Promotions Domain Team Member',
    category: 'Technical Symposium',
    contribution:
      'Worked as a collaborative team member under senior organizers in the promotions domain of the club\'s flagship event.',
  },
  {
    title: 'HRS Cricket Fest 2025',
    year: '2025',
    role: 'Scoreboard In-charge',
    category: 'Sports Event',
    contribution:
      'Managed scoreboard operations and real-time match scoring records throughout the tournament.',
  },
  {
    title: 'Campus TV',
    year: '2024 – PRESENT',
    role: 'Campus TV Event Coordinator',
    category: 'Media & Campus Life',
    contribution:
      'Coordinated live event coverage, media operations, student interviews, and campus milestone documentation.',
  },
];

export const toolsAndWorkflow = [
  {
    category: 'Creative & Media Tools',
    icon: 'creative',
    description: 'Design and post-production suites used for visual communication and storytelling.',
    tools: [
      { name: 'Canva', role: 'Poster design, rapid social layouts, visual hierarchy' },
      { name: 'Adobe Photoshop', role: 'Compositing, image retouching, character concepts' },
      { name: 'CapCut', role: 'Video editing, pacing, dynamic cutting, audio sync' },
    ],
  },
  {
    category: 'Simulation & Architecture',
    icon: 'simulation',
    description: 'Cycle-accurate simulation engines and robotic kinematic environments.',
    tools: [
      { name: 'Verilator', role: 'Cycle-accurate C++ simulation of synthesizable Verilog RTL' },
      { name: 'Wokwi', role: 'Online ESP32 circuit simulation, GPIO testing, firmware validation' },
      { name: 'Webots', role: 'Physics simulation for tracked mobile robot kinematics' },
    ],
  },
  {
    category: 'Engineering & Systems',
    icon: 'engineering',
    description: 'Operating environments and microcontroller toolchains for firmware execution.',
    tools: [
      { name: 'Linux / WSL', role: 'Command-line development environment, shell automation' },
      { name: 'Embedded C / C++', role: 'Low-level microcontroller firmware and peripheral drivers' },
      { name: 'MPLAB X IDE', role: 'Microchip MCU development, compiler toolchains, debugging' },
    ],
  },
];

export const achievements = {
  startupAchievements: [
    {
      number: '01',
      title: '₹3 Lakh EDII-TN Innovation Voucher',
      association: 'RYZEN DYNAMICS',
      detail:
        'Awarded competitive innovation voucher funding from the Entrepreneurship Development and Innovation Institute - Tamil Nadu for physical AI R&D.',
    },
    {
      number: '02',
      title: 'Pre-Incubation at CITIL',
      association: 'RYZEN DYNAMICS',
      detail:
        'Selected for pre-incubation backing at Chennai Institute of Technology Innovation and Incubation Lab.',
    },
    {
      number: '03',
      title: 'Collaboration with CITBIF',
      association: 'RYZEN DYNAMICS',
      detail:
        'Established formal incubation partnership with CIT Business Incubation Forum for product growth.',
    },
    {
      number: '04',
      title: 'Recognition by Deputy CM of Maharashtra',
      association: 'RYZEN DYNAMICS',
      detail:
        'Commended by the Hon. Deputy Chief Minister of Maharashtra for agricultural robotics and surveillance technology.',
    },
    {
      number: '05',
      title: 'Pune International Agri Hackathon 2025',
      association: 'RYZEN DYNAMICS',
      detail:
        'Selected participant showcasing autonomous surveillance rover solutions in agricultural robotics.',
    },
    {
      number: '06',
      title: 'Two Letters of Intent (LOIs)',
      association: 'RYZEN DYNAMICS',
      detail:
        'Secured two official commercial Letters of Intent during the company\'s foundational first year.',
    },
  ],
  academicAchievements: [
    {
      number: '01',
      title: 'IEEE ICSES 2026 Publication Co-Author',
      association: 'Academic Research',
      detail:
        'Co-authored research paper on "Enhanced Automatic Audio Captioning System" using MLP and GAT neural representations.',
    },
    {
      number: '02',
      title: 'NXP CUP India 2026 Regional Finalist',
      association: 'Autonomous Racing Competition',
      detail:
        'Earned Regional Finalist placement in autonomous model car racing as part of a four-member engineering team.',
    },
    {
      number: '03',
      title: 'Microchip University Certifications',
      association: 'Embedded Systems',
      detail:
        'Completed 20+ specialized technical courses amounting to ~35 Professional Development Hours in PIC, AVR, ARM Cortex-M, and CAN FD.',
    },
  ],
};
