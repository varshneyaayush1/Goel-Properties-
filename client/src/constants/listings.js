export const ROHINI_SECTORS = Array.from({ length: 37 }, (_, i) => String(i + 1));

export const PROPERTY_TYPES = [
  { id: 'Flat', label: 'Flats', icon: '🏠', desc: '1–4 BHK apartments' },
  { id: 'Plot', label: 'Plots', icon: '📐', desc: 'Residential & commercial plots' },
  { id: 'Floor', label: 'Floors', icon: '🏢', desc: 'Builder & independent floors' },
  { id: 'Commercial Shop', label: 'Shops', icon: '🏪', desc: 'Commercial shops & showrooms' },
];

export const OWNERSHIP_TYPES = [
  { id: 'Freehold', label: 'Freehold' },
  { id: 'Leasehold', label: 'Leasehold' },
];

export const OFFICE = {
  title: 'Visit Our Office',
  address: 'Rohini Sector-2, Near Gopalji Chole Bhature, Pocket-6',
  city: 'New Delhi – 110085',
  note: 'Walk in for site visit plans, registry files, and loan consultation.',
};

export const LOAN_INFO = {
  title: 'Easy Home Loan Assistance',
  subtitle: 'We help you own your dream house — minimum rate of interest',
  points: [
    'Tie-ups with leading banks & NBFCs',
    'Lowest interest rate guidance for eligible buyers',
    'Complete documentation & application support',
    'Quick approval assistance for salaried & business profiles',
    'Available for flats, floors & approved plots in Rohini',
  ],
};
