import { BookOpen, MapPin, Sprout, Briefcase, Crown, GraduationCap, Award, Palette, Sun, Camera, Info, Utensils, TrendingUp, Lightbulb } from 'lucide-react';

export const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/culture-history', label: 'Culture & History' },
  { path: '/tourism', label: 'Tourism' },
  { path: '/agriculture', label: 'Agriculture' },
  { path: '/opportunities', label: 'Local Opportunities' },
];

export const FEATURED_CONTENT = [
  {
    title: 'Culture & History',
    description: 'Explore Bihar\'s legendary past from Maurya Empire to Nalanda University',
    icon: BookOpen,
    image: 'https://images.unsplash.com/photo-1621787086207-638ea80a9017',
    link: '/culture-history',
    color: 'from-bihar-saffron to-orange-600',
  },
  {
    title: 'Tourism Guide',
    description: 'Discover sacred sites, ancient ruins, and vibrant festivals',
    icon: MapPin,
    image: 'https://images.unsplash.com/photo-1592122529762-16230f70e8eb',
    link: '/tourism',
    color: 'from-bihar-green to-green-700',
  },
  {
    title: 'Agriculture & Farming',
    description: 'Modern farming techniques and government schemes for farmers',
    icon: Sprout,
    image: 'https://images.unsplash.com/photo-1501141432722-ada8c24ba145',
    link: '/agriculture',
    color: 'from-bihar-blue to-blue-700',
  },
  {
    title: 'Local Opportunities',
    description: 'Jobs, businesses, and entrepreneurship opportunities in Bihar',
    icon: Briefcase,
    image: 'https://images.unsplash.com/photo-1630002231700-40a59acd60ad',
    link: '/opportunities',
    color: 'from-purple-600 to-purple-800',
  },
];

export const HISTORICAL_PERIODS = [
  {
    title: 'Maurya Empire',
    description: 'Bihar was the heart of the mighty Maurya Empire, with Pataliputra (modern Patna) as its capital. Emperor Ashoka spread Buddhism from here.',
    icon: Crown,
    period: '322-185 BCE',
  },
  {
    title: 'Nalanda University',
    description: 'The world\'s first residential university, attracting scholars from across Asia. A beacon of knowledge and learning for centuries.',
    icon: GraduationCap,
    period: '5th-12th Century CE',
  },
  {
    title: 'Buddha\'s Enlightenment',
    description: 'Bodh Gaya in Bihar is where Gautama Buddha attained enlightenment under the Bodhi tree, making it one of the holiest Buddhist sites.',
    icon: BookOpen,
    period: '6th Century BCE',
  },
];

export const FAMOUS_PERSONALITIES = [
  {
    name: 'Dr. Rajendra Prasad',
    title: 'First President of India',
    description: 'Freedom fighter and scholar who became India\'s first President',
    category: 'Freedom Fighter',
  },
  {
    name: 'Jayaprakash Narayan',
    title: 'Socialist Leader',
    description: 'Led the Total Revolution movement against corruption',
    category: 'Social Reformer',
  },
  {
    name: 'Aryabhata',
    title: 'Mathematician & Astronomer',
    description: 'Ancient mathematician who invented zero and calculated pi',
    category: 'Scientist',
  },
  {
    name: 'Bismillah Khan',
    title: 'Shehnai Maestro',
    description: 'Legendary musician and Bharat Ratna awardee',
    category: 'Artist',
  },
  {
    name: 'M.S. Dhoni',
    title: 'Cricket Legend',
    description: 'Former Indian cricket captain from Ranchi',
    category: 'Sports',
  },
  {
    name: 'Chanakya',
    title: 'Ancient Philosopher',
    description: 'Author of Arthashastra and advisor to Chandragupta Maurya',
    category: 'Scholar',
  },
];

export const ATTRACTIONS = [
  {
    title: 'Bodh Gaya Temple',
    description: 'UNESCO World Heritage Site where Buddha attained enlightenment. The Mahabodhi Temple complex is one of the holiest Buddhist pilgrimage sites.',
    image: 'https://images.unsplash.com/photo-1588416322613-116f7ee12afc',
    location: 'Gaya District',
    bestTime: 'October to March',
  },
  {
    title: 'Nalanda University Ruins',
    description: 'Ancient ruins of the world\'s first residential university, a center of learning that attracted scholars from across Asia.',
    image: 'https://images.unsplash.com/photo-1630002231700-40a59acd60ad',
    location: 'Nalanda District',
    bestTime: 'November to February',
  },
  {
    title: 'Patna Museum',
    description: 'Houses rare collections of archaeological artifacts, including the famous Didarganj Yakshi statue and Mauryan sculptures.',
    image: 'https://images.unsplash.com/photo-1689046728146-fecf8cc3e648',
    location: 'Patna',
    bestTime: 'Year-round',
  },
  {
    title: 'Vaishali',
    description: 'Ancient city and birthplace of Lord Mahavira, featuring the Ashoka Pillar and Buddhist stupas.',
    image: 'https://images.unsplash.com/photo-1589307586014-20a87d2e5d2d',
    location: 'Vaishali District',
    bestTime: 'October to March',
  },
];

export const CUISINE = [
  {
    name: 'Litti Chokha',
    description: 'Traditional roasted wheat balls served with mashed vegetables, the signature dish of Bihar',
    type: 'Main Course',
  },
  {
    name: 'Sattu',
    description: 'Roasted gram flour drink, nutritious and refreshing, perfect for hot summers',
    type: 'Beverage',
  },
  {
    name: 'Khichdi',
    description: 'Comfort food made with rice and lentils, often served during festivals',
    type: 'Main Course',
  },
  {
    name: 'Thekua',
    description: 'Sweet crispy cookies made during Chhath Puja, a beloved traditional snack',
    type: 'Dessert',
  },
  {
    name: 'Chana Ghugni',
    description: 'Spicy chickpea curry, a popular street food across Bihar',
    type: 'Snack',
  },
  {
    name: 'Malpua',
    description: 'Sweet pancakes soaked in sugar syrup, a festive delicacy',
    type: 'Dessert',
  },
];

export const JOB_LISTINGS = [
  {
    id: 1,
    title: 'Software Developer',
    company: 'Tech Solutions Bihar',
    location: 'Patna',
    type: 'Full-time',
    salary: '₹4-6 LPA',
    description: 'Looking for skilled developers with experience in React and Node.js',
    requirements: ['2+ years experience', 'Strong JavaScript skills', 'Team player'],
  },
  {
    id: 2,
    title: 'Agricultural Officer',
    company: 'Bihar Agriculture Department',
    location: 'Multiple Districts',
    type: 'Government',
    salary: '₹3-5 LPA',
    description: 'Support farmers with modern agricultural practices and government schemes',
    requirements: ['B.Sc Agriculture', 'Good communication', 'Field experience preferred'],
  },
  {
    id: 3,
    title: 'Tourism Guide',
    company: 'Bihar Tourism Board',
    location: 'Bodh Gaya, Nalanda',
    type: 'Part-time',
    salary: '₹15,000-25,000/month',
    description: 'Guide tourists through Bihar\'s historical and religious sites',
    requirements: ['Fluent in English/Hindi', 'Knowledge of history', 'Friendly personality'],
  },
  {
    id: 4,
    title: 'Marketing Executive',
    company: 'Local Business Hub',
    location: 'Muzaffarpur',
    type: 'Full-time',
    salary: '₹2.5-4 LPA',
    description: 'Promote local products and services, build market presence',
    requirements: ['MBA/BBA preferred', 'Sales experience', 'Local market knowledge'],
  },
];

export const SEASONAL_TIPS = [
  {
    season: 'Kharif (Monsoon)',
    months: 'June - October',
    crops: ['Rice', 'Maize', 'Sugarcane', 'Cotton'],
    tips: 'Prepare fields before monsoon, ensure proper drainage, use disease-resistant varieties',
  },
  {
    season: 'Rabi (Winter)',
    months: 'November - March',
    crops: ['Wheat', 'Mustard', 'Potato', 'Lentils'],
    tips: 'Timely sowing is crucial, manage irrigation carefully, protect from frost',
  },
  {
    season: 'Zaid (Summer)',
    months: 'March - June',
    crops: ['Vegetables', 'Watermelon', 'Cucumber', 'Fodder'],
    tips: 'Focus on water management, use mulching, select heat-tolerant varieties',
  },
];