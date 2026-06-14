// Tip: set `demoEnabled: false` to disable the Live Demo button for a project
// (it will show as a greyed-out "Demo Unavailable" button and won't be clickable).
// Set it to `true` and provide a real `demo` URL to enable it.
//
// Same idea for `codeEnabled`: set to `true` and provide a real `github` URL
// to enable the Code button. Set to `false` to show it as "Code Unavailable".
export const projects = [
  {
    title: "H.A.N.A.F.I AI",
    year: "2026",
    role: "Lead Fullstack Developer",
    description:
      "A web-based Heart Failure Mortality Risk Prediction system that uses machine learning to estimate a patient's risk of death from heart failure based on clinical data. I integrated the trained ML model into a FastAPI backend with prediction endpoints and built a React frontend for entering patient data and displaying results — supporting earlier risk identification, especially where medical resources are limited.",
    tech: ["React", "FastAPI", "Python", "Scikit-learn", "Tailwind CSS"],
    github: "#",
    codeEnabled: false,
    demo: "https://hanafi-ai.vercel.app/",
    demoEnabled: true,
  },
  {
    title: "Crop Yields Prediction",
    year: "2025",
    role: "Backend Developer",
    description:
      "A web-based crop yield prediction app that uses a Random Forest Regressor to estimate harvests from rainfall, average temperature, pesticide usage, country/region, and crop type. As backend developer I built the logic that connects the UI to the model, processes input, returns predictions, and stores prediction history — helping farmers and decision-makers plan harvests with data-driven insight.",
    tech: ["Python", "FastAPI", "Random Forest", "Pandas", "REST API"],
    github: "#",
    codeEnabled: false,
    demo: "#",
    demoEnabled: false,
  },
  {
    title: "Kasaku — POS App for Pagi Sore",
    year: "2024",
    role: "Fullstack Developer",
    description:
      "Kasaku is a web-based cashier app I built independently for restaurant and retail businesses. It covers the full cashier workflow — taking orders, opening bills by table, calculating tax/service/discounts, processing payments, printing invoices, and recording transactions — plus product and category management, cashier shift control, payment methods, branches, user roles, and a sales reporting dashboard.",
    tech: ["Laravel", "MySQL", "Tailwind CSS", "Blade", "Alpine.js"],
    github: "#",
    codeEnabled: false,
    demo: "#",
    demoEnabled: false,
  },
  {
    title: "PuloGo",
    year: "2026",
    role: "Backend Developer",
    description:
      "PuloGo is a travel-planning app for exploring Kepulauan Seribu — helping users discover islands, plan itineraries, check boat schedules, prepare travel checklists, and monitor weather before a trip. As backend developer I designed the data models for destinations, itineraries, schedules, weather, users, and checklists, and built the API flow so the frontend could plug into reliable backend logic.",
    tech: ["Node.js", "Express.js", "MongoDB", "REST API"],
    github: "https://github.com/Lukiluki24/PuloGo",
    codeEnabled: true,
    demo: "#",
    demoEnabled: false,
  },
  {
    title: "Acen Arch",
    year: "2026",
    role: "Fullstack Developer",
    description:
      "Acen Arch is a digital portfolio site for ACEN Architecture, presenting architectural projects, studio identity, news, and contact info through an interactive web experience. Built with React + Vite, it includes Home, Projects, About Us, What's On, and Contact pages, plus a 3D moodboard, animated transitions, and image-driven layouts that make the site feel like a true digital architectural studio.",
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Three.js"],
    github: "#",
    codeEnabled: false,
    demo: "#",
    demoEnabled: false,
  },
];
