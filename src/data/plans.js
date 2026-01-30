export const plans = [
  {
    id: 'free',
    name: 'Community',
    price: 0,
    period: 'forever',
    description: 'Perfect for exploring and getting started',
    features: [
      'Join up to 3 clubs',
      'Attend public events',
      'Basic chat features',
      'Read all blog posts',
      'Community support'
    ],
    highlighted: false,
    buttonText: 'Current Plan'
  },
  {
    id: 'pro',
    name: 'Pro Member',
    price: 9.99,
    period: 'month',
    description: 'For active community participants',
    features: [
      'Unlimited club memberships',
      'Priority event registration',
      'Advanced chat features',
      'Write blog posts',
      'Profile customization',
      'No ads',
      'Monthly exclusive events'
    ],
    highlighted: true,
    buttonText: 'Upgrade Now'
  },
  {
    id: 'enterprise',
    name: 'Community Leader',
    price: 29.99,
    period: 'month',
    description: 'For those who want to lead and create',
    features: [
      'Everything in Pro',
      'Create your own clubs',
      'Host unlimited events',
      'Analytics dashboard',
      'Custom branding',
      'API access',
      'Dedicated support',
      'Early access to features'
    ],
    highlighted: false,
    buttonText: 'Contact Sales'
  }
];
