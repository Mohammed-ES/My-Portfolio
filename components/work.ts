export type Project = {
  title: string
  service: string
  description: string
  tools: string[]
  media: [file: string, label: string][]
  id: string
  links?: [url: string, label: string][]
  caption?: string
}

export const projects: Project[] = [
  {
    id: 'attack-watcher', title: 'Attack Watcher',
    service: 'Machine learning & 3D game',
    links: [['https://attack-watcher-2hb5.vercel.app/', 'Platform']],
    description: 'Students analyze network traffic, see how machine learning detects DDoS attacks and check their lab work. Our team also built EST Cyber Royale, a 3D game.',
    tools: ['React', 'FastAPI', 'scikit-learn', 'Three.js', 'Unity', 'WebGL'],
    media: [
      ['attack-platform.jpg', 'Platform'], ['campus.mp4', '▶ Campus · 0:24'],
    ],
  },
  {
    id: 'ecampus', title: 'Ecampus Scan',
    service: 'Academic attendance',
    description: 'I developed Ecampus Scan under the supervision of faculty and university administrators. Rotating QR codes let students check in and instructors review attendance.',
    tools: ['Next.js', 'React', 'Framer Motion'],
    links: [['https://scan.ests2026.dpdns.org/', 'Ecampus Scan']],
    media: [['ecampus-scan.jpg', 'Academic attendance portal']],
  },
  {
    id: 'cyber-atlas', title: 'Cyber Atlas',
    service: 'Club management',
    description: 'I built our cybersecurity club’s website to introduce the club, share articles and welcome new members. Organizers manage registrations and attendance from the same platform.',
    links: [['https://cyberatlas-iota.vercel.app/', 'Visit club']],
    tools: ['React', 'Vite', 'Supabase'],
    media: [['cyber-atlas.jpg', 'Club intro'], ['club-archive.jpg', 'Club activities']],
  },
  {
    id: 'cyber-mobile', title: 'Cyber Atlas Mobile',
    service: 'Mobile attendance',
    description: 'At club events, organizers use this Flutter app to scan each member’s QR code and record attendance for the active session.',
    tools: ['Flutter', 'Dart'],
    links: [['https://cyberatlas-iota.vercel.app/', 'Club website']],
    media: [['club-demo.jpg', 'Attendance app mockup']],
    caption: 'Interface mockup based on the Flutter app · Sample data',
  },
  {
    id: 'mapharmacie', title: 'MaPharmacie',
    service: 'Pharmacy SaaS',
    description: 'A SaaS platform for pharmacies and parapharmacies in Morocco. Teams track stock and expiry dates across stores. The companion mobile app lets staff scan products and check inventory.',
    links: [['https://mapharmacie-saas-platform.vercel.app/', 'SaaS platform'], ['https://mapharmacie-owner-portal.vercel.app/', 'Owner portal']],
    tools: ['React', 'Supabase', 'Framer Motion', 'Flutter', 'Dart'],
    media: [['pharmacy-saas.jpg', 'SaaS platform'], ['pharmacy-owner.jpg', 'Owner portal']],
  },
  {
    id: 'crealives', title: 'Crealives',
    service: 'Landing page & motion',
    description: 'I built a landing page for a creative agency in Riyadh, Saudi Arabia. Animated typography and 3D scenes introduce the agency’s work as visitors scroll.',
    links: [['https://www.linkedin.com/company/crealives-strategies/', 'Client LinkedIn']],
    tools: ['React', 'Three.js', 'GSAP', 'Framer Motion'],
    media: [['crealives.jpg', 'Landing page'], ['agency-work.jpg', 'Client work']],
  },
  {
    id: 'atlas-cars', title: 'Atlas Cars Web',
    service: 'Rental marketplace',
    description: 'A rental marketplace connecting travelers with car agencies in Morocco. Agencies manage their fleets and bookings while travelers compare cars and reserve online.',
    tools: ['TypeScript', 'React', 'Supabase', 'GSAP'],
    media: [['atlas-cars-web.jpg', 'Website']],
  },
  {
    id: 'atlas-mobile', title: 'Atlas Cars Mobile',
    service: 'Booking app',
    description: 'I built the mobile side of Atlas Cars in Flutter. Travelers can browse rental cars, save favorites and manage reservations from their phones.',
    tools: ['Flutter', 'Dart', 'Supabase'],
    media: [['atlas-mobile.png', 'Mobile design preview']],
    caption: 'Mobile design preview',
  },
  {
    id: 'fleettrack', title: 'FleetTrack Maroc',
    service: 'Fleet management',
    description: 'A fleet dashboard for dispatchers in Morocco. Teams can locate vehicles on a map, review incident alerts and plan maintenance.',
    tools: ['Next.js', 'TypeScript', 'Supabase'],
    media: [['fleet-reference.jpg', 'ALLO GPS reference']],
    caption: 'GPS tracking reference · ALLO GPS',
  },
  {
    id: 'edu-planning', title: 'Edu-Planning Academic',
    service: 'Study planning',
    description: 'A university study planner for students at Cadi Ayyad University. It uses academic results to generate a personal revision schedule and prioritize subjects that need more work.',
    links: [['https://edu-planning.rf.gd/Welcome.php', 'Visit planner']],
    tools: ['PHP', 'JavaScript', 'Express', 'Gemini API'],
    media: [['edu-planning.jpg', 'Academic planning website']],
  },
]
