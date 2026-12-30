import type { StateDiagramData } from "@/components/StateDiagram";

export type Metric = { label: string; value: string };

export type Project = {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  category?: "engineering" | "software";
  detail?: ProjectDetail;
};

export type ProjectDetail = {
  overview: string;
  contribution?: string;
  highlights: string[];
  challenge: string;
  outcome: string;
  metrics?: Metric[];
  diagram?: StateDiagramData;
  softwareArchitecture?: { src: string; alt: string; description: string };
  youtubeVideos?: { id: string; title: string }[];
  youtubePlaylist?: string;
  video?: { src: string; caption?: string };
  images?: { src: string; alt: string; caption?: string }[];
};

export const projects: Project[] = [
  {
    id: "robocup",
    title: "RoboCup Autonomous Robot",
    subtitle: "1st place · UC RoboCup Competition · Team project",
    description: "Teensy 4.0 firmware for an autonomous collection robot: navigate obstacles, identify metal objects, sort them, and return to base using sensor feedback and layered state machines.",
    tags: [
      "C++",
      "Teensy 4.0",
      "PID Control",
      "State Machines",
      "Sensor Integration"
    ],
    detail: {
      overview: "Clanker is a tracked autonomous robot built for the UC RoboCup Competition. A Teensy 4.0 coordinates navigation, object collection, sorting, and return-to-base behaviour. Distance sensors locate obstacles and candidate objects; an inductive sensor classifies metal, and a colour sensor identifies the bases.",
      contribution: "I added moving-average filters for the BNO055 IMU and implemented stuck detection on the Teensy 4.0. The detector compares successive filtered gravity readings and flags the robot if they stay within a small tolerance for several checks. For debugging, I added Bluetooth telemetry to inspect those readings and commands to adjust the tolerances and the number of quiet checks while the robot was running.",
      highlights: [
        "Separated high-level goals, detection states, and drive commands into layered state machines.",
        "Used BNO055 IMU heading feedback and PID correction for navigation.",
        "Combined time-of-flight, ultrasonic, inductive, and colour sensing for distinct tasks.",
        "Coordinated motor outputs, servo sorting arms, and a deposit gate with non-blocking scheduled tasks.",
        "Added IMU-based stuck detection, escape behaviour, and Bluetooth parameter tuning."
      ],
      challenge: "Navigation, sensing, and sorting needed to run together without long blocking operations. Breaking the behaviour into scheduled modules made it possible to handle obstacles and collection sequences while keeping control updates responsive.",
      outcome: "The team placed first at the UC RoboCup Competition. The firmware coordinates autonomous navigation, metal classification, sorting, and homing on one microcontroller. The repository documents the module structure, task intervals, hardware interfaces, and runtime tuning commands.",
      metrics: [
        {
          label: "MCU",
          value: "Teensy 4.0"
        },
        {
          label: "Control",
          value: "IMU + PID"
        },
        {
          label: "Language",
          value: "C++"
        },
        {
          label: "Result",
          value: "1st place"
        }
      ],
      youtubeVideos: [
        { id: "DAooKi4iVBo", title: "RoboCup – Round 20" },
        { id: "fLRJatmzkzk", title: "RoboCup – Round 40" },
        { id: "SVP1X-fpwyk", title: "RoboCup – Round 61" },
        { id: "eTkOs81MGOg", title: "RoboCup – Round 72" },
        { id: "M7_ww2779VY", title: "RoboCup – Round 77" },
        { id: "xzZgLHM4QYU", title: "RoboCup – Round 80" },
        { id: "pivgFha7fCQ", title: "RoboCup – Round 81" }
      ],
      youtubePlaylist: "https://www.youtube.com/playlist?list=PLJ0cnqiOyKyM",
      softwareArchitecture: {
        src: "/projects/robocup/fsm-diagram.webp",
        alt: "Navigation state-machine diagram showing sensor input feeding the detection state, which informs drive and goal state decisions",
        description: "The detection controller classifies sensor readings. The drive controller uses that state to choose how the robot moves, such as reversing after a collision. The goal controller uses detection, weight count, and return-to-base timing to choose an objective. The movement controller uses IMU feedback and PID correction when steering."
      },
      images: [
        {
          src: "/projects/robocup/robot.webp",
          alt: "Tracked autonomous robot with stacked acrylic electronics decks, a battery on top, a sensor housing at the front and a sorting mechanism underneath",
          caption: "Clanker, the team's RoboCup robot, on the lab bench"
        }
      ]
    },
    github: "https://github.com/geosaurus98/RoboCup",
    featured: true
  },
  {
    id: "trimble-surveying",
    title: "Horus — Embedded Linux Surveying Accessory",
    subtitle: "2026 final-year project · Industry sponsor: Trimble",
    description: "A C userspace daemon for a surveying accessory on an i.MX 8M Plus platform, coordinating sensing, wireless communication, and camera streaming. The project combined firmware architecture with hardware integration and bench debugging.",
    tags: [
      "C",
      "Embedded Linux",
      "Yocto",
      "UART",
      "SPI",
      "Bluetooth",
      "GStreamer"
    ],
    detail: {
      overview: "Horus is a University of Canterbury team capstone supported by Trimble. The accessory brings together a laser rangefinder, IMU, camera, and a tablet connection on a custom carrier board with a Variscite DART-MX8M-PLUS system-on-module. The production platform runs Yocto Scarthgap Linux; Debian Bookworm was used during development.",
      highlights: [
        "Rebuilt an existing Python implementation as a modular C userspace daemon managed by systemd.",
        "Used Linux interfaces including termios for UART, spidev for SPI, and libgpiod for GPIO.",
        "Developed rangefinder communication, IMU orientation handling, Bluetooth JSON streaming, and a WebSocket tablet link.",
        "Integrated GStreamer camera-streaming support and board-specific configuration.",
        "Used regression tests and bench measurements to investigate communication and integration faults."
      ],
      challenge: "Integration depended on both firmware and a custom PCB. Power-rail faults prevented the camera, laser, and IMU from operating together on the final board, so software development and subsystem checks had to be kept separate from claims about complete system performance.",
      outcome: "Delivered the C firmware architecture and integration work for the prototype. Hardware faults limited final-board validation: full sensing and imaging operation and the eight-hour runtime target were not demonstrated. The handover records those limits alongside the implementation.",
      metrics: [
        {
          label: "Platform",
          value: "i.MX 8M Plus"
        },
        {
          label: "Target OS",
          value: "Yocto Scarthgap"
        },
        {
          label: "Runtime",
          value: "Linux + systemd"
        },
        {
          label: "Validation",
          value: "Partial integration"
        }
      ],
      contribution: "My work focused on laser rangefinder evaluation, firmware architecture, the Python-to-C rebuild, peripheral communication, and hardware–software debugging. The carrier PCB and mechanical assembly were team workstreams."
    },
    featured: true
  },
  {
    id: "robotic-arm",
    title: "Arduino Robotic Arm",
    subtitle: "4-DOF with Bluetooth control",
    description:
      "Designed and built a 4-DOF robotic arm with Bluetooth smartphone control via HC-05. Implemented inverse kinematics for precise end-effector positioning and demonstrated pick-and-place operation.",
    tags: ["C++", "Arduino", "Bluetooth", "Inverse Kinematics", "Robotics"],
    detail: {
      overview:
        "A four-degree-of-freedom robotic arm built around an Arduino, with full Bluetooth control via an HC-05 module and a custom smartphone interface. The arm implements inverse kinematics to convert desired end-effector positions into joint angles, allowing intuitive control rather than direct servo commanding.",
      highlights: [
        "4-DOF arm: shoulder rotation, shoulder pitch, elbow, and wrist/gripper",
        "HC-05 Bluetooth module with custom serial command protocol",
        "Inverse kinematics solving for end-effector XYZ position",
        "Servo interpolation for smooth, controlled motion",
        "Demonstrated pick-and-place of small objects",
      ],
      challenge:
        "Implementing inverse kinematics that correctly accounts for physical servo limits and avoids singularities. Joint angle solutions also needed to be mapped to real servo PWM values with calibration offsets, which required careful measurement and iterative adjustment.",
      outcome:
        "Fully functional pick-and-place arm with smooth Bluetooth-controlled motion. End-effector positioning accuracy was sufficient for reliable object manipulation within the arm's workspace.",
      metrics: [
        { label: "DOF", value: "4-DOF" },
        { label: "MCU", value: "Arduino" },
        { label: "Control", value: "Bluetooth" },
        { label: "IK method", value: "Analytical" },
      ],
    },
  },
  {
    id: "vhdl-reaction-timer",
    title: "FPGA Reaction Timer",
    subtitle: "Team project · ENEL373 · Nexys-4 DDR",
    description: "A VHDL reaction timer with millisecond timing, randomised visual prompts, early-input detection, and minimum, maximum, and average results on a multiplexed seven-segment display.",
    tags: [
      "VHDL",
      "FPGA",
      "Vivado",
      "Simulation",
      "Digital Design"
    ],
    detail: {
      overview: "This team project implements a reaction timer on the Nexys-4 DDR board with an Artix-7 FPGA. Decimal-point prompts turn off at random intervals; the final prompt starts the measurement, and a button press stops it. Results are displayed in milliseconds, with statistics over recent measurements.",
      highlights: [
        "Connected timing, control, pseudo-random delay, statistics, and display modules in a structural VHDL design.",
        "Used a parameterised LFSR to vary the delay between visual prompts.",
        "Computed minimum, maximum, and average values from the last three stored results.",
        "Converted binary values to BCD and multiplexed the onboard seven-segment display.",
        "Included module testbenches for binary-to-BCD conversion, multiplexing, decoding, and clock division."
      ],
      challenge: "The design needed to coordinate prompts, timing, early button presses, and result display in synchronous logic. Separate modules and simulation testbenches made the data conversions and timing behaviour easier to inspect.",
      outcome: "Implemented the reaction timer and statistics functions in synthesisable VHDL. The repository provides the source modules, testbenches, and Vivado simulation instructions; timing is reported at millisecond resolution.",
      metrics: [
        {
          label: "Platform",
          value: "Artix-7"
        },
        {
          label: "Board clock",
          value: "100 MHz"
        },
        {
          label: "Resolution",
          value: "1 ms"
        },
        {
          label: "Statistics",
          value: "Last 3 results"
        }
      ],
      images: [
        {
          src: "/projects/vhdl-reaction-timer/board.webp",
          alt: "Nexys-4 DDR FPGA board running the reaction timer, with a result on the seven-segment display",
          caption: "The reaction timer running on the Nexys-4 DDR board"
        },
        {
          src: "/projects/vhdl-reaction-timer/display.webp",
          alt: "Close-up of the Nexys-4 DDR seven-segment display showing a reaction time",
          caption: "Close-up of the seven-segment display and status LEDs"
        }
      ]
    },
    github: "https://github.com/geosaurus98/VHDL-Reaction-Timer"
  },
  {
    id: "plc-elevator",
    title: "PLC Elevator Control System",
    description:
      "Programmed elevator logic using Ladder Logic and Structured Text on a real PLC platform. Implemented call prioritisation, floor tracking, and door interlocks.",
    tags: ["PLC", "Ladder Logic", "Structured Text", "Control Systems"],
    detail: {
      overview:
        "A complete elevator control system programmed on a real PLC, using both Ladder Logic and Structured Text. The system handles multi-floor call requests, prioritises travel direction, controls door open/close timing, tracks current floor, and enforces safety interlocks throughout.",
      highlights: [
        "Multi-floor call queue with direction-priority scheduling",
        "Floor tracking using discrete position sensors",
        "Door control with open/close timing and obstruction interlock",
        "Safety interlocks preventing movement with door open",
        "Manual override mode for maintenance",
      ],
      challenge:
        "Call scheduling needs to account for simultaneous up/down requests, new calls while the elevator is moving, and power-up initialisation to a known state. These scenarios make transition logic and interlock behaviour central to the design.",
      outcome:
        "Implemented elevator call scheduling, floor tracking, and door interlock logic. Relevant validation scenarios include door obstruction, simultaneous calls, and power-up behaviour.",
      metrics: [
        { label: "Languages", value: "LL + ST" },
        { label: "Platform", value: "Real PLC" },
        { label: "Scheduling", value: "Direction priority" },
        { label: "Interlocks", value: "Door logic" },
      ],
      diagram: {
        title: "Elevator Control State Machine",
        nodes: [
          { id: "idle",     label: "IDLE" },
          { id: "up",       label: "MOVING UP" },
          { id: "down",     label: "MOVING DOWN" },
          { id: "door",     label: "DOOR OPEN" },
          { id: "close",    label: "DOOR CLOSE" },
        ],
      },
    },
  },
  {
    id: "wordle-solver",
    title: "Wordle Solver",
    subtitle: "Python · Frequency scoring and benchmarking",
    description: "A Python tool for single and multiple Wordle puzzles, combining letter-frequency scoring, feedback-based candidate filtering, and batch benchmarks with visual analysis.",
    tags: [
      "Python",
      "Algorithms",
      "NumPy",
      "pandas",
      "Matplotlib"
    ],
    detail: {
      overview: "The solver ranks guesses using letter-frequency analysis and reduces the candidate set after each round of green, yellow, and grey feedback. It supports multiple puzzles with shared guesses, sequential solving, and automated testing across a word list.",
      highlights: [
        "Separated word loading, scoring, filtering, user interaction, and solver modes into modules.",
        "Supported both multi-word solving and sequential solving with adaptive feedback.",
        "Allowed configurable opening-word sets and custom guesses.",
        "Benchmarked solved counts and average guesses for different opening configurations.",
        "Generated letter-frequency heatmaps with Matplotlib and Seaborn."
      ],
      challenge: "Each round of feedback must narrow the candidates consistently while keeping scoring separate from interaction. Batch testing makes changes to filtering and opening words easier to compare than a handful of manual games.",
      outcome: "Delivered an interactive solver and a repeatable benchmarking workflow. Results can be compared by opening configuration using solved counts and average guesses, rather than assuming that a single example represents overall performance.",
      metrics: [
        {
          label: "Scoring",
          value: "Letter frequency"
        },
        {
          label: "Modes",
          value: "3 modes"
        },
        {
          label: "Interface",
          value: "CLI"
        },
        {
          label: "Analysis",
          value: "Heatmaps"
        }
      ]
    },
    github: "https://github.com/geosaurus98/Wordle-Solver"
  },
  {
    id: "battleship",
    title: "Battleship (UCFK4)",
    subtitle: "Team project · UC Fun Kit 4",
    description: "A two-player embedded C game for two UC Fun Kit 4 boards, using infrared communication, navswitch controls, and a 5×7 LED matrix for ship placement and turn-based play.",
    tags: [
      "C",
      "Embedded",
      "UCFK4",
      "Infrared",
      "Game Logic"
    ],
    detail: {
      overview: "Two UC Fun Kit 4 boards communicate over infrared to run a Battleship game. Each player places three ships on a 5×7 grid, then selects attack coordinates with the navswitch. LED patterns and text communicate hits, misses, and the final result.",
      highlights: [
        "Used infrared communication between the two aligned boards.",
        "Provided navswitch navigation, ship rotation, and placement confirmation.",
        "Handled three ships of lengths two, three, and four cells with no overlapping placement.",
        "Displayed hit and miss feedback within the limited LED matrix interface.",
        "Coordinated alternating turns and notified the other board when the game ended."
      ],
      challenge: "The game needed to communicate placement, targeting, and results through very limited controls and display space. The two boards also had to exchange moves and maintain a consistent turn sequence over infrared.",
      outcome: "Implemented the game workflow from ship placement through attacks and win/loss feedback. The repository includes setup instructions and the controls for running a two-board game.",
      metrics: [
        {
          label: "Players",
          value: "2 boards"
        },
        {
          label: "Display",
          value: "5×7 LED"
        },
        {
          label: "Link",
          value: "Infrared"
        },
        {
          label: "Language",
          value: "C"
        }
      ]
    },
    github: "https://github.com/geosaurus98/battleship-UCFK4"
  },
  {
    id: "step-counter",
    title: "STM32 Step Counter",
    subtitle: "Team project · ENCE361 · STM32C071",
    description: "Modular C firmware for accelerometer-based step detection, distance estimates, configurable goals, and an OLED interface, coordinated by a cooperative task scheduler.",
    tags: [
      "C",
      "STM32",
      "Signal Filtering",
      "State Machines",
      "Runtime Profiling"
    ],
    detail: {
      overview: "Built for ENCE361, this step counter uses an STM32C071 Nucleo board and a custom expansion module. It filters accelerometer readings, detects steps from the acceleration magnitude, and presents step count, distance, and goal progress on an OLED display.",
      highlights: [
        "Separated accelerometer processing, step detection, goal tracking, display, and input handling into modules.",
        "Used HAL_GetTick() to schedule periodic tasks without an RTOS.",
        "Applied filtering and threshold-based detection to the accelerometer magnitude.",
        "Added joystick navigation, potentiometer goal setting, LED progress, and buzzer feedback.",
        "Provided serial telemetry, a controllable test mode, and task-runtime profiling."
      ],
      challenge: "Fixed thresholds did not generalise equally across all walking styles: testing found undercounting for some users. The test mode supports checking UI and goal logic, while live accelerometer telemetry helps investigate detection behaviour separately.",
      outcome: "Implemented step and distance displays, goal setting, and progress feedback with modular scheduled firmware. Profiling documented task execution costs. Adaptive thresholds and broader user testing remain useful next steps for improving detection consistency.",
      metrics: [
        {
          label: "MCU",
          value: "STM32C071"
        },
        {
          label: "Language",
          value: "C"
        },
        {
          label: "Scheduling",
          value: "Cooperative"
        },
        {
          label: "Interface",
          value: "OLED UI"
        }
      ],
      images: [
        {
          src: "/projects/step-counter/follow-up-tiva.webp",
          alt: "TI Tiva C LaunchPad with an Orbit BoosterPack whose OLED screen reads Timer: Paused, El 0:08.009, Lap 0:00.000",
          caption: "Follow-up project: a stopwatch with lap times on a TI Tiva C LaunchPad and Orbit BoosterPack"
        },
        {
          src: "/projects/step-counter/module-dependency.jpg",
          alt: "Diagram of firmware modules and the dependencies between them",
          caption: "Firmware module dependency diagram"
        },
        {
          src: "/projects/step-counter/step-detection.png",
          alt: "Graph of accelerometer magnitude against upper and lower step-detection thresholds",
          caption: "Threshold-based step detection on accelerometer magnitude"
        }
      ]
    },
    github: "https://github.com/geosaurus98/Step-Counter",
    featured: true
  },
  {
    id: "farm-weather-station",
    title: "LoRa Farm Weather Station",
    subtitle: "In progress · Personal project · STM32L4 + LoRa",
    description: "A battery- and solar-powered weather station for a Canterbury farm: a low-power STM32 node sends temperature, humidity, pressure, rainfall and battery readings over LoRa every five minutes to a Python logging gateway.",
    tags: [
      "C",
      "STM32",
      "LoRa",
      "Low Power",
      "Python",
      "SQLite"
    ],
    detail: {
      overview: "The remote node pairs an STM32L432KC with a BME280 sensor, a tipping-bucket rain gauge and an SX1262 LoRa radio. It sleeps in STOP mode and wakes on the RTC every 300 seconds to send one packet. A second STM32 receives the packets and forwards them over USB to a gateway on a laptop or Raspberry Pi, which validates, stores and charts the data.",
      highlights: [
        "Wrote checkable requirements, each paired with how it will be verified, including sleep current measured with the debugger disconnected.",
        "Designed a versioned 20-byte binary packet with station ID, sequence number and CRC-16.",
        "Made rainfall a cumulative counter, so a lost packet never loses rainfall.",
        "Built the Python gateway: CRC and version checks, gap and duplicate detection, tips-to-millimetres conversion, and SQLite storage.",
        "Added a packet simulator so the gateway can be developed and tested before the hardware arrives."
      ],
      challenge: "The node has to count rain pulses even while asleep, survive Canterbury winters without charging a lithium cell below 0 °C, and run indefinitely from a small solar panel. That makes measured sleep current, not datasheet figures, the number the power design is sized from.",
      outcome: "In progress. The requirements, packet protocol, pin check and parts list are done, and the gateway runs end to end against simulated packets with unit tests. Node and receiver firmware come next, followed by bench power measurements and a 500 m range test.",
      metrics: [
        { label: "MCU", value: "STM32L432KC" },
        { label: "Radio", value: "LoRa SX1262" },
        { label: "Interval", value: "5 min" },
        { label: "Status", value: "In progress" }
      ]
    },
    github: "https://github.com/geosaurus98/farm-weather-station"
  },
  {
    id: "hop-farm-app",
    title: "Hop Farm Mite Monitoring App",
    subtitle: "Client project · Used on a working hop farm",
    category: "software",
    description: "An offline-first tablet app for a Nelson hop farm: workers record mite sample bags in the field without signal, analyse leaves in the office, and export season trends to Excel, with Google Sheets as the database.",
    tags: [
      "JavaScript",
      "PWA",
      "IndexedDB",
      "Google Apps Script",
      "Offline-first",
      "Playwright"
    ],
    detail: {
      overview: "Hop growers monitor two-spotted spider mites and their predators by sampling leaves from each block every week. This app replaces paper sheets: collectors log sample bags in the field, analysts count mites leaf by leaf in the office, and the farm sees week-by-week trends per block. It installs on shared tablets, works with no signal, and uploads automatically once back in range.",
      contribution: "I built the app end to end for the farm: requirements gathered with the grower, the offline web app, the Google Sheets backend, the test suite, and a separate test copy (app, server and sheets) so changes are tried before they reach workers.",
      highlights: [
        "Saved records and their upload queue in one IndexedDB transaction, so nothing is lost if the app closes or the tablet restarts.",
        "Sent edits as field-level patches, so two people changing different fields of the same sample never overwrite each other.",
        "Used Google Sheets and Apps Script as a free, familiar database that the farm can open, filter and download directly.",
        "Enforced sample statuses and four permission levels in the app and again on the server, with an audit log for changes to completed samples.",
        "Added a live leaves-to-collect target from each block's area, leaf-by-leaf counting with large touch controls, and CSV exports that open in Excel.",
        "Extended it with a Plant Health section and built-in identification guides that work offline."
      ],
      challenge: "Field work happens out of signal on shared tablets, by people who shouldn't need passwords or training. The design had to make data loss impossible, keep tablets fast as seasons accumulate, and still leave the farm with ordinary spreadsheets it controls.",
      outcome: "The app is in use on the farm. Releases go through a separate test copy first, and around 70 automated tests (unit, backend, Python tools and end-to-end browser runs) cover the rules, the server API and complete workflows. Further sections such as a spray diary are planned with the grower.",
      metrics: [
        { label: "Users", value: "Farm workers" },
        { label: "Offline", value: "Fully" },
        { label: "Database", value: "Google Sheets" },
        { label: "Tests", value: "~70" }
      ]
    },
    github: "https://github.com/geosaurus98/HopFarmApplication"
  },
  {
    id: "nba-stats-hub",
    title: "NBA Stats Hub",
    subtitle: "Personal project · TypeScript · React",
    category: "software",
    description: "A React and TypeScript web app for following the NBA: live scores, box scores, standings, playoff simulations, Elo power ratings, shot charts, and a history section going back to 1946-47.",
    tags: [
      "TypeScript",
      "React",
      "Vite",
      "Vitest",
      "GitHub Actions",
      "Data Processing"
    ],
    detail: {
      overview: "NBA Stats Hub pulls data from ESPN's public NBA API and turns it into scores, game pages, player and team pages, projections, and history views. Live games refresh every 30 seconds, and a season picker switches between completed and in-progress seasons.",
      highlights: [
        "Normalised raw API responses in one parsing layer, covered by unit tests.",
        "Simulated the rest of the season 2,000 times to estimate playoff, Finals, and title odds, including the play-in and every series.",
        "Built Elo power ratings, an explained MVP / DPOY / Rookie of the Year model, and a draft lottery simulator.",
        "Derived assist networks, shot maps, lineups, and on/off splits from play-by-play data.",
        "Added a teammate graph of every player since 1946-47 for a \"six degrees\" game and shortest-chain search."
      ],
      challenge: "Loading a full season live from the browser would mean roughly 145 MB of schedules and game logs. A scheduled GitHub Actions workflow instead fetches completed and in-progress seasons, aggregates them, and commits compact snapshots so heavy league-wide views load instantly.",
      outcome: "Delivered a multi-page app with lazy-loaded data (around 95 KB gzipped for the app itself), a CI workflow that tests and builds every push, and a single-file standalone build that opens without any install.",
      metrics: [
        { label: "Language", value: "TypeScript" },
        { label: "Simulations", value: "2,000 / run" },
        { label: "Players", value: "5,400+" },
        { label: "CI", value: "GitHub Actions" }
      ]
    },
    github: "https://github.com/geosaurus98/NbaStats",
    demo: "https://geosaurus98.github.io/NbaStats/"
  },
  {
    id: "trip-budget-explorer",
    title: "Trip Route & Budget Explorer",
    subtitle: "Personal project · Python · Streamlit",
    category: "software",
    description: "A local Python app for planning trips: map the route, track costs in NZD across currencies, and compare whether a cheaper route is worth the extra travel time.",
    tags: [
      "Python",
      "Streamlit",
      "SQLite",
      "pytest",
      "Folium"
    ],
    detail: {
      overview: "The app stores trips, stops, transport legs, and expenses in SQLite and shows the route on a Folium map. Route options can be compared on cost, time, and break-even value, with what-if scenarios for prices and exchange rates.",
      highlights: [
        "Kept calculations and storage free of UI code, so they can be tested and used from a plain Python shell.",
        "Used Decimal arithmetic with one rounding rule per cost line, so breakdowns always add up exactly.",
        "Flagged missing exchange rates, itinerary overlaps, and gaps between transport legs as warnings.",
        "Tracked cost history to compare first estimates with current prices, plus booking deadlines and settle-up between travellers.",
        "Added JSON import/export with validation and a printable HTML trip summary."
      ],
      challenge: "Money calculations had to stay consistent across currencies, per-person and whole-group costs, and accommodation nights that change when dates change. A single cost model and a pytest suite made those rules explicit and checkable.",
      outcome: "Delivered a working local planner with a modular package structure and around 90 automated tests covering calculations, comparisons, storage, and mapping.",
      metrics: [
        { label: "Language", value: "Python" },
        { label: "Storage", value: "SQLite" },
        { label: "Tests", value: "pytest" },
        { label: "Money", value: "Decimal" }
      ]
    },
    github: "https://github.com/geosaurus98/Trip-Budget-Explorer"
  },
  {
    id: "games-app",
    title: "GamesApp",
    subtitle: "Personal project · Installable web app",
    category: "software",
    description: "A collection of 26 browser games, including Sudoku, five solitaire variants, Reversi, Nonograms, and daily word puzzles, that installs to a phone's home screen and works offline.",
    tags: [
      "JavaScript",
      "PWA",
      "HTML/CSS",
      "node:test"
    ],
    detail: {
      overview: "GamesApp is a progressive web app written in plain HTML, CSS, and JavaScript with no build step. A service worker caches the games for offline play, and a web manifest lets it install like a native app.",
      highlights: [
        "Separated each game's rules (logic.js, no DOM) from its touch interface (app.js).",
        "Generated Sudoku puzzles with exactly one solution across four difficulty levels.",
        "Built daily word puzzles from the ENABLE dictionary and SCOWL word lists with a generation script.",
        "Added touch controls such as drag-and-drop, long-press flagging, and swipe gestures.",
        "Tested every game's logic with Node's built-in test runner."
      ],
      challenge: "Games needed to feel responsive on a phone held upright, save progress automatically, and keep working without a connection. Keeping logic separate from the UI made the rules testable without a browser.",
      outcome: "Delivered 26 playable games, from card and puzzle games to arcade classics, with saved progress, best scores, and offline support, each backed by logic tests.",
      metrics: [
        { label: "Games", value: "26" },
        { label: "Build step", value: "None" },
        { label: "Offline", value: "Service worker" },
        { label: "Tests", value: "node:test" }
      ]
    },
    github: "https://github.com/geosaurus98/GamesApp",
    demo: "https://geosaurus98.github.io/GamesApp/"
  },
  {
    id: "card-game-rulebook",
    title: "Card Game Rulebook",
    subtitle: "Personal project · Installable web app",
    category: "software",
    description: "An offline web app with the rules for 254 card and dice games, organised by number of players, plus a score tracker and a game picker for when the group can't decide.",
    tags: [
      "JavaScript",
      "PWA",
      "HTML/CSS",
      "Playwright"
    ],
    detail: {
      overview: "The rulebook covers 230 card games, including 72 one-player solitaires, and 24 dice games, each with equipment, objective, setup, play, scoring and variations. It is organised by player count, searchable, and works fully offline once installed on a phone.",
      highlights: [
        "Kept all game data in one JSON file, separate from the views, so games can be added without touching code.",
        "Mapped brand names such as Uno, Yahtzee and Phase 10 to the traditional games they are based on, so search finds them.",
        "Added a three-line quick start at the top of every rules page for teaching a game at the table.",
        "Built a per-game score tracker with round history, undo, a target score and export to CSV or the phone's share sheet.",
        "Added a game picker filtered by players, difficulty, play time and equipment, plus tags, favourites, dark mode and text sizing.",
        "Checked every screen offline with a Playwright script."
      ],
      challenge: "A rules app is only useful at the table, often with no signal, so it had to load instantly, work offline and stay readable on a phone. Keeping hundreds of games consistent meant treating the rules as structured data rather than pages of text.",
      outcome: "Delivered an installable rulebook with 254 games, a score tracker and a game picker, written in plain HTML, CSS and JavaScript with no framework or build step.",
      metrics: [
        { label: "Games", value: "254" },
        { label: "Build step", value: "None" },
        { label: "Offline", value: "Service worker" },
        { label: "Checks", value: "Playwright" }
      ]
    },
    github: "https://github.com/geosaurus98/Card-Game-App",
    demo: "https://geosaurus98.github.io/Card-Game-App/"
  },
  {
    id: "2048-ml",
    title: "2048 & Tetris Learning Agents",
    subtitle: "Personal project · Python · Reinforcement learning",
    category: "software",
    description: "Agents that learn to play 2048 and Tetris, from expectimax search to Double DQN, n-tuple networks and the cross-entropy method, with fast Numba game engines and side-by-side replay viewers.",
    tags: [
      "Python",
      "PyTorch",
      "Numba",
      "Gymnasium",
      "Reinforcement Learning",
      "pytest"
    ],
    detail: {
      overview: "The project wraps fast Numba implementations of 2048 and placement Tetris in Gymnasium environments, then trains and compares several kinds of agent on them. Seeded evaluation and recorded games make runs repeatable and easy to compare.",
      highlights: [
        "2048 agents: random, expectimax search, Double DQN, and an n-tuple network trained with afterstate TD(0).",
        "Tetris agents: random, Dellacherie's hand-tuned heuristic, noisy cross-entropy method weights, and a DQN that values the board after each placement.",
        "Wrote the game engines with Numba for the speed that training needs.",
        "Built comparison scripts that produce CSV results and plots across many seeded games.",
        "Generated HTML replay viewers that play recorded games side by side."
      ],
      challenge: "Good Tetris agents almost never lose on the standard 10×20 board, so games have to be capped and the result mostly shows who survives the cap. Comparisons therefore also use a 10×10 board, where games end and agents can be ranked properly.",
      outcome: "Delivered training, evaluation and comparison tooling for both games, with resumable training runs and around 140 automated tests.",
      metrics: [
        { label: "Games", value: "2048 + Tetris" },
        { label: "Agents", value: "8" },
        { label: "Engine", value: "Numba" },
        { label: "Tests", value: "pytest" }
      ]
    },
    github: "https://github.com/geosaurus98/2048-ML"
  },
];
