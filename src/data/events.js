export const events = [
  {
    id: 1,
    title: "AI & Machine Learning Workshop",
    description: "Hands-on workshop exploring the fundamentals of machine learning with Python. Perfect for beginners and intermediate developers.",
    fullDescription: "Join us for an immersive 3-hour workshop where we'll dive deep into the world of artificial intelligence and machine learning. You'll learn to build your first neural network, understand the mathematics behind the algorithms, and deploy a working model. Laptops required.",
    date: "2026-02-15",
    time: "14:00",
    clubId: 1,
    clubName: "Tech Innovators",
    location: "Virtual Event",
    attendees: 156,
    maxAttendees: 200,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400",
    tags: ["AI", "Workshop", "Beginner-Friendly"]
  },
  {
    id: 2,
    title: "Creative Writing Marathon",
    description: "48-hour writing challenge with prompts, feedback sessions, and prizes for the best submissions.",
    fullDescription: "Our annual Creative Writing Marathon returns! Over 48 hours, participants will receive hourly prompts, engage in live critique sessions, and compete for recognition. Categories include short fiction, poetry, and flash fiction. All skill levels welcome.",
    date: "2026-02-20",
    time: "09:00",
    clubId: 2,
    clubName: "Creative Writers Guild",
    location: "Online - Discord",
    attendees: 89,
    maxAttendees: 150,
    image: "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=400",
    tags: ["Writing", "Competition", "Creative"]
  },
  {
    id: 3,
    title: "Zero Waste Living Workshop",
    description: "Learn practical tips to reduce household waste and live more sustainably without breaking the bank.",
    fullDescription: "Discover how to drastically reduce your household waste with practical, budget-friendly tips. We'll cover DIY cleaning products, composting basics, sustainable shopping, and how to navigate the world of package-free living. Includes a starter kit for participants.",
    date: "2026-02-22",
    time: "11:00",
    clubId: 3,
    clubName: "Sustainable Living",
    location: "Berlin Community Center",
    attendees: 45,
    maxAttendees: 60,
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400",
    tags: ["Sustainability", "Workshop", "Eco-Friendly"]
  },
  {
    id: 4,
    title: "HIIT Challenge Week",
    description: "7 days of high-intensity interval training with daily live sessions and progress tracking.",
    fullDescription: "Push your limits with our week-long HIIT challenge. Each day features a 45-minute live workout session, nutrition tips, and community support. Track your progress, compete on the leaderboard, and transform your fitness routine. All fitness levels can participate with modified exercises.",
    date: "2026-03-01",
    time: "06:00",
    clubId: 4,
    clubName: "Fitness Warriors",
    location: "Virtual - Zoom",
    attendees: 234,
    maxAttendees: 500,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400",
    tags: ["Fitness", "Challenge", "HIIT"]
  },
  {
    id: 5,
    title: "Asian Cuisine Cook-Along",
    description: "Learn to prepare authentic Thai and Vietnamese dishes with a professional chef.",
    fullDescription: "Join Chef Mai Nguyen as she guides you through preparing three authentic Asian dishes: Pad Thai, Fresh Spring Rolls, and Tom Yum soup. Ingredient lists sent in advance. This interactive session allows real-time questions and personalized guidance.",
    date: "2026-03-05",
    time: "18:00",
    clubId: 5,
    clubName: "Global Foodies",
    location: "Virtual Kitchen",
    attendees: 78,
    maxAttendees: 100,
    image: "https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=400",
    tags: ["Cooking", "Asian Cuisine", "Interactive"]
  },
  {
    id: 6,
    title: "Pitch Perfect: Startup Demo Day",
    description: "Watch 10 startups pitch their ideas and network with investors and fellow entrepreneurs.",
    fullDescription: "Our quarterly Demo Day showcases the most promising startups from our community. Ten founders will have 5 minutes each to pitch their ideas to a panel of experienced investors and mentors. Networking session follows. A great opportunity to learn, connect, and potentially find collaborators.",
    date: "2026-03-10",
    time: "15:00",
    clubId: 6,
    clubName: "Startup Founders Network",
    location: "San Francisco Innovation Hub",
    attendees: 120,
    maxAttendees: 150,
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400",
    tags: ["Startup", "Networking", "Investment"]
  },
  {
    id: 7,
    title: "Golden Hour Photography Walk",
    description: "Capture the magic of sunset with fellow photographers in a guided photo walk.",
    fullDescription: "Join us for a magical evening capturing the golden hour in Paris. Our experienced guides will share composition tips, camera settings for perfect light, and post-processing techniques. Meet at the Trocadéro for stunning Eiffel Tower shots. All camera types welcome.",
    date: "2026-03-15",
    time: "17:30",
    clubId: 7,
    clubName: "Photography Collective",
    location: "Paris, Trocadéro",
    attendees: 32,
    maxAttendees: 40,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400",
    tags: ["Photography", "Outdoor", "Workshop"]
  },
  {
    id: 8,
    title: "Spanish Conversation Circle",
    description: "Practice your Spanish in a relaxed environment with native speakers and fellow learners.",
    fullDescription: "Our weekly Spanish Conversation Circle welcomes learners of all levels. We break into small groups based on proficiency, ensuring everyone gets plenty of speaking practice. Native speakers facilitate discussions on topics ranging from travel to current events. No pressure, just friendly conversation.",
    date: "2026-02-18",
    time: "19:00",
    clubId: 8,
    clubName: "Language Exchange Hub",
    location: "Virtual - Google Meet",
    attendees: 45,
    maxAttendees: 60,
    image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=400",
    tags: ["Language", "Spanish", "Conversation"]
  }
];

export const getEventById = (id) => {
  return events.find(event => event.id === parseInt(id));
};

export const getEventsByClubId = (clubId) => {
  return events.filter(event => event.clubId === parseInt(clubId));
};
