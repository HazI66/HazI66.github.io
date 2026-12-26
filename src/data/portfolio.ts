export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: "Networking" | "AI & Data" | "Systems";
  year: string;
  summary: string;
  stack: string[];
  githubUrl: string;
  image?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  shortCode: string;
  issuer: string;
  date: string;
  category: "CSIRT" | "Certification";
  credentialId: string;
  badge?: string;
  summary: string;
  image: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  description: string;
  logo?: string;
  icon?: "vdp" | "ctf";
}

export const portfolioData = {
  // =========================================================================
  // 1. IDENTITY — Haziratul Qudsi
  // =========================================================================
  brand: {
    prefix: "HA",
    accent: "Z",
    suffix: "I",
  },
  fullName: "HAZIRATUL QUDSI",
  shortName: "Haziratul Qudsi",
  eyebrow: "Cybersecurity · Computer Systems '24",
  heroHeadline: {
    highlight: "SECURITY",
    line1Rest: "THAT",
    line2: "PROTECTS SYSTEMS",
    line3: "FROM THREATS",
  },
  portraitImage: "/images/haziratul-portrait.png",

  // =========================================================================
  // 2. STATUS, LOCATION & CONTACT
  // =========================================================================
  status: "Open to CTF & Collaboration",
  location: "Palembang, Indonesia",
  timezone: "Asia/Jakarta",
  email: "doankaji74@gmail.com",
  cvUrl: "/cv/Haziratul-Qudsi-CV.pdf",

  socials: [
    { label: "GitHub", url: "https://github.com/HazI66" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/haziratul-qudsi/" },
  ],

  // =========================================================================
  // 3. ABOUT & FOCUS
  // =========================================================================
  about: {
    title: "Grounded in systems & security.",
    bio: "I'm Haziratul Qudsi, a Computer Systems student at Universitas Sriwijaya (class of 2024) currently interning as a Penetration Tester at Xcode. I focus on learning network security, backend integration, and responsible vulnerability disclosure.",
    highlights: [
      { value: "2024", label: "Computer Systems" },
      { value: "4", label: "CSIRT Reports" },
      { value: "7", label: "Certifications" },
    ],
  },

  arsenal: [
    {
      group: "Security & VAPT",
      items: ["Burp Suite", "Nmap", "Wireshark", "OWASP", "Kali Linux"],
    },
    {
      group: "Infrastructure",
      items: ["Linux", "MikroTik", "Docker", "Proxmox", "Nginx"],
    },
    {
      group: "Development",
      items: ["Python", "PHP", "Laravel", "Flask", "Gravitee.io", "Git", "Next.js"],
    },
  ],

  // =========================================================================
  // 4. CERTIFICATIONS & GOVERNMENT CSIRT RECOGNITION (11 Verified)
  // =========================================================================
  certifications: [
    {
      id: "csirt-bmkg",
      shortCode: "BMKG CSIRT",
      title: "Vulnerability Disclosure Appreciation",
      issuer: "BMKG — Meteorology, Climatology, and Geophysics Agency",
      date: "Apr 2026",
      category: "CSIRT",
      credentialId: "036/KI.04.29/CSIRT/BMKG",
      badge: "Ethical Disclosure",
      summary:
        "Official recognition electronically signed via BSrE (BSSN) for coordinated vulnerability reporting to BMKG CSIRT.",
      image: "/images/certs/csirt-bmkg.webp",
    },
    {
      id: "csirt-jabar",
      shortCode: "JABAR CSIRT",
      title: "Vulnerability Disclosure — jabarprov.go.id",
      issuer: "Diskominfo West Java Provincial Government",
      date: "Dec 2026",
      category: "CSIRT",
      credentialId: "6108/KOM.03.05/DISKOMINFO",
      badge: "Ethical Disclosure",
      summary:
        "Official appreciation signed via BSrE (BSSN) from Diskominfo West Java for identifying and reporting application vulnerabilities on a jabarprov.go.id subdomain (Oct–Dec 2026).",
      image: "/images/certs/csirt-jabar.webp",
    },
    {
      id: "csirt-palembang",
      shortCode: "PLG CSIRT",
      title: "Vulnerability Disclosure — palembang.go.id",
      issuer: "Diskominfo Palembang City Government — CSIRT",
      date: "Dec 2026",
      category: "CSIRT",
      credentialId: "800/385/KOMINFO/2026",
      badge: "Ethical Disclosure",
      summary:
        "Official appreciation from Diskominfo Palembang City for ethically reporting a vulnerability on the palembang.go.id domain.",
      image: "/images/certs/csirt-palembang.webp",
    },
    {
      id: "csirt-kaltara",
      shortCode: "KALTARA CSIRT",
      title: "Cybersecurity Appreciation — Broken Access Control",
      issuer: "DKISP North Kalimantan Provincial Government — CSIRT",
      date: "Nov 2026",
      category: "CSIRT",
      credentialId: "500.12.10/33/DKISP/SERT/CYBERSEC-VUL/11/2026",
      badge: "Broken Access Control",
      summary:
        "Official recognition for identifying and responsibly reporting a Broken Access Control issue to North Kalimantan CSIRT.",
      image: "/images/certs/csirt-kaltara.webp",
    },
    {
      id: "mikrotik-mtcre",
      shortCode: "MTCRE",
      title: "MikroTik Certified Routing Engineer",
      issuer: "MikroTik (Mikrotikls SIA, Latvia)",
      date: "Dec 2026",
      category: "Certification",
      credentialId: "2612RE4481",
      badge: "Network Routing",
      summary:
        "Advanced MikroTik certification covering static and dynamic routing (OSPF), VPN tunneling, and enterprise network design.",
      image: "/images/certs/mikrotik-mtcre.webp",
    },
    {
      id: "mikrotik-mtcna",
      shortCode: "MTCNA",
      title: "MikroTik Certified Network Associate",
      issuer: "MikroTik (Mikrotikls SIA, Latvia)",
      date: "May 2026",
      category: "Certification",
      credentialId: "2605NA3425",
      badge: "Networking",
      summary:
        "Core MikroTik RouterOS certification covering routing, firewall rules, NAT, QoS, VLANs, and network administration.",
      image: "/images/certs/mikrotik-mtcna.webp",
    },
    {
      id: "eccouncil-cscu",
      shortCode: "C|SCU",
      title: "Certified Secure Computer User",
      issuer: "EC-Council",
      date: "Dec 2026",
      category: "Certification",
      credentialId: "ECC4157269830",
      badge: "EC-Council",
      summary:
        "EC-Council credential covering foundational computer and network security threats and practical asset protection.",
      image: "/images/certs/eccouncil-cscu.webp",
    },
    {
      id: "cwl-c3sa",
      shortCode: "C3SA",
      title: "Certified Cyber Security Analyst",
      issuer: "CyberWarfare Labs",
      date: "Dec 2026",
      category: "Certification",
      credentialId: "C3SA-6acce24fa8a9c04f32d809ef",
      badge: "Security Analyst",
      summary:
        "Hands-on certification from CyberWarfare Labs validating practical cybersecurity analysis, threat detection, and investigation fundamentals.",
      image: "/images/certs/cwl-c3sa.webp",
    },
    {
      id: "secops-cbtp",
      shortCode: "CBTP",
      title: "Certified Blue Team Practitioner",
      issuer: "The SecOps Group",
      date: "Mar 2026",
      category: "Certification",
      credentialId: "11188346",
      badge: "With Merit",
      summary:
        "Passed with Merit — practical Blue Team exam by The SecOps Group focused on defensive monitoring, hardening, and incident response.",
      image: "/images/certs/secops-cbtp.webp",
    },
    {
      id: "secops-cnsp",
      shortCode: "CNSP",
      title: "Certified Network Security Practitioner",
      issuer: "The SecOps Group",
      date: "Dec 2025",
      category: "Certification",
      credentialId: "10818290",
      badge: "Network Security",
      summary:
        "Practical network security certification from The SecOps Group covering protocol security, network architecture, and attack mitigation.",
      image: "/images/certs/secops-cnsp.webp",
    },
    {
      id: "cisco-ethical-hacker",
      shortCode: "CISCO EH",
      title: "Ethical Hacker",
      issuer: "Cisco Networking Academy",
      date: "Oct 2026",
      category: "Certification",
      credentialId: "fb378a16-c12d-46fb-9b8c-65f28747cad7",
      badge: "Offensive",
      summary:
        "Cisco Networking Academy program covering ethical hacking methodology, reconnaissance, vulnerability assessment, and reporting.",
      image: "/images/certs/cisco-ethical-hacker.webp",
    },
  ] as CertificationItem[],

  // =========================================================================
  // 5. SELECTED WORKS (from github.com/HazI66)
  // =========================================================================
  projects: [
    {
      id: "qos-analysis",
      number: "01",
      title: "QoS Network Analysis (ETSI TIPHON)",
      category: "Networking",
      year: "2026",
      summary:
        "Quality of Service evaluation based on ETSI TIPHON standards using multi-run Wireshark captures (1,112 ICMP probes across 9 runs) and a Cisco Packet Tracer topology.",
      stack: ["Wireshark", "Cisco Packet Tracer", "Python"],
      githubUrl: "https://github.com/HazI66/QOS-analysis",
    },
    {
      id: "ir-hoax-search",
      number: "02",
      title: "Hoax Information Retrieval Engine",
      category: "AI & Data",
      year: "2025",
      summary:
        "Information retrieval system for Indonesian hoax news (TurnBackHoax) using TF-IDF, BM25, and Sastrawi preprocessing, achieving 99.85% MAP evaluation score.",
      stack: ["Python", "BM25 / TF-IDF", "NLP Sastrawi"],
      githubUrl: "https://github.com/HazI66/Tugas-Akhir-IR-Hoax-Search",
    },
    {
      id: "mobile-price-classifier",
      number: "03",
      title: "Mobile Price Range Classifier",
      category: "AI & Data",
      year: "2026",
      summary:
        "Interactive Streamlit web app predicting mobile price tiers from core specifications using a trained Random Forest model.",
      stack: ["Python", "Streamlit", "Random Forest"],
      githubUrl: "https://github.com/HazI66/mobile-price-classifier",
    },
    {
      id: "proxmox-web",
      number: "04",
      title: "Proxmox HA Load Balancing & Web Stack",
      category: "Systems",
      year: "2025",
      summary:
        "High-availability setup on Proxmox using 3 nodes (1 load balancer and 2 application servers) paired with a Python and SQLite web deployment.",
      stack: ["Proxmox VE", "Load Balancing", "Python / SQLite"],
      githubUrl: "https://github.com/HazI66/proxmox-web",
    },
  ] as ProjectItem[],

  // =========================================================================
  // 6. EXPERIENCE & EDUCATION
  // =========================================================================
  experience: [
    {
      period: "Oct 2026 — Present",
      role: "Penetration Tester (Internship)",
      organization: "Xcode (PT. Teknologi Server Indonesia)",
      location: "Yogyakarta, Indonesia · Remote",
      logo: "/images/xcode-logo.png",
      description:
        "Working remotely as a Penetration Tester intern at Xcode (PT. Teknologi Server Indonesia).",
    },
    {
      period: "Jul 2026 — Aug 2026",
      role: "API Security & Backend Integration Engineer (Internship)",
      organization: "DPPTI Universitas Sriwijaya",
      location: "Palembang / Indralaya",
      logo: "/images/unsri-logo.png",
      description:
        "Secured internal API integrations using Gravitee.io API Gateway, wildcard proxy routing, centralized rate limiting, Docker VPS isolation, and automated cron sync scripts.",
    },
    {
      period: "Present",
      role: "Research Assistant",
      organization: "Universitas Sriwijaya (UNSRI)",
      location: "Palembang / Indralaya",
      logo: "/images/unsri-logo.png",
      description:
        "Supporting academic research at Universitas Sriwijaya across computer systems, networking, and information security.",
    },
    {
      period: "2026",
      role: "Independent Vulnerability Researcher (VDP)",
      organization: "BMKG · West Java · Palembang · North Kalimantan CSIRT",
      location: "Indonesia",
      icon: "vdp",
      description:
        "Responsibly reported security findings to national and regional government CSIRT teams, receiving 4 official BSrE (BSSN) appreciation certificates.",
    },
  ] as ExperienceItem[],

  education: [
    {
      period: "Aug 2024 — Present",
      role: "Bachelor of Computer Systems",
      organization: "Universitas Sriwijaya (UNSRI) · Faculty of Computer Science",
      location: "Palembang / Indralaya, South Sumatra",
      logo: "/images/unsri-logo.png",
      description:
        "Studying computer architecture, operating systems, computer networks, and systems engineering with a focus on cybersecurity.",
    },
  ] as ExperienceItem[],
};
