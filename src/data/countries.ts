// Dial codes for the contact form. Priority markets first, then alphabetical.
export const priorityCountries = [
  { iso: 'IN', name: 'India', dial: '+91' },
  { iso: 'US', name: 'United States', dial: '+1' },
  { iso: 'AU', name: 'Australia', dial: '+61' },
  { iso: 'NZ', name: 'New Zealand', dial: '+64' },
  { iso: 'AE', name: 'United Arab Emirates', dial: '+971' },
  { iso: 'GB', name: 'United Kingdom', dial: '+44' },
  { iso: 'CA', name: 'Canada', dial: '+1' },
];

export const otherCountries = [
  ['AF', 'Afghanistan', '+93'], ['AR', 'Argentina', '+54'], ['AT', 'Austria', '+43'], ['BH', 'Bahrain', '+973'],
  ['BD', 'Bangladesh', '+880'], ['BE', 'Belgium', '+32'], ['BT', 'Bhutan', '+975'], ['BR', 'Brazil', '+55'],
  ['CL', 'Chile', '+56'], ['CN', 'China', '+86'], ['CO', 'Colombia', '+57'], ['CZ', 'Czechia', '+420'],
  ['DK', 'Denmark', '+45'], ['EG', 'Egypt', '+20'], ['FI', 'Finland', '+358'], ['FR', 'France', '+33'],
  ['DE', 'Germany', '+49'], ['GH', 'Ghana', '+233'], ['GR', 'Greece', '+30'], ['HK', 'Hong Kong', '+852'],
  ['HU', 'Hungary', '+36'], ['ID', 'Indonesia', '+62'], ['IE', 'Ireland', '+353'], ['IL', 'Israel', '+972'],
  ['IT', 'Italy', '+39'], ['JP', 'Japan', '+81'], ['JO', 'Jordan', '+962'], ['KE', 'Kenya', '+254'],
  ['KW', 'Kuwait', '+965'], ['MY', 'Malaysia', '+60'], ['MV', 'Maldives', '+960'], ['MU', 'Mauritius', '+230'],
  ['MX', 'Mexico', '+52'], ['NP', 'Nepal', '+977'], ['NL', 'Netherlands', '+31'], ['NG', 'Nigeria', '+234'],
  ['NO', 'Norway', '+47'], ['OM', 'Oman', '+968'], ['PK', 'Pakistan', '+92'], ['PH', 'Philippines', '+63'],
  ['PL', 'Poland', '+48'], ['PT', 'Portugal', '+351'], ['QA', 'Qatar', '+974'], ['RO', 'Romania', '+40'],
  ['SA', 'Saudi Arabia', '+966'], ['SG', 'Singapore', '+65'], ['ZA', 'South Africa', '+27'], ['KR', 'South Korea', '+82'],
  ['ES', 'Spain', '+34'], ['LK', 'Sri Lanka', '+94'], ['SE', 'Sweden', '+46'], ['CH', 'Switzerland', '+41'],
  ['TW', 'Taiwan', '+886'], ['TZ', 'Tanzania', '+255'], ['TH', 'Thailand', '+66'], ['TR', 'Türkiye', '+90'],
  ['UG', 'Uganda', '+256'], ['UA', 'Ukraine', '+380'], ['VN', 'Vietnam', '+84'],
].map(([iso, name, dial]) => ({ iso, name, dial }));

export const flag = (iso: string) => String.fromCodePoint(...[...iso].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
