export interface DivisionOption {
  division: string;
  districts: string[];
}

export const BANGLADESH_DIVISIONS: DivisionOption[] = [
  {
    division: 'Dhaka',
    districts: [
      'Dhaka',
      'Gazipur',
      'Narayanganj',
      'Tangail',
      'Narsingdi',
      'Faridpur',
      'Manikganj',
      'Munshiganj',
      'Kishoreganj',
      'Savar',
    ],
  },
  {
    division: 'Chattogram',
    districts: [
      'Chattogram',
      "Cox's Bazar",
      'Cumilla',
      'Feni',
      'Noakhali',
      'Brahmanbaria',
      'Chandpur',
      'Rangamati',
    ],
  },
  {
    division: 'Sylhet',
    districts: ['Sylhet', 'Moulvibazar', 'Habiganj', 'Sunamganj'],
  },
  {
    division: 'Rajshahi',
    districts: ['Rajshahi', 'Bogura', 'Pabna', 'Sirajganj', 'Naogaon', 'Natore'],
  },
  {
    division: 'Khulna',
    districts: ['Khulna', 'Jashore', 'Kushtia', 'Satkhira', 'Bagerhat', 'Jhenaidah'],
  },
  {
    division: 'Rangpur',
    districts: ['Rangpur', 'Dinajpur', 'Kurigram', 'Gaibandha', 'Nilphamari', 'Thakurgaon'],
  },
  {
    division: 'Barishal',
    districts: ['Barishal', 'Patuakhali', 'Bhola', 'Pirojpur', 'Jhalokati'],
  },
  {
    division: 'Mymensingh',
    districts: ['Mymensingh', 'Jamalpur', 'Sherpur', 'Netrokona'],
  },
];

export const DHAKA_CITY_AREAS = [
  'Gulshan 1 & 2',
  'Banani',
  'Baridhara & DOHS',
  'Dhanmondi',
  'Uttara (Sectors 1-14)',
  'Bashundhara R/A',
  'Mirpur',
  'Mohammadpur',
  'Lalmatia',
  'Mohakhali',
  'Motijheel / Paltan',
  'Badda / Rampura',
  'Khilgaon',
  'Old Dhaka / Wari',
];
