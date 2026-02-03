
import { Service, Testimonial, BlogPost, Stat } from './types';

export const STATS: Stat[] = [
  { value: '9000+', label: 'Successful Energy Filings' },
  { value: '1000+', label: 'LL87 Assessments' },
  { value: '26', label: 'Years Combined Experience' },
  { value: '500+', label: 'Active Commercial Clients' }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "Redocs transformed our compliance workflow. Their ReHub portal gives us a level of visibility we never had before with LL97 and LL87.",
    author: "Michael Sterling",
    title: "Director of Facilities",
    company: "Metro Manhattan Properties"
  },
  {
    id: '2',
    quote: "The only firm we trust for our entire portfolio. They don't just find problems; they provide the engineering expertise to fix them.",
    author: "Sarah Jenkins",
    title: "Portfolio Manager",
    company: "BlueSky Management"
  },
  {
    id: '3',
    quote: "Exceptional service on Local Law 152. Their field team was professional, thorough, and handled all DOB filings seamlessly.",
    author: "David Russo",
    title: "Operations Lead",
    company: "NYC Heritage Group"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'll97-guide-2024',
    title: 'The Ultimate Property Manager’s Guide to Local Law 97 Penalties',
    excerpt: 'As the 2024 deadlines approach, building owners are facing significant carbon emissions penalties. Here is how to mitigate your risk...',
    category: 'Energy',
    date: 'May 12, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200&h=800'
  },
  {
    id: 'll152-updates',
    title: 'Local Law 152 Gas Pipe Inspections: What You Need to Know for Cycle 4',
    excerpt: 'The DOB has updated the inspection requirements for the current cycle. Ensure your buildings are not in the line of fire for violations.',
    category: 'Safety',
    date: 'April 28, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1542361345-89e58247f2d5?auto=format&fit=crop&q=80&w=1200&h=800'
  },
  {
    id: 'rehub-launch',
    title: 'Introducing ReHub 2.0: Portfolio Analytics for the Modern Era',
    excerpt: 'Discover how our latest software update is helping property managers visualize compliance health across thousands of units in seconds.',
    category: 'Software',
    date: 'April 15, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200&h=800'
  }
];

export const SERVICES: Service[] = [
  { 
    id: 'll97', 
    title: 'Local Law 97', 
    category: 'Energy', 
    lawReference: 'Climate Mobilization Act', 
    description: 'Navigating carbon emissions limits and penalties to ensure long-term compliance.', 
    icon: 'Zap',
    fullDescription: 'The Climate Mobilization Act (LL97) requires most buildings over 25,000 square feet to meet new energy efficiency and greenhouse gas emissions limits by 2024, with even stricter limits coming in 2030.',
    requirements: [
      'Determination of building emissions limits based on occupancy type',
      'Annual emissions intensity calculations and reporting',
      'Long-term decarbonization strategy development',
      'Filing of annual compliance reports to the NYC DOB'
    ],
    deadlines: 'First reporting deadline: May 1, 2025 (covering 2024 calendar year).'
  },
  { 
    id: 'll87', 
    title: 'Local Law 87', 
    category: 'Energy', 
    lawReference: 'Energy Assessments', 
    description: 'Identifying and correcting energy waste through mandatory 10-year assessments.', 
    icon: 'Microscope',
    fullDescription: 'LL87 mandates that buildings over 50,000 square feet undergo periodic energy audits and retro-commissioning (RCx) measures to ensure base building systems are operating efficiently.',
    requirements: [
      'ASHRAE Level II Energy Audit',
      'Field testing of HVAC, lighting, and building envelope systems',
      'Retro-commissioning of all base building systems',
      'Energy Efficiency Report (EER) submission'
    ],
    deadlines: 'Based on the last digit of the building block number (every 10 years).'
  },
  { 
    id: 'll84', 
    title: 'Local Law 84/133', 
    category: 'Energy', 
    lawReference: 'Energy Benchmarking', 
    description: 'Annual energy and water consumption reporting via Portfolio Manager.', 
    icon: 'BarChart',
    fullDescription: 'LL84/133 benchmarking data is no longer going into a black hole. It is being used to make a judgement on your building, one which could potentially have an effect on its value. Whoever does your benchmarking should understand and be able to articulate how the algorithm works.',
    requirements: [
      'Energy Star Portfolio Manager profile setup',
      'Automatic and manual utility data aggregation',
      'Verification of data accuracy and transparency',
      'Annual submission to the Department of Finance'
    ],
    deadlines: 'Annually by May 1st.'
  },
  { 
    id: 'll88', 
    title: 'Local Law 88', 
    category: 'Energy', 
    lawReference: 'Lighting Upgrades & Sub-metering', 
    description: 'Mandatory lighting upgrades and sub-metering for commercial buildings.', 
    icon: 'Lightbulb',
    fullDescription: 'LL88 requires common areas in residential buildings and all commercial spaces to meet the NYC Energy Conservation Code for lighting and requires sub-meters for large tenants.',
    requirements: [
      'Upgrade lighting systems to meet current energy codes',
      'Installation of electrical sub-meters for commercial tenants over 10,000 sq ft',
      'Professional certification of compliance',
      'Filing of compliance reports with the Department of Buildings'
    ],
    deadlines: 'Full compliance required by January 1, 2025.'
  },
  { 
    id: 'll33', 
    title: 'Local Law 33', 
    category: 'Energy', 
    lawReference: 'Energy Letter Grades', 
    description: 'Mandatory posting of energy efficiency letter grades (A-F).', 
    icon: 'Award',
    fullDescription: 'Starting in 2020, under Local Law 33, NYC buildings over 25,000 square feet need to post an energy efficiency letter grade, A-F, in a "conspicuous" location. A building\'s grade is based upon information reported in its annual LL84/133 benchmarking report.',
    requirements: [
      'Calculation of EnergyStar score (1-100)',
      'Verification of benchmarking data accuracy',
      'Printing and conspicuous posting of official NYC Letter Grade label',
      'Strategy development for grade improvement'
    ],
    deadlines: 'Labels must be updated and posted annually by October 31st.'
  },
  { 
    id: 'lead', 
    title: 'Lead Paint Compliance', 
    category: 'Environmental', 
    lawReference: 'Local Law 1 of 2004 & LL31 of 2020', 
    description: 'Meticulous lead-based paint inspections for residential portfolios.', 
    icon: 'HardHat',
    fullDescription: 'NYC lead paint laws require owners of multiple dwellings built before 1960 to perform annual investigations for lead paint hazards and conduct XRF testing of all units.',
    requirements: [
      'Annual lead-based paint investigation records',
      'XRF analyzer testing by EPA-certified professionals',
      'Management of lead hazard remediation work',
      'Recordkeeping for DOB/HPD audit defense'
    ]
  },
  { 
    id: 'mold', 
    title: 'Mold Inspections', 
    category: 'Environmental', 
    lawReference: 'Local Law 55 & 61', 
    description: 'Comprehensive assessment and remediation planning for mold and moisture.', 
    icon: 'Microscope',
    fullDescription: 'Local Law 55 requires property owners to keep their tenants’ apartments free from mold and pests, and mandates professional assessment of mold conditions.',
    requirements: [
      'Visual assessments for moisture and mold growth',
      'Air and surface sampling protocols where necessary',
      'Remediation work plan development by licensed assessors',
      'Post-remediation clearance testing'
    ]
  },
  { 
    id: 'll152', 
    title: 'Local Law 152', 
    category: 'Safety', 
    lawReference: 'Gas Pipe Inspections', 
    description: 'Periodic gas piping system inspections by Licensed Master Plumbers.', 
    icon: 'ShieldCheck',
    fullDescription: 'Local Law 152 requires the periodic inspection of gas piping systems for all buildings except R-3 occupancy to ensure public safety.',
    requirements: [
      'Visual inspection of exposed gas piping in non-tenant areas',
      'Leak detection testing at exposed joints and valves',
      'Submission of GPS1 (Gas Piping System Periodic Inspection Report)',
      'Correction of hazardous conditions within prescribed timeframes'
    ],
    deadlines: 'Due every 4 years based on the Community District of the property.'
  },
  { 
    id: 'll126', 
    title: 'Local Law 126', 
    category: 'Safety', 
    lawReference: 'Parapet & Garage Inspections', 
    description: 'Mandatory inspections for parapet walls and parking structures.', 
    icon: 'Building',
    fullDescription: 'LL126 introduced new requirements for the periodic inspection of parking structures and annual observations of building parapets.',
    requirements: [
      'Annual visual observation of parapets by a qualified person',
      'Periodic parking garage structural assessments by a PE',
      'Filing of technical reports with the NYC DOB',
      'Immediate stabilization of unsafe conditions'
    ]
  }
];
