export const SITE = {
  name: 'Gyan Sagar Coaching',
  tagline: 'The best coaching in the city',
  rating: 5.0,
  reviewCount: 40,
  address: 'Kalibari Rd, Malighat, Muzaffarpur, Bihar 842001',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gyan+Sagar+Coaching+Kalibari+Rd+Malighat+Muzaffarpur+Bihar+842001',
  hours: [
    { day: 'Monday – Saturday', time: '7:00 AM – 8:00 PM' },
    { day: 'Sunday', time: '7:00 AM – 12:00 PM' },
  ],
  instagram: 'https://instagram.com/_gyansagarcoaching',
  instagramHandle: '@_gyansagarcoaching',
  email: 'gyansagar9934@gmail.com',
};

export const STATS = [
  { value: '5.0', suffix: '★', label: 'Google rating' },
  { value: '10', suffix: '+', label: 'Years of teaching' },
  { value: '2,000', suffix: '+', label: 'Students taught' },
  { value: '100', suffix: '%', label: 'Concept-first teaching' },
];

export type Course = {
  name: string;
  grades: string;
  description: string;
  subjects: string[];
  icon: 'book' | 'calc' | 'flask' | 'target' | 'lang' | 'board';
  featured?: boolean;
};

export const COURSES: Course[] = [
  {
    name: 'Foundation (Class 6–10)',
    grades: 'CBSE & Bihar Board',
    description:
      'Strong basics in every subject with regular tests, doubt-clearing sessions, and personal attention for every student.',
    subjects: ['Maths', 'Science', 'English', 'SST'],
    icon: 'book',
  },
  {
    name: 'Senior Secondary — Science',
    grades: 'Class 11–12 · PCM / PCB',
    description:
      'Physics, Chemistry, Maths and Biology taught from the board-exam pattern up, with chapter-wise tests and revision batches.',
    subjects: ['Physics', 'Chemistry', 'Maths', 'Biology'],
    icon: 'flask',
    featured: true,
  },
  {
    name: 'Board Excellence Program',
    grades: 'Class 10 & 12',
    description:
      'Focused board-year batches: previous-year question practice, answer-writing skills, and weekly full-length mock exams.',
    subjects: ['PYQs', 'Mock tests', 'Answer writing', 'Revision'],
    icon: 'target',
    featured: true,
  },
  {
    name: 'Competitive Foundation',
    grades: 'JEE / NEET foundation · NTSE & Olympiads',
    description:
      'Early preparation for JEE and NEET along with NTSE and Olympiad training, built on strong NCERT fundamentals.',
    subjects: ['JEE basics', 'NEET basics', 'NTSE', 'Olympiads'],
    icon: 'calc',
  },
  {
    name: 'Spoken English & Personality',
    grades: 'All ages',
    description:
      'Practical spoken English, grammar, and confidence building for interviews, school, and everyday communication.',
    subjects: ['Speaking', 'Grammar', 'Interviews', 'Confidence'],
    icon: 'lang',
  },
  {
    name: 'Crash Courses & Doubt Sessions',
    grades: 'Before every exam',
    description:
      'Short revision batches before exams with rapid syllabus coverage, important questions, and daily doubt hours.',
    subjects: ['Revision', 'Important Qs', 'Doubt hours'],
    icon: 'board',
  },
];

export type Feature = { title: string; description: string; icon: 'users' | 'test' | 'report' | 'clock' | 'rupee' | 'trophy' };

export const FEATURES: Feature[] = [
  {
    title: 'Small, focused batches',
    description: 'Limited seats per batch so every student gets individual attention and their doubts actually get answered.',
    icon: 'users',
  },
  {
    title: 'Weekly tests & reports',
    description: 'Chapter-wise tests every week, with results shared to parents so progress is always visible.',
    icon: 'test',
  },
  {
    title: 'Personal mentorship',
    description: 'One-on-one guidance for every student — study plans, weak-area tracking, and exam strategy.',
    icon: 'report',
  },
  {
    title: 'Convenient timing',
    description: 'Morning and evening batches that fit around school hours, open from 7 AM, six days a week.',
    icon: 'clock',
  },
  {
    title: 'Affordable fees',
    description: 'Quality coaching at fees families in Muzaffarpur can manage, with flexible instalment options.',
    icon: 'rupee',
  },
  {
    title: 'Proven results',
    description: 'A perfect 5.0 rating on Google from students and parents who have seen the difference.',
    icon: 'trophy',
  },
];

export type Testimonial = {
  name: string;
  meta: string;
  text: string;
  rating: number;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Akshay Raj',
    meta: 'Google review',
    text: 'The best coaching in the city. Teachers explain every concept clearly and always take time to clear doubts.',
    rating: 5,
  },
  {
    name: 'Priya Kumari',
    meta: 'Parent of a Class 10 student',
    text: 'My daughter’s maths improved within months. The weekly test reports keep us informed about her progress.',
    rating: 5,
  },
  {
    name: 'Rohan Kumar',
    meta: 'Class 12, Science',
    text: 'Board-year batch was exactly what I needed. PYQ practice and mock tests made the real exam feel easy.',
    rating: 5,
  },
  {
    name: 'Sneha Bharti',
    meta: 'Foundation batch',
    text: 'Teachers are very supportive here. Small batches mean no one is left behind and doubts are cleared the same day.',
    rating: 5,
  },
  {
    name: 'Saanvi Singh',
    meta: 'Google review',
    text: 'It is so good coaching.',
    rating: 5,
  },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Which classes and boards do you teach?',
    a: 'We teach students from Class 6 to Class 12, covering both CBSE and Bihar Board. Science (PCM/PCB) streams for senior secondary, plus foundation batches for younger classes.',
  },
  {
    q: 'What are the batch timings?',
    a: 'We open at 7:00 AM and run morning and evening batches designed around school hours, six days a week. Sunday mornings are kept for extra doubt sessions.',
  },
  {
    q: 'Do you take demo classes?',
    a: 'Yes. New students can attend demo classes before joining. Fill the enquiry form below or visit us at Kalibari Road, Malighat and we will schedule one for you.',
  },
  {
    q: 'How do I enrol or ask about fees?',
    a: 'Send an enquiry through the form on this page, message us on Instagram @_gyansagarcoaching, or simply walk in during open hours. Our team will walk you through batches and fees.',
  },
];
