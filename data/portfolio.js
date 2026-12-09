// Semua konten portofolio ada di sini.
// Nambah / edit project, pengalaman, atau skill cukup ubah file ini — komponen akan merender otomatis.

export const profile = {
  name: 'Ricky Satria Atmaja',
  // Dipisah dua baris di hero
  nameLines: ['Ricky Satria', 'Atmaja'],
  resume: 'CV_Ricky_Satria_Atmaja.pdf',
  // Paragraf hero; bagian di dalam *...* ditampilkan miring (emphasis)
  intro: [
    'A *backend & DevOps engineer*, *IoT tinkerer* and *2D game developer* studying Computer Science at UPN "Veteran" Jakarta.',
    'Building complete systems, from microservice gateways and IoT data pipelines to playable worlds.',
    'Beyond the stack, I bring a sharp focus on problem-solving, ease working and communicating with others, and genuine strength in team collaboration — always doing my best to earn and keep your trust.',
  ],
};

export const capabilities = [
  { name: 'Web & Backend Engineering', stack: 'Node.js · Express · PHP · PostgreSQL · Docker · Nginx' },
  { name: 'Microservices & API Gateways', stack: 'JWT · OAuth 2.0 · Rate Limiting · RabbitMQ · Kubernetes' },
  { name: 'IoT & Embedded Systems', stack: 'ESP32 · RFID · MQTT · Node-RED · Firebase' },
  { name: 'Game Development', stack: 'Unity · C# · Tilemap Design' },
];

// theme: data | donate | eco | iot | ticket  (pola background kartu, lihat globals.css)
// icon : database | heart | drop | chip | ticket (lihat components/Icon.js)
export const projects = [
  {
    title: 'InfraVision : AI-Powered Infrastructure Reporting Platform',
    status: 'Deployed',
    role: 'Database & Backend Engineer',
    description:
      'Group project for an AI-assisted infrastructure reporting platform. Designed the PostgreSQL schema, built the Docker/Compose service architecture, set up GitHub Actions CI/CD pipelines, and configured Nginx as a reverse proxy for the deployed services.',
    stack: ['PostgreSQL', 'Docker', 'GitHub Actions', 'Nginx'],
    repo: 'https://github.com/anggasspm/infravision',
    theme: 'data',
    icon: 'database',
    accent: '#6EA8FF',
  },
  {
    title: 'Smart Inventory System : RFID Stock Tracking',
    status: 'IoT project',
    role: 'IoT & Full-Stack Developer',
    description:
      'ESP32 firmware that logs stock in/out by scanning RFID cards, shows item details on an I2C LCD with button navigation, and fires LED/buzzer alerts when stock falls below its threshold. Every transaction syncs to Firebase Realtime Database over HTTPS, with an offline buffer that retries automatically once the connection returns. A web dashboard on Firebase Hosting streams live stock, transaction history and low-stock notifications.',
    stack: ['ESP32', 'C++ / PlatformIO', 'MFRC522 RFID', 'Wokwi', 'Firebase Realtime DB', 'Firebase Hosting', 'JavaScript'],
    repo: 'https://github.com/MorphVyn/smart-inventory-iot',
    theme: 'iot',
    icon: 'chip',
    accent: '#B197FC',
  },
  {
    title: 'Event Ticketing Platform : Microservices with API Gateway',
    status: 'Course project',
    role: 'Backend Engineer',
    description:
      'Event ticket booking system split into independent services behind a single Express API Gateway that validates JWTs and rate-limits clients to 60 requests/minute per IP. Built an auth service with Google OAuth 2.0 login, an event service in CodeIgniter 4, and a ticket service in Node.js — each owning its own MySQL database (database-per-service).',
    stack: ['Node.js', 'Express', 'CodeIgniter 4', 'MySQL', 'JWT', 'Google OAuth 2.0'],
    repo: 'https://github.com/MorphVyn/uts-pplos-b-2410511070',
    theme: 'ticket',
    icon: 'ticket',
    accent: '#F2C14E',
  },
  {
    title: 'Smart City Platform : Environment Monitoring Service',
    status: 'Learning project',
    role: 'Backend & IoT Engineer',
    description:
      'End-to-end IoT microservice pipeline processing rainfall and water-level sensor data from ESP32-simulated devices. Containerized and deployed with Docker and Kubernetes, with data flowing across an MQTT broker, message queue, and REST endpoints.',
    stack: ['PHP Slim 4', 'Node.js', 'Node-RED', 'MQTT', 'RabbitMQ', 'MySQL', 'Docker', 'Kubernetes'],
    repo: 'https://github.com/ArifAlfarizy/smart-city-platform-kelompok4.git',
    theme: 'eco',
    icon: 'drop',
    accent: '#12B886',
  },
  {
    title: 'DonasiKita : Donation Payment Gateway',
    status: 'Learning project',
    role: 'Full-Stack Developer',
    description:
      'A donation web application built from scratch to learn third-party payment integration end-to-end: campaigns with image uploads to Cloudinary, donation invoices created through the Xendit API, and a webhook handler that confirms payments and updates campaign totals. Runs locally with Docker Compose (PHP/Apache, MySQL, phpMyAdmin).',
    stack: ['PHP', 'MySQL', 'Xendit API', 'Webhooks', 'Cloudinary', 'Docker Compose'],
    repo: 'https://github.com/MorphVyn/Donation-Payment-Gateway-Learn-',
    theme: 'donate',
    icon: 'heart',
    accent: '#FF5A7A',
  },
];

export const experience = [
  {
    date: 'Mar 2025 – Nov 2025',
    title: 'Game Developer',
    org: 'KSM Multimedia UPN "Veteran" Jakarta',
    points: [
      'Developed a 2D game from concept to completion using Unity and C#.',
      'Implemented player movement and sprite animation systems.',
      'Built the UI/menu system: main menu, in-game HUD, and navigation flow.',
      "Designed levels using Unity's Tilemap system.",
    ],
  },
  {
    date: 'Sep 2025 – Jan 2026',
    title: 'Admin Web & Glide Handler',
    org: 'MIA Competition 2025',
    points: [
      'Managed a competition website using Glide — front-end setup and content management.',
      'Managed backend data and database structure to keep information accurate and current.',
    ],
  },
];

export const skills = [
  { title: 'Languages', items: 'JavaScript/TypeScript, Python, C#, C++, Java, PHP' },
  { title: 'Frameworks', items: 'Node.js / Express, React, Next.js, Laravel, CodeIgniter 4, Slim 4' },
  { title: 'Database', items: 'MySQL, PostgreSQL, MongoDB, Firebase, Supabase' },
  { title: 'Backend & DevOps', items: 'Docker, Kubernetes, GitHub Actions CI/CD, Nginx, JWT / OAuth 2.0, API Gateway' },
  { title: 'IoT & Embedded', items: 'ESP32, PlatformIO, RFID (MFRC522), MQTT, Node-RED, Wokwi' },
  { title: 'Game Development', items: 'Unity (2D), C# Scripting, Sprite Animation, Tilemap Design' },
];

export const education = {
  school: 'Universitas Pembangunan Nasional "Veteran" Jakarta',
  degree: "Bachelor's Degree of Computer Science",
  date: '2024 – 2028 (Expected)',
};

export const contact = {
  title: "Let's talk",
  subtitle: 'Open to Developer Intern opportunities, reach out through any of the channels below.',
  links: [
    { method: 'Phone', value: '0818-0790-2920', href: 'tel:081807902920' },
    { method: 'Email', value: 'rsatriaatmaja@gmail.com', href: 'mailto:rsatriaatmaja@gmail.com' },
    { method: 'GitHub', value: 'MorphVyn', href: 'https://github.com/MorphVyn' },
    { method: 'LinkedIn', value: 'Ricky Satria Atmaja', href: 'https://www.linkedin.com/in/ricky-satria-atmaja-09897631b/' },
  ],
};
