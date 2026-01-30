export const chatbotResponses = {
  greetings: [
    "Hello! I'm your community guide. How can I help you today?",
    "Hi there! Welcome to our community platform. What would you like to explore?",
    "Hey! I'm here to help you navigate our community. What are you looking for?"
  ],
  
  clubs: [
    "We have 8 amazing clubs covering tech, writing, sustainability, fitness, food, startups, photography, and languages! Would you like me to recommend one based on your interests?",
    "Our clubs are the heart of this community! Each one has regular events and an active member base. Check out /clubs to browse them all.",
    "Looking for a club? We have everything from Tech Innovators to Global Foodies. What topics interest you most?"
  ],
  
  events: [
    "We have exciting events coming up! There's an AI Workshop on Feb 15th, a Writing Marathon on Feb 20th, and many more. Visit /events to see the full calendar.",
    "Events are a great way to connect! This month features workshops, challenges, and networking sessions. Any specific type you're interested in?",
    "Our clubs host regular events - from virtual workshops to in-person meetups around the world. Head to the Events page to find something that excites you!"
  ],
  
  join: [
    "Joining a club is easy! Just visit the Clubs page, find one that interests you, and click the 'Join Club' button. You'll get access to their events and discussions immediately.",
    "To join, browse our clubs at /clubs, pick the ones that match your interests, and click Join. You can be part of multiple clubs!",
    "Ready to join? Great! Head to the Clubs section, explore your options, and join as many as you'd like. Each club has its own community and events."
  ],
  
  profile: [
    "Your profile shows your joined clubs, attended events, and activity. You can view and edit it at /profile.",
    "The Profile page is your personal hub - see your memberships, track your event history, and manage your account settings.",
    "Visit /profile to see your community journey - clubs you've joined, events you've attended, and more!"
  ],
  
  chat: [
    "Our chat feature lets you connect directly with other community members. Visit /chat to see your conversations and start new ones.",
    "The Chat page shows all your direct messages. You can chat with fellow club members, event attendees, or anyone in the community!",
    "Want to connect with someone? Head to /chat to message other members directly. It's a great way to build relationships!"
  ],
  
  blogs: [
    "Our community blog features insights from members on topics like community building, sustainability, creativity, and more. Check them out at /blogs!",
    "The Blogs section has amazing articles written by our members. You can read, comment, and engage with different perspectives.",
    "Looking for inspiration? Our blog posts cover everything from startup journeys to language learning tips. Visit /blogs to explore!"
  ],
  
  help: [
    "I can help you with: finding clubs, discovering events, navigating the site, understanding features, or getting started. What do you need?",
    "Here's what I can assist with:\n• Finding the right clubs for you\n• Discovering upcoming events\n• Understanding how to use features\n• General navigation help\nJust ask!",
    "Need help? I'm your guide! Ask me about clubs, events, chat, blogs, your profile, or anything else about the platform."
  ],
  
  default: [
    "I'm not sure I understood that. Could you try rephrasing? I can help with clubs, events, chat, blogs, profiles, and general navigation.",
    "Hmm, I didn't quite catch that. Try asking about clubs, events, or how to get started!",
    "I'm still learning! Try asking about specific features like clubs, events, or chat, and I'll do my best to help."
  ]
};

export const getResponse = (message) => {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey') || lowerMessage.includes('start')) {
    return getRandomResponse('greetings');
  }
  
  if (lowerMessage.includes('club')) {
    return getRandomResponse('clubs');
  }
  
  if (lowerMessage.includes('event') || lowerMessage.includes('workshop') || lowerMessage.includes('meetup')) {
    return getRandomResponse('events');
  }
  
  if (lowerMessage.includes('join') || lowerMessage.includes('sign up') || lowerMessage.includes('register')) {
    return getRandomResponse('join');
  }
  
  if (lowerMessage.includes('profile') || lowerMessage.includes('account') || lowerMessage.includes('settings')) {
    return getRandomResponse('profile');
  }
  
  if (lowerMessage.includes('chat') || lowerMessage.includes('message') || lowerMessage.includes('talk') || lowerMessage.includes('dm')) {
    return getRandomResponse('chat');
  }
  
  if (lowerMessage.includes('blog') || lowerMessage.includes('article') || lowerMessage.includes('post') || lowerMessage.includes('read')) {
    return getRandomResponse('blogs');
  }
  
  if (lowerMessage.includes('help') || lowerMessage.includes('how') || lowerMessage.includes('what can')) {
    return getRandomResponse('help');
  }
  
  return getRandomResponse('default');
};

const getRandomResponse = (category) => {
  const responses = chatbotResponses[category];
  return responses[Math.floor(Math.random() * responses.length)];
};
