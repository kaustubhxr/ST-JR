export const school = {
  name: 'ST. JR PUBLIC SCHOOL',
  level: 'Playgroup to Class 8th',
  curriculum: 'CBSE Pattern',
  focus: [
    'Academic Excellence',
    'Extracurricular Activities',
    'Holistic Student Development',
    'Interactive Learning',
    'Character Building',
  ],
  management: [
    { role: 'Director', name: 'Mr. Omkar Yadav', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=82', alt: 'Illustrative portrait placeholder for the Director' },
    { role: 'Manager', name: 'Ms. Anita Yadav', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=82', alt: 'Illustrative portrait placeholder for the Manager' },
    { role: 'Principal', name: 'Ms. Khushboo Yadav', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=82', alt: 'Illustrative portrait placeholder for the Principal' },
    { role: 'Coordinator', name: 'Mr. Bharat Yadav', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=82', alt: 'Illustrative portrait placeholder for the Coordinator' },
  ],
  vision: 'Nurturing confident, responsible, and knowledgeable individuals who are prepared to contribute positively to society.',
  mission: 'To provide a supportive educational environment that encourages academic excellence, creativity, discipline, and holistic development.',
  visionMissionStatus: 'Proposed website copy · pending school management approval',
}

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Academics', to: '/academics' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

export const classLevels = [
  'Playgroup', 'Nursery', 'LKG', 'UKG',
  'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8',
]

export const placeholderImages = {
  hero: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1800&q=88',
  learning: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=85',
  activity: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=85',
  creative: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85',
  sports: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=85',
}

export const proposedFacilities = [
  { title: 'Smart Classrooms', icon: 'Monitor', image: placeholderImages.learning, text: 'A proposed category for classroom technology and learning spaces. Details are awaiting confirmation.' },
  { title: 'Library', icon: 'BookOpen', image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85', text: 'A proposed category for reading and learning resources. Details are awaiting confirmation.' },
  { title: 'Science Learning', icon: 'FlaskConical', image: placeholderImages.creative, text: 'A proposed category for hands-on science learning. Details are awaiting confirmation.' },
  { title: 'Computer Education', icon: 'Laptop', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85', text: 'A proposed category for digital learning. Details are awaiting confirmation.' },
  { title: 'Sports & Physical Activities', icon: 'Dumbbell', image: placeholderImages.sports, text: 'A proposed category for sport and movement activities. Details are awaiting confirmation.' },
  { title: 'Activity-Based Learning', icon: 'Shapes', image: placeholderImages.activity, text: 'A proposed category for interactive classroom activities. Details are awaiting confirmation.' },
  { title: 'Cultural Activities', icon: 'Sparkles', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85', text: 'A proposed category for creative expression and cultural activities. Details are awaiting confirmation.' },
  { title: 'Safe & Supportive Environment', icon: 'HeartHandshake', image: placeholderImages.learning, text: 'A proposed category describing the student environment. Details are awaiting confirmation.' },
]

export const galleryItems = [
  { id: 1, category: 'Classroom Activities', title: 'Learning together', image: placeholderImages.learning, alt: 'Representative placeholder image of a student learning' },
  { id: 2, category: 'Student Activities', title: 'A curious classroom', image: placeholderImages.activity, alt: 'Representative placeholder image of students learning together' },
  { id: 3, category: 'Sports', title: 'Movement and play', image: placeholderImages.sports, alt: 'Representative placeholder image of a sports activity' },
  { id: 4, category: 'Cultural Events', title: 'Creative expression', image: placeholderImages.creative, alt: 'Representative placeholder image of a creative activity' },
  { id: 5, category: 'School Campus', title: 'A place to learn', image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1100&q=85', alt: 'Representative placeholder image of a school building' },
  { id: 6, category: 'Celebrations', title: 'Shared moments', image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85', alt: 'Representative placeholder image of children celebrating' },
  { id: 7, category: 'Classroom Activities', title: 'Learning by doing', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85', alt: 'Representative placeholder image of an active classroom' },
  { id: 8, category: 'Student Activities', title: 'Growing ideas', image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=85', alt: 'Representative placeholder image of student activity' },
]

export const galleryCategories = ['All', 'School Campus', 'Classroom Activities', 'Sports', 'Cultural Events', 'Celebrations', 'Student Activities']

export const sampleCalendarEvents = [
  { date: '2026-01-14', title: 'Sample learning activity', category: 'Academic activity' },
  { date: '2026-01-26', title: 'Sample holiday', category: 'Holiday' },
  { date: '2026-02-12', title: 'Sample examination date', category: 'Examination' },
  { date: '2026-02-21', title: 'Sample school event', category: 'School event' },
]

export const circularCategories = ['All', 'Date Sheets', 'Syllabus']
