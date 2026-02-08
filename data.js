// School Information
const schoolInfo = {
  name: "The Tree House Play School",
  tagline: "Best Play School Near Me in Kondapur | Creche & Day Care in Hyderabad",
  rating: 4.8,
  reviewCount: 120,
  address: {
    line1: "Plot No: 110-A, Varun Bajaj Showroom Lane,",
    line2: "Opposite Axis & HDFC Bank ATM,",
    line3: "Kondapur, Raghavendra Colony,",
    city: "Hyderabad, Telangana 500084"
  },
  phone: "98492 23334",
  whatsapp: "9849223334",
  highlight: "Women-Owned Preschool",
  logo: "https://res.cloudinary.com/dvxjlj88o/image/upload/v1770462866/ChatGPT_Image_Feb_7_2026_04_42_10_PM_zcpps1.png"
};

// Programs Data
const programs = [
  {
    id: 1,
    name: "Playgroup",
    ageGroup: "1.5 - 2.5 years",
    description: "A fun-filled introduction to learning through play, social interaction, and discovery. Perfect for little explorers taking their first steps into structured learning.",
    features: ["Sensory play activities", "Basic motor skills", "Social interaction", "Creative expression"],
    gradient: "bg-gradient-sunshine",
    icon: "🎨",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800"
  },
  {
    id: 2,
    name: "Nursery",
    ageGroup: "2.5 - 3.5 years",
    description: "Building foundational skills through early literacy, creativity, and structured play. Watch your child blossom with curiosity and confidence.",
    features: ["Early literacy", "Number recognition", "Art & craft", "Music & movement"],
    gradient: "bg-gradient-sky",
    icon: "📚",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800"
  },
  {
    id: 3,
    name: "Kindergarten",
    ageGroup: "3.5 - 5 years",
    description: "Preparing young minds for school with foundational academics, critical thinking, and essential life skills in a nurturing environment.",
    features: ["Reading readiness", "Math concepts", "Science exploration", "Life skills"],
    gradient: "bg-gradient-nature",
    icon: "🎓",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800"
  },
  {
    id: 4,
    name: "Day Care",
    ageGroup: "6 months - 5 years",
    description: "Safe, loving extended care for working parents. Your child will enjoy engaging activities, nutritious meals, and plenty of rest in our caring environment.",
    features: ["Flexible hours", "Nutritious meals", "Rest time", "Learning activities"],
    gradient: "bg-gradient-warm",
    icon: "🏠",
    image: "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=800"
  }
];

// Reviews Data
const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    rating: 5,
    text: "Good facilities available and very polite staff. My daughter loves going to school every day!",
    avatar: "PS"
  },
  {
    id: 2,
    name: "Rahul Reddy",
    rating: 5,
    text: "Overall a great place with a healthy environment. The teachers are caring and attentive to each child's needs.",
    avatar: "RR"
  },
  {
    id: 3,
    name: "Sneha Gupta",
    rating: 5,
    text: "Best preschool in Kondapur! The activity-based learning approach has done wonders for my son's development.",
    avatar: "SG"
  },
  {
    id: 4,
    name: "Arun Kumar",
    rating: 5,
    text: "Amazing staff and clean facilities. The curriculum is well-designed and age-appropriate.",
    avatar: "AK"
  }
];

// Why Choose Us Data
const whyChooseUs = [
  {
    id: 1,
    title: "Safe & Secure Campus",
    description: "24/7 CCTV surveillance, secure entry points, and trained staff ensure your child's safety is our top priority.",
    icon: "🛡️",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800"
  },
  {
    id: 2,
    title: "Experienced Teachers",
    description: "Our qualified and passionate educators bring years of experience in early childhood development.",
    icon: "👩‍🏫",
    image: "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=800"
  },
  {
    id: 3,
    title: "Activity-Based Learning",
    description: "Hands-on learning through play, art, music, and movement that makes education exciting and memorable.",
    icon: "🎯",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800"
  },
  {
    id: 4,
    title: "Hygienic Environment",
    description: "Regular sanitization, clean facilities, and strict hygiene protocols keep your little ones healthy.",
    icon: "✨",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800"
  },
  {
    id: 5,
    title: "Child-Centered Approach",
    description: "Every child is unique. Our personalized attention ensures each child thrives at their own pace.",
    icon: "💝",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800"
  },
  {
    id: 6,
    title: "Modern Teaching Methods",
    description: "We blend traditional values with contemporary teaching techniques for holistic development.",
    icon: "🚀",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800"
  }
];

// Gallery Images Data
const galleryImages = [
  { src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800", alt: "Bright classroom", category: "Classrooms", emoji: "📚" },
  { src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800", alt: "Learning corner", category: "Classrooms", emoji: "📚" },
  { src: "https://images.unsplash.com/photo-1564429238857-91d692ce682a?w=800", alt: "Reading area", category: "Classrooms", emoji: "📚" },
  { src: "https://images.unsplash.com/photo-1566168157517-4f9c0e8a6b42?w=800", alt: "Outdoor play area", category: "Playground", emoji: "🎢" },
  { src: "https://images.unsplash.com/photo-1595580942892-7f34c75aeb2b?w=800", alt: "Kids playing", category: "Playground", emoji: "🎢" },
  { src: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800", alt: "Swing set", category: "Playground", emoji: "🎢" },
  { src: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800", alt: "Art activity", category: "Activities", emoji: "🎨" },
  { src: "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=800", alt: "Group activity", category: "Activities", emoji: "🎨" },
  { src: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800", alt: "Music class", category: "Activities", emoji: "🎨" },
  { src: "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?w=800", alt: "Annual day", category: "Events", emoji: "🎉" },
  { src: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=800", alt: "Celebration", category: "Events", emoji: "🎉" },
  { src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800", alt: "Graduation", category: "Events", emoji: "🎉" }
];

// Stats Data
const stats = [
  { value: 120, suffix: "+", label: "Happy Parents" },
  { value: 4.8, suffix: "", label: "Star Rating" },
  { value: 1000, suffix: "+", label: "Smiling Faces" },
  { value: 5, suffix: "+", label: "Years of Trust" }
];
