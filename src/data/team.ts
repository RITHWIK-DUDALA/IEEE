export type SocietyType = 'SB' | 'WIE' | 'IAS' | 'IES' | 'ComSoc' | 'SPS' | 'CASS' | 'CS' | 'PES' | 'CIS';

export type TeamMember = {
  name: string;
  role: string;
  isFacultyAdvisor?: boolean;
  society: SocietyType;
  image?: string;
};

export const teamData: TeamMember[] = [
  // Student Branch (SB)
  { society: 'SB', role: 'Chair', name: 'Nihan Anoop' },
  { society: 'SB', role: 'Vice Chair', name: 'K. Lakshmi Ramani' },
  { society: 'SB', role: 'Secretary', name: 'Kandimalla Manjith Kumar' },
  { society: 'SB', role: 'Treasurer', name: 'B. Bhanu Bhavani' },
  { society: 'SB', role: 'Webmaster', name: 'Sarampati Hema Harshini' },

  // WIE
  { society: 'WIE', role: 'Chair', name: 'R. K. Dhanyashri', image: '/pics/DHANYASHRI.webp' },
  { society: 'WIE', role: 'Vice Chair', name: 'Tulasi Byrapuneni', image: '/pics/TULASI.webp' },
  { society: 'WIE', role: 'Secretary', name: 'Isha Dutta', image: '/pics/ISHA.webp' },
  { society: 'WIE', role: 'Treasurer', name: 'Sujana Spoorthi Bandaru', image: '/pics/SPOORTHI BANDARU.webp' },
  { society: 'WIE', role: 'Webmaster', name: 'Sangamithra A. C.', image: '/pics/SANGAMITHRA.webp' },

  // IAS
  { society: 'IAS', role: 'Chair', name: 'Ramavarshini Nagarajan', image: '/pics/Varshini.webp' },
  { society: 'IAS', role: 'Vice Chair', name: 'R. Hari Narayanan', image: '/pics/HARI.webp' },
  { society: 'IAS', role: 'Secretary', name: 'Dasari Sri Harika', image: '/pics/harika.webp' },
  { society: 'IAS', role: 'Treasurer', name: 'Shreeya Khanal', image: '/pics/IMG-20251211-WA0158.webp' },
  { society: 'IAS', role: 'Webmaster', name: 'Harshavardhan Reddy', image: '/pics/HARSHA.webp' },

  // IES
  { society: 'IES', role: 'Chair', name: 'Selvanila S.' },
  { society: 'IES', role: 'Vice Chair', name: 'Netani SaiJyothasana' },
  { society: 'IES', role: 'Secretary', name: 'Padmavathi G.' },
  { society: 'IES', role: 'Treasurer', name: 'Vukka Shiva Sai Swaroop' },
  { society: 'IES', role: 'Webmaster', name: 'Sahana R. L.' },

  // ComSoc
  { society: 'ComSoc', role: 'Chair', name: 'P. Varthini', image: '/pics/chair_comsoc.webp' },
  { society: 'ComSoc', role: 'Vice Chair', name: 'Kailash Kumar', image: '/pics/vicechair_comsoc.webp' },
  { society: 'ComSoc', role: 'Secretary', name: 'Shanmugavadivu M.', image: '/pics/secretary_comsoc.webp' },
  { society: 'ComSoc', role: 'Treasurer', name: 'S. S. Pranava Sri', image: '/pics/tresurer_comsoc.webp' },
  { society: 'ComSoc', role: 'Webmaster', name: 'Sudharsan K.', image: '/pics/webmaster_comsoc.webp' },

  // SPS
  { society: 'SPS', role: 'Chair', name: 'Someash T.' },
  { society: 'SPS', role: 'Vice Chair', name: 'Sri Mullai Harinie' },
  { society: 'SPS', role: 'Secretary', name: 'Archana R.' },
  { society: 'SPS', role: 'Treasurer', name: 'Keerthana R. B.' },
  { society: 'SPS', role: 'Webmaster', name: 'Ram Naren' },

  // CASS
  { society: 'CASS', role: 'Chair', name: 'Shakthi Sangamithra' },
  { society: 'CASS', role: 'Vice Chair', name: 'Sharan M.' },
  { society: 'CASS', role: 'Secretary', name: 'Harish Narayanan' },
  { society: 'CASS', role: 'Treasurer', name: 'Kishore T. U.' },
  { society: 'CASS', role: 'Webmaster', name: 'Y. S. Rohit' },

  // CS
  { society: 'CS', role: 'Chair', name: 'Bhanu Teja Reddy', image: '/pics/bhaanu teja cs chair.webp' },
  { society: 'CS', role: 'Vice Chair', name: 'Rithwik Satya' },
  { society: 'CS', role: 'Secretary', name: 'Monish Valiveti' },
  { society: 'CS', role: 'Treasurer', name: 'Nivhethitha M.' },
  { society: 'CS', role: 'Webmaster', name: 'Shagini Selvakumar' },

  // PES
  { society: 'PES', role: 'Chair', name: 'Jnana Varshitha K.' },
  { society: 'PES', role: 'Vice Chair', name: 'L. Pavan Kumar' },
  { society: 'PES', role: 'Secretary', name: 'Dharshini Y.' },
  { society: 'PES', role: 'Treasurer', name: 'Lakshmi Kanthan S.' },
  { society: 'PES', role: 'Webmaster', name: 'Kaarthikeyan A. R.' },

  // CIS
  { society: 'CIS', role: 'Chair', name: 'Sanjay S.' },
  { society: 'CIS', role: 'Vice Chair', name: 'Renitta Infantshia F.' },
  { society: 'CIS', role: 'Secretary', name: 'Ganath Avinash G. R.' },
  { society: 'CIS', role: 'Treasurer', name: 'Vishal M. D.' },
  { society: 'CIS', role: 'Webmaster', name: 'Deva Dharshini P.' }
];
