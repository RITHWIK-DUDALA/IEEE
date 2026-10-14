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
  { society: 'WIE', role: 'Chair', name: 'R. K. Dhanyashri' },
  { society: 'WIE', role: 'Vice Chair', name: 'Tulasi Byrapuneni' },
  { society: 'WIE', role: 'Secretary', name: 'Isha Dutta' },
  { society: 'WIE', role: 'Treasurer', name: 'Sujana Spoorthi Bandaru' },
  { society: 'WIE', role: 'Webmaster', name: 'Sangamithra A. C.' },

  // IAS
  { society: 'IAS', role: 'Chair', name: 'Ramavarshini Nagarajan' },
  { society: 'IAS', role: 'Vice Chair', name: 'R. Hari Narayanan' },
  { society: 'IAS', role: 'Secretary', name: 'Dasari Sri Harika' },
  { society: 'IAS', role: 'Treasurer', name: 'Shreeya Khanal' },
  { society: 'IAS', role: 'Webmaster', name: 'Harshavardhan Reddy' },

  // IES
  { society: 'IES', role: 'Chair', name: 'Selvanila S.' },
  { society: 'IES', role: 'Vice Chair', name: 'Netani SaiJyothasana' },
  { society: 'IES', role: 'Secretary', name: 'Padmavathi G.' },
  { society: 'IES', role: 'Treasurer', name: 'Vukka Shiva Sai Swaroop' },
  { society: 'IES', role: 'Webmaster', name: 'Sahana R. L.' },

  // ComSoc
  { society: 'ComSoc', role: 'Chair', name: 'P. Varthini' },
  { society: 'ComSoc', role: 'Vice Chair', name: 'Kailash Kumar' },
  { society: 'ComSoc', role: 'Secretary', name: 'Shanmugavadivu M.' },
  { society: 'ComSoc', role: 'Treasurer', name: 'S. S. Pranava Sri' },
  { society: 'ComSoc', role: 'Webmaster', name: 'Sudharsan K.' },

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
  { society: 'CS', role: 'Chair', name: 'Bhanu Teja Reddy' },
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
