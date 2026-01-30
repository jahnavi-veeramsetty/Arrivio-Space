export const currentUser = {
  id: 1,
  username: "Alex Morgan",
  email: "alex.morgan@email.com",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200",
  bio: "Passionate about technology, sustainability, and building meaningful connections. Always learning, always growing.",
  location: "San Francisco, CA",
  joinedDate: "2024-06-15",
  
  joinedClubs: [
    {
      id: 1,
      name: "Tech Innovators",
      joinedDate: "2024-06-20",
      role: "Member"
    },
    {
      id: 3,
      name: "Sustainable Living",
      joinedDate: "2024-07-10",
      role: "Moderator"
    },
    {
      id: 6,
      name: "Startup Founders Network",
      joinedDate: "2024-08-05",
      role: "Member"
    }
  ],
  
  attendedEvents: [
    {
      id: 1,
      title: "AI & Machine Learning Workshop",
      date: "2025-11-15",
      clubName: "Tech Innovators"
    },
    {
      id: 3,
      title: "Zero Waste Living Workshop",
      date: "2025-10-22",
      clubName: "Sustainable Living"
    },
    {
      id: 6,
      title: "Pitch Perfect: Startup Demo Day",
      date: "2025-12-10",
      clubName: "Startup Founders Network"
    }
  ],
  
  stats: {
    eventsAttended: 12,
    clubsJoined: 3,
    postsWritten: 5,
    commentsGiven: 47
  }
};

export const conversations = [
  {
    id: 1,
    participant: {
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
      online: true
    },
    lastMessage: "That's a great idea! Let's discuss it at the next meetup.",
    timestamp: "2026-01-30T10:30:00",
    unread: 2,
    messages: [
      {
        id: 1,
        senderId: 2,
        text: "Hey! Did you see the announcement about the new AI workshop?",
        timestamp: "2026-01-30T10:00:00"
      },
      {
        id: 2,
        senderId: 1,
        text: "Yes! I'm definitely signing up. Are you going to present?",
        timestamp: "2026-01-30T10:15:00"
      },
      {
        id: 3,
        senderId: 2,
        text: "I'm thinking about it. Maybe we could do a joint presentation on our project?",
        timestamp: "2026-01-30T10:20:00"
      },
      {
        id: 4,
        senderId: 1,
        text: "That would be amazing! We could showcase the community platform we've been working on.",
        timestamp: "2026-01-30T10:25:00"
      },
      {
        id: 5,
        senderId: 2,
        text: "That's a great idea! Let's discuss it at the next meetup.",
        timestamp: "2026-01-30T10:30:00"
      }
    ]
  },
  {
    id: 2,
    participant: {
      name: "Marcus Johnson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      online: false
    },
    lastMessage: "Looking forward to the pitch session!",
    timestamp: "2026-01-29T18:45:00",
    unread: 0,
    messages: [
      {
        id: 1,
        senderId: 3,
        text: "Hi Alex! Welcome to the Startup Founders Network!",
        timestamp: "2026-01-28T09:00:00"
      },
      {
        id: 2,
        senderId: 1,
        text: "Thanks Marcus! Really excited to be part of this community.",
        timestamp: "2026-01-28T09:30:00"
      },
      {
        id: 3,
        senderId: 3,
        text: "We have a pitch session coming up. Would you like to present your project?",
        timestamp: "2026-01-29T14:00:00"
      },
      {
        id: 4,
        senderId: 1,
        text: "I'd love to! Still polishing my deck but I'll be ready.",
        timestamp: "2026-01-29T15:30:00"
      },
      {
        id: 5,
        senderId: 3,
        text: "Looking forward to the pitch session!",
        timestamp: "2026-01-29T18:45:00"
      }
    ]
  },
  {
    id: 3,
    participant: {
      name: "Elena Rodriguez",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
      online: true
    },
    lastMessage: "The article draft looks great! Just a few minor edits.",
    timestamp: "2026-01-29T16:20:00",
    unread: 1,
    messages: [
      {
        id: 1,
        senderId: 1,
        text: "Hi Elena! I've been reading your blog posts - they're incredibly insightful.",
        timestamp: "2026-01-27T11:00:00"
      },
      {
        id: 2,
        senderId: 4,
        text: "Thank you so much! I saw you're interested in writing too. Would you like to collaborate?",
        timestamp: "2026-01-27T13:00:00"
      },
      {
        id: 3,
        senderId: 1,
        text: "I'd be honored! I've been working on an article about community building.",
        timestamp: "2026-01-28T10:00:00"
      },
      {
        id: 4,
        senderId: 4,
        text: "Perfect! Send it over when you're ready and I'll give feedback.",
        timestamp: "2026-01-28T14:00:00"
      },
      {
        id: 5,
        senderId: 4,
        text: "The article draft looks great! Just a few minor edits.",
        timestamp: "2026-01-29T16:20:00"
      }
    ]
  },
  {
    id: 4,
    participant: {
      name: "David Park",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
      online: false
    },
    lastMessage: "See you at the zero waste workshop!",
    timestamp: "2026-01-28T20:00:00",
    unread: 0,
    messages: [
      {
        id: 1,
        senderId: 5,
        text: "Welcome to Sustainable Living! I noticed you're from SF - lots of great zero waste shops there!",
        timestamp: "2026-01-26T10:00:00"
      },
      {
        id: 2,
        senderId: 1,
        text: "Thanks David! Yes, I've been exploring them. Any recommendations?",
        timestamp: "2026-01-26T12:00:00"
      },
      {
        id: 3,
        senderId: 5,
        text: "Definitely check out Rainbow Grocery and the refill stations at Whole Foods.",
        timestamp: "2026-01-26T14:30:00"
      },
      {
        id: 4,
        senderId: 1,
        text: "Amazing, I'll visit this weekend. Are you attending the workshop on the 22nd?",
        timestamp: "2026-01-28T18:00:00"
      },
      {
        id: 5,
        senderId: 5,
        text: "See you at the zero waste workshop!",
        timestamp: "2026-01-28T20:00:00"
      }
    ]
  }
];
