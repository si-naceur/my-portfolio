export const projects = [
  {
    slug: 'pfa-dialyse',
    title: 'PFA-Dialyse',
    subtitle: 'Intelligent Dialysis Monitoring Prototype',
    category: 'Academic Team Project',
    featured: true,
    status: 'Academic prototype — not clinically validated',
    year: '2024–2025',
    summary:
      'An academic prototype that captures information displayed on a dialysis machine and presents extracted values through a mobile dashboard, combining edge capture, vision extraction, MQTT messaging, a REST backend, and a Flutter interface.',
    description:
      'Designed to explore an end-to-end monitoring workflow: capture a dialysis machine screen, preprocess frames, extract key parameters, transmit them through MQTT, persist and expose them via a Django REST API, and visualize them in a Flutter dashboard.',
    image: '/images/projects/pfa-dialyse/ecran_machine.jpeg',
    gallery: [
      {
        src: '/images/projects/pfa-dialyse/ecran_machine.jpeg',
        alt: 'Dialysis machine display captured for the PFA-Dialyse prototype',
        caption: 'Machine display capture (project asset)',
      },
      {
        src: '/images/projects/pfa-dialyse/frame.jpg',
        alt: 'Captured frame from the dialysis monitoring pipeline',
        caption: 'Captured frame from the edge pipeline',
      },
      {
        src: '/images/projects/pfa-dialyse/test_preprocessed.jpg',
        alt: 'Preprocessed frame used for parameter extraction experiments',
        caption: 'Preprocessed frame for OCR / extraction experiments',
      },
      {
        src: '/images/projects/pfa-dialyse/received_frame.jpg',
        alt: 'Frame received through the monitoring workflow',
        caption: 'Frame received through the monitoring workflow',
      },
    ],
    technologies: [
      'Raspberry Pi 4',
      'Embedded Linux',
      'Raspberry Pi Camera',
      'OpenCV',
      'OCR',
      'Qwen2.5-VL',
      'MQTT',
      'Django REST Framework',
      'Flutter',
      'SQLite',
      'Git',
    ],
    architecture: [
      'Machine Display',
      'Raspberry Pi Camera',
      'OpenCV Preprocessing',
      'OCR / Vision-Language Extraction',
      'MQTT',
      'Django REST Backend',
      'REST API',
      'Flutter Dashboard',
    ],
    highlights: [
      'Camera capture and image preprocessing on Raspberry Pi.',
      'Exploration of OCR and local Qwen2.5-VL inference for parameter extraction.',
      'Structured extraction of dialysis display values.',
      'MQTT communication between the edge layer and backend.',
      'REST API integration for web/mobile consumers.',
      'Flutter mobile dashboard for monitoring.',
      'Simulation and offline/edge scenarios considered in the prototype.',
    ],
    parameters: ['Qb', 'Arterial pressure (PA)', 'Venous pressure (PV)', 'TMP/PTM', 'Ultrafiltration volume & rate', 'Heparin'],
    problem:
      'Dialysis machines expose critical session parameters on their screens. Manually reading and reporting these values is repetitive and error-prone. The project explores whether an edge capture and extraction pipeline can structure this information for monitoring interfaces.',
    challenges: [
      'Reliable capture and preprocessing under variable screen conditions.',
      'Balancing extraction accuracy with CPU-only edge constraints.',
      'Designing a clear message flow between edge, broker, backend, and mobile client.',
      'Keeping the prototype honest about limitations and non-clinical status.',
    ],
    limitations: [
      'Academic prototype — not clinically validated and not deployed in a clinical environment.',
      'Extraction robustness depends on capture quality and display variability.',
      'Local vision-language inference on Raspberry Pi is constrained by hardware resources.',
      'No production-grade security hardening or clinical certification.',
    ],
    links: {
      github: 'https://github.com/si-naceur/PFA-Dialyse',
      demo: null,
    },
    note: 'Academic prototype. Not clinically validated and not deployed in a clinical environment.',
  },
  {
    slug: 'offline-first-flutter',
    title: 'Offline-First Flutter Mobile Development',
    subtitle: 'Local persistence & resilient mobile data flows',
    category: 'Personal / Academic',
    featured: false,
    status: 'Personal & academic work',
    year: '2024–2025',
    summary:
      'Development of Flutter/Dart applications with local persistence and offline-first capabilities, focusing on reliable state management and API synchronization patterns.',
    description:
      'A set of mobile development practices and implementations centered on keeping applications usable without constant connectivity, with structured local storage and clean state management.',
    image: null,
    gallery: [],
    technologies: ['Flutter', 'Dart', 'SQLite', 'Hive', 'Provider', 'BLoC', 'REST APIs', 'Firebase'],
    architecture: ['UI', 'State Management', 'Local Store (SQLite/Hive)', 'Sync Layer', 'REST API / Firebase'],
    highlights: [
      'Local data persistence with SQLite and Hive.',
      'Offline-first architecture patterns.',
      'Application state management with Provider and BLoC.',
      'Asynchronous data flows and API integration.',
    ],
    parameters: [],
    problem:
      'Mobile users cannot rely on constant connectivity. Applications need to remain useful offline while keeping data consistent when a network becomes available.',
    challenges: [
      'Designing clear local/remote data boundaries.',
      'Managing state predictably across async operations.',
    ],
    limitations: [
      'Presented as a technical capability area; no single named public app is claimed here.',
    ],
    links: { github: 'https://github.com/si-naceur', demo: null },
    note: null,
  },
  {
    slug: 'embedded-iot-prototyping',
    title: 'Embedded & IoT Prototyping',
    subtitle: 'Connected hardware-software prototypes',
    category: 'Personal / Academic',
    featured: false,
    status: 'Personal & academic work',
    year: '2023–2025',
    summary:
      'Embedded and connected-system prototyping using microcontrollers, sensors, actuators, and communication protocols, with a focus on hardware/software integration.',
    description:
      'Hands-on prototyping across ESP32, STM32, and Arduino platforms, connecting sensors and actuators and exchanging data over Wi-Fi and MQTT.',
    image: null,
    gallery: [],
    technologies: ['ESP32', 'STM32', 'Arduino', 'C', 'GPIO', 'Sensors', 'Actuators', 'Wi-Fi', 'MQTT'],
    architecture: ['Sensors / Actuators', 'Microcontroller (ESP32/STM32/Arduino)', 'Firmware (C)', 'Wi-Fi / MQTT', 'Host / Dashboard'],
    highlights: [
      'Hardware/software integration across multiple MCU platforms.',
      'Sensor and actuator interfacing through GPIO.',
      'Connected-device communication over Wi-Fi and MQTT.',
    ],
    parameters: [],
    problem:
      'Intelligent systems start at the physical layer. Prototyping with real sensors and actuators builds the foundation for reliable connected products.',
    challenges: [
      'Debugging across hardware and firmware boundaries.',
      'Managing constrained resources on microcontrollers.',
    ],
    limitations: ['Prototypes developed in academic/personal contexts.'],
    links: { github: 'https://github.com/si-naceur', demo: null },
    note: null,
  },
  {
    slug: 'aeroflora',
    title: 'Aeroflora',
    subtitle: 'Bagasse-based cooling pads',
    category: 'Enactus Social Entrepreneurship Project',
    featured: false,
    status: 'Social entrepreneurship initiative',
    year: '2025–2026',
    summary:
      'A social-entrepreneurship project contributing to the development of an energy-efficient cooling solution using bagasse-derived cooling pads.',
    description:
      'Aeroflora explores a sustainable cooling approach by transforming bagasse (sugarcane fiber residue) into cooling pads, aiming for an accessible and energy-efficient alternative.',
    image: null,
    gallery: [],
    technologies: ['Sustainability', 'Product prototyping', 'Cost modeling', 'Social entrepreneurship'],
    architecture: ['Bagasse sourcing', 'Material processing', 'Cooling pad prototype', 'Cost & market evaluation'],
    highlights: [
      'Contribution to a sustainability-focused product concept.',
      'Documented cost estimation and target pricing.',
      'Team-based social entrepreneurship work within Enactus.',
    ],
    parameters: [],
    problem:
      'Conventional cooling can be energy-intensive and costly. Aeroflora investigates a lower-cost, material-conscious alternative based on agricultural residue.',
    challenges: ['Balancing material performance, cost, and practicality.'],
    limitations: [
      'Presented as a sustainability and entrepreneurship initiative, not an AI/embedded/software product.',
    ],
    links: { github: null, demo: null },
    note: 'Sustainability & entrepreneurship initiative. Documented estimates: ~81 TND/unit cost, ~130 TND/unit target price.',
    business: {
      cost: '≈ 81 TND per unit (estimated)',
      price: '≈ 130 TND per unit (target)',
    },
  },
];

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);
