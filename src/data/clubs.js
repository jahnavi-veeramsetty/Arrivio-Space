export const clubs = [
  {
    id: 1,
    name: "Tech Innovators",
    description: "A community of technology enthusiasts exploring the latest in software development, AI, and emerging tech trends.",
    fullDescription: "Tech Innovators is a vibrant community dedicated to pushing the boundaries of technology. We host weekly coding sessions, monthly hackathons, and quarterly tech talks featuring industry leaders. Whether you're a seasoned developer or just starting your journey, you'll find a welcoming space to learn, share, and grow.",
    members: 1247,
    category: "Technology",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400",
    location: { lat: 40.7128, lng: -74.006 },
    founded: "2021",
    meetingSchedule: "Every Tuesday, 7:00 PM EST"
  },
  {
    id: 2,
    name: "Creative Writers Guild",
    description: "Share your stories, get feedback, and connect with fellow writers from all genres and backgrounds.",
    fullDescription: "The Creative Writers Guild is a sanctuary for wordsmiths. From poetry to prose, screenwriting to journalism, we celebrate all forms of written expression. Our community offers critique sessions, writing prompts, publishing guidance, and the camaraderie of fellow writers who understand the craft.",
    members: 892,
    category: "Arts & Literature",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400",
    location: { lat: 51.5074, lng: -0.1278 },
    founded: "2020",
    meetingSchedule: "Every Saturday, 2:00 PM GMT"
  },
  {
    id: 3,
    name: "Sustainable Living",
    description: "Learn and share eco-friendly practices for a more sustainable lifestyle and healthier planet.",
    fullDescription: "Sustainable Living brings together environmentally conscious individuals committed to reducing their ecological footprint. We share tips on zero-waste living, sustainable fashion, renewable energy, and eco-friendly home improvements. Join us in making small changes that create big impacts.",
    members: 2103,
    category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400",
    location: { lat: 52.52, lng: 13.405 },
    founded: "2019",
    meetingSchedule: "Bi-weekly on Sundays, 11:00 AM CET"
  },
  {
    id: 4,
    name: "Fitness Warriors",
    description: "Motivation, workout tips, and accountability partners to help you achieve your fitness goals.",
    fullDescription: "Fitness Warriors is more than a workout group—it's a family dedicated to personal transformation. We offer customized workout plans, nutrition advice, and most importantly, a supportive community that celebrates every milestone. From beginners to athletes, everyone is welcome.",
    members: 3456,
    category: "Health & Fitness",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400",
    location: { lat: 34.0522, lng: -118.2437 },
    founded: "2018",
    meetingSchedule: "Daily challenges, Weekly group sessions"
  },
  {
    id: 5,
    name: "Global Foodies",
    description: "Explore cuisines from around the world, share recipes, and discover hidden culinary gems.",
    fullDescription: "Global Foodies is a celebration of culinary diversity. We explore traditional recipes, modern fusion cuisine, and everything in between. Members share their family recipes, restaurant discoveries, and cooking techniques from cultures worldwide. Monthly virtual cook-alongs bring us together.",
    members: 1876,
    category: "Food & Drink",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400",
    location: { lat: 35.6762, lng: 139.6503 },
    founded: "2020",
    meetingSchedule: "Monthly cook-alongs, Weekly recipe shares"
  },
  {
    id: 6,
    name: "Startup Founders Network",
    description: "Connect with fellow entrepreneurs, share experiences, and grow your business together.",
    fullDescription: "The Startup Founders Network is a supportive ecosystem for entrepreneurs at every stage. From ideation to IPO, we share resources, mentorship, and honest feedback. Our members have collectively raised over $50M in funding and launched products used by millions.",
    members: 654,
    category: "Business",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400",
    location: { lat: 37.7749, lng: -122.4194 },
    founded: "2017",
    meetingSchedule: "Weekly pitch sessions, Monthly networking"
  },
  {
    id: 7,
    name: "Photography Collective",
    description: "Share your work, learn new techniques, and participate in photo challenges with fellow photographers.",
    fullDescription: "The Photography Collective brings together visual storytellers from around the globe. Whether you shoot with a smartphone or professional gear, you'll find inspiration, constructive feedback, and opportunities to showcase your work. Weekly challenges keep creativity flowing.",
    members: 2341,
    category: "Arts & Photography",
    image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400",
    location: { lat: 48.8566, lng: 2.3522 },
    founded: "2019",
    meetingSchedule: "Weekly photo challenges, Monthly exhibitions"
  },
  {
    id: 8,
    name: "Language Exchange Hub",
    description: "Practice languages with native speakers and help others learn your mother tongue.",
    fullDescription: "Language Exchange Hub connects language learners with native speakers for mutual practice and cultural exchange. With members fluent in over 40 languages, you'll always find a conversation partner. We believe that language learning should be fun, social, and accessible to everyone.",
    members: 4521,
    category: "Education",
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=400",
    location: { lat: -33.8688, lng: 151.2093 },
    founded: "2018",
    meetingSchedule: "Daily conversation sessions available"
  }
];

export const getClubById = (id) => {
  return clubs.find(club => club.id === parseInt(id));
};
