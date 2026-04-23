export interface TopicContent {
  sections: ContentSection[]
  keyFormulas?: string[]
  keyTerms?: { term: string; definition: string }[]
  quizQuestions: QuizQuestion[]
}

export interface ContentSection {
  title: string
  content: string
  type: 'text' | 'interactive' | 'formula' | 'comparison' | 'diagram' | 'steps'
  data?: Record<string, unknown>
}

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export const topicContents: Record<string, TopicContent> = {
  'intro': {
    sections: [
      {
        title: 'What is Automation?',
        content: `Automation is the technology by which a process or procedure is performed with minimal human assistance. It uses various control systems for operating equipment such as machinery, processes in factories, boilers, and heat-treating ovens, switching on telephone networks, steering and stabilization of ships, aircraft, and other applications and vehicles with reduced human intervention.`,
        type: 'text'
      },
      {
        title: 'What is Robotics?',
        content: `A robot is a programmable, multifunction manipulator designed to move material, parts, tools, or special devices through variable programmed motions for the performance of a variety of tasks. Robotics is the branch of technology that deals with the design, construction, operation, and application of robots.`,
        type: 'text'
      },
      {
        title: 'Evolution of Robotics',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: 'First Generation (1960s-70s)', description: 'Simple pick-and-place robots with limited sensing. Servo-controlled arms for repetitive tasks.' },
            { title: 'Second Generation (1980s-90s)', description: 'Sensor-based robots with feedback loops. Introduction of computer control and basic vision systems.' },
            { title: 'Third Generation (2000s-present)', description: 'Intelligent robots with AI, machine learning, advanced sensors, and autonomous decision-making.' },
            { title: 'Fourth Generation (Future)', description: 'Cognitive robots with human-like intelligence, social interaction, and self-learning capabilities.' }
          ]
        }
      },
      {
        title: 'Key Characteristics of Robots',
        content: '',
        type: 'interactive',
        data: {
          type: 'characteristics',
          items: [
            { title: 'Programmability', description: 'Can be reprogrammed to perform different tasks. This is what separates robots from fixed automation.', icon: 'Code' },
            { title: 'Multifunctionality', description: 'Capable of performing various operations with different end effectors and programs', icon: 'Layers' },
            { title: 'Manipulation', description: 'Can move objects with precision and control using articulated arms and grippers', icon: 'Hand' },
            { title: 'Autonomy', description: 'Can operate with varying degrees of independence, from teleoperated to fully autonomous', icon: 'Bot' },
            { title: 'Sensing', description: 'Equipped with sensors (vision, force, proximity) to perceive the environment', icon: 'Eye' },
            { title: 'Intelligence', description: 'Can make decisions based on sensor data and adaptive algorithms', icon: 'Brain' },
            { title: 'Repeatability', description: 'Can perform the same motion repeatedly with high precision (±0.01mm in industrial robots)', icon: 'RotateCcw' },
            { title: 'Adaptability', description: 'Can adjust behavior based on environmental changes and task variations', icon: 'Zap' }
          ]
        }
      },
      {
        title: 'Types of Automation',
        content: `Automation can be classified into three broad categories based on flexibility and application:

**Fixed (Hard) Automation**: Uses special-purpose equipment to automate a fixed sequence of operations. High production rates but inflexible. Example: automobile assembly line transfer machines. The initial investment is high, but per-unit cost is very low at high volumes.

**Programmable (Soft) Automation**: Uses general-purpose equipment that can be reprogrammed for different tasks. Lower production rates but highly flexible. Example: CNC machines and industrial robots. Best suited for batch production where product variety changes.

**Flexible (Programmable) Automation**: An extension of programmable automation that can produce a variety of products with minimal changeover time. Uses computer control to adapt quickly. Example: flexible manufacturing systems (FMS) with multiple robots and automated guided vehicles (AGVs).`,
        type: 'text'
      },
      {
        title: 'Laws of Robotics',
        content: 'Isaac Asimov proposed the Three Laws of Robotics in 1942, which have become a foundational ethical framework:\n\n1. **First Law**: A robot may not injure a human being or, through inaction, allow a human being to come to harm.\n2. **Second Law**: A robot must obey orders given by human beings, except where such orders would conflict with the First Law.\n3. **Third Law**: A robot must protect its own existence as long as such protection does not conflict with the First or Second Law.\n\nA later "Zeroth Law" was added: A robot may not harm humanity, or, by inaction, allow humanity to come to harm.\n\nWhile these are science fiction, they raise important questions about robot safety, ethics, and the responsibility of engineers designing autonomous systems.',
        type: 'text'
      },
      {
        title: 'Robot Anatomy Overview',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: 'Base', description: 'Foundation of the robot, fixed to the floor or mounted on a platform. Provides stability and anchors the manipulator.' },
            { title: 'Links', description: 'Rigid structural members connecting joints. Each link has a specific length and mass that affects the robot dynamics.' },
            { title: 'Joints', description: 'Connections between links allowing relative motion. Revolute (rotary) or prismatic (linear) joints provide degrees of freedom.' },
            { title: 'Actuators', description: 'Motors or drive systems at each joint providing motion: electric servos, hydraulic cylinders, or pneumatic actuators.' },
            { title: 'Controller', description: 'Computer system that executes programs and sends control signals to actuators based on sensor feedback.' },
            { title: 'Sensors', description: 'Devices providing feedback: encoders for position, tachometers for velocity, force/torque sensors for contact detection.' },
            { title: 'End Effector', description: 'Tool or gripper at the wrist for task execution: welding torch, spray gun, mechanical gripper, or vacuum cups.' },
            { title: 'Teach Pendant', description: 'Handheld interface for manually guiding the robot through positions and recording waypoints for programming.' }
          ]
        }
      }
    ],
    keyTerms: [
      { term: 'Automation', definition: 'Use of technology to perform tasks with minimal human intervention' },
      { term: 'Robot', definition: 'A programmable multifunctional manipulator designed to move materials, parts, tools' },
      { term: 'Robotics', definition: 'Branch of technology dealing with design, construction, and operation of robots' },
      { term: 'Degree of Freedom (DOF)', definition: 'Number of independent parameters that define a robot configuration. Each joint contributes one DOF.' },
      { term: 'End Effector', definition: 'Device at the end of a robotic arm designed to interact with the environment' },
      { term: 'Manipulator', definition: 'The arm of a robot consisting of links and joints in a kinematic chain' },
      { term: 'Fixed Automation', definition: 'Special-purpose equipment for a fixed sequence of operations with high production rates but low flexibility' },
      { term: 'Flexible Automation', definition: 'General-purpose equipment that can be reprogrammed for different tasks with minimal changeover time' },
      { term: 'Workspace', definition: 'The set of all points that the end effector of a robot can reach' },
      { term: 'Repeatability', definition: 'The ability of a robot to return to a previously taught position consistently' },
      { term: 'Accuracy', definition: 'The difference between the commanded position and the actual achieved position' },
      { term: 'Payload', definition: 'Maximum weight a robot can carry while maintaining specified precision and performance' }
    ],
    quizQuestions: [
      { id: 'intro-1', question: 'What is the primary characteristic that distinguishes a robot from a simple machine?', options: ['Speed', 'Programmability', 'Size', 'Power'], correctAnswer: 1, explanation: 'Programmability is the key distinguishing feature - robots can be reprogrammed to perform different tasks, unlike fixed-automation machines.' },
      { id: 'intro-2', question: 'Which generation of robots introduced AI and machine learning?', options: ['First Generation', 'Second Generation', 'Third Generation', 'Fourth Generation'], correctAnswer: 2, explanation: 'Third generation robots (2000s-present) incorporate AI, machine learning, advanced sensors, and autonomous decision-making capabilities.' },
      { id: 'intro-3', question: 'What does DOF stand for in robotics?', options: ['Direction of Force', 'Degree of Freedom', 'Depth of Field', 'Data Output Format'], correctAnswer: 1, explanation: 'DOF stands for Degree of Freedom - the number of independent parameters that define a robot\'s configuration.' },
      { id: 'intro-4', question: 'A robot that can only perform one specific task is called:', options: ['Flexible automation', 'Hard automation', 'Soft automation', 'Programmable automation'], correctAnswer: 1, explanation: 'Hard automation (or fixed automation) is designed for one specific task, unlike flexible/programmable automation that can be reprogrammed.' },
      { id: 'intro-5', question: 'Which component of a robot provides motion to the joints?', options: ['Controller', 'End effector', 'Actuator', 'Teach pendant'], correctAnswer: 2, explanation: 'Actuators (motors, hydraulic cylinders, etc.) provide the driving force for joint motion, converting energy into mechanical movement.' },
      { id: 'intro-6', question: 'The difference between robot accuracy and repeatability is:', options: ['They are the same thing', 'Accuracy is how close to commanded position; repeatability is consistency returning to a position', 'Repeatability is more important than accuracy', 'Accuracy only applies to industrial robots'], correctAnswer: 1, explanation: 'Accuracy measures how close the robot gets to a commanded position, while repeatability measures how consistently it returns to a previously taught position.' },
      { id: 'intro-7', question: 'Asimov\'s Zeroth Law of Robotics states:', options: ['A robot must obey humans', 'A robot may not harm humanity', 'A robot must protect itself', 'A robot must not injure a human'], correctAnswer: 1, explanation: 'The Zeroth Law extends the Three Laws: "A robot may not harm humanity, or, by inaction, allow humanity to come to harm." It takes priority over the other three laws.' },
      { id: 'intro-8', question: 'Which type of automation is best suited for batch production with product variety?', options: ['Fixed automation', 'Programmable automation', 'Manual operation', 'Hard automation'], correctAnswer: 1, explanation: 'Programmable (flexible) automation can be reprogrammed for different tasks, making it ideal for batch production where product types change frequently.' }
    ]
  },

  'intro-applications': {
    sections: [
      {
        title: 'Present Applications of Robotics',
        content: '',
        type: 'interactive',
        data: {
          type: 'applications',
          items: [
            { title: 'Manufacturing', description: 'Welding, painting, assembly, material handling in automotive and electronics industries', icon: 'Factory', category: 'present' },
            { title: 'Healthcare', description: 'Surgical robots (Da Vinci), rehabilitation, drug dispensing, lab automation', icon: 'Heart', category: 'present' },
            { title: 'Agriculture', description: 'Crop harvesting, weed control, precision farming, drone monitoring', icon: 'Wheat', category: 'present' },
            { title: 'Logistics', description: 'Warehouse automation, sorting, packaging, delivery drones', icon: 'Package', category: 'present' },
            { title: 'Defense', description: 'Bomb disposal, reconnaissance drones, autonomous vehicles', icon: 'Shield', category: 'present' },
            { title: 'Space Exploration', description: 'Mars rovers, satellite servicing, ISS maintenance', icon: 'Rocket', category: 'present' },
            { title: 'Humanoid Assistants', description: 'Companion robots, elderly care, household assistance with human-like interaction', icon: 'User', category: 'future' },
            { title: 'Swarm Robotics', description: 'Coordinated multi-robot systems for search and rescue, environmental monitoring', icon: 'Users', category: 'future' },
            { title: 'Soft Robotics', description: 'Flexible, compliant robots for delicate operations and human interaction', icon: 'Feather', category: 'future' },
            { title: 'Cognitive Robots', description: 'Self-learning robots with human-level reasoning and social capabilities', icon: 'Brain', category: 'future' }
          ]
        }
      },
      {
        title: 'Industry Impact Statistics',
        content: '',
        type: 'interactive',
        data: {
          type: 'stats',
          items: [
            { label: 'Industrial Robots Worldwide', value: '3.9M+', sublabel: 'Operational units in 2024' },
            { label: 'Annual Installation', value: '553K', sublabel: 'New installations per year' },
            { label: 'CAGR Growth', value: '12.3%', sublabel: 'Compound annual growth rate' },
            { label: 'Collaborative Robots', value: '44%', sublabel: 'Share of new installations' }
          ]
        }
      },
      {
        title: 'Robot Application Selection Criteria',
        content: `Choosing the right robot for an application requires matching robot capabilities to task requirements:

**Payload Requirements**: The robot must handle the weight of the workpiece plus the end effector. Always include a safety margin (typically 20-30% above maximum expected load).

**Reach and Workspace**: The robot workspace must encompass all required work points. Consider both the maximum reach and any workspace "holes" (unreachable regions).

**Precision and Repeatability**: Assembly tasks may require ±0.02mm, while painting tolerances are much looser. Match the robot's specifications to the actual precision needed.

**Speed and Cycle Time**: For high-volume production, cycle time is critical. SCARA and Delta robots excel at fast pick-and-place operations.

**Environmental Conditions**: Clean rooms, explosive atmospheres, extreme temperatures, and washdown requirements all constrain robot selection.

**Safety Requirements**: In shared human-robot workspaces, cobots with force limiting and speed monitoring are essential. Traditional industrial robots require safety cages.`,
        type: 'text'
      },
      {
        title: 'Emerging Trends in Robotics',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: 'AI-Powered Autonomy', description: 'Deep learning enables robots to learn from demonstration, adapt to new tasks, and make decisions in unstructured environments without explicit programming.' },
            { title: 'Digital Twins', description: 'Virtual replicas of physical robots and factories that enable simulation, prediction, and optimization before deploying changes to the real system.' },
            { title: 'Cloud Robotics', description: 'Robots share knowledge and computational resources via cloud computing, enabling faster learning and more powerful processing than onboard systems allow.' },
            { title: 'Edge Computing', description: 'Processing data near the robot (at the edge) reduces latency for real-time decisions, complementing cloud-based heavy computation.' },
            { title: 'Human-Robot Collaboration', description: 'Advanced sensors and AI enable closer human-robot teamwork, moving beyond fenced industrial robots to shared workspaces.' }
          ]
        }
      }
    ],
    keyTerms: [
      { term: 'Industrial Robot', definition: 'Automatically controlled, reprogrammable multipurpose manipulator for industrial automation' },
      { term: 'Cobot', definition: 'Collaborative robot designed to work alongside humans safely, with force limiting and speed monitoring' },
      { term: 'Swarm Robotics', definition: 'Multi-robot system where many simple robots coordinate to accomplish complex tasks through local interactions' },
      { term: 'Soft Robotics', definition: 'Robotics using compliant materials similar to those found in living organisms for delicate manipulation' },
      { term: 'Autonomous Vehicle', definition: 'Vehicle capable of sensing its environment and navigating without human input using AI and sensors' },
      { term: 'Teleoperation', definition: 'Remote control of a robot by a human operator, commonly used in hazardous environments' },
      { term: 'Humanoid Robot', definition: 'Robot designed to resemble and mimic human body structure and movement patterns' },
      { term: 'SLAM', definition: 'Simultaneous Localization and Mapping - technique for building a map of an unknown environment while tracking location' },
      { term: 'Digital Twin', definition: 'Virtual replica of a physical system used for simulation, monitoring, and optimization' },
      { term: 'Cloud Robotics', definition: 'Paradigm where robots share computation and knowledge via cloud infrastructure' },
      { term: 'Cycle Time', definition: 'Time required for a robot to complete one full operation from start to finish' }
    ],
    quizQuestions: [
      { id: 'app-1', question: 'Which industry is the largest user of industrial robots?', options: ['Food processing', 'Automotive', 'Textile', 'Construction'], correctAnswer: 1, explanation: 'The automotive industry has been the largest user of industrial robots, employing them for welding, painting, and assembly operations.' },
      { id: 'app-2', question: 'What is a "cobot"?', options: ['Combat robot', 'Collaborative robot', 'Compact robot', 'Computer-operated bot'], correctAnswer: 1, explanation: 'A cobot (collaborative robot) is designed to work safely alongside humans, with force limiting and safety features.' },
      { id: 'app-3', question: 'Which robot is used for Mars surface exploration?', options: ['Da Vinci', 'ASIMO', 'Perseverance', 'Spot'], correctAnswer: 2, explanation: 'Perseverance is NASA\'s Mars rover, designed for surface exploration, sample collection, and scientific analysis.' },
      { id: 'app-4', question: 'Swarm robotics is characterized by:', options: ['One powerful robot', 'Many simple coordinated robots', 'Underwater robots', 'Flying drones only'], correctAnswer: 1, explanation: 'Swarm robotics involves many relatively simple robots that coordinate their actions to accomplish complex tasks through local interactions.' },
      { id: 'app-5', question: 'What does SLAM stand for in robotics?', options: ['Smart Localization and Motion', 'Simultaneous Localization and Mapping', 'System Level Autonomous Machine', 'Sensor Logic and Mapping'], correctAnswer: 1, explanation: 'SLAM (Simultaneous Localization and Mapping) is the computational problem of constructing a map of an unknown environment while keeping track of the agent\'s location within it.' },
      { id: 'app-6', question: 'Soft robots are particularly useful for:', options: ['Heavy lifting in factories', 'Delicate operations and human interaction', 'High-speed assembly', 'Underwater welding'], correctAnswer: 1, explanation: 'Soft robots use compliant materials that make them inherently safe for human interaction and ideal for handling delicate objects like food or biological tissue.' },
      { id: 'app-7', question: 'A digital twin in robotics is:', options: ['A duplicate physical robot', 'A virtual replica for simulation and optimization', 'A backup controller', 'A twin-armed robot'], correctAnswer: 1, explanation: 'A digital twin is a virtual replica of a physical robot or system that enables simulation, prediction, and optimization before deploying changes to the real system.' },
      { id: 'app-8', question: 'When selecting a robot for a task, the payload capacity should include:', options: ['Only the workpiece weight', 'Workpiece weight plus end effector weight with safety margin', 'Only the end effector weight', 'The robot base weight'], correctAnswer: 1, explanation: 'Payload capacity must account for both the workpiece and the end effector, plus a safety margin (typically 20-30%) for dynamic loads.' }
    ]
  },

  'intro-classification': {
    sections: [
      {
        title: 'Robot Classification by Coordinate System',
        content: 'Robots are classified based on the coordinate system and the type of joints used in their construction. The five main configurations each have distinct workspace geometries and application suitability.',
        type: 'text'
      },
      {
        title: 'Coordinate System Types',
        content: '',
        type: 'interactive',
        data: {
          type: 'classification',
          items: [
            { title: 'Cartesian (PPP)', description: 'Three linear joints (X, Y, Z). Rectangular workspace. High precision, easy programming. Used in CNC machines, 3D printers, pick-and-place.', workspacetype: 'Rectangular', joints: '3 Prismatic', icon: 'Box' },
            { title: 'Cylindrical (RPP)', description: 'One rotational + two linear joints. Cylindrical workspace. Good for reaching into tight spaces. Used in assembly, machine loading.', workspacetype: 'Cylindrical', joints: '1 Revolute + 2 Prismatic', icon: 'Cylinder' },
            { title: 'Spherical (RRP)', description: 'Two rotational + one linear joint. Spherical workspace. Wide range of motion. Used in welding, material handling.', workspacetype: 'Spherical', joints: '2 Revolute + 1 Prismatic', icon: 'Globe' },
            { title: 'SCARA (RRP)', description: 'Two rotational + one linear + one rotational. Cylindrical workspace with horizontal arm. Excellent for assembly. Fast, precise in horizontal plane.', workspacetype: 'Cylindrical', joints: '2 Revolute + 1 Prismatic + 1 Revolute', icon: 'Layers' },
            { title: 'Articulated (RRR)', description: 'Three rotational joints. Spherical-like workspace. Most versatile and human-like. Used in welding, painting, general purpose.', workspacetype: 'Complex Spherical', joints: '3+ Revolute', icon: 'Arm' }
          ]
        }
      },
      {
        title: 'Classification by Control Method',
        content: `Robots can also be classified by how they are controlled:

**Point-to-Point (PTP) Control**: The robot moves from one programmed point to another. The path between points is not controlled. Used for spot welding, loading/unloading, and pick-and-place. Simpler programming and control.

**Continuous Path (CP) Control**: The robot follows a precisely defined path between points. All intermediate positions are controlled. Required for arc welding, spray painting, and sealant application. More complex control system needed.

**Controlled Path (CP) Control**: A hybrid where the controller computes the path between points using interpolation. The user specifies start, end, and path type (linear, circular). Common in modern industrial robots.

**Comparison**:
| Feature | PTP | Continuous Path | Controlled Path |
|---|---|---|---|
| Path Control | None | Full | Interpolated |
| Programming | Easy | Complex | Moderate |
| Applications | Pick-place | Welding, painting | General purpose |
| Memory Required | Low | High | Medium |`,
        type: 'text'
      },
      {
        title: 'Classification by Drive Technology',
        content: '',
        type: 'comparison',
        data: {
          headers: ['Feature', 'Electric Drive', 'Hydraulic Drive', 'Pneumatic Drive'],
          rows: [
            ['Power Source', 'AC/DC Servo Motors', 'Hydraulic Pump + Oil', 'Air Compressor'],
            ['Typical Robot Types', 'Articulated, SCARA', 'Heavy-duty articulated', 'Simple pick-place'],
            ['Payload Range', '1-500 kg', '100-5000+ kg', '0-10 kg'],
            ['Position Control', 'Excellent (closed-loop)', 'Good (servo valves)', 'Poor (2-position typical)'],
            ['Cleanliness', 'Clean', 'Oil leak risk', 'Clean'],
            ['Maintenance', 'Low', 'High (filters, seals)', 'Low'],
            ['Energy Efficiency', 'High', 'Medium', 'Low (air leaks)'],
            ['Noise Level', 'Low', 'Medium', 'High (compressor)'],
            ['Cost', 'Medium', 'High', 'Low']
          ]
        }
      }
    ],
    keyTerms: [
      { term: 'Prismatic Joint (P)', definition: 'A sliding joint that provides linear motion along one axis' },
      { term: 'Revolute Joint (R)', definition: 'A rotary joint that provides rotational motion about one axis' },
      { term: 'Workspace', definition: 'The set of all points that the end effector can reach' },
      { term: 'SCARA', definition: 'Selective Compliance Assembly Robot Arm - optimized for fast, precise assembly tasks in the horizontal plane' },
      { term: 'Joint Configuration', definition: 'The sequence of joint types (R/P) that defines the robot structure, e.g., RRP, PPP, RRR' },
      { term: 'Dexterous Workspace', definition: 'Subset of workspace where the end effector can achieve all possible orientations' },
      { term: 'Reachable Workspace', definition: 'All points the end effector can reach in at least one orientation' },
      { term: 'Singular Configuration', definition: 'A robot pose where it loses one or more degrees of freedom' },
      { term: 'Point-to-Point Control', definition: 'Control method where only start and end positions are specified, not the path between' },
      { term: 'Continuous Path Control', definition: 'Control method where the entire trajectory is precisely controlled' }
    ],
    quizQuestions: [
      { id: 'class-1', question: 'Which robot type has a rectangular workspace?', options: ['Cylindrical', 'Cartesian', 'Spherical', 'Articulated'], correctAnswer: 1, explanation: 'Cartesian robots (PPP) have three linear joints creating a rectangular workspace.' },
      { id: 'class-2', question: 'What does SCARA stand for?', options: ['Simple Computer Automated Robotic Arm', 'Selective Compliance Assembly Robot Arm', 'Standard Controlled Articulated Robotic Apparatus', 'Sequential Continuous Automated Robot Arm'], correctAnswer: 1, explanation: 'SCARA stands for Selective Compliance Assembly Robot Arm, designed for high-speed assembly operations.' },
      { id: 'class-3', question: 'Which configuration uses only revolute joints?', options: ['Cartesian', 'Cylindrical', 'Spherical', 'Articulated'], correctAnswer: 3, explanation: 'Articulated robots (RRR) use three or more revolute (rotational) joints, similar to a human arm.' },
      { id: 'class-4', question: 'A cylindrical robot has the joint configuration:', options: ['PPP', 'RPP', 'RRP', 'RRR'], correctAnswer: 1, explanation: 'Cylindrical robots have RPP configuration: one Revolute joint + two Prismatic joints.' },
      { id: 'class-5', question: 'Which robot type is most commonly used in automotive welding?', options: ['Cartesian', 'SCARA', 'Articulated', 'Spherical'], correctAnswer: 2, explanation: 'Articulated robots are most commonly used for automotive welding due to their high flexibility, large workspace, and ability to reach around obstacles.' },
      { id: 'class-6', question: 'The dexterous workspace is:', options: ['The entire workspace of the robot', 'The subset where all orientations are achievable', 'The maximum reach of the arm', 'The area near the base of the robot'], correctAnswer: 1, explanation: 'The dexterous workspace is the subset of the reachable workspace where the end effector can achieve all possible orientations - it\'s always smaller than the reachable workspace.' },
      { id: 'class-7', question: 'Point-to-point control is suitable for which application?', options: ['Arc welding', 'Spray painting', 'Spot welding', 'Sealant application'], correctAnswer: 2, explanation: 'Spot welding only requires the robot to reach specific points (weld locations), not follow a continuous path, making PTP control ideal.' },
      { id: 'class-8', question: 'Which drive technology is most commonly used in modern industrial robots?', options: ['Pneumatic', 'Hydraulic', 'Electric servo', 'Steam'], correctAnswer: 2, explanation: 'Electric servo motors are the most common drive technology in modern industrial robots due to their precision, cleanliness, and ease of control.' }
    ]
  },

  'components-overview': {
    sections: [
      {
        title: 'Function Line Diagram Representation',
        content: 'A Function Line Diagram (FLD) is a schematic representation of a robot arm that shows the functional relationships between components. It illustrates the flow of signals, power, and mechanical connections in a robotic system.',
        type: 'text'
      },
      {
        title: 'Robot System Architecture',
        content: '',
        type: 'interactive',
        data: {
          type: 'architecture',
          items: [
            { title: 'Controller', description: 'Central processing unit that coordinates all robot functions, executes programs, and processes sensor data', icon: 'Cpu' },
            { title: 'Teach Pendant', description: 'Handheld device for programming robot positions and movements manually', icon: 'Gamepad' },
            { title: 'Drive System', description: 'Actuators (motors, hydraulics, pneumatics) that provide motion to joints', icon: 'Zap' },
            { title: 'Manipulator', description: 'Mechanical arm structure with links, joints, and end effector', icon: 'Arm' },
            { title: 'Sensors', description: 'Devices providing feedback about position, velocity, force, and environment', icon: 'Eye' },
            { title: 'End Effector', description: 'Tool or gripper at the end of the manipulator for task execution', icon: 'Hand' }
          ]
        }
      },
      {
        title: 'Signal Flow in a Robot System',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: 'Program Input', description: 'User program or teach pendant sends motion commands to the controller' },
            { title: 'Controller Processing', description: 'Controller interprets commands, calculates trajectory, and generates control signals' },
            { title: 'Drive Signal', description: 'Control signals sent to actuators (servo motors, hydraulic valves, etc.)' },
            { title: 'Joint Motion', description: 'Actuators move the joints according to the drive signals' },
            { title: 'Sensor Feedback', description: 'Encoders and sensors provide position/velocity feedback to controller' },
            { title: 'Error Correction', description: 'Controller compares actual vs. desired position and adjusts signals' }
          ]
        }
      },
      {
        title: 'Open-Loop vs Closed-Loop Control',
        content: `**Open-Loop Control**: The controller sends commands without checking the actual result. Simple and cheap, but cannot correct errors. Used in stepper motor systems where position is assumed from step count.

**Closed-Loop (Feedback) Control**: The controller continuously monitors the output and adjusts to reduce error. Essential for precision robotics. Uses encoders, resolvers, or other sensors for feedback.

**PID Control** is the most common closed-loop algorithm:
- **P (Proportional)**: Correction proportional to current error. Fast response but may have steady-state error.
- **I (Integral)**: Correction based on accumulated error over time. Eliminates steady-state error but can cause overshoot.
- **D (Derivative)**: Correction based on rate of change of error. Reduces overshoot and improves stability.

**Control Equation**: u(t) = Kp·e(t) + Ki·∫e(τ)dτ + Kd·de(t)/dt

Where e(t) is the error (desired - actual), and Kp, Ki, Kd are the proportional, integral, and derivative gains respectively.`,
        type: 'text'
      }
    ],
    keyFormulas: [
      'u(t) = Kp·e(t) + Ki·∫e(τ)dτ + Kd·de(t)/dt (PID control)',
      'e(t) = desired_position - actual_position (error signal)'
    ],
    keyTerms: [
      { term: 'Controller', definition: 'Central unit that processes information and generates control signals for robot motion' },
      { term: 'Teach Pendant', definition: 'Device used to manually move and program robot positions' },
      { term: 'Drive System', definition: 'Actuators and power transmission components that move the robot' },
      { term: 'Feedback Loop', definition: 'Closed-loop control using sensor data to correct motion errors' },
      { term: 'Open-Loop Control', definition: 'Control without feedback; assumes output follows input without verification' },
      { term: 'PID Control', definition: 'Proportional-Integral-Derivative control algorithm for precise closed-loop regulation' },
      { term: 'Steady-State Error', definition: 'Persistent difference between desired and actual value after system stabilizes' },
      { term: 'Overshoot', definition: 'When the system response exceeds the target value before settling' }
    ],
    quizQuestions: [
      { id: 'comp-1', question: 'What is the function of the controller in a robot system?', options: ['Provide mechanical power', 'Process information and generate control signals', 'Sense the environment', 'Hold the workpiece'], correctAnswer: 1, explanation: 'The controller is the brain of the robot system - it processes information, executes programs, and generates control signals for actuators.' },
      { id: 'comp-2', question: 'A teach pendant is used to:', options: ['Monitor sensor data', 'Manually program robot positions and movements', 'Calibrate the end effector', 'Control the power supply'], correctAnswer: 1, explanation: 'A teach pendant allows operators to manually move the robot and record positions for programming.' },
      { id: 'comp-3', question: 'In a closed-loop system, what provides feedback?', options: ['Controller', 'Actuator', 'Sensors', 'Teach pendant'], correctAnswer: 2, explanation: 'Sensors (encoders, resolvers, etc.) provide position and velocity feedback for closed-loop control.' },
      { id: 'comp-4', question: 'The "I" component in PID control eliminates:', options: ['Overshoot', 'Steady-state error', 'Noise', 'Vibration'], correctAnswer: 1, explanation: 'The Integral term accumulates error over time, which eliminates steady-state error that the Proportional term alone cannot remove.' },
      { id: 'comp-5', question: 'Open-loop control is suitable for:', options: ['Precision machining', 'Stepper motor positioning', 'Force-controlled assembly', 'Surgical robots'], correctAnswer: 1, explanation: 'Open-loop control works for stepper motors where position is reliably determined by step count, avoiding the cost of encoders.' }
    ]
  },

  'components-arms': {
    sections: [
      {
        title: 'Common Types of Robot Arms',
        content: 'Robot arms come in various configurations, each suited for specific applications. The arm configuration determines the workspace geometry, reach, precision, and payload capacity.',
        type: 'text'
      },
      {
        title: 'Detailed Arm Comparison',
        content: '',
        type: 'comparison',
        data: {
          headers: ['Feature', 'Cartesian', 'Cylindrical', 'SCARA', 'Articulated', 'Parallel/Delta'],
          rows: [
            ['DOF', '3 Linear', '1R + 2L', '2R + 1L + 1R', '3+ Revolute', '3+ Parallel'],
            ['Workspace', 'Rectangular', 'Cylindrical', 'Cylindrical', 'Spherical', 'Cylindrical'],
            ['Precision', 'Very High', 'High', 'High', 'Medium', 'Very High'],
            ['Speed', 'Medium', 'Medium', 'High', 'Medium', 'Very High'],
            ['Payload', 'High', 'Medium', 'Low-Med', 'High', 'Low-Med'],
            ['Reach', 'Limited', 'Good', 'Good', 'Excellent', 'Limited'],
            ['Best For', 'CNC, 3D Print', 'Machine loading', 'Assembly', 'Welding, Painting', 'Pick & Place'],
            ['Cost', 'Low-Med', 'Medium', 'Medium', 'High', 'Medium']
          ]
        }
      },
      {
        title: 'Link and Joint Structure',
        content: 'A robot arm consists of rigid links connected by joints. Links are the rigid structural members, while joints allow relative motion between links. The combination of links and joints determines the arm\'s degrees of freedom and workspace.',
        type: 'text'
      }
    ],
    keyTerms: [
      { term: 'Link', definition: 'A rigid body that connects two joints in a robot arm' },
      { term: 'Joint', definition: 'A connection between two links that allows relative motion (revolute or prismatic)' },
      { term: 'Payload', definition: 'Maximum weight a robot can carry while maintaining precision' },
      { term: 'Reach', definition: 'Maximum distance the end effector can extend from the base' },
      { term: 'Parallel Robot', definition: 'Robot with closed kinematic chains where multiple links connect to the same end effector' },
      { term: 'Serial Robot', definition: 'Robot with open kinematic chain - links connected sequentially from base to end effector' },
      { term: 'Backlash', definition: 'Lost motion or clearance between mating mechanical components, affecting precision' }
    ],
    quizQuestions: [
      { id: 'arms-1', question: 'Which arm type offers the highest speed operation?', options: ['Cartesian', 'Articulated', 'SCARA', 'Parallel/Delta'], correctAnswer: 3, explanation: 'Parallel/Delta robots offer the highest speed due to their lightweight moving parts and parallel actuator arrangement.' },
      { id: 'arms-2', question: 'Articulated robots are most suitable for:', options: ['3D printing', 'High-speed assembly', 'Welding and painting', 'Precision machining'], correctAnswer: 2, explanation: 'Articulated robots are versatile with excellent reach, making them ideal for welding and painting applications.' },
      { id: 'arms-3', question: 'SCARA robots excel at:', options: ['Heavy lifting', 'Horizontal plane assembly', 'Vertical drilling', 'Long reach operations'], correctAnswer: 1, explanation: 'SCARA robots are optimized for fast, precise operations in the horizontal plane, making them ideal for assembly tasks.' },
      { id: 'arms-4', question: 'Backlash in a robot joint refers to:', options: ['Excessive motor current', 'Lost motion between mechanical components', 'The maximum joint angle', 'The weight of the link'], correctAnswer: 1, explanation: 'Backlash is the lost motion or play between mating components (like gears), which causes positioning errors when the direction of motion reverses.' },
      { id: 'arms-5', question: 'A parallel (Delta) robot differs from serial robots because:', options: ['It has fewer joints', 'Multiple links connect to the same end effector simultaneously', 'It is slower but more precise', 'It uses only prismatic joints'], correctAnswer: 1, explanation: 'Parallel robots have closed kinematic chains where multiple independent kinematic chains connect the base to the end effector, providing high stiffness and speed.' }
    ]
  },

  'components-end-effectors': {
    sections: [
      {
        title: 'End Effectors Overview',
        content: 'The end effector is the device attached to the wrist of the manipulator that performs the task. It is the only component that directly interacts with the workpiece or environment. The choice of end effector depends on the application requirements.',
        type: 'text'
      },
      {
        title: 'Types of End Effectors',
        content: '',
        type: 'interactive',
        data: {
          type: 'end-effectors',
          items: [
            { title: 'Mechanical Gripper', description: 'Two or more fingers that open/close to grasp objects. Most common type. Various finger designs for different shapes.', icon: 'Hand', dof: '0-2' },
            { title: 'Vacuum Gripper', description: 'Uses suction cups to pick up flat, smooth surfaces. Common in packaging and electronics assembly.', icon: 'Circle', dof: '0' },
            { title: 'Magnetic Gripper', description: 'Uses electromagnets or permanent magnets for ferrous materials. Simple, reliable, fast.', icon: 'Magnet', dof: '0' },
            { title: 'Welding Torch', description: 'For arc welding, spot welding operations. Includes wire feed, gas nozzle, and electrode holder.', icon: 'Flame', dof: '0' },
            { title: 'Spray Gun', description: 'For painting and coating applications. Controls spray pattern and flow rate.', icon: 'Paintbrush', dof: '0' },
            { title: 'Suction Cup Array', description: 'Multiple vacuum cups for large, flat objects like glass panels and sheet metal.', icon: 'LayoutGrid', dof: '0' }
          ]
        }
      },
      {
        title: 'End Effector Selection Criteria',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: '1. Task Requirements', description: 'What operation must be performed? (grasp, weld, paint, measure)' },
            { title: '2. Workpiece Properties', description: 'Shape, size, weight, surface condition, and material of the workpiece' },
            { title: '3. DOF Requirements', description: 'Number of degrees of freedom needed for the task' },
            { title: '4. Force/Torque Needs', description: 'Required gripping force, cutting force, or torque' },
            { title: '5. Speed & Precision', description: 'Operating speed and positioning accuracy requirements' },
            { title: '6. Environmental Conditions', description: 'Temperature, humidity, cleanliness, and hazard considerations' }
          ]
        }
      },
      {
        title: 'Gripper Force Calculation',
        content: `Proper gripper force calculation ensures the object is held securely without damage.

**Basic Force Balance**: The gripping force must overcome:
F_grip ≥ (m × g × safety_factor) / (μ × n_fingers)

Where:
- m = mass of workpiece (kg)
- g = 9.81 m/s²
- μ = coefficient of friction between finger and workpiece
- n_fingers = number of fingers (typically 2)
- safety_factor = 2-3 (to account for acceleration forces)

**Example**: Grip a 2kg steel block with rubber fingers (μ=0.5), 2 fingers, safety factor 2:
F_grip ≥ (2 × 9.81 × 2) / (0.5 × 2) = 39.2N

**Additional Considerations**:
- **Acceleration forces**: During rapid moves, F_accel = m × a adds to the required grip force
- **Object fragility**: Maximum force must not damage the workpiece (especially electronics, glass)
- **Surface condition**: Wet or oily surfaces reduce friction coefficient significantly
- **Center of gravity**: Off-center CG creates moment that tends to rotate the object`,
        type: 'text'
      }
    ],
    keyFormulas: [
      'F_grip ≥ (m × g × SF) / (μ × n_fingers)',
      'F_accel = m × a (acceleration force)'
    ],
    keyTerms: [
      { term: 'End Effector', definition: 'Device at the robot wrist that interacts with the environment to perform tasks' },
      { term: 'Gripper', definition: 'End effector designed to grasp and hold objects' },
      { term: 'Tool', definition: 'End effector that performs processing operations (welding, painting, etc.)' },
      { term: 'Compliance', definition: 'Ability of the end effector to adjust to position errors' },
      { term: 'Friction Coefficient (μ)', definition: 'Ratio of friction force to normal force between gripper and workpiece' },
      { term: 'Safety Factor', definition: 'Multiplier applied to calculated forces to account for uncertainties and dynamic effects' },
      { term: 'Remote Center Compliance (RCC)', definition: 'Passive compliance device that allows small positional corrections during assembly' }
    ],
    quizQuestions: [
      { id: 'ee-1', question: 'Which end effector is best for picking up flat glass panels?', options: ['Mechanical gripper', 'Magnetic gripper', 'Vacuum/suction cups', 'Hook'], correctAnswer: 2, explanation: 'Vacuum/suction cups are ideal for flat, smooth surfaces like glass panels as they create a reliable seal.' },
      { id: 'ee-2', question: 'What is the first consideration when selecting an end effector?', options: ['Cost', 'Task requirements', 'Robot brand', 'Color'], correctAnswer: 1, explanation: 'The task requirements (what operation must be performed) are the primary consideration for end effector selection.' },
      { id: 'ee-3', question: 'Magnetic grippers are limited to:', options: ['Small objects only', 'Ferrous materials', 'High-temperature items', 'Rounded surfaces'], correctAnswer: 1, explanation: 'Magnetic grippers can only handle ferromagnetic materials (iron, steel, etc.).' },
      { id: 'ee-4', question: 'When calculating gripper force, a safety factor of 2-3 is used to account for:', options: ['Manufacturing tolerances', 'Acceleration forces and uncertainties', 'Material cost', 'Operator error'], correctAnswer: 1, explanation: 'The safety factor accounts for dynamic acceleration forces during robot motion and other uncertainties like surface condition variations.' },
      { id: 'ee-5', question: 'A higher friction coefficient between gripper and workpiece means:', options: ['More grip force needed', 'Less grip force needed', 'No effect on grip force', 'Faster operation'], correctAnswer: 1, explanation: 'Higher friction coefficient allows the same holding force with less grip force: F_grip ∝ 1/μ. Rubber pads (μ≈0.5) need less force than metal fingers (μ≈0.2).' }
    ]
  },

  'components-locomotion': {
    sections: [
      {
        title: 'Locomotion Devices Comparison',
        content: 'Robot locomotion devices provide the driving force for joint motion. Three main types are used: Electric, Hydraulic, and Pneumatic. Each has distinct advantages and limitations.',
        type: 'text'
      },
      {
        title: 'Electric vs Hydraulic vs Pneumatic',
        content: '',
        type: 'comparison',
        data: {
          headers: ['Parameter', 'Electric', 'Hydraulic', 'Pneumatic'],
          rows: [
            ['Power Source', 'AC/DC Motor', 'Hydraulic Pump + Oil', 'Air Compressor'],
            ['Power-to-Weight', 'Medium', 'Very High', 'Low'],
            ['Precision', 'Very High', 'Medium', 'Low'],
            ['Speed', 'High', 'Medium', 'Very High'],
            ['Force Output', 'Medium', 'Very High', 'Low'],
            ['Control', 'Excellent', 'Good', 'Poor'],
            ['Cleanliness', 'Clean', 'Oil Leaks Possible', 'Clean'],
            ['Maintenance', 'Low', 'High', 'Low'],
            ['Cost', 'Medium', 'High', 'Low'],
            ['Noise', 'Low', 'Medium', 'High'],
            ['Stiffness', 'High', 'Very High', 'Low (Compressible)'],
            ['Applications', 'Assembly, Precision', 'Heavy Industry', 'Fast Pick & Place']
          ]
        }
      },
      {
        title: 'Power Transmission Methods',
        content: `Power transmission converts actuator output to joint motion. The choice affects precision, backlash, and efficiency.

**Direct Drive**: Motor shaft directly connected to joint. Zero backlash, highest precision, highest bandwidth. Limited to low-torque, high-speed applications. Used in direct-drive robots and haptic devices.

**Gear Transmission**: Spur or helical gears reduce speed and increase torque. Compact and efficient. However, backlash (play between gear teeth) degrades precision. Typical gear ratios: 50:1 to 200:1 for industrial robots.

**Harmonic Drive**: Strain wave gear with zero backlash, high gear ratio (50:1 to 160:1) in a single stage. Compact and lightweight. The most common transmission in industrial robots. Slight compliance and hysteresis.

**Belt/Chain Drive**: Timing belts or roller chains transmit motion over distance. Used in SCARA robots and large-range linear axes. Low backlash with timing belts, higher with chains.

**Ball Screw**: Converts rotary to linear motion with high efficiency (>90%). Used in prismatic joints of Cartesian robots. Very precise but limited travel length.

**Lead Screw**: Simpler than ball screw but lower efficiency (30-50%) due to sliding friction. Self-locking capability (won't back-drive), useful for vertical axes.`,
        type: 'text'
      },
      {
        title: 'Actuator Selection Guidelines',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: '1. Determine Force/Torque', description: 'Calculate maximum required force/torque including payload, acceleration, and friction. Add 30-50% safety margin.' },
            { title: '2. Determine Speed', description: 'Calculate required joint velocity from cycle time requirements. Check actuator speed-torque curve.' },
            { title: '3. Choose Drive Type', description: 'Electric for precision, hydraulic for heavy loads, pneumatic for simple 2-position motion.' },
            { title: '4. Select Transmission', description: 'Harmonic drive for zero backlash, gears for cost, direct drive for bandwidth.' },
            { title: '5. Size the Motor', description: 'Match motor power rating to required torque × speed. Consider duty cycle and thermal limits.' },
            { title: '6. Verify Control Requirements', description: 'Ensure the actuator can be controlled to the required precision with available feedback devices.' }
          ]
        }
      }
    ],
    keyFormulas: [
      'P = τ × ω (power = torque × angular velocity)',
      'Gear ratio: ω_output = ω_input / N, τ_output = τ_input × N × η',
      'Ball screw: linear_force = (2π × torque) / lead × efficiency'
    ],
    keyTerms: [
      { term: 'Servo Motor', definition: 'Electric motor with built-in feedback for precise position control' },
      { term: 'Hydraulic Actuator', definition: 'Actuator using pressurized hydraulic fluid to generate linear or rotary motion' },
      { term: 'Pneumatic Actuator', definition: 'Actuator using compressed air to generate motion' },
      { term: 'Stiffness', definition: 'Resistance of an actuator to deflection under load' },
      { term: 'Harmonic Drive', definition: 'Strain wave gear providing zero backlash and high gear ratio in compact form' },
      { term: 'Backlash', definition: 'Lost motion in mechanical transmission due to clearance between mating parts' },
      { term: 'Ball Screw', definition: 'High-efficiency lead screw using recirculating ball bearings between screw and nut' },
      { term: 'Gear Ratio', definition: 'Ratio of input to output speed, inversely proportional to torque ratio' }
    ],
    quizQuestions: [
      { id: 'loc-1', question: 'Which actuator type provides the highest force output?', options: ['Electric', 'Hydraulic', 'Pneumatic', 'Stepper Motor'], correctAnswer: 1, explanation: 'Hydraulic actuators provide the highest force-to-weight ratio, making them ideal for heavy-duty applications.' },
      { id: 'loc-2', question: 'Pneumatic actuators are characterized by:', options: ['High precision', 'High force', 'High speed and low stiffness', 'Excellent controllability'], correctAnswer: 2, explanation: 'Pneumatic actuators are fast but have low stiffness due to air compressibility, making precise positioning difficult.' },
      { id: 'loc-3', question: 'For a precision assembly task requiring ±0.01mm accuracy, which actuator is best?', options: ['Pneumatic cylinder', 'Hydraulic cylinder', 'Electric servo motor', 'Air motor'], correctAnswer: 2, explanation: 'Electric servo motors provide the highest precision and controllability, essential for tight tolerance assembly.' },
      { id: 'loc-4', question: 'Harmonic drives are preferred in industrial robots because they offer:', options: ['Low cost', 'Zero backlash and high gear ratio', 'High speed', 'Simple maintenance'], correctAnswer: 1, explanation: 'Harmonic drives provide zero backlash and very high gear ratios (50:1 to 160:1) in a compact single-stage design, ideal for robot joints.' },
      { id: 'loc-5', question: 'A ball screw is used to convert:', options: ['Linear to rotary motion', 'Rotary to linear motion', 'Hydraulic to electric power', 'Digital to analog signals'], correctAnswer: 1, explanation: 'A ball screw converts rotary motion from a motor to precise linear motion, with high efficiency due to recirculating ball bearings.' }
    ]
  },

  'motion-analysis': {
    sections: [
      {
        title: 'Introduction to Motion Analysis',
        content: `Motion analysis in robotics involves studying the position, velocity, and acceleration of robot links and end effectors. It forms the foundation for understanding how robots move through space and how to control their motion precisely.

Motion analysis is essential for:
- **Path Planning**: Determining how to move from one position to another
- **Velocity Control**: Ensuring smooth motion without jerky transitions
- **Acceleration Management**: Preventing excessive forces on links and joints
- **Dynamic Analysis**: Computing forces and torques required for desired motions`,
        type: 'text'
      },
      {
        title: 'Coordinate Frames',
        content: `In robotics, we attach coordinate frames to each link of the robot. The relationship between these frames describes the robot's configuration. A coordinate frame is defined by three orthogonal axes (X, Y, Z) following the right-hand rule.

Every rigid body in space has a position (3 translations) and orientation (3 rotations), giving 6 DOF total. A coordinate frame attached to the body captures both:

**Position**: Described by a 3×1 vector p = [px, py, pz]ᵀ specifying the origin location relative to a reference frame.

**Orientation**: Described by a 3×3 rotation matrix R whose columns are the unit vectors of the body frame axes expressed in the reference frame.`,
        type: 'text'
      },
      {
        title: 'Types of Motion',
        content: '',
        type: 'interactive',
        data: {
          type: 'motion-types',
          items: [
            { title: 'Translation', description: 'Linear movement along one or more axes without rotation. All points of the body move in parallel paths. Described by a position vector.', icon: 'MoveHorizontal' },
            { title: 'Rotation', description: 'Angular movement about an axis. The orientation changes while one point (the axis) remains fixed. Described by a rotation matrix.', icon: 'RotateCw' },
            { title: 'Combined Motion', description: 'Simultaneous translation and rotation, which is the general case for robot end-effector motion. Requires both position and orientation description.', icon: 'Move3d' }
          ]
        }
      },
      {
        title: 'Position and Orientation Representation',
        content: `There are several ways to represent the position and orientation of a body in space:

**Position Vectors**: Simple 3×1 vectors [x, y, z]ᵀ describing translation from a reference origin. Intuitive but limited to position only.

**Rotation Matrices**: 3×3 orthogonal matrices (9 numbers, 6 constraints = 3 DOF). No singularities but over-parameterized. Useful for transformations.

**Euler Angles**: Three angles (e.g., roll-pitch-yaw). Intuitive and compact but suffer from gimbal lock at certain orientations.

**Quaternions**: Four-parameter representation. No singularities, efficient for interpolation. Used extensively in computer graphics and aerospace.

**Homogeneous Transformations**: 4×4 matrices combining rotation and translation. Standard in robotics for chaining transformations between coordinate frames.`,
        type: 'text'
      },
      {
        title: 'Velocity Analysis',
        content: `Velocity analysis extends position analysis to study how quickly robot links and end effectors move. There are two key concepts:

**Linear Velocity**: Rate of change of position, v = dp/dt. For a point rotating about an axis: v = ω × r, where ω is the angular velocity and r is the position vector from the axis.

**Angular Velocity**: Rate of change of orientation, represented as a 3×1 vector ω = [ωx, ωy, ωz]ᵀ. Each component represents rotation rate about the corresponding axis.

The Jacobian matrix J relates joint velocities to end-effector velocities:
ẋ = J(q) · q̇

where ẋ is the end-effector velocity, J is the Jacobian, and q̇ is the joint velocity vector.`,
        type: 'text'
      },
      {
        title: 'Degrees of Freedom (DOF) Analysis',
        content: `The number of degrees of freedom determines how independently a robot can move. Understanding DOF is critical for robot design and task planning.

**Grübler's Formula** for calculating DOF of a mechanism:
F = λ(n - j - 1) + Σfi

Where:
- F = number of DOF
- λ = 3 (planar) or 6 (spatial)
- n = number of links (including ground)
- j = number of joints
- fi = DOF contributed by joint i

**Common DOF counts**:
- 2D planar arm with 2 revolute joints: F = 3(3-2-1) + 2 = 2 DOF
- 3D 6R industrial robot: F = 6(7-6-1) + 6 = 6 DOF
- Human arm (7 DOF): Redundant for 6-DOF positioning tasks

**Classification by DOF**:
- **Under-actuated** (F < 6): Cannot reach all positions/orientations. E.g., 3-DOF planar arm
- **Fully-actuated** (F = 6): Can reach any position and orientation in workspace. E.g., standard 6R robot
- **Redundant** (F > 6): More DOF than needed. Can choose from infinite solutions. E.g., 7-DOF robot arm`,
        type: 'text'
      },
      {
        title: 'Acceleration Analysis',
        content: `Acceleration analysis is essential for computing the forces and torques required for dynamic robot control. It extends velocity analysis by considering the rate of change of velocity.

**Linear Acceleration**: a = dv/dt. For a rotating body: a = α × r + ω × (ω × r)
- The first term (α × r) is the tangential acceleration
- The second term (ω × (ω × r)) is the centripetal acceleration

**Angular Acceleration**: α = dω/dt, the rate of change of angular velocity.

**Jacobian Time Derivative**: The relationship between joint accelerations and end-effector accelerations involves the time derivative of the Jacobian:
ẍ = J(q)q̈ + J̇(q)q̇

This is crucial for computed torque control, where we need to compute the joint torques required for desired end-effector accelerations.

**Coriolis and Centrifugal Effects**: In multi-link robots, the acceleration of each link depends not just on its own joint acceleration but also on the velocities of other joints. These cross-coupling terms (Coriolis and centrifugal) make robot dynamics nonlinear.`,
        type: 'text'
      }
    ],
    keyFormulas: [
      'ẋ = J(q) · q̇ (Jacobian velocity relation)',
      'v = ω × r (linear velocity from rotation)',
      'a = α × r + ω × (ω × r) (linear acceleration)',
      'F = λ(n - j - 1) + Σfi (Grübler\'s formula)',
      'ẍ = J(q)q̈ + J̇(q)q̇ (acceleration relation)'
    ],
    keyTerms: [
      { term: 'Coordinate Frame', definition: 'A set of orthogonal axes that defines a reference for position and orientation' },
      { term: 'Translation', definition: 'Displacement where all points of a body move along parallel paths' },
      { term: 'Rotation', definition: 'Angular displacement about an axis' },
      { term: 'Right-Hand Rule', definition: 'Convention for defining coordinate frame orientation using the right hand' },
      { term: 'Euler Angles', definition: 'Three angles (roll, pitch, yaw) representing orientation; subject to gimbal lock' },
      { term: 'Quaternion', definition: 'Four-parameter orientation representation without singularities' },
      { term: 'Jacobian Matrix', definition: 'Matrix relating joint velocities to end-effector velocities: ẋ = J(q)·q̇' },
      { term: 'Angular Velocity', definition: 'Rate of change of orientation, represented as vector ω with components about each axis' },
      { term: 'Degrees of Freedom', definition: 'Number of independent parameters needed to specify a robot configuration' },
      { term: 'Grübler\'s Formula', definition: 'F = λ(n-j-1)+Σfi - formula for computing DOF of a mechanism' },
      { term: 'Redundancy', definition: 'Having more DOF than needed for a task, allowing multiple solutions' },
      { term: 'Coriolis Effect', definition: 'Cross-coupling acceleration term arising from motion of multiple joints simultaneously' },
      { term: 'Centripetal Acceleration', definition: 'ω × (ω × r) - acceleration directed toward the center of rotation' }
    ],
    quizQuestions: [
      { id: 'motion-1', question: 'What defines a coordinate frame in robotics?', options: ['A single point', 'Three orthogonal axes', 'One axis only', 'A plane'], correctAnswer: 1, explanation: 'A coordinate frame is defined by three mutually orthogonal axes (X, Y, Z) following the right-hand rule.' },
      { id: 'motion-2', question: 'In pure translation:', options: ['Orientation changes', 'All points move in parallel paths', 'A fixed axis exists', 'Angular velocity is non-zero'], correctAnswer: 1, explanation: 'In pure translation, all points of the body move along parallel paths with no change in orientation.' },
      { id: 'motion-3', question: 'The general motion of a robot end-effector is:', options: ['Pure translation', 'Pure rotation', 'Combined translation and rotation', 'No motion'], correctAnswer: 2, explanation: 'The general case for end-effector motion involves both translation (position) and rotation (orientation) simultaneously.' },
      { id: 'motion-4', question: 'How many degrees of freedom does a rigid body have in 3D space?', options: ['3', '4', '6', '9'], correctAnswer: 2, explanation: 'A rigid body in 3D space has 6 DOF: 3 for translation (x, y, z) and 3 for orientation (roll, pitch, yaw).' },
      { id: 'motion-5', question: 'Which orientation representation suffers from gimbal lock?', options: ['Rotation matrices', 'Euler angles', 'Quaternions', 'Homogeneous transforms'], correctAnswer: 1, explanation: 'Euler angles suffer from gimbal lock - a loss of one degree of freedom when two rotation axes align.' },
      { id: 'motion-6', question: 'The Jacobian matrix relates:', options: ['Position to orientation', 'Joint velocities to end-effector velocities', 'Force to torque', 'Mass to acceleration'], correctAnswer: 1, explanation: 'The Jacobian matrix J relates joint velocities q̇ to end-effector velocities ẋ: ẋ = J(q)·q̇' },
      { id: 'motion-7', question: 'A robot with 7 DOF is classified as:', options: ['Under-actuated', 'Fully-actuated', 'Redundant', 'Singular'], correctAnswer: 2, explanation: 'A 7-DOF robot has more degrees of freedom than the 6 needed for arbitrary position and orientation in 3D space, making it redundant.' },
      { id: 'motion-8', question: 'The centripetal acceleration component in robot dynamics is:', options: ['α × r', 'ω × (ω × r)', 'J · q̈', 'v × r'], correctAnswer: 1, explanation: 'The centripetal acceleration is ω × (ω × r), directed toward the axis of rotation, arising from circular motion.' }
    ]
  },

  'motion-transformations': {
    sections: [
      {
        title: 'Homogeneous Transformations',
        content: 'Homogeneous transformations combine rotation and translation into a single 4×4 matrix. This elegant mathematical framework allows us to represent the position and orientation of one coordinate frame relative to another.',
        type: 'text'
      },
      {
        title: 'Transformation Matrix Structure',
        content: 'A homogeneous transformation matrix T has the form:\n\nT = [R  p]\n    [0  1]\n\nwhere R is a 3×3 rotation matrix and p is a 3×1 position vector.',
        type: 'formula',
        data: {
          formulas: [
            'T = | r₁₁  r₁₂  r₁₃  pₓ |\n    | r₂₁  r₂₂  r₂₃  pᵧ |\n    | r₃₁  r₃₂  r₃₃  p_z |\n    |  0    0    0    1  |',
            'R_x(θ) = | 1    0      0   |\n         | 0  cos θ  -sin θ|\n         | 0  sin θ   cos θ|',
            'R_y(θ) = |  cos θ  0  sin θ |\n         |    0    1    0   |\n         | -sin θ  0  cos θ |',
            'R_z(θ) = | cos θ  -sin θ  0 |\n         | sin θ   cos θ  0 |\n         |   0       0    1 |'
          ]
        }
      },
      {
        title: 'Properties of Homogeneous Transformations',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: 'Composition', description: 'T_total = T₁ × T₂ — transformations are combined by matrix multiplication' },
            { title: 'Inverse', description: 'T⁻¹ = [Rᵀ  -Rᵀp; 0 1] — the inverse reverses the transformation' },
            { title: 'Non-Commutative', description: 'T₁ × T₂ ≠ T₂ × T₁ — order of transformations matters!' },
            { title: 'Determinant', description: 'det(T) = det(R) = 1 for proper rotations (orthonormal)' }
          ]
        }
      },
      {
        title: 'Compound Transformations in Practice',
        content: `When multiple transformations are chained, the order is critical. In robotics, we typically describe each frame relative to the previous one.

**Example: 3-Link Robot Arm**
To find the end-effector position relative to the base:
⁰T₃ = ⁰T₁ × ¹T₂ × ²T₃

Each transform describes the relationship between adjacent frames. Reading right to left: "Frame 3 expressed in frame 2, then frame 2 expressed in frame 1, then frame 1 expressed in frame 0 (base)."

**Interpretation Rules**:
- Pre-multiplying transforms the reference frame (changes coordinates)
- Post-multiplying transforms the body frame (changes the object)
- Always apply rotations/translations in the correct order

**Common Mistake**: Applying a rotation then a translation is NOT the same as applying a translation then a rotation. The translation direction is affected by any preceding rotation.`,
        type: 'text'
      }
    ],
    keyFormulas: [
      'T = | R₃ₓ₃  p₃ₓ₁ |',
      '    | 0₁ₓ₃    1    |',
      'R_x(θ): rotation about X-axis',
      'R_y(θ): rotation about Y-axis',
      'R_z(θ): rotation about Z-axis',
      'T⁻¹ = [Rᵀ  -Rᵀp; 0 1]',
      '⁰Tₙ = ⁰T₁ × ¹T₂ × ... × ⁿ⁻¹Tₙ'
    ],
    keyTerms: [
      { term: 'Homogeneous Transform', definition: '4×4 matrix combining rotation and translation in a unified representation' },
      { term: 'Rotation Matrix', definition: '3×3 orthogonal matrix with determinant 1 representing orientation' },
      { term: 'Position Vector', definition: '3×1 vector representing the translation from one frame to another' },
      { term: 'Frame Composition', definition: 'Combining multiple transformations through matrix multiplication' },
      { term: 'Pre-multiplication', definition: 'Multiplying a transform on the left, which changes the reference frame' },
      { term: 'Post-multiplication', definition: 'Multiplying a transform on the right, which changes the body frame' }
    ],
    quizQuestions: [
      { id: 'trans-1', question: 'A homogeneous transformation matrix is of size:', options: ['3×3', '3×4', '4×4', '4×3'], correctAnswer: 2, explanation: 'A homogeneous transformation matrix is 4×4, combining a 3×3 rotation matrix, a 3×1 position vector, and a 1×4 bottom row [0 0 0 1].' },
      { id: 'trans-2', question: 'Does T₁ × T₂ = T₂ × T₁?', options: ['Always', 'Never', 'Not in general', 'Only for pure translations'], correctAnswer: 2, explanation: 'In general, transformation multiplication is not commutative. The order of applying transformations matters.' },
      { id: 'trans-3', question: 'The inverse of a homogeneous transform T = [R p; 0 1] is:', options: ['[R -p; 0 1]', '[Rᵀ -Rᵀp; 0 1]', '[R⁻¹ -p; 0 1]', '[Rᵀ p; 0 1]'], correctAnswer: 1, explanation: 'The inverse is T⁻¹ = [Rᵀ -Rᵀp; 0 1], where Rᵀ is the transpose of R (since R is orthogonal).' },
      { id: 'trans-4', question: 'For a 3-link robot arm, the end-effector transform relative to the base is:', options: ['⁰T₁ + ¹T₂ + ²T₃', '⁰T₁ × ¹T₂ × ²T₃', '⁰T₃ × ¹T₂ × ²T₁', '⁰T₃ / ¹T₂'], correctAnswer: 1, explanation: 'The overall transform is the chain product of individual transforms: ⁰T₃ = ⁰T₁ × ¹T₂ × ²T₃.' },
      { id: 'trans-5', question: 'In a rotation matrix R_z(θ), the (1,1) element is:', options: ['sin θ', 'cos θ', '-sin θ', '1'], correctAnswer: 1, explanation: 'In R_z(θ), the (1,1) element is cos(θ), as the first row is [cos θ, -sin θ, 0].' }
    ]
  },

  'motion-problems': {
    sections: [
      {
        title: 'Numerical Problems: Homogeneous Transformations',
        content: 'Practice solving transformation problems to build intuition for robot motion analysis.',
        type: 'text'
      },
      {
        title: 'Practice Problem 1: Rotation Matrix',
        content: 'Find the rotation matrix for a rotation of 30° about the Z-axis.\n\nR_z(30°) = | cos30°  -sin30°  0 |\n           | sin30°   cos30°  0 |\n           |   0        0     1 |\n\n= | 0.866  -0.5   0 |\n  | 0.5     0.866 0 |\n  | 0       0     1 |',
        type: 'formula',
        data: {
          formulas: [
            'R_z(θ) = | cos θ  -sin θ  0 |',
            '         | sin θ   cos θ  0 |',
            '         |   0       0    1 |',
            'cos(30°) = 0.866, sin(30°) = 0.5'
          ]
        }
      },
      {
        title: 'Practice Problem 2: Combined Transformations',
        content: 'Frame {B} is translated by [3, 2, 0]ᵀ from frame {A}, then rotated 90° about Z. Find T_AB.\n\nT_AB = Trans(3,2,0) × Rot(z,90°)',
        type: 'formula',
        data: {
          formulas: [
            'Trans(3,2,0) = | 1 0 0 3 |',
            '               | 0 1 0 2 |',
            '               | 0 0 1 0 |',
            '               | 0 0 0 1 |',
            '',
            'Rot(z,90°) = | 0  -1  0  0 |',
            '             | 1   0  0  0 |',
            '             | 0   0  1  0 |',
            '             | 0   0  0  1 |',
            '',
            'T_AB = | 0  -1  0  3 |',
            '       | 1   0  0  2 |',
            '       | 0   0  1  0 |',
            '       | 0   0  0  1 |'
          ]
        }
      },
      {
        title: 'Practice Problem 3: Inverse Transform',
        content: `Given T_AB = [R p; 0 1], find T_BA (the transform from frame B to frame A).

Using the inverse formula: T_BA = T_AB⁻¹ = [Rᵀ  -Rᵀp; 0 1]

**Example**: Given T_AB with:
R = | 0  -1  0 |    p = | 3 |
    | 1   0  0 |        | 2 |
    | 0   0  1 |        | 0 |

**Step 1**: Compute Rᵀ
Rᵀ = |  0  1  0 |
      | -1  0  0 |
      |  0  0  1 |

**Step 2**: Compute -Rᵀp
-Rᵀp = -| 0  1  0 | × | 3 | = -| 2 | = | -2 |
        |-1  0  0 |   | 2 |    |-3 |   |  3 |
        | 0  0  1 |   | 0 |    | 0 |   |  0 |

**Step 3**: Assemble T_BA
T_BA = |  0  1  0  -2 |
       | -1  0  0   3 |
       |  0  0  1   0 |
       |  0  0  0   1 |`,
        type: 'text'
      },
      {
        title: 'Practice Problem 4: Rotating a Point',
        content: `A point P is at position [1, 2, 3]ᵀ in frame {A}. Frame {B} is obtained by rotating frame {A} by 60° about the Z-axis. Find the coordinates of P in frame {B}.

**Solution**: P_B = Rᵀ × P_A (since R transforms from B to A, Rᵀ transforms from A to B)

R_z(60°) = | cos60°  -sin60°  0 |   | 0.5   -0.866  0 |
           | sin60°   cos60°  0 | = | 0.866  0.5    0 |
           |   0        0     1 |   | 0      0      1 |

Rᵀ = |  0.5    0.866  0 |
     | -0.866  0.5    0 |
     |  0      0      1 |

P_B = Rᵀ × P_A = |  0.5    0.866  0 | × | 1 |   | 0.5+1.732+0 |   | 2.232 |
                  | -0.866  0.5    0 |   | 2 | = | -0.866+1+0  | = | 0.134 |
                  |  0      0      1 |   | 3 |   | 0+0+3       |   | 3.000 |

The point P is at [2.232, 0.134, 3.000]ᵀ in frame {B}.`,
        type: 'text'
      }
    ],
    keyFormulas: [
      'cos(30°) = 0.866',
      'sin(30°) = 0.5',
      'cos(45°) = 0.707',
      'sin(45°) = 0.707',
      'cos(60°) = 0.5',
      'sin(60°) = 0.866',
      'cos(90°) = 0',
      'sin(90°) = 1',
      'T⁻¹ = [Rᵀ  -Rᵀp; 0 1]',
      'P_B = Rᵀ × P_A (rotate point from frame A to frame B)'
    ],
    keyTerms: [
      { term: 'Coordinate Transform', definition: 'Conversion of a point or vector from one coordinate frame to another' },
      { term: 'Inverse Transform', definition: 'T⁻¹ = [Rᵀ -Rᵀp; 0 1] reverses the coordinate transformation' },
      { term: 'Active Rotation', definition: 'Physically rotating an object (changes the point coordinates in the same frame)' },
      { term: 'Passive Rotation', definition: 'Changing the reference frame (same point, different coordinate values)' }
    ],
    quizQuestions: [
      { id: 'mp-1', question: 'What is cos(60°)?', options: ['0', '0.5', '0.866', '1'], correctAnswer: 1, explanation: 'cos(60°) = 0.5' },
      { id: 'mp-2', question: 'For R_z(90°), what is the (1,1) element?', options: ['1', '0', '-1', '0.5'], correctAnswer: 1, explanation: 'R_z(90°)(1,1) = cos(90°) = 0' },
      { id: 'mp-3', question: 'If T₁ = Trans(1,0,0) and T₂ = Trans(0,1,0), then T₁×T₂ gives translation:', options: ['[1,0,0]', '[0,1,0]', '[1,1,0]', '[0,0,0]'], correctAnswer: 2, explanation: 'Pure translations commute, so the combined translation is [1+0, 0+1, 0+0] = [1,1,0].' },
      { id: 'mp-4', question: 'To find a point\'s coordinates in frame B given its coordinates in frame A and T_AB, you use:', options: ['P_B = R × P_A', 'P_B = Rᵀ × P_A', 'P_B = P_A × R', 'P_B = T_AB × P_A'], correctAnswer: 1, explanation: 'Since R transforms from B to A, the transpose Rᵀ transforms from A to B: P_B = Rᵀ × P_A.' },
      { id: 'mp-5', question: 'What is sin(60°)?', options: ['0', '0.5', '0.866', '1'], correctAnswer: 2, explanation: 'sin(60°) = 0.866 (or √3/2)' }
    ]
  },

  'kinematics-specifications': {
    sections: [
      {
        title: 'Specifications of Matrices in Robotics',
        content: 'In robotics, matrices are used to represent transformations, joint relationships, and kinematic chains. Understanding matrix specifications is crucial for analyzing and controlling robot motion.',
        type: 'text'
      },
      {
        title: 'Key Matrix Properties',
        content: '',
        type: 'interactive',
        data: {
          type: 'matrix-properties',
          items: [
            { title: 'Orthogonality', description: 'Rotation matrices are orthogonal: RᵀR = I. Columns are unit vectors that are mutually perpendicular.', icon: 'Grid3x3' },
            { title: 'Determinant = 1', description: 'Proper rotation matrices have det(R) = +1. This preserves volume and handedness.', icon: 'Hash' },
            { title: 'Inverse = Transpose', description: 'For orthogonal matrices: R⁻¹ = Rᵀ. This simplifies computations significantly.', icon: 'RotateCcw' },
            { title: 'Homogeneous Form', description: '4×4 matrices that combine rotation and translation: T = [R p; 0 1]', icon: 'LayoutGrid' }
          ]
        }
      },
      {
        title: 'Rotation Matrix Verification',
        content: `To verify that a 3×3 matrix R is a valid rotation matrix, check these conditions:

**1. Orthogonality**: RᵀR = I (the transpose times itself equals identity)
- Column vectors are mutually perpendicular: r₁·r₂ = 0, r₁·r₃ = 0, r₂·r₃ = 0
- Column vectors are unit length: |r₁| = |r₂| = |r₃| = 1

**2. Determinant**: det(R) = +1
- If det(R) = -1, it's a reflection (improper rotation)
- If det(R) ≠ ±1, it's not a valid rotation at all

**3. Right-Hand Rule**: The cross product of any two column vectors gives the third: r₁ × r₂ = r₃

**Example Verification**:
R = | 0.866  -0.5  0 |
    | 0.5     0.866 0 |
    | 0       0     1 |

Check: RᵀR = I ✓, det(R) = 0.866×0.866 - (-0.5)×0.5 = 0.75 + 0.25 = 1 ✓
This is a valid rotation (R_z(30°)).`,
        type: 'text'
      },
      {
        title: 'Common Matrix Operations in Robotics',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: 'Matrix Multiplication', description: 'Used to compose transforms. Order matters: A×B ≠ B×A. O(n³) for n×n matrices, but optimized algorithms exist.' },
            { title: 'Matrix Transpose', description: 'Swap rows and columns. For rotation matrices: Rᵀ = R⁻¹. O(n²) operation. Used for coordinate frame changes.' },
            { title: 'Matrix Inverse', description: 'For homogeneous transforms: T⁻¹ = [Rᵀ -Rᵀp; 0 1]. Avoids expensive general inverse computation.' },
            { title: 'Determinant', description: 'det(R) = +1 for rotations. Used to verify valid rotation matrices and detect singularities (det = 0).' },
            { title: 'Eigenvalue Decomposition', description: 'Rotation matrices have eigenvalues {1, e^(iθ), e^(-iθ)}. The eigenvector for λ=1 is the rotation axis.' }
          ]
        }
      }
    ],
    keyFormulas: [
      'RᵀR = I (orthogonality check)',
      'det(R) = +1 (proper rotation)',
      'R⁻¹ = Rᵀ (inverse equals transpose)',
      'T⁻¹ = [Rᵀ -Rᵀp; 0 1] (homogeneous inverse)'
    ],
    keyTerms: [
      { term: 'Orthogonal Matrix', definition: 'Matrix whose transpose equals its inverse: Rᵀ = R⁻¹' },
      { term: 'Proper Rotation', definition: 'Rotation with det(R) = +1 (preserves orientation)' },
      { term: 'Kinematic Chain', definition: 'Series of links and joints forming a robot manipulator' },
      { term: 'Improper Rotation', definition: 'Rotation with reflection: det(R) = -1' },
      { term: 'Identity Matrix', definition: 'Matrix with 1s on diagonal and 0s elsewhere; represents no transformation' },
      { term: 'Eigenvalue', definition: 'Scalar λ such that Av = λv for some non-zero vector v' }
    ],
    quizQuestions: [
      { id: 'spec-1', question: 'For a rotation matrix R, which is true?', options: ['det(R) = 0', 'Rᵀ = R⁻¹', 'R = Rᵀ', 'det(R) = -1'], correctAnswer: 1, explanation: 'Rotation matrices are orthogonal, meaning Rᵀ = R⁻¹.' },
      { id: 'spec-2', question: 'A proper rotation matrix has determinant:', options: ['-1', '0', '+1', '2'], correctAnswer: 2, explanation: 'Proper rotation matrices have det(R) = +1, preserving volume and handedness.' },
      { id: 'spec-3', question: 'If a 3×3 matrix has det(R) = -1, it represents:', options: ['A valid rotation', 'A reflection (improper rotation)', 'A translation', 'A scaling'], correctAnswer: 1, explanation: 'A determinant of -1 indicates a reflection (improper rotation), which reverses handedness and is not a valid rotation.' },
      { id: 'spec-4', question: 'To verify a matrix is a valid rotation, you check:', options: ['Only the determinant', 'RᵀR = I and det(R) = +1', 'R = Rᵀ', 'All elements are positive'], correctAnswer: 1, explanation: 'A valid rotation matrix must be orthogonal (RᵀR = I) AND have determinant +1.' },
      { id: 'spec-5', question: 'The inverse of a homogeneous transform T = [R p; 0 1] is computed as:', options: ['Full matrix inversion', '[Rᵀ -Rᵀp; 0 1]', '[R -p; 0 1]', '[I -p; 0 1]'], correctAnswer: 1, explanation: 'The efficient formula T⁻¹ = [Rᵀ -Rᵀp; 0 1] avoids expensive general matrix inversion by exploiting the properties of rotation matrices.' }
    ]
  },

  'kinematics-dh-notation': {
    sections: [
      {
        title: 'Denavit-Hartenberg (D-H) Convention',
        content: 'The D-H convention provides a systematic method for assigning coordinate frames to each link of a robot manipulator. It reduces the number of parameters needed to describe the relationship between consecutive frames from 6 to 4.',
        type: 'text'
      },
      {
        title: 'D-H Parameters',
        content: '',
        type: 'interactive',
        data: {
          type: 'dh-params',
          items: [
            { title: 'θᵢ (Joint Angle)', description: 'Rotation about Zᵢ₋₁ axis from Xᵢ₋₁ to Xᵢ. Variable for revolute joints.', symbol: 'θ' },
            { title: 'dᵢ (Link Offset)', description: 'Distance along Zᵢ₋₁ from origin of frame {i-1} to intersection with Xᵢ. Variable for prismatic joints.', symbol: 'd' },
            { title: 'aᵢ (Link Length)', description: 'Distance along Xᵢ from intersection of Zᵢ₋₁ and Xᵢ to origin of frame {i}. Always constant.', symbol: 'a' },
            { title: 'αᵢ (Link Twist)', description: 'Rotation about Xᵢ from Zᵢ₋₁ to Zᵢ. Always constant.', symbol: 'α' }
          ]
        }
      },
      {
        title: 'D-H Transformation Matrix',
        content: 'The transformation from frame {i-1} to frame {i} using D-H parameters is:\n\nᵢ⁻¹Tᵢ = Rot(z,θᵢ) × Trans(0,0,dᵢ) × Trans(aᵢ,0,0) × Rot(x,αᵢ)',
        type: 'formula',
        data: {
          formulas: [
            'ᵢ⁻¹Tᵢ = | cθᵢ  -sθᵢcαᵢ   sθᵢsαᵢ   aᵢcθᵢ |',
            '        | sθᵢ   cθᵢcαᵢ  -cθᵢsαᵢ   aᵢsθᵢ |',
            '        |  0     sαᵢ      cαᵢ       dᵢ    |',
            '        |  0      0        0         1     |'
          ]
        }
      },
      {
        title: 'D-H Parameter Assignment Steps',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: 'Step 1: Number Joints', description: 'Number the joints from 1 to n, starting from the base' },
            { title: 'Step 2: Assign Z-axes', description: 'Assign Zᵢ along the axis of joint i+1' },
            { title: 'Step 3: Assign Origins', description: 'Locate origin at intersection of Zᵢ and common normal' },
            { title: 'Step 4: Assign X-axes', description: 'Assign Xᵢ along common normal between Zᵢ₋₁ and Zᵢ' },
            { title: 'Step 5: Assign Y-axes', description: 'Complete right-hand coordinate system' },
            { title: 'Step 6: Fill D-H Table', description: 'Determine θ, d, a, α for each joint from the frame positions' }
          ]
        }
      }
    ],
    keyFormulas: [
      'ᵢ⁻¹Tᵢ = Rot(z,θ) × Trans(0,0,d) × Trans(a,0,0) × Rot(x,α)',
      '4 parameters per joint instead of 6'
    ],
    keyTerms: [
      { term: 'D-H Parameters', definition: 'Four parameters (θ, d, a, α) that describe the relationship between consecutive link frames' },
      { term: 'Common Normal', definition: 'Line perpendicular to both Zᵢ₋₁ and Zᵢ axes' },
      { term: 'Link Length (a)', definition: 'Shortest distance between Zᵢ₋₁ and Zᵢ axes' },
      { term: 'Link Twist (α)', definition: 'Angle from Zᵢ₋₁ to Zᵢ about Xᵢ' },
      { term: 'Joint Variable', definition: 'The variable D-H parameter: θ for revolute joints, d for prismatic joints' },
      { term: 'Link Offset (d)', definition: 'Distance along Zᵢ₋₁ from Xᵢ₋₁ to Xᵢ; variable for prismatic joints' }
    ],
    quizQuestions: [
      { id: 'dh-1', question: 'How many parameters does the D-H convention use per joint?', options: ['2', '3', '4', '6'], correctAnswer: 2, explanation: 'D-H convention uses 4 parameters per joint: θ (joint angle), d (link offset), a (link length), α (link twist).' },
      { id: 'dh-2', question: 'Which D-H parameter is variable for a revolute joint?', options: ['a', 'd', 'α', 'θ'], correctAnswer: 3, explanation: 'For a revolute joint, θ (joint angle) is the variable parameter, while a, d, and α are constants.' },
      { id: 'dh-3', question: 'The link length (a) represents:', options: ['Rotation about Z', 'Distance along Z', 'Shortest distance between Z axes', 'Rotation about X'], correctAnswer: 2, explanation: 'The link length a is the shortest distance (along common normal) between consecutive Z axes.' },
      { id: 'dh-4', question: 'The link twist (α) is measured about which axis?', options: ['Zᵢ₋₁', 'Zᵢ', 'Xᵢ', 'Yᵢ'], correctAnswer: 2, explanation: 'The link twist α is the angle from Zᵢ₋₁ to Zᵢ measured about the Xᵢ axis.' },
      { id: 'dh-5', question: 'For a prismatic joint, which D-H parameter is variable?', options: ['θ', 'd', 'a', 'α'], correctAnswer: 1, explanation: 'For a prismatic (linear) joint, d (link offset) is the variable parameter, while θ, a, and α are constants.' }
    ]
  },

  'kinematics-forward': {
    sections: [
      {
        title: 'Forward Kinematics',
        content: `Forward kinematics computes the position and orientation of the end effector given the joint variables (angles or displacements). Using D-H parameters, we chain the individual joint transformations to get the overall transformation.

Forward kinematics is the simpler of the two kinematics problems - it always has a unique solution. Given joint angles θ₁, θ₂, ..., θₙ, we can always compute exactly where the end effector will be.`,
        type: 'text'
      },
      {
        title: 'Forward Kinematics Procedure',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: '1. Assign D-H Frames', description: 'Assign coordinate frames to each link using D-H convention' },
            { title: '2. Create D-H Table', description: 'Fill in the D-H parameter table with θ, d, a, α values for each joint' },
            { title: '3. Compute Individual Transforms', description: 'Calculate ᵢ⁻¹Tᵢ for each joint using the D-H matrix formula' },
            { title: '4. Chain Transforms', description: 'Multiply all transforms: ⁰Tₙ = ⁰T₁ × ¹T₂ × ... × ⁿ⁻¹Tₙ' },
            { title: '5. Extract Position', description: 'Position vector p = [⁰Tₙ(1,4), ⁰Tₙ(2,4), ⁰Tₙ(3,4)]ᵀ' },
            { title: '6. Extract Orientation', description: 'Rotation matrix R = ⁰Tₙ(1:3, 1:3). Can convert to Euler angles if needed.' }
          ]
        }
      },
      {
        title: 'Example: 2-Link Planar Arm',
        content: 'For a 2-link planar arm with link lengths L₁ and L₂:\n\nx = L₁cos(θ₁) + L₂cos(θ₁+θ₂)\ny = L₁sin(θ₁) + L₂sin(θ₁+θ₂)\nφ = θ₁ + θ₂',
        type: 'formula',
        data: {
          formulas: [
            'x = L₁cos(θ₁) + L₂cos(θ₁+θ₂)',
            'y = L₁sin(θ₁) + L₂sin(θ₁+θ₂)',
            'φ = θ₁ + θ₂ (end-effector orientation)',
            '',
            'D-H Table for 2-link arm:',
            '| Joint |  θ  | d |  a  | α |',
            '|   1   | θ₁  | 0 | L₁  | 0 |',
            '|   2   | θ₂  | 0 | L₂  | 0 |'
          ]
        }
      },
      {
        title: 'Worked Example: 2-Link Arm Calculation',
        content: `Given: L₁ = 300mm, L₂ = 200mm, θ₁ = 30°, θ₂ = 45°

**Step 1**: Convert to radians if needed (cos/sin work with degrees or radians)
θ₁ = 30°, θ₂ = 45°

**Step 2**: Calculate end-effector position
x = L₁cos(30°) + L₂cos(30°+45°)
x = 300(0.866) + 200(0.259)
x = 259.8 + 51.8 = 311.6mm

y = L₁sin(30°) + L₂sin(30°+45°)
y = 300(0.500) + 200(0.966)
y = 150.0 + 193.2 = 343.2mm

**Step 3**: Calculate end-effector orientation
φ = θ₁ + θ₂ = 30° + 45° = 75°

**Result**: End effector is at (311.6, 343.2)mm with orientation 75°`,
        type: 'text'
      },
      {
        title: 'Forward Kinematics Properties',
        content: '',
        type: 'interactive',
        data: {
          type: 'characteristics',
          items: [
            { title: 'Unique Solution', description: 'For any set of joint angles, there is exactly one end-effector position. No ambiguity.', icon: 'Target' },
            { title: 'Computational Simplicity', description: 'Just matrix multiplication. Can be computed in O(n) time for n joints.', icon: 'Zap' },
            { title: 'No Singularities', description: 'FK always produces a valid result regardless of joint configuration.', icon: 'ShieldAlert' },
            { title: 'Joint Space → Task Space', description: 'Maps from joint variables (angles/displacements) to Cartesian position/orientation.', icon: 'ArrowRight' }
          ]
        }
      },
      {
        title: 'Worked Example: 3-Link Planar Arm',
        content: `For a 3-link planar arm with link lengths L₁, L₂, L₃ and joint angles θ₁, θ₂, θ₃:

**D-H Table:**
| Joint |  θ  | d |  a  | α |
|   1   | θ₁  | 0 | L₁  | 0 |
|   2   | θ₂  | 0 | L₂  | 0 |
|   3   | θ₃  | 0 | L₃  | 0 |

**Forward Kinematics Equations:**
x = L₁cos(θ₁) + L₂cos(θ₁+θ₂) + L₃cos(θ₁+θ₂+θ₃)
y = L₁sin(θ₁) + L₂sin(θ₁+θ₂) + L₃sin(θ₁+θ₂+θ₃)
φ = θ₁ + θ₂ + θ₃ (end-effector orientation)

**Numerical Example**: L₁ = 200mm, L₂ = 150mm, L₃ = 100mm, θ₁ = 30°, θ₂ = 45°, θ₃ = -20°

**Step 1**: Compute cumulative angles
θ₁ = 30°, θ₁+θ₂ = 75°, θ₁+θ₂+θ₃ = 55°

**Step 2**: Calculate end-effector position
x = 200cos(30°) + 150cos(75°) + 100cos(55°)
x = 200(0.866) + 150(0.259) + 100(0.574)
x = 173.2 + 38.8 + 57.4 = 269.4mm

y = 200sin(30°) + 150sin(75°) + 100sin(55°)
y = 200(0.500) + 150(0.966) + 100(0.819)
y = 100.0 + 144.9 + 81.9 = 326.8mm

**Step 3**: Calculate orientation
φ = 30° + 45° + (-20°) = 55°

**Result**: End effector is at (269.4, 326.8)mm with orientation 55°`,
        type: 'text'
      }
    ],
    keyFormulas: [
      '⁰Tₙ = ⁰T₁ × ¹T₂ × ... × ⁿ⁻¹Tₙ',
      'x = L₁cos(θ₁) + L₂cos(θ₁+θ₂)',
      'y = L₁sin(θ₁) + L₂sin(θ₁+θ₂)',
      'φ = θ₁ + θ₂ (2-link planar arm)',
      'x = Σ Lᵢcos(θ₁+...+θᵢ) (n-link planar arm)',
      'y = Σ Lᵢsin(θ₁+...+θᵢ) (n-link planar arm)',
      'φ = θ₁ + θ₂ + ... + θₙ (n-link planar arm orientation)'
    ],
    keyTerms: [
      { term: 'Forward Kinematics', definition: 'Computing end-effector position and orientation from given joint variables' },
      { term: 'Joint Space', definition: 'Space defined by joint variables (angles for revolute, displacements for prismatic joints)' },
      { term: 'Task Space (Cartesian Space)', definition: 'Space defined by end-effector position and orientation in Cartesian coordinates' },
      { term: 'Kinematic Chain', definition: 'Series of links and joints forming the robot structure from base to end-effector' },
      { term: 'Homogeneous Transform Chain', definition: 'Product of individual joint transforms: ⁰Tₙ = ⁰T₁ × ¹T₂ × ... × ⁿ⁻¹Tₙ' },
      { term: 'Cumulative Angle', definition: 'Sum of joint angles from base to current joint, used in planar arm FK' }
    ],
    quizQuestions: [
      { id: 'fk-1', question: 'Forward kinematics solves for:', options: ['Joint angles from end-effector position', 'End-effector position from joint angles', 'Joint torques from positions', 'Link lengths from angles'], correctAnswer: 1, explanation: 'Forward kinematics computes end-effector position and orientation given the joint variables.' },
      { id: 'fk-2', question: 'For a 2-link arm with L₁=1, L₂=1, θ₁=90°, θ₂=0°, the end-effector is at:', options: ['(1, 1)', '(0, 2)', '(2, 0)', '(0, 1)'], correctAnswer: 1, explanation: 'x = cos(90°) + cos(90°) = 0, y = sin(90°) + sin(90°) = 2. End-effector at (0, 2).' },
      { id: 'fk-3', question: 'The overall transform ⁰Tₙ is computed by:', options: ['Adding all transforms', 'Multiplying all transforms in order', 'Averaging all transforms', 'Subtracting consecutive transforms'], correctAnswer: 1, explanation: 'The overall transform is the chain product: ⁰Tₙ = ⁰T₁ × ¹T₂ × ... × ⁿ⁻¹Tₙ' },
      { id: 'fk-4', question: 'Forward kinematics always has:', options: ['Multiple solutions', 'No solution', 'A unique solution', 'Infinite solutions'], correctAnswer: 2, explanation: 'Unlike inverse kinematics, forward kinematics always has exactly one solution for any given set of joint variables.' },
      { id: 'fk-5', question: 'In the 2-link planar arm, the end-effector orientation φ equals:', options: ['θ₁', 'θ₂', 'θ₁ + θ₂', 'θ₁ - θ₂'], correctAnswer: 2, explanation: 'For a 2-link planar arm, the end-effector orientation is the sum of both joint angles: φ = θ₁ + θ₂.' },
      { id: 'fk-6', question: 'The position vector of the end effector is extracted from the homogeneous transform as:', options: ['The first column', 'The first row', 'The fourth column (top 3 elements)', 'The diagonal elements'], correctAnswer: 2, explanation: 'In T = [R p; 0 1], the position vector p is in the fourth column, rows 1-3: p = [T(1,4), T(2,4), T(3,4)]ᵀ' },
      { id: 'fk-7', question: 'For a 3-link planar arm, the end-effector orientation is:', options: ['θ₁', 'θ₁ + θ₂', 'θ₁ + θ₂ + θ₃', 'θ₃ only'], correctAnswer: 2, explanation: 'For an n-link planar arm, the end-effector orientation equals the sum of all joint angles: φ = θ₁ + θ₂ + ... + θₙ.' },
      { id: 'fk-8', question: 'The computational complexity of forward kinematics for n joints is:', options: ['O(n²)', 'O(n)', 'O(2ⁿ)', 'O(n!)'], correctAnswer: 1, explanation: 'Forward kinematics requires multiplying n transformation matrices in sequence, giving O(n) complexity.' }
    ]
  },

  'kinematics-inverse': {
    sections: [
      {
        title: 'Inverse Kinematics',
        content: 'Inverse kinematics computes the joint variables required to place the end effector at a desired position and orientation. This is the reverse of forward kinematics and is generally more complex due to multiple solutions and nonlinear equations.',
        type: 'text'
      },
      {
        title: 'Methods for Solving Inverse Kinematics',
        content: '',
        type: 'interactive',
        data: {
          type: 'ik-methods',
          items: [
            { title: 'Analytical/Closed-form', description: 'Direct algebraic solution. Fast and exact. Only works for simple robot geometries (≤6 DOF with special structures).', icon: 'FunctionSquare' },
            { title: 'Geometric', description: 'Uses geometric relationships and trigonometry to find joint angles. Suitable for planar and simple 3D robots.', icon: 'Triangle' },
            { title: 'Numerical/Iterative', description: 'Iterative algorithms (Newton-Raphson, Jacobian-based). Works for any robot but slower and may not find all solutions.', icon: 'IterationCw' },
            { title: 'Jacobian Method', description: 'Uses the Jacobian matrix: q̇ = J⁻¹ẋ. Computes joint velocities from end-effector velocity.', icon: 'Table' }
          ]
        }
      },
      {
        title: '2-Link Planar Arm: Inverse Kinematics',
        content: 'Given desired position (x, y) and link lengths L₁, L₂:\n\ncos(θ₂) = (x² + y² - L₁² - L₂²) / (2L₁L₂)\nθ₂ = ±arccos(cos θ₂)  [elbow up/down]\nθ₁ = atan2(y, x) - atan2(L₂sinθ₂, L₁ + L₂cosθ₂)',
        type: 'formula',
        data: {
          formulas: [
            'cos(θ₂) = (x² + y² - L₁² - L₂²) / (2L₁L₂)',
            'θ₂ = ±arccos(C₂)  → Two solutions!',
            'θ₁ = atan2(y,x) - atan2(L₂sinθ₂, L₁+L₂cosθ₂)',
            '',
            'Elbow UP: θ₂ > 0',
            'Elbow DOWN: θ₂ < 0',
            '',
            'Reachability check:',
            'x² + y² ≤ (L₁ + L₂)²  (within workspace)',
            'x² + y² ≥ (L₁ - L₂)²  (outside inner boundary)'
          ]
        }
      },
      {
        title: 'Worked Example: IK Calculation',
        content: `Given: L₁ = 300mm, L₂ = 200mm, target = (311.6, 343.2)mm

**Step 1**: Check reachability
x² + y² = 311.6² + 343.2² = 97,094.56 + 117,786.24 = 214,880.8
(L₁+L₂)² = 500² = 250,000 ✓ (reachable)
(L₁-L₂)² = 100² = 10,000 ✓ (outside inner boundary)

**Step 2**: Calculate θ₂
cos(θ₂) = (214,880.8 - 90,000 - 40,000) / (2×300×200)
cos(θ₂) = 84,880.8 / 120,000 = 0.7073
θ₂ = ±arccos(0.7073) = ±45.03°

**Step 3**: Calculate θ₁ (for elbow-up, θ₂ = +45.03°)
θ₁ = atan2(343.2, 311.6) - atan2(200×sin(45.03°), 300+200×cos(45.03°))
θ₁ = 47.79° - atan2(141.4, 441.4)
θ₁ = 47.79° - 17.76° = 30.03° ≈ 30° ✓

**Result**: θ₁ = 30°, θ₂ = 45° (matches our FK example!)`,
        type: 'text'
      },
      {
        title: 'Jacobian and Singularities',
        content: `The Jacobian matrix J is crucial for both velocity analysis and inverse kinematics:

**Jacobian Definition**: The Jacobian relates joint velocities to end-effector velocities:
ẋ = J(q) · q̇

**Singularity**: When det(J) = 0, the robot loses one or more degrees of freedom. This means:
- Some end-effector velocities become impossible to achieve
- Joint velocities approach infinity for finite end-effector velocities
- The robot is at a singular configuration

**Common Singularities**:
- **Fully Extended**: Arm stretched straight out (boundary of workspace)
- **Fully Folded**: Arm folded back on itself
- **Wrist Singularity**: In 6-DOF robots, when two wrist axes align

**Dexterity**: The manipulability measure w = √(det(J·Jᵀ)) indicates how far the robot is from a singularity. Higher is better.`,
        type: 'text'
      },
      {
        title: 'Numerical Methods for Inverse Kinematics',
        content: `For complex robots where analytical solutions don't exist, numerical iterative methods are used:

**1. Newton-Raphson Method**
- Start with an initial guess q₀
- Iteratively update: q_{k+1} = q_k + J⁻¹(q_k) · (x_d - f(q_k))
- Converges quickly near the solution but may diverge from poor initial guesses
- Requires computing J⁻¹ at each iteration

**2. Jacobian Transpose Method**
- Update: Δq = α · Jᵀ · (x_d - x_current)
- No matrix inversion needed (more stable)
- Slower convergence than Newton-Raphson
- Works well when near singularities

**3. Damped Least Squares (Levenberg-Marquardt)**
- Update: Δq = Jᵀ(JJᵀ + λ²I)⁻¹ · (x_d - x_current)
- Damping factor λ prevents instability near singularities
- Balances between Newton-Raphson and gradient descent
- Most widely used in practice for robustness

**4. Cyclic Coordinate Descent (CCD)**
- Adjust one joint at a time, from end-effector to base
- Each joint rotates to minimize distance to target
- Simple to implement, popular in computer animation
- Does not guarantee optimal solution`,
        type: 'text'
      },
      {
        title: 'IK for 6-DOF Industrial Robots',
        content: `Standard 6-DOF industrial robots (e.g., PUMA 560, KUKA, FANUC) have a specific structure that allows analytical IK solutions:

**Structure**: 3 shoulder/elbow joints + 3 wrist joints
- The spherical wrist (last 3 joints intersect at a point) decouples the problem
- This is known as the "spherical wrist" assumption

**Decoupled Solution**:
**Step 1: Position** - Solve for first 3 joints (θ₁, θ₂, θ₃) to place the wrist center at the desired position. This is equivalent to a 3-DOF positioning sub-problem.

**Step 2: Orientation** - Solve for last 3 joints (θ₄, θ₅, θ₆) to achieve the desired orientation. Since the wrist axes intersect, orientation is independent of position.

**Number of Solutions**: A standard 6R robot with spherical wrist has up to 8 solutions (2³ = 8):
- Shoulder left/right (2 choices)
- Elbow up/down (2 choices)
- Wrist flip (2 choices)

The correct solution is selected based on joint limits, proximity to current configuration, and collision avoidance.`,
        type: 'text'
      }
    ],
    keyFormulas: [
      'cos(θ₂) = (x² + y² - L₁² - L₂²) / (2L₁L₂)',
      'θ₂ = ±arccos(C₂)',
      'θ₁ = atan2(y,x) - atan2(L₂s₂, L₁+L₂c₂)',
      'w = √(det(J·Jᵀ)) (manipulability measure)',
      'det(J) = 0 at singularity',
      'q_{k+1} = q_k + J⁻¹(x_d - f(q_k)) (Newton-Raphson)',
      'Δq = Jᵀ(JJᵀ + λ²I)⁻¹ · e (Damped Least Squares)'
    ],
    keyTerms: [
      { term: 'Inverse Kinematics', definition: 'Computing joint variables from desired end-effector position and orientation' },
      { term: 'Elbow Up/Down', definition: 'Two possible configurations of a 2-link arm reaching the same point' },
      { term: 'Singularity', definition: 'Configuration where the Jacobian determinant is zero and the robot loses DOF' },
      { term: 'Jacobian Matrix', definition: 'Matrix that maps joint velocities to end-effector velocities' },
      { term: 'Manipulability', definition: 'Measure w = √(det(J·Jᵀ)) indicating dexterity at a configuration' },
      { term: 'Redundancy', definition: 'Having more DOF than needed for a task, providing multiple IK solutions' },
      { term: 'Workspace Boundary', definition: 'Maximum reach of the robot arm where it encounters singularities' },
      { term: 'Spherical Wrist', definition: 'Wrist design where last 3 joint axes intersect at a point, enabling decoupled IK' },
      { term: 'Damped Least Squares', definition: 'Numerical IK method using damping factor λ for stability near singularities' },
      { term: 'Newton-Raphson Method', definition: 'Iterative numerical method for solving nonlinear equations using Jacobian inverse' },
      { term: 'CCD', definition: 'Cyclic Coordinate Descent - iterative IK method adjusting one joint at a time' }
    ],
    quizQuestions: [
      { id: 'ik-1', question: 'Inverse kinematics generally has:', options: ['Always one unique solution', 'No solution', 'Multiple possible solutions', 'Infinite solutions only'], correctAnswer: 2, explanation: 'Inverse kinematics can have zero, one, or multiple solutions depending on the target position and robot configuration.' },
      { id: 'ik-2', question: 'The two solutions of a 2-link planar arm IK are called:', options: ['Left and right', 'Up and down', 'Elbow up and elbow down', 'Forward and backward'], correctAnswer: 2, explanation: 'The two solutions correspond to elbow-up (θ₂ > 0) and elbow-down (θ₂ < 0) configurations.' },
      { id: 'ik-3', question: 'If x²+y² > (L₁+L₂)², the target is:', options: ['Inside workspace', 'On workspace boundary', 'Outside workspace (unreachable)', 'At the origin'], correctAnswer: 2, explanation: 'If x²+y² > (L₁+L₂)², the target is beyond the maximum reach of the arm, so no solution exists.' },
      { id: 'ik-4', question: 'A robot singularity occurs when:', options: ['The robot is at maximum speed', 'det(J) = 0', 'All joints are at zero angle', 'The motor is not powered'], correctAnswer: 1, explanation: 'A singularity occurs when the Jacobian determinant is zero, meaning the robot loses one or more degrees of freedom at that configuration.' },
      { id: 'ik-5', question: 'The atan2 function is preferred over arctan in IK because:', options: ['It is faster to compute', 'It handles all four quadrants correctly', 'It gives smaller angles', 'It avoids division by zero only'], correctAnswer: 1, explanation: 'atan2(y,x) returns the correct angle in all four quadrants [-π, π], unlike arctan(y/x) which only returns [-π/2, π/2].' },
      { id: 'ik-6', question: 'A redundant robot has:', options: ['Fewer DOF than needed', 'Exactly the required DOF', 'More DOF than needed for the task', 'No DOF at all'], correctAnswer: 2, explanation: 'A redundant robot has more degrees of freedom than needed for a task, providing flexibility in choosing from infinite IK solutions.' },
      { id: 'ik-7', question: 'The Damped Least Squares method adds a damping factor λ to:', options: ['Speed up convergence', 'Prevent instability near singularities', 'Avoid computing the Jacobian', 'Increase the number of solutions'], correctAnswer: 1, explanation: 'The damping factor λ in DLS prevents large joint velocity commands when near singularities, trading accuracy for stability.' },
      { id: 'ik-8', question: 'A 6-DOF robot with a spherical wrist has up to how many IK solutions?', options: ['2', '4', '8', '16'], correctAnswer: 2, explanation: 'A standard 6R robot with spherical wrist can have up to 8 solutions: shoulder (2) × elbow (2) × wrist (2) = 8.' }
    ]
  },

  'trajectory-planning': {
    sections: [
      {
        title: 'Trajectory Planning',
        content: 'Trajectory planning determines the path and timing of robot motion from start to goal position. A good trajectory ensures smooth motion, respects joint limits, and minimizes time or energy.',
        type: 'text'
      },
      {
        title: 'Types of Trajectory Planning',
        content: '',
        type: 'interactive',
        data: {
          type: 'trajectory-types',
          items: [
            { title: 'Joint Space Planning', description: 'Plan in joint coordinates. Simpler, no singularities, but straight-line Cartesian path not guaranteed.', icon: 'Spline' },
            { title: 'Cartesian Space Planning', description: 'Plan in task coordinates. Straight-line end-effector path, but may encounter singularities.', icon: 'Move' },
            { title: 'Point-to-Point (PTP)', description: 'Move from start to goal without constraints on intermediate path. Fastest method.', icon: 'ArrowRight' },
            { title: 'Continuous Path (CP)', description: 'End-effector must follow a specific path. Required for welding, painting, cutting.', icon: 'Waypoints' }
          ]
        }
      },
      {
        title: 'Cubic Polynomial Trajectory',
        content: 'Cubic polynomial trajectory ensures smooth position and velocity:\n\nθ(t) = a₀ + a₁t + a₂t² + a₃t³\n\nWith boundary conditions:\nθ(0) = θ₀, θ(tf) = θf\nθ̇(0) = 0, θ̇(tf) = 0',
        type: 'formula',
        data: {
          formulas: [
            'θ(t) = a₀ + a₁t + a₂t² + a₃t³',
            'a₀ = θ₀',
            'a₁ = 0 (zero initial velocity)',
            'a₂ = 3(θf - θ₀)/tf²',
            'a₃ = -2(θf - θ₀)/tf³'
          ]
        }
      },
      {
        title: 'Quintic Polynomial Trajectory',
        content: `When smooth acceleration is also required, a quintic (5th-order) polynomial provides continuous acceleration profiles. This is essential for high-speed robots where jerky accelerations can cause vibration and tracking errors.

θ(t) = a₀ + a₁t + a₂t² + a₃t³ + a₄t⁴ + a₅t⁵

With 6 boundary conditions (position, velocity, and acceleration at both endpoints):
θ(0) = θ₀, θ(tf) = θf
θ̇(0) = v₀,  θ̇(tf) = vf
θ̈(0) = a₀,  θ̈(tf) = af

The quintic polynomial eliminates acceleration discontinuities that occur with cubic polynomials, resulting in smoother motion and reduced mechanical wear.`,
        type: 'text'
      },
      {
        title: 'Via-Point Trajectory Planning',
        content: `When a robot must pass through intermediate points (via points), we use multi-segment trajectory planning. Each segment between consecutive points is a separate polynomial.

**Approach 1: Separate Cubic Segments**
- Fit a cubic polynomial between each pair of consecutive points
- Set velocity at via points to zero → causes stops (not smooth)
- Better: Set velocities at via points to average of neighboring slopes

**Approach 2: Linear Segments with Parabolic Blends (LSPB)**
- Linear motion between via points for constant velocity segments
- Parabolic blends at transitions for smooth velocity changes
- Also called trapezoidal velocity profile

**Approach 3: B-Spline Trajectory**
- Smooth curve passing through or near all via points
- Continuous velocity, acceleration, and jerk
- More computationally complex but produces the smoothest paths`,
        type: 'text'
      },
      {
        title: 'Trapezoidal Velocity Profile (LSPB)',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: '1. Acceleration Phase', description: 'Constant acceleration from rest: θ(t) = θ₀ + ½at². Velocity increases linearly from 0 to v_max.' },
            { title: '2. Constant Velocity Phase', description: 'Cruise at maximum velocity: θ(t) = θ₁ + v_max·t. Position changes linearly.' },
            { title: '3. Deceleration Phase', description: 'Constant deceleration to rest: θ(t) = θ₂ + v_max·t - ½at². Velocity decreases linearly to 0.' },
            { title: 'Design Parameters', description: 'Choose v_max and acceleration a. Ensure v_max and a are achievable by the motor. Total time tf = ta + tc + td.' },
            { title: 'Constraint', description: 'The area under the velocity profile must equal the total displacement: Δθ = ½·ta·v_max + tc·v_max + ½·td·v_max' }
          ]
        }
      }
    ],
    keyFormulas: [
      'θ(t) = a₀ + a₁t + a₂t² + a₃t³ (cubic)',
      'θ(t) = a₀ + a₁t + a₂t² + a₃t³ + a₄t⁴ + a₅t⁵ (quintic)',
      'a₂ = 3(θf - θ₀)/tf², a₃ = -2(θf - θ₀)/tf³',
      'v_max = (θf - θ₀)/tf + a·tf/4 (LSPB)',
      'Δθ = ½·ta·v_max + tc·v_max + ½·td·v_max (trapezoidal)'
    ],
    keyTerms: [
      { term: 'Trajectory', definition: 'Time history of position, velocity, and acceleration for each DOF' },
      { term: 'Joint Space', definition: 'Space defined by joint variables (angles/displacements)' },
      { term: 'Cartesian Space', definition: 'Space defined by end-effector position and orientation' },
      { term: 'Singularities', definition: 'Configurations where the robot loses one or more DOF' },
      { term: 'Via Point', definition: 'Intermediate point that the trajectory must pass through during motion' },
      { term: 'LSPB', definition: 'Linear Segment with Parabolic Blends - trapezoidal velocity profile for smooth motion' },
      { term: 'Quintic Polynomial', definition: '5th-order polynomial trajectory providing continuous position, velocity, and acceleration' },
      { term: 'Jerk', definition: 'Rate of change of acceleration; minimizing jerk produces smoother robot motion' },
      { term: 'B-Spline', definition: 'Smooth piecewise polynomial curve used for trajectory interpolation through via points' }
    ],
    quizQuestions: [
      { id: 'traj-1', question: 'Joint space trajectory planning guarantees:', options: ['Straight-line end-effector path', 'No singularities encountered', 'Minimum time motion', 'Minimum energy consumption'], correctAnswer: 1, explanation: 'Joint space planning avoids singularities since the path is planned directly in joint coordinates.' },
      { id: 'traj-2', question: 'A cubic polynomial trajectory has how many coefficients?', options: ['2', '3', '4', '6'], correctAnswer: 2, explanation: 'A cubic polynomial θ(t) = a₀ + a₁t + a₂t² + a₃t³ has 4 coefficients determined by 4 boundary conditions.' },
      { id: 'traj-3', question: 'Continuous path planning is required for:', options: ['Pick and place', 'Welding and painting', 'Machine loading', 'Palletizing'], correctAnswer: 1, explanation: 'Welding and painting require the end-effector to follow a specific continuous path, making CP planning essential.' },
      { id: 'traj-4', question: 'A quintic polynomial trajectory requires how many boundary conditions?', options: ['4', '5', '6', '8'], correctAnswer: 2, explanation: 'A quintic polynomial has 6 coefficients, requiring 6 boundary conditions: position, velocity, and acceleration at both start and end.' },
      { id: 'traj-5', question: 'In a trapezoidal velocity profile (LSPB), the constant velocity phase is also called:', options: ['Acceleration phase', 'Cruise phase', 'Deceleration phase', 'Blend phase'], correctAnswer: 1, explanation: 'The constant velocity phase is the cruise phase where the joint moves at maximum velocity between acceleration and deceleration segments.' },
      { id: 'traj-6', question: 'What advantage does a quintic polynomial have over a cubic polynomial for robot trajectories?', options: ['Fewer coefficients to compute', 'Continuous acceleration profile', 'No boundary conditions needed', 'Works only in Cartesian space'], correctAnswer: 1, explanation: 'The quintic polynomial provides continuous acceleration (no discontinuities), while cubic polynomials have discontinuous acceleration at the endpoints.' },
      { id: 'traj-7', question: 'When planning a trajectory through via points, simply using zero velocity at each via point results in:', options: ['The smoothest path', 'The fastest path', 'Stops at each via point (not smooth)', 'Constant acceleration'], correctAnswer: 2, explanation: 'Setting zero velocity at via points causes the robot to stop at each point, creating jerky, inefficient motion instead of smooth transitions.' }
    ]
  },

  'trajectory-obstacle': {
    sections: [
      {
        title: 'Obstacle Avoidance',
        content: 'Obstacle avoidance ensures the robot path does not collide with obstacles in the workspace. This is crucial for safe operation in shared environments.',
        type: 'text'
      },
      {
        title: 'Obstacle Avoidance Methods',
        content: '',
        type: 'interactive',
        data: {
          type: 'obstacle-methods',
          items: [
            { title: 'Configuration Space (C-space)', description: 'Represent obstacles in joint space. The robot is a point, and obstacles are "grown" by the robot size. Simplifies collision detection.', icon: 'Box' },
            { title: 'Potential Field Method', description: 'Attractive potential toward goal, repulsive potential from obstacles. Robot follows the negative gradient. Fast but may get stuck in local minima.', icon: 'Magnet' },
            { title: 'A* / Dijkstra Algorithm', description: 'Graph-based search for optimal path in discretized space. Guarantees shortest path but computationally expensive.', icon: 'Route' },
            { title: 'RRT (Rapidly-exploring Random Tree)', description: 'Random sampling to build a tree of collision-free paths. Works well in high-dimensional spaces. Probabilistically complete.', icon: 'GitBranch' },
            { title: 'Bug Algorithms', description: 'Simple reactive algorithms: move toward goal, follow obstacle boundary when encountered. Guaranteed to find path in 2D.', icon: 'Bug' }
          ]
        }
      },
      {
        title: 'Configuration Space (C-Space) in Detail',
        content: `Configuration space is a fundamental concept for motion planning. It transforms the problem from "moving a complex shape among obstacles" to "moving a point among grown obstacles."

**Key Concepts**:
- A robot configuration q is a complete specification of all joint positions
- C-space is the set of all possible configurations
- Free space (C_free) is the subset of C-space without collisions
- Obstacle space (C_obs) is where the robot collides with obstacles

**C-Space Computation**:
- For a point robot: C-space = workspace (no change)
- For a circular robot of radius r: Grow each obstacle by r (Minkowski sum)
- For articulated robots: C-space is multi-dimensional (one dimension per DOF)

**2-Link Arm Example**:
- C-space is 2D (θ₁, θ₂)
- Each obstacle in the workspace maps to a complex region in C-space
- Computing C_obs exactly is difficult; sampling-based methods approximate it

**Practical Consideration**: Computing exact C-space boundaries is NP-hard for complex robots. Sampling-based methods (RRT, PRM) check individual configurations for collision rather than computing the full C-space.`,
        type: 'text'
      },
      {
        title: 'RRT Algorithm Steps',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: '1. Initialize', description: 'Start with tree containing only the initial configuration q_init as the root node.' },
            { title: '2. Sample', description: 'Randomly sample a configuration q_rand in C-space. With small probability, sample the goal directly.' },
            { title: '3. Nearest Neighbor', description: 'Find the closest node q_near in the tree to q_rand using a distance metric.' },
            { title: '4. Extend', description: 'Move from q_near toward q_rand by a fixed step size to create q_new. Check for collisions along the path.' },
            { title: '5. Add Node', description: 'If the path to q_new is collision-free, add q_new to the tree with q_near as its parent.' },
            { title: '6. Goal Check', description: 'If q_new is close enough to the goal, connect them. Extract the path by tracing parent pointers back to root.' }
          ]
        }
      }
    ],
    keyTerms: [
      { term: 'Configuration Space', definition: 'Space of all possible robot configurations, with obstacles mapped into it' },
      { term: 'Potential Field', definition: 'Mathematical field combining attractive and repulsive forces for path planning' },
      { term: 'Local Minima', definition: 'Point where the potential field gradient is zero but not the goal' },
      { term: 'RRT', definition: 'Rapidly-exploring Random Tree - sampling-based path planning algorithm' },
      { term: 'Minkowski Sum', definition: 'Operation to grow obstacles by the robot geometry in C-space computation' },
      { term: 'C_free', definition: 'Free configuration space - the subset of C-space where the robot does not collide' },
      { term: 'PRM', definition: 'Probabilistic Roadmap - multi-query path planning using random sampling and local connections' },
      { term: 'Probabilistically Complete', definition: 'Algorithm that finds a solution with probability approaching 1 if one exists, given enough time' }
    ],
    quizQuestions: [
      { id: 'obs-1', question: 'What is the main disadvantage of the potential field method?', options: ['Too slow', 'May get stuck in local minima', 'Cannot handle moving obstacles', 'Only works in 2D'], correctAnswer: 1, explanation: 'The potential field method can get trapped in local minima where attractive and repulsive forces balance out before reaching the goal.' },
      { id: 'obs-2', question: 'Configuration space simplifies collision detection by:', options: ['Removing obstacles', 'Shrinking the robot to a point and growing obstacles', 'Only considering the end effector', 'Using fewer joints'], correctAnswer: 1, explanation: 'In C-space, the robot is reduced to a point and obstacles are expanded by the robot\'s dimensions, simplifying collision checks.' },
      { id: 'obs-3', question: 'RRT is advantageous because it:', options: ['Always finds the shortest path', 'Works well in high-dimensional spaces', 'Requires no computation', 'Never fails'], correctAnswer: 1, explanation: 'RRT uses random sampling which scales well to high-dimensional configuration spaces, unlike grid-based methods.' },
      { id: 'obs-4', question: 'In C-space for a 2-link planar arm, the space is:', options: ['1D', '2D (θ₁, θ₂)', '3D', '6D'], correctAnswer: 1, explanation: 'A 2-link planar arm has 2 DOF, so its configuration space is 2-dimensional, with axes θ₁ and θ₂.' },
      { id: 'obs-5', question: 'A "probabilistically complete" algorithm means:', options: ['It always finds the shortest path', 'It finds a solution with probability approaching 1 given enough time', 'It never fails', 'It uses probability distributions'], correctAnswer: 1, explanation: 'Probabilistic completeness means the probability of finding a solution (if one exists) approaches 1 as computation time increases.' }
    ]
  },

  'actuators-overview': {
    sections: [
      {
        title: 'Robot Actuators',
        content: 'Actuators are the "muscles" of a robot, converting energy into mechanical motion. The choice of actuator depends on the application requirements for force, speed, precision, and control.',
        type: 'text'
      },
      {
        title: 'Types of Actuators',
        content: '',
        type: 'interactive',
        data: {
          type: 'actuator-types',
          items: [
            { title: 'DC Motors', description: 'Simple, inexpensive, speed control via voltage. Used with gear reduction for torque. Good for wheeled robots.', icon: 'Cog' },
            { title: 'Servo Motors', description: 'DC motor + encoder + controller. Precise position control. Standard in industrial robots. Closed-loop operation.', icon: 'Target' },
            { title: 'Stepper Motors', description: 'Move in discrete steps. Open-loop position control. Good for positioning without feedback. Used in 3D printers, CNC.', icon: 'Footprints' },
            { title: 'Hydraulic Cylinders', description: 'High force-to-weight ratio. Used in heavy-duty robots, construction equipment. Requires hydraulic power unit.', icon: 'Droplets' },
            { title: 'Pneumatic Cylinders', description: 'Fast, clean, simple. Two-position control (extended/retracted). Used in pick-and-place, clamping.', icon: 'Wind' },
            { title: 'Direct Drive Motors', description: 'No gear reduction. Very high bandwidth and precision. Used in high-performance robots and haptic devices.', icon: 'Zap' }
          ]
        }
      },
      {
        title: 'Motor Selection Criteria',
        content: `Choosing the right motor for a robotic application requires matching motor characteristics to task requirements.

**Torque-Speed Characteristics**:
- DC motors: Maximum torque at zero speed, decreasing linearly with speed
- Stepper motors: Good torque at low speed, torque drops sharply at high speed
- Servo motors: Consistent torque across speed range (with proper gearing)

**Key Motor Specifications**:
- **Rated Torque**: Maximum continuous torque without overheating
- **Peak Torque**: Maximum momentary torque (for accelerations)
- **Rated Speed**: Maximum continuous operating speed
- **Torque Constant (Kt)**: Torque per ampere of current (Nm/A)
- **Back-EMF Constant (Ke)**: Voltage generated per rpm (V/rpm)
- **Rotor Inertia**: Resistance to angular acceleration; affects responsiveness

**Sizing Example**: For a robot arm joint requiring 5 Nm continuous torque at 30 rpm:
1. Account for gear efficiency (≈90%): Motor torque = 5/0.9 = 5.56 Nm
2. Select gear ratio: With 50:1 reduction, motor torque = 5.56/50 = 0.11 Nm
3. Motor speed = 30 × 50 = 1500 rpm
4. Choose a motor rated ≥0.11 Nm at 1500 rpm with safety margin`,
        type: 'text'
      },
      {
        title: 'Servo vs Stepper Comparison',
        content: '',
        type: 'comparison',
        data: {
          headers: ['Feature', 'Servo Motor', 'Stepper Motor'],
          rows: [
            ['Control Type', 'Closed-loop (encoder feedback)', 'Open-loop (step counting)'],
            ['Position Accuracy', 'Very High (encoder resolution)', 'High (step angle, typically 1.8°)'],
            ['Torque at High Speed', 'Maintains torque', 'Torque drops significantly'],
            ['Cost', 'High', 'Low-Medium'],
            ['Complexity', 'High (needs encoder, controller)', 'Low (simple driver)'],
            ['Holding Torque', 'Requires power to hold', 'Detent torque holds position'],
            ['Missed Steps', 'Auto-corrects via feedback', 'Cannot detect missed steps'],
            ['Noise', 'Quiet operation', 'Audible stepping at low speed'],
            ['Best Application', 'Industrial robots, CNC', '3D printers, simple positioning']
          ]
        }
      }
    ],
    keyTerms: [
      { term: 'Actuator', definition: 'Device that converts energy into mechanical motion' },
      { term: 'Servo Motor', definition: 'Motor with integrated feedback for closed-loop position control' },
      { term: 'Stepper Motor', definition: 'Motor that moves in discrete angular increments' },
      { term: 'Direct Drive', definition: 'Motor directly coupled to load without gear transmission' },
      { term: 'Torque Constant (Kt)', definition: 'Ratio of output torque to input current in a motor (Nm/A)' },
      { term: 'Back-EMF', definition: 'Voltage generated by a spinning motor that opposes the supply voltage' },
      { term: 'Detent Torque', definition: 'Residual holding torque in a de-energized stepper motor' },
      { term: 'Rated Torque', definition: 'Maximum torque a motor can deliver continuously without overheating' }
    ],
    quizQuestions: [
      { id: 'act-1', question: 'Which actuator provides the highest positioning precision in closed-loop?', options: ['Stepper motor', 'Servo motor', 'Pneumatic cylinder', 'DC motor'], correctAnswer: 1, explanation: 'Servo motors with encoder feedback provide the highest precision through closed-loop position control.' },
      { id: 'act-2', question: 'Stepper motors are advantageous because they:', options: ['Provide the highest torque', 'Can be controlled in open-loop', 'Are the cheapest', 'Have the fastest response'], correctAnswer: 1, explanation: 'Stepper motors move in discrete steps, allowing precise open-loop position control without feedback sensors.' },
      { id: 'act-3', question: 'For a robot arm that must lift 500kg, the best actuator choice is:', options: ['Stepper motor', 'Servo motor', 'Hydraulic cylinder', 'Pneumatic cylinder'], correctAnswer: 2, explanation: 'Hydraulic cylinders provide the highest force-to-weight ratio, making them ideal for heavy lifting applications.' },
      { id: 'act-4', question: 'A stepper motor that misses a step in open-loop control:', options: ['Auto-corrects on the next step', 'Cannot detect or correct the error', 'Triggers an alarm', 'Reverses direction'], correctAnswer: 1, explanation: 'In open-loop control, there is no feedback to detect missed steps, so the position error accumulates without correction.' },
      { id: 'act-5', question: 'The torque constant Kt of a motor describes:', options: ['Maximum speed', 'Torque produced per ampere of current', 'Power efficiency', 'Step angle'], correctAnswer: 1, explanation: 'Kt (Nm/A) tells you how much torque the motor produces for each ampere of current, which is essential for control system design.' }
    ]
  },

  'actuators-position-sensors': {
    sections: [
      {
        title: 'Position Sensors',
        content: 'Position sensors measure the angular or linear position of robot joints. They are essential for closed-loop control, providing the feedback signal that allows the controller to correct positioning errors.',
        type: 'text'
      },
      {
        title: 'Types of Position Sensors',
        content: '',
        type: 'comparison',
        data: {
          headers: ['Feature', 'Potentiometer', 'Resolver', 'Optical Encoder', 'Magnetic Encoder'],
          rows: [
            ['Type', 'Analog', 'Analog', 'Digital', 'Digital'],
            ['Principle', 'Resistance varies with position', 'Electromagnetic induction', 'Light through grating', 'Magnetic field sensing'],
            ['Resolution', 'Low-Medium', 'Medium', 'Very High', 'High'],
            ['Accuracy', 'Low', 'High', 'Very High', 'High'],
            ['Noise Immunity', 'Low', 'Very High', 'Medium', 'High'],
            ['Cost', 'Very Low', 'High', 'Medium-High', 'Medium'],
            ['Reliability', 'Low (wear)', 'Very High', 'High', 'Very High'],
            ['Environment', 'Clean only', 'Harsh OK', 'Clean preferred', 'Harsh OK'],
            ['Output', 'Voltage', 'Sine/Cosine', 'Digital pulses', 'Digital values'],
            ['Best For', 'Low-cost, simple', 'Military, aerospace', 'Industrial robots', 'General purpose']
          ]
        }
      },
      {
        title: 'Encoder Types',
        content: '',
        type: 'interactive',
        data: {
          type: 'encoder-types',
          items: [
            { title: 'Incremental Encoder', description: 'Outputs pulses as the shaft rotates. Needs a reference point (home position). Counts pulses from the reference to determine position.', icon: 'Activity' },
            { title: 'Absolute Encoder', description: 'Outputs a unique digital code for each shaft position. No reference needed. Retains position after power loss.', icon: 'Hash' },
            { title: 'Gray Code', description: 'Special binary encoding where only one bit changes between adjacent positions. Prevents errors during transitions.', icon: 'Binary' }
          ]
        }
      },
      {
        title: 'Encoder Resolution and Signal Processing',
        content: `**Incremental Encoder Resolution**: The number of pulses per revolution (PPR) determines the smallest detectable angle.
- Angular resolution = 360° / PPR
- Example: 1000 PPR encoder → 0.36° per pulse
- Using quadrature decoding (reading both A and B channels) doubles resolution to 2000 counts/rev
- Some encoders provide an index pulse (Z channel) once per revolution for homing

**Absolute Encoder Resolution**: Determined by the number of bits.
- 8-bit = 256 positions/rev → 1.41° resolution
- 12-bit = 4096 positions/rev → 0.088° resolution
- 16-bit = 65536 positions/rev → 0.0055° resolution

**Quadrature Decoding**: Incremental encoders have two channels (A, B) offset by 90°. The phase relationship determines direction:
- A leads B → clockwise
- B leads A → counter-clockwise
- This provides 4× the base resolution when counting all edges

**Signal Interfaces**:
- TTL/RS-422: Digital signals for short-medium cables, noise immune
- SSI (Synchronous Serial Interface): Clock-data protocol for absolute encoders
- BiSS/C: Open-source, high-speed interface for absolute encoders`,
        type: 'text'
      }
    ],
    keyFormulas: [
      'Angular resolution = 360° / PPR (incremental encoder)',
      'Resolution (bits) = log₂(counts per revolution)',
      'Quadrature resolution = 4 × PPR'
    ],
    keyTerms: [
      { term: 'Potentiometer', definition: 'Resistive sensor where output voltage varies with shaft position' },
      { term: 'Resolver', definition: 'Electromagnetic sensor using transformer principle for angular measurement' },
      { term: 'Encoder', definition: 'Sensor that converts position to digital signals' },
      { term: 'Gray Code', definition: 'Binary code where adjacent values differ by only one bit' },
      { term: 'PPR', definition: 'Pulses Per Revolution - resolution specification for incremental encoders' },
      { term: 'Quadrature Decoding', definition: 'Method using two phase-offset channels to determine direction and multiply resolution' },
      { term: 'Index Pulse', definition: 'Single reference pulse per revolution from encoder Z channel for homing' }
    ],
    quizQuestions: [
      { id: 'ps-1', question: 'Which position sensor is best for harsh environments (military/aerospace)?', options: ['Potentiometer', 'Optical encoder', 'Resolver', 'Capacitive sensor'], correctAnswer: 2, explanation: 'Resolvers are extremely robust with no optical components, making them ideal for harsh environments.' },
      { id: 'ps-2', question: 'An absolute encoder advantage over incremental is:', options: ['Higher resolution', 'Lower cost', 'Retains position after power loss', 'Faster response'], correctAnswer: 2, explanation: 'Absolute encoders output a unique code for each position, so they don\'t lose position information when power is lost.' },
      { id: 'ps-3', question: 'Gray code is used in encoders because:', options: ['It is faster', 'Only one bit changes between adjacent positions', 'It uses fewer bits', 'It is more accurate'], correctAnswer: 1, explanation: 'Gray code ensures only one bit changes between adjacent positions, preventing ambiguous readings during transitions.' },
      { id: 'ps-4', question: 'A 12-bit absolute encoder has a resolution of:', options: ['256 positions', '1024 positions', '4096 positions', '65536 positions'], correctAnswer: 2, explanation: '2¹² = 4096 positions per revolution, giving angular resolution of 360°/4096 ≈ 0.088°.' },
      { id: 'ps-5', question: 'Quadrature decoding of a 500 PPR encoder gives:', options: ['500 counts/rev', '1000 counts/rev', '2000 counts/rev', '4000 counts/rev'], correctAnswer: 2, explanation: 'Quadrature decoding reads all 4 edges (A rising, A falling, B rising, B falling) per cycle, giving 4×500 = 2000 counts/rev.' }
    ]
  },

  'actuators-velocity-sensors': {
    sections: [
      {
        title: 'Velocity Sensors',
        content: 'Velocity sensors measure the speed of joint motion. They can be direct (tachometers) or derived from position sensor differentiation. Velocity feedback is crucial for smooth, stable robot motion control.',
        type: 'text'
      },
      {
        title: 'Types of Velocity Sensors',
        content: '',
        type: 'interactive',
        data: {
          type: 'velocity-sensors',
          items: [
            { title: 'DC Tachometer', description: 'Small DC generator whose output voltage is proportional to shaft speed. Simple, reliable, linear output. V = K × ω', icon: 'Gauge' },
            { title: 'AC Tachometer', description: 'Similar to DC tachometer but with AC output. No brush wear issues. Output amplitude proportional to speed.', icon: 'Activity' },
            { title: 'Encoder Differentiation', description: 'Velocity computed by differentiating position from encoder: ω = Δθ/Δt. Simple but noisy at low speeds.', icon: 'TrendingUp' },
            { title: 'IMU Integration', description: 'Accelerometers and gyroscopes measure acceleration, integrated to get velocity. Used in mobile robots.', icon: 'Compass' }
          ]
        }
      },
      {
        title: 'Velocity Estimation Methods',
        content: `In practice, velocity is often estimated from position encoder data rather than using a separate sensor:

**Method 1: Fixed-Time Differentiation (M-method)**
- Count encoder pulses over a fixed time interval Δt
- ω = (pulse_count × 360°/PPR) / Δt
- Good at high speeds, poor resolution at low speeds
- Most common in microcontroller implementations

**Method 2: Fixed-Position Differentiation (T-method)**
- Measure the time between consecutive encoder pulses
- ω = (360°/PPR) / Δt_between_pulses
- Good at low speeds, poor at high speeds (pulse rate too fast)
- Requires high-resolution timer

**Method 3: M/T Method (Hybrid)**
- Simultaneously count pulses and measure time
- Combines advantages of both M and T methods
- Good accuracy across the entire speed range
- More complex implementation

**Filtering**: All differentiation methods produce noisy estimates. Low-pass filtering (e.g., first-order IIR or moving average) smooths the signal but adds phase lag. The filter bandwidth trades off between noise rejection and responsiveness.`,
        type: 'text'
      },
      {
        title: 'Gyroscope Sensors for Angular Velocity',
        content: `Gyroscopes measure angular velocity directly and are essential for mobile robot navigation and stabilization.

**Types of Gyroscopes**:
- **MEMS Gyroscopes**: Micro-electromechanical systems. Small, inexpensive, moderate drift. Used in smartphones, drones, hobby robots. Typical bias stability: 1-10°/hr.
- **Fiber Optic Gyroscopes (FOG)**: High precision, no moving parts. Used in aerospace, military navigation. Bias stability: 0.01-1°/hr. Expensive.
- **Ring Laser Gyroscopes (RLG)**: Highest precision. Used in spacecraft, strategic navigation. Bias stability: <0.01°/hr. Very expensive.

**Gyroscope Integration Drift**: Integrating angular velocity to get angle accumulates error over time:
θ(t) = ∫ω(τ)dτ + bias_drift × t

Even a small bias (0.1°/s) causes 6° of drift per minute. This is why gyroscopes are typically combined with accelerometers (for tilt reference) in IMU sensor fusion using complementary filters or Kalman filters.`,
        type: 'text'
      }
    ],
    keyFormulas: [
      'ω = Δθ/Δt (velocity from position differentiation)',
      'V = K × ω (tachometer output)',
      'M-method: ω = (pulse_count × 360°/PPR) / Δt',
      'T-method: ω = (360°/PPR) / T_between_pulses'
    ],
    keyTerms: [
      { term: 'Tachometer', definition: 'Sensor that generates voltage proportional to rotational speed' },
      { term: 'Differentiation', definition: 'Computing velocity from position by taking the time derivative' },
      { term: 'IMU', definition: 'Inertial Measurement Unit - combines accelerometers and gyroscopes' },
      { term: 'MEMS Gyroscope', definition: 'Micro-electromechanical gyroscope for measuring angular velocity' },
      { term: 'Integration Drift', definition: 'Accumulated error from integrating a biased sensor signal over time' },
      { term: 'M/T Method', definition: 'Hybrid velocity estimation combining pulse counting and time measurement' },
      { term: 'Sensor Fusion', definition: 'Combining data from multiple sensors (e.g., gyro + accelerometer) for better estimates' }
    ],
    quizQuestions: [
      { id: 'vs-1', question: 'A DC tachometer output is:', options: ['Digital pulses', 'Proportional to position', 'Proportional to velocity', 'Proportional to acceleration'], correctAnswer: 2, explanation: 'A DC tachometer generates a voltage proportional to rotational speed: V = K × ω.' },
      { id: 'vs-2', question: 'Computing velocity by differentiating encoder position has the disadvantage of:', options: ['High cost', 'Noise at low speeds', 'Requiring extra hardware', 'Slow response'], correctAnswer: 1, explanation: 'Numerical differentiation amplifies noise, especially at low speeds where position changes between samples are very small.' },
      { id: 'vs-3', question: 'The M-method of velocity estimation works best at:', options: ['Very low speeds', 'High speeds', 'Zero speed', 'All speeds equally'], correctAnswer: 1, explanation: 'The M-method (counting pulses over fixed time) works well at high speeds where many pulses are counted, giving good resolution.' },
      { id: 'vs-4', question: 'Gyroscope integration drift is caused by:', options: ['Temperature changes', 'Accumulation of small bias errors over time', 'Mechanical wear', 'Electrical noise'], correctAnswer: 1, explanation: 'Even a tiny bias error in the gyroscope measurement accumulates when integrated over time, causing the estimated angle to drift continuously.' },
      { id: 'vs-5', question: 'Sensor fusion in IMUs typically combines:', options: ['Two accelerometers', 'Gyroscope and accelerometer data', 'Two gyroscopes', 'Temperature and pressure sensors'], correctAnswer: 1, explanation: 'Gyroscopes provide angular velocity (drifts over time) while accelerometers provide gravity reference (noisy but no drift). Fusing them gives stable orientation estimates.' }
    ]
  },

  'embedded-intro': {
    sections: [
      {
        title: 'Introduction to Embedded Systems',
        content: 'An embedded system is a specialized computer system designed to perform dedicated functions within a larger system. Unlike general-purpose computers, embedded systems are optimized for specific tasks with constraints on size, power, and cost.',
        type: 'text'
      },
      {
        title: 'Applications of Embedded Systems',
        content: '',
        type: 'interactive',
        data: {
          type: 'embedded-apps',
          items: [
            { title: 'Automotive', description: 'Engine control (ECU), ABS, airbag systems, infotainment, ADAS', icon: 'Car' },
            { title: 'Medical', description: 'Pacemakers, insulin pumps, imaging systems, patient monitoring', icon: 'Heart' },
            { title: 'Consumer Electronics', description: 'Smartphones, smart watches, home appliances, gaming consoles', icon: 'Smartphone' },
            { title: 'Industrial', description: 'PLC controllers, motor drives, process control, robotics', icon: 'Factory' },
            { title: 'Aerospace', description: 'Flight control, navigation, satellite systems, drone control', icon: 'Plane' },
            { title: 'IoT', description: 'Smart home, environmental monitoring, wearable devices, connected sensors', icon: 'Wifi' }
          ]
        }
      },
      {
        title: 'Software Tools for Embedded Development',
        content: '',
        type: 'interactive',
        data: {
          type: 'software-tools',
          items: [
            { title: 'Cross Compilers', description: 'GCC-AVR, IAR, Keil - compile code on PC for target microcontroller', icon: 'Compile' },
            { title: 'IDEs', description: 'Atmel Studio, Eclipse, VS Code with extensions - integrated development', icon: 'Code' },
            { title: 'Simulators', description: 'Proteus, SimulAVR - test code without hardware', icon: 'Monitor' },
            { title: 'Programmers', description: 'AVRISP, JTAGICE, USBasp - flash code to microcontroller', icon: 'Usb' },
            { title: 'Debuggers', description: 'JTAG, SWD, debugWIRE - real-time debugging on target', icon: 'Bug' }
          ]
        }
      },
      {
        title: 'Microcontroller Families',
        content: '',
        type: 'comparison',
        data: {
          headers: ['Family', 'Manufacturer', 'Architecture', 'Key Feature', 'Common Use'],
          rows: [
            ['AVR', 'Microchip (Atmel)', '8-bit RISC', 'Low power, easy programming', 'Arduino, hobby projects'],
            ['ARM Cortex-M', 'ARM (various)', '32-bit RISC', 'High performance, low power', 'STM32, NRF52, ESP32'],
            ['PIC', 'Microchip', '8/16/32-bit', 'Wide variety, low cost', 'Industrial, automotive'],
            ['8051', 'Various', '8-bit CISC', 'Legacy, simple', 'Education, simple controls'],
            ['MSP430', 'Texas Instruments', '16-bit RISC', 'Ultra-low power', 'Battery applications'],
            ['RISC-V', 'Various', '32/64-bit RISC', 'Open source ISA', 'Emerging applications']
          ]
        }
      }
    ],
    keyTerms: [
      { term: 'Embedded System', definition: 'Specialized computer system designed for dedicated functions within a larger system' },
      { term: 'Microcontroller', definition: 'Single-chip computer with CPU, memory, and I/O peripherals integrated on one die' },
      { term: 'Cross Compiler', definition: 'Compiler that runs on one platform but generates code for another target platform' },
      { term: 'Real-time System', definition: 'System that must respond within strict time constraints (hard or soft real-time)' },
      { term: 'Firmware', definition: 'Software permanently stored in ROM/Flash that controls hardware at a low level' },
      { term: 'ISR', definition: 'Interrupt Service Routine - function called automatically when a hardware interrupt occurs' },
      { term: 'Watchdog Timer', definition: 'Hardware timer that resets the system if software fails to reset it periodically' },
      { term: 'Bootloader', definition: 'Small program that initializes hardware and loads the main application from storage' }
    ],
    quizQuestions: [
      { id: 'emb-1', question: 'What distinguishes an embedded system from a general-purpose computer?', options: ['Faster processor', 'Dedicated specific function', 'More memory', 'Larger size'], correctAnswer: 1, explanation: 'Embedded systems are designed for dedicated/specific functions, unlike general-purpose computers that can run various applications.' },
      { id: 'emb-2', question: 'A cross compiler is used to:', options: ['Compile code on the target device', 'Compile code on PC for a different target platform', 'Cross-reference code libraries', 'Compile code in parallel'], correctAnswer: 1, explanation: 'A cross compiler runs on a host PC but generates machine code for a different target platform (microcontroller).' },
      { id: 'emb-3', question: 'Which microcontroller family is open-source?', options: ['AVR', 'PIC', 'ARM', 'RISC-V'], correctAnswer: 3, explanation: 'RISC-V is an open-source Instruction Set Architecture (ISA) that anyone can implement.' },
      { id: 'emb-4', question: 'A watchdog timer is used to:', options: ['Measure time precisely', 'Reset the system if software hangs', 'Generate PWM signals', 'Control motor speed'], correctAnswer: 1, explanation: 'A watchdog timer resets the microcontroller if software fails to periodically reset it, preventing the system from hanging indefinitely.' },
      { id: 'emb-5', question: 'The main difference between hard real-time and soft real-time is:', options: ['Processing speed', 'Consequences of missing a deadline', 'Memory requirements', 'Programming language used'], correctAnswer: 1, explanation: 'Hard real-time systems have catastrophic consequences if deadlines are missed (e.g., airbag deployment), while soft real-time systems have degraded but acceptable performance.' }
    ]
  },

  'embedded-avr': {
    sections: [
      {
        title: 'AVR Microcontrollers',
        content: 'AVR is a family of 8-bit RISC microcontrollers developed by Atmel (now Microchip). They are popular in embedded systems education and hobby projects, especially through the Arduino platform.',
        type: 'text'
      },
      {
        title: 'AVR Architecture',
        content: '',
        type: 'interactive',
        data: {
          type: 'avr-arch',
          items: [
            { title: 'ATmega328P', description: 'Most popular AVR chip (Arduino Uno). 32KB Flash, 2KB SRAM, 1KB EEPROM, 16MHz, 23 I/O pins', icon: 'Cpu' },
            { title: 'ATmega2560', description: 'Larger AVR (Arduino Mega). 256KB Flash, 8KB SRAM, 4KB EEPROM, 16MHz, 86 I/O pins', icon: 'Server' },
            { title: 'ATTiny85', description: 'Small 8-pin AVR. 8KB Flash, 512B SRAM, 512B EEPROM. Minimal footprint for simple tasks.', icon: 'Chip' }
          ]
        }
      },
      {
        title: 'AVR Key Features',
        content: '',
        type: 'comparison',
        data: {
          headers: ['Feature', 'ATmega328P', 'ATmega2560', 'ATTiny85'],
          rows: [
            ['Flash', '32 KB', '256 KB', '8 KB'],
            ['SRAM', '2 KB', '8 KB', '512 B'],
            ['EEPROM', '1 KB', '4 KB', '512 B'],
            ['Clock', '16 MHz', '16 MHz', '20 MHz'],
            ['I/O Pins', '23', '86', '6'],
            ['ADC', '10-bit, 6ch', '10-bit, 16ch', '10-bit, 4ch'],
            ['PWM', '6 ch', '15 ch', '2 ch'],
            ['UART', '1', '4', '0 (software)'],
            ['Timers', '3', '6', '2'],
            ['Price', '~$2', '~$8', '~$0.50']
          ]
        }
      },
      {
        title: 'AVR I/O Port Programming',
        content: `AVR microcontrollers use three registers to control each I/O port:

**DDRx (Data Direction Register)**: Determines whether a pin is input (0) or output (1).
- DDRB = 0xFF → All Port B pins are outputs
- DDRD = 0x00 → All Port D pins are inputs

**PORTx (Data Register)**: For outputs, sets the pin HIGH (1) or LOW (0). For inputs, enables pull-up resistor when set to 1.
- PORTB = 0x01 → Pin PB0 is HIGH, others LOW
- PORTD = 0xFF → All Port D outputs HIGH (or pull-ups enabled for inputs)

**PINx (Input Pins Register)**: Reads the actual logic level on the pins. Also, writing 1 toggles the corresponding PORTx bit.
- if (PIND & 0x01) → Check if PD0 is HIGH
- PINB = 0x01 → Toggle PB0

**Common Patterns**:
- Set PB3 as output: DDRB |= (1 << PB3)
- Set PB3 HIGH: PORTB |= (1 << PB3)
- Set PB3 LOW: PORTB &= ~(1 << PB3)
- Toggle PB3: PINB = (1 << PB3) or PORTB ^= (1 << PB3)
- Read PD2: if (PIND & (1 << PD2))`,
        type: 'text'
      }
    ],
    keyFormulas: [
      'DDRx: 1=output, 0=input',
      'PORTx: output value or pull-up enable',
      'PINx: read input value',
      'Set bit: REG |= (1 << n)',
      'Clear bit: REG &= ~(1 << n)',
      'Toggle bit: REG ^= (1 << n)'
    ],
    keyTerms: [
      { term: 'Flash Memory', definition: 'Non-volatile memory where the program is stored' },
      { term: 'SRAM', definition: 'Volatile memory for variables and stack during execution' },
      { term: 'EEPROM', definition: 'Non-volatile memory for persistent data storage' },
      { term: 'Harvard Architecture', definition: 'Separate memory spaces for program and data (used by AVR)' },
      { term: 'DDRx Register', definition: 'Data Direction Register - controls whether pins are inputs or outputs' },
      { term: 'PORTx Register', definition: 'Data register for setting output values or enabling pull-up resistors' },
      { term: 'PINx Register', definition: 'Input register for reading actual pin logic levels' },
      { term: 'Bit Manipulation', definition: 'Technique for setting, clearing, or toggling individual bits in registers' }
    ],
    quizQuestions: [
      { id: 'avr-1', question: 'Which AVR microcontroller is used in Arduino Uno?', options: ['ATmega2560', 'ATmega328P', 'ATTiny85', 'ATtiny13'], correctAnswer: 1, explanation: 'The Arduino Uno uses the ATmega328P microcontroller.' },
      { id: 'avr-2', question: 'AVR uses which architecture?', options: ['Von Neumann', 'Harvard', 'Modified Harvard', 'Princeton'], correctAnswer: 1, explanation: 'AVR uses Harvard architecture with separate memory spaces for program (Flash) and data (SRAM).' },
      { id: 'avr-3', question: 'The ATmega328P has how much Flash memory?', options: ['8 KB', '16 KB', '32 KB', '256 KB'], correctAnswer: 2, explanation: 'The ATmega328P has 32 KB of Flash memory for program storage.' },
      { id: 'avr-4', question: 'To set pin PB5 as an output, you write:', options: ['PORTB = 0x20', 'DDRB |= (1 << PB5)', 'PINB = 0x20', 'DDRB &= ~(1 << PB5)'], correctAnswer: 1, explanation: 'DDRB |= (1 << PB5) sets bit 5 of the Data Direction Register, making PB5 an output pin.' },
      { id: 'avr-5', question: 'To enable the internal pull-up resistor on an input pin, you:', options: ['Set the DDR bit to 1', 'Set the PORT bit to 1 for an input pin', 'Write to PINx', 'Set the PIN bit to 1'], correctAnswer: 1, explanation: 'When a pin is configured as input (DDRx=0), writing 1 to the corresponding PORTx bit enables the internal pull-up resistor.' }
    ]
  },

  'embedded-interfacing': {
    sections: [
      {
        title: 'Interfacing Components with AVR',
        content: 'Interfacing connects external components to the microcontroller for input and output operations. Understanding interfacing is essential for building embedded systems.',
        type: 'text'
      },
      {
        title: 'Output Devices',
        content: '',
        type: 'interactive',
        data: {
          type: 'interfacing-output',
          items: [
            { title: 'LED', description: 'Simple output indicator. Connect through resistor (220Ω-1KΩ). Anode to pin, cathode to GND. Use PORTx to control.', icon: 'Lightbulb', pins: '1 I/O pin' },
            { title: '7-Segment Display', description: 'Numeric display using 7+1 LEDs. Common anode or cathode. Multiplexing for multi-digit displays.', icon: 'Hash', pins: '7-8 I/O pins (or multiplexed)' },
            { title: 'LCD (16x2)', description: 'Character display showing 2 lines of 16 characters. HD44780 controller. 4-bit or 8-bit data mode.', icon: 'Monitor', pins: '6-11 I/O pins' },
            { title: 'Relay', description: 'Electromechanical switch for controlling high-power loads. Use transistor driver + flyback diode.', icon: 'ToggleRight', pins: '1 I/O pin + driver' }
          ]
        }
      },
      {
        title: 'Input Devices',
        content: '',
        type: 'interactive',
        data: {
          type: 'interfacing-input',
          items: [
            { title: 'Switch/Button', description: 'Digital input with pull-up/pull-down resistor. Use internal pull-up: PORTx=1. Debounce in software (10-20ms).', icon: 'ToggleLeft', pins: '1 I/O pin' },
            { title: 'ADC Input', description: '10-bit ADC in AVR. Reference voltage selectable. Read analog sensors (temperature, light, potentiometer).', icon: 'Activity', pins: '1 analog pin' },
            { title: 'IR Sensor', description: 'Digital or analog output. Detects obstacles via reflected IR light. Common in line-following robots.', icon: 'Eye', pins: '1 I/O or analog pin' }
          ]
        }
      },
      {
        title: 'Motor Interfacing',
        content: '',
        type: 'interactive',
        data: {
          type: 'motor-interfacing',
          items: [
            { title: 'DC Motor', description: 'Use H-bridge (L293D/L298N) for bidirectional control. PWM for speed control. Cannot connect directly to MCU pin.', icon: 'Cog', pins: '2 I/O + PWM' },
            { title: 'Stepper Motor', description: 'Precise angular positioning. Use driver IC (ULN2003/A4988). Step sequence for rotation. No feedback needed.', icon: 'RotateCw', pins: '4 I/O pins (unipolar)' },
            { title: 'Servo Motor', description: 'Controlled by PWM pulse width (1-2ms). 0-180° typical range. Internal feedback for positioning.', icon: 'Target', pins: '1 PWM pin' }
          ]
        }
      }
    ],
    keyTerms: [
      { term: 'H-Bridge', definition: 'Circuit that allows current to flow in both directions through a motor' },
      { term: 'PWM', definition: 'Pulse Width Modulation - technique for controlling average power/voltage' },
      { term: 'Debouncing', definition: 'Eliminating multiple false triggers from mechanical switch contacts' },
      { term: 'Multiplexing', definition: 'Sharing I/O pins among multiple displays by rapidly switching between them' }
    ],
    quizQuestions: [
      { id: 'if-1', question: 'An LED connected to an AVR pin needs:', options: ['Direct connection', 'A series resistor', 'A parallel capacitor', 'No additional components'], correctAnswer: 1, explanation: 'An LED needs a series current-limiting resistor (typically 220Ω-1KΩ) to prevent damage to both the LED and the MCU pin.' },
      { id: 'if-2', question: 'To control a DC motor bidirectionally, you need:', options: ['A single transistor', 'An H-bridge', 'A relay', 'Direct connection'], correctAnswer: 1, explanation: 'An H-bridge allows current to flow in both directions through the motor, enabling forward and reverse rotation.' },
      { id: 'if-3', question: 'Switch debouncing typically requires:', options: ['Hardware only', 'Software delay of 10-20ms', 'No special handling', 'A DAC'], correctAnswer: 1, explanation: 'Software debouncing uses a delay of 10-20ms to wait for mechanical contacts to settle before reading the switch state again.' },
      { id: 'if-4', question: 'The L298N motor driver can control:', options: ['One stepper motor only', 'Two DC motors bidirectionally', 'One servo motor', 'Only LEDs'], correctAnswer: 1, explanation: 'The L298N is a dual H-bridge driver that can independently control two DC motors with bidirectional operation and PWM speed control.' },
      { id: 'if-5', question: 'A 16x2 LCD using 4-bit mode requires how many I/O pins?', options: ['4', '6', '8', '11'], correctAnswer: 1, explanation: '4-bit LCD mode uses: 4 data lines + RS + EN + R/W (optional, can tie to GND) = 6 pins minimum.' }
    ]
  },

  'embedded-communication': {
    sections: [
      {
        title: 'Communication Protocols',
        content: 'Embedded systems communicate with external devices using various protocols. Each protocol has different speed, complexity, and distance characteristics.',
        type: 'text'
      },
      {
        title: 'Communication Protocols Comparison',
        content: '',
        type: 'comparison',
        data: {
          headers: ['Protocol', 'Type', 'Speed', 'Wires', 'Distance', 'Use Case'],
          rows: [
            ['UART', 'Async Serial', '9600-115200 baud', '2 (TX,RX)', 'Medium', 'PC communication, GPS, GSM'],
            ['SPI', 'Sync Serial', 'Up to 10 Mbps', '4 (MOSI,MISO,SCK,SS)', 'Short', 'SD card, display, ADC'],
            ['I2C', 'Sync Serial', '100K-3.4M Hz', '2 (SDA,SCL)', 'Short', 'Sensors, EEPROM, RTC'],
            ['GSM', 'Cellular', '9.6-384Kbps', '3 (TX,RX,PWR)', 'Long', 'Remote monitoring, SMS'],
            ['GPS', 'Serial (NMEA)', '4800-9600 baud', '2 (TX,RX)', 'Long (satellite)', 'Location tracking']
          ]
        }
      },
      {
        title: 'I2C Protocol Details',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: '1. Start Condition', description: 'SDA goes LOW while SCL is HIGH - signals beginning of communication' },
            { title: '2. Address + R/W', description: 'Master sends 7-bit slave address + read/write bit' },
            { title: '3. ACK/NACK', description: 'Slave acknowledges by pulling SDA LOW on the 9th clock pulse' },
            { title: '4. Data Transfer', description: '8-bit data bytes transferred MSB first, each followed by ACK' },
            { title: '5. Stop Condition', description: 'SDA goes HIGH while SCL is HIGH - signals end of communication' }
          ]
        }
      },
      {
        title: 'SPI Protocol Details',
        content: `SPI (Serial Peripheral Interface) is a high-speed synchronous protocol using 4 wires:

**Signal Lines**:
- **MOSI** (Master Out Slave In): Data from master to slave
- **MISO** (Master In Slave Out): Data from slave to master
- **SCK** (Serial Clock): Clock signal generated by master
- **SS/CS** (Slave Select): Active-low chip select for each slave

**SPI Modes** (determined by CPOL and CPHA bits):
| Mode | CPOL | CPHA | Clock Idle | Data Sampled |
|------|------|------|-----------|-------------|
| 0    | 0    | 0    | Low       | Rising edge |
| 1    | 0    | 1    | Low       | Falling edge|
| 2    | 1    | 0    | High      | Falling edge|
| 3    | 1    | 1    | High      | Rising edge |

**SPI Advantages over I2C**:
- Much faster (up to 10 MHz vs 3.4 MHz)
- Full duplex (simultaneous send/receive)
- No addressing overhead (uses chip select instead)
- Simpler hardware implementation

**SPI Disadvantages**:
- Requires more wires (4 + 1 per slave)
- No built-in acknowledgment
- No standard for higher protocol layers`,
        type: 'text'
      }
    ],
    keyTerms: [
      { term: 'UART', definition: 'Universal Asynchronous Receiver-Transmitter - simple 2-wire serial communication' },
      { term: 'I2C', definition: 'Inter-Integrated Circuit - 2-wire bus with addressing for multiple devices' },
      { term: 'SPI', definition: 'Serial Peripheral Interface - fast 4-wire synchronous communication' },
      { term: 'NMEA', definition: 'Standard sentence format for GPS data output' },
      { term: 'Baud Rate', definition: 'Number of signal changes per second in UART communication' },
      { term: 'Full Duplex', definition: 'Communication that can send and receive simultaneously' },
      { term: 'Half Duplex', definition: 'Communication that can send or receive, but not simultaneously' },
      { term: 'Chip Select (CS/SS)', definition: 'Signal used to select a specific SPI slave device for communication' }
    ],
    quizQuestions: [
      { id: 'comm-1', question: 'Which protocol uses only 2 wires for communication with multiple devices?', options: ['SPI', 'UART', 'I2C', 'Parallel'], correctAnswer: 2, explanation: 'I2C uses just 2 wires (SDA and SCL) and supports multiple devices through addressing.' },
      { id: 'comm-2', question: 'SPI communication requires how many wires?', options: ['2', '3', '4', '8'], correctAnswer: 2, explanation: 'SPI requires 4 wires: MOSI, MISO, SCK, and SS (chip select).' },
      { id: 'comm-3', question: 'GPS modules typically communicate via:', options: ['SPI', 'I2C', 'UART (NMEA sentences)', 'CAN'], correctAnswer: 2, explanation: 'GPS modules output NMEA sentences via UART serial communication at 4800-9600 baud.' },
      { id: 'comm-4', question: 'SPI is faster than I2C because:', options: ['It uses fewer wires', 'It uses dedicated clock and separate data lines with no addressing overhead', 'It has error correction', 'It uses higher voltage'], correctAnswer: 1, explanation: 'SPI achieves higher speeds through dedicated clock, full-duplex operation, and no addressing overhead (uses chip select pins instead).' },
      { id: 'comm-5', question: 'In I2C, the ACK (acknowledge) is sent by:', options: ['The master always', 'The slave after receiving each byte', 'Both master and slave simultaneously', 'A separate bus line'], correctAnswer: 1, explanation: 'After each 8-bit data byte, the receiving device (slave for write, master for read) sends an ACK by pulling SDA LOW on the 9th clock pulse.' }
    ]
  },

  'embedded-pwm': {
    sections: [
      {
        title: 'PWM Techniques',
        content: 'Pulse Width Modulation (PWM) is a technique for controlling the average power delivered to a load by switching the supply on and off at a high frequency. The duty cycle determines the average voltage/output.',
        type: 'text'
      },
      {
        title: 'PWM Parameters',
        content: '',
        type: 'interactive',
        data: {
          type: 'pwm-params',
          items: [
            { title: 'Frequency', description: 'How fast the PWM signal switches. Typically 1-20 kHz for motors, 490 Hz for Arduino default. Higher frequency = smoother operation.', icon: 'Activity' },
            { title: 'Duty Cycle', description: 'Percentage of time the signal is HIGH. 0% = always LOW, 50% = half power, 100% = always HIGH. Controls average output.', icon: 'Percent' },
            { title: 'Resolution', description: 'Number of discrete duty cycle steps. 8-bit = 256 steps, 10-bit = 1024 steps. Higher resolution = finer control.', icon: 'Sliders' }
          ]
        }
      },
      {
        title: 'PWM Applications',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: 'Motor Speed Control', description: 'Duty cycle controls average voltage to motor: V_avg = V_supply × duty_cycle' },
            { title: 'LED Brightness', description: 'Duty cycle controls perceived brightness (due to eye persistence of vision)' },
            { title: 'Servo Motor Control', description: 'Pulse width (1-2ms) controls angle: 1ms=0°, 1.5ms=90°, 2ms=180°' },
            { title: 'DAC (Digital to Analog)', description: 'Low-pass filter on PWM output creates analog voltage proportional to duty cycle' },
            { title: 'Power Conversion', description: 'Switch-mode power supplies use PWM for efficient voltage regulation' }
          ]
        }
      },
      {
        title: 'AVR PWM Registers',
        content: 'ATmega328P Timer/Counter registers for PWM:\n\nTimer0: OC0A (PD6), OC0B (PD5) - 8-bit PWM\nTimer1: OC1A (PB1), OC1B (PB2) - 16-bit PWM\nTimer2: OC2A (PB3), OC2B (PD3) - 8-bit PWM',
        type: 'formula',
        data: {
          formulas: [
            'Fast PWM: Frequency = F_CPU / (N × 256)',
            'Phase Correct PWM: Frequency = F_CPU / (N × 510)',
            'N = Prescaler (1, 8, 64, 256, 1024)',
            '',
            'Duty Cycle = OCRnx / 256 (8-bit)',
            'Duty Cycle = OCRnx / 65536 (16-bit)',
            '',
            'AVR PWM modes:',
            '- Fast PWM',
            '- Phase Correct PWM',
            '- CTC (Clear Timer on Compare)'
          ]
        }
      },
      {
        title: 'Practical Example: Motor Speed Control',
        content: `**Scenario**: Control a 12V DC motor speed using PWM on ATmega328P.

**Step 1**: Choose PWM frequency
- Motor PWM should be > 1kHz to avoid audible noise
- Let's use Fast PWM with Timer1 at 16MHz clock

**Step 2**: Calculate prescaler
- F_PWM = F_CPU / (N × 65536) for 16-bit Timer1
- For 1kHz: N = 16,000,000 / (1000 × 65536) ≈ 0.24 → use N=1
- Actual freq with N=1: 16,000,000 / 65,536 = 244 Hz (too low for motor)
- Use 8-bit mode or prescaler N=8: F = 16M / (8 × 256) = 7812 Hz ✓

**Step 3**: Set duty cycle
- For 75% speed: OCR1A = 0.75 × 256 = 192
- For 50% speed: OCR1A = 128
- For 25% speed: OCR1A = 64

**Step 4**: Motor driver
- Use L298N H-bridge: PWM pin → ENA, direction pins → IN1, IN2
- V_avg = 12V × duty_cycle; at 75% → 9V average to motor`,
        type: 'text'
      },
      {
        title: 'PWM vs Analog Control Comparison',
        content: '',
        type: 'comparison',
        data: {
          headers: ['Parameter', 'PWM Control', 'Analog (Linear) Control'],
          rows: [
            ['Efficiency', 'Very High (90%+)', 'Low (50% or less)'],
            ['Power Dissipation', 'Minimal (switch fully ON/OFF)', 'High (transistor in linear region)'],
            ['Heat Sink Required', 'Usually No', 'Yes, often large'],
            ['Precision', 'High (determined by resolution)', 'High (continuous)'],
            ['Noise/Ripple', 'Present (needs filtering)', 'None (smooth output)'],
            ['Complexity', 'Moderate (needs timer)', 'Simple (DAC or potentiometer)'],
            ['Cost', 'Low', 'Medium-High (for high power)'],
            ['Best For', 'Motor speed, LED brightness, power conversion', 'Audio, precision analog, low-noise applications']
          ]
        }
      },
      {
        title: 'Fast PWM vs Phase Correct PWM',
        content: `**Fast PWM** counts up only (0 → 255 → 0 → 255...). It produces higher frequency but can introduce asymmetry when the duty cycle changes, causing glitches in motor control.

**Phase Correct PWM** counts up then down (0 → 255 → 0 → 255...). This symmetric counting eliminates glitching when duty cycle changes, making it preferred for motor control. The trade-off is approximately half the frequency of Fast PWM for the same prescaler.

**When to use Fast PWM:**
- Maximum frequency is needed
- Duty cycle changes are infrequent
- LED brightness control where slight glitches are invisible

**When to use Phase Correct PWM:**
- Motor speed control (avoids current spikes)
- Audio applications (reduces harmonic distortion)
- Servo control (maintains stable pulse timing)`,
        type: 'text'
      }
    ],
    keyFormulas: [
      'Duty Cycle = T_ON / (T_ON + T_OFF) × 100%',
      'V_avg = V_supply × duty_cycle',
      'PWM Freq (Fast) = F_CPU / (N × 256)',
      'PWM Freq (Phase Correct) = F_CPU / (N × 510)',
      'Resolution (bits) = log₂(steps), e.g., 8-bit = 256 steps',
      'OCRnx = Duty_Cycle × (2^n - 1), where n = bit depth'
    ],
    keyTerms: [
      { term: 'PWM', definition: 'Pulse Width Modulation - technique controlling average power by varying pulse on-time' },
      { term: 'Duty Cycle', definition: 'Percentage of one period in which a signal is active (HIGH)' },
      { term: 'Fast PWM', definition: 'PWM mode with single-slope counting (0→MAX→0), higher frequency output' },
      { term: 'Phase Correct PWM', definition: 'PWM mode with dual-slope counting (0→MAX→0), symmetric and glitch-free' },
      { term: 'Prescaler', definition: 'Clock divider that reduces the timer clock frequency for slower PWM rates' },
      { term: 'OCRnx', definition: 'Output Compare Register - determines the duty cycle threshold value' },
      { term: 'H-Bridge', definition: 'Circuit enabling bidirectional motor control using 4 switching elements' }
    ],
    quizQuestions: [
      { id: 'pwm-1', question: 'A 50% duty cycle PWM at 5V gives an average output of:', options: ['0V', '2.5V', '5V', '10V'], correctAnswer: 1, explanation: 'V_avg = V_supply × duty_cycle = 5V × 0.5 = 2.5V' },
      { id: 'pwm-2', question: 'For servo motor control, the angle is determined by:', options: ['PWM frequency', 'PWM pulse width', 'PWM amplitude', 'PWM resolution'], correctAnswer: 1, explanation: 'Servo motors use pulse width to determine angle: typically 1ms = 0°, 1.5ms = 90°, 2ms = 180°.' },
      { id: 'pwm-3', question: 'Higher PWM frequency results in:', options: ['More power consumption', 'Smoother motor operation', 'Lower duty cycle', 'Reduced resolution'], correctAnswer: 1, explanation: 'Higher PWM frequency results in smoother motor operation because the motor inertia filters out the switching ripple more effectively.' },
      { id: 'pwm-4', question: 'With 8-bit PWM resolution and V_supply=12V, what OCR value gives approximately 3V average output?', options: ['43', '64', '128', '192'], correctAnswer: 1, explanation: 'V_avg = V_supply × (OCR/256). For 3V: OCR = 3/12 × 256 = 64.' },
      { id: 'pwm-5', question: 'Phase Correct PWM is preferred over Fast PWM for motor control because:', options: ['It is faster', 'It has higher resolution', 'It eliminates duty cycle change glitches', 'It uses less power'], correctAnswer: 2, explanation: 'Phase Correct PWM uses symmetric dual-slope counting, which prevents glitches when the duty cycle changes, avoiding current spikes in motors.' },
      { id: 'pwm-6', question: 'What is the PWM frequency for Fast PWM on ATmega328P with 16MHz clock and prescaler N=64?', options: ['244 Hz', '976 Hz', '3.9 kHz', '7812 Hz'], correctAnswer: 1, explanation: 'F_PWM = F_CPU / (N × 256) = 16,000,000 / (64 × 256) = 976.6 Hz ≈ 976 Hz.' }
    ]
  },

  'mini-project': {
    sections: [
      {
        title: 'Mini Project Ideas',
        content: `Apply everything you've learned about automation, robotics, and embedded systems in a hands-on mini project. Choose from software simulation, hardware implementation, or a combination.

A good project should demonstrate understanding of at least 3 of the following concepts: kinematics, trajectory planning, sensor interfacing, motor control, communication protocols, or embedded programming.`,
        type: 'text'
      },
      {
        title: 'Project Categories',
        content: '',
        type: 'interactive',
        data: {
          type: 'project-ideas',
          items: [
            { title: '🤖 2-Link Robot Arm Simulator', description: 'Software simulation of a 2-link planar arm with forward/inverse kinematics. Visualize workspace and joint configurations. Implement trajectory planning with cubic polynomial interpolation.', difficulty: 'Medium', category: 'Software' },
            { title: '🏠 Smart Home Controller', description: 'AVR-based system controlling lights, fans, and sensors. LCD display, temperature monitoring, relay control, IR remote.', difficulty: 'Easy', category: 'Hardware' },
            { title: '🚗 Line Following Robot', description: 'AVR-controlled robot with IR sensors for line detection. Motor driver, PID control, obstacle detection.', difficulty: 'Medium', category: 'Hardware' },
            { title: '📊 Robot Kinematics Visualizer', description: 'Web-based tool for D-H parameter visualization. Interactive forward/inverse kinematics calculator. 3D robot model display.', difficulty: 'Hard', category: 'Software' },
            { title: '🌡️ Weather Station', description: 'AVR with temperature, humidity sensors. LCD display, data logging, GSM-based remote monitoring.', difficulty: 'Medium', category: 'Hardware' },
            { title: '🎮 Robotic Arm with Gripper', description: '3-DOF servo arm with gripper end-effector. Joystick control, pick-and-place operations, inverse kinematics.', difficulty: 'Hard', category: 'Hardware+Software' },
            { title: '📡 GPS Tracker', description: 'AVR with GPS module, GSM for SMS alerts. LCD coordinates display, geofencing, battery powered.', difficulty: 'Medium', category: 'Hardware' },
            { title: '🔧 Stepper Motor CNC', description: '3-axis stepper motor control with G-code interpreter. ATmega2560, stepper drivers, limit switches.', difficulty: 'Hard', category: 'Hardware+Software' },
            { title: '🦾 PID Motor Control System', description: 'Implement PID control for DC motor position/speed. Encoder feedback, LCD display, serial tuning interface. Demonstrates closed-loop control.', difficulty: 'Medium', category: 'Hardware+Software' },
            { title: '📱 Bluetooth Controlled Robot', description: 'AVR with HC-05 Bluetooth module. Mobile app control, motor driving, sensor data transmission. UART communication practice.', difficulty: 'Easy-Medium', category: 'Hardware+Software' }
          ]
        }
      },
      {
        title: 'Project Requirements',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: '1. Proposal', description: 'Submit a project proposal with objectives, block diagram, component list, and timeline' },
            { title: '2. Design', description: 'Create detailed circuit diagrams, flowcharts, and algorithm pseudocode' },
            { title: '3. Implementation', description: 'Build and code the project. Document all design decisions and changes' },
            { title: '4. Testing', description: 'Verify all functionality. Test edge cases and document results' },
            { title: '5. Demo & Report', description: 'Demonstrate working project and submit comprehensive report with code, diagrams, and analysis' }
          ]
        }
      },
      {
        title: 'Assessment Criteria',
        content: '',
        type: 'comparison',
        data: {
          headers: ['Criteria', 'Weight', 'Description'],
          rows: [
            ['Technical Complexity', '25%', 'Appropriate use of concepts from the course (kinematics, sensors, control)'],
            ['Working Demo', '25%', 'The project functions correctly as demonstrated in the live demo'],
            ['Documentation', '20%', 'Clear report with block diagrams, flowcharts, and well-commented code'],
            ['Innovation', '15%', 'Creative approach, additional features beyond minimum requirements'],
            ['Code Quality', '15%', 'Clean, modular code structure with proper error handling']
          ]
        }
      },
      {
        title: 'Detailed Guide: 2-Link Arm Simulator',
        content: `This step-by-step guide walks you through building a 2-link robot arm simulator, one of the most popular project choices.

**Phase 1: Mathematical Foundation**
- Derive the forward kinematics equations: x = L₁cos(θ₁) + L₂cos(θ₁+θ₂), y = L₁sin(θ₁) + L₂sin(θ₁+θ₂)
- Derive the inverse kinematics: cos(θ₂) = (x²+y²-L₁²-L₂²)/(2L₁L₂)
- Compute the Jacobian: J = [[-L₁s₁-L₂s₁₂, -L₂s₁₂], [L₁c₁+L₂c₁₂, L₂c₁₂]]

**Phase 2: Software Architecture**
- Create a Robot class with link lengths, joint angles, and methods for FK/IK
- Implement a visualization module using Canvas/SVG rendering
- Add user interface for inputting target positions and viewing results
- Implement workspace boundary visualization

**Phase 3: Trajectory Planning**
- Implement cubic polynomial interpolation between waypoints
- Add real-time animation of the arm moving along planned trajectories
- Display velocity and acceleration profiles alongside the animation

**Phase 4: Extensions**
- Add obstacle avoidance (potential field method)
- Implement velocity visualization using the Jacobian
- Export trajectory data as CSV for analysis`,
        type: 'text'
      },
      {
        title: 'Common Pitfalls and Best Practices',
        content: '',
        type: 'steps',
        data: {
          steps: [
            { title: 'Scope Creep', description: 'Start with minimum viable features. Add complexity incrementally. A working simple project scores better than a broken ambitious one.' },
            { title: 'Poor Documentation', description: 'Document as you code, not after. Include circuit diagrams, flowcharts, and decision rationale. Use version control (Git).' },
            { title: 'Ignoring Edge Cases', description: 'Test singularities in IK, sensor failures, power loss scenarios. Add error handling and safety checks.' },
            { title: 'Hardware-Software Integration', description: 'Test hardware modules individually before combining. Use serial output for debugging. Keep a debug LED on a spare pin.' },
            { title: 'Timing Issues', description: 'Use hardware timers instead of delay() loops. Understand interrupt priorities. Profile your code execution time.' },
            { title: 'Power Management', description: 'Calculate total current draw. Use separate power for motors and MCU. Add decoupling capacitors near ICs.' }
          ]
        }
      }
    ],
    keyTerms: [
      { term: 'Simulation', definition: 'Software model that mimics real-world system behavior for testing and analysis' },
      { term: 'Prototype', definition: 'Early version of a product built for testing and demonstration before production' },
      { term: 'Block Diagram', definition: 'Visual representation showing system components and their interconnections' },
      { term: 'G-Code', definition: 'Numerical control programming language for CNC machines and 3D printers' },
      { term: 'PID Control', definition: 'Proportional-Integral-Derivative control algorithm for maintaining setpoints' },
      { term: 'Flowchart', definition: 'Diagram showing the step-by-step flow of an algorithm or process' },
      { term: 'BOM', definition: 'Bill of Materials - complete list of components needed for a project' },
      { term: 'Integration Testing', definition: 'Testing phase where individual modules are combined and tested as a group' },
      { term: 'Scope Creep', definition: 'Uncontrolled expansion of project scope beyond original requirements' },
      { term: 'MVP', definition: 'Minimum Viable Product - the simplest version that demonstrates core functionality' },
      { term: 'Version Control', definition: 'System (like Git) for tracking changes to code and collaborating' },
      { term: 'Decoupling Capacitor', definition: 'Capacitor placed near IC power pins to filter noise and stabilize supply voltage' }
    ],
    quizQuestions: [
      { id: 'proj-1', question: 'Which project best demonstrates both kinematics AND embedded programming?', options: ['Weather Station', 'Robotic Arm with Gripper', 'GPS Tracker', 'Smart Home Controller'], correctAnswer: 1, explanation: 'A robotic arm with gripper requires inverse kinematics calculations on a microcontroller, combining both robotics theory and embedded programming skills.' },
      { id: 'proj-2', question: 'A PID control system uses which three components?', options: ['Power, Input, Direction', 'Proportional, Integral, Derivative', 'Position, Velocity, Acceleration', 'Sensor, Actuator, Controller'], correctAnswer: 1, explanation: 'PID stands for Proportional (current error), Integral (accumulated past error), and Derivative (predicted future error) - the three control terms.' },
      { id: 'proj-3', question: 'What is a Bill of Materials (BOM)?', options: ['Software license list', 'Complete list of components needed for a project', 'Test case document', 'Wiring diagram'], correctAnswer: 1, explanation: 'A BOM is a comprehensive list of all components, parts, and materials needed to build a project, including quantities and specifications.' },
      { id: 'proj-4', question: 'In project development, integration testing means:', options: ['Testing individual functions', 'Combining modules and testing them as a group', 'Testing on the target hardware only', 'User acceptance testing'], correctAnswer: 1, explanation: 'Integration testing verifies that individual modules work correctly when combined together, catching interface and communication issues between components.' },
      { id: 'proj-5', question: 'Scope creep in a project refers to:', options: ['Using too many tools', 'Uncontrolled expansion of requirements beyond original scope', 'Writing too much documentation', 'Testing too many features'], correctAnswer: 1, explanation: 'Scope creep is the uncontrolled expansion of project requirements and features beyond the originally planned scope, often leading to missed deadlines and reduced quality.' },
      { id: 'proj-6', question: 'Why should motors and microcontrollers use separate power supplies?', options: ['To reduce cost', 'Motors draw high current that can cause voltage drops, resetting the MCU', 'They use different voltages always', 'It improves code quality'], correctAnswer: 1, explanation: 'Motors can draw large instantaneous currents that cause voltage dips on shared power rails, potentially browning out or resetting the microcontroller.' }
    ]
  }
}
