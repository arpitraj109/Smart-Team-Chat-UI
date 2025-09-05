export const dummyChats = [
  {
    id: 1,
    name: "Product Team",
    lastMessage: "Let's finalize the Q1 roadmap tomorrow",
    time: "2m ago",
    avatar: "PT",
    unread: 3,
    online: true
  },
  {
    id: 2,
    name: "Sarah Chen",
    lastMessage: "The user research findings are ready for review",
    time: "15m ago",
    avatar: "SC",
    unread: 0,
    online: true
  },
  {
    id: 3,
    name: "Engineering",
    lastMessage: "Deployed the hotfix for the login issue",
    time: "1h ago",
    avatar: "EN",
    unread: 1,
    online: false
  },
  {
    id: 4,
    name: "Marketing Sprint",
    lastMessage: "Campaign performance looks great this week!",
    time: "2h ago",
    avatar: "MS",
    unread: 0,
    online: true
  },
  {
    id: 5,
    name: "Alex Rodriguez",
    lastMessage: "Thanks for the feedback on the design mockups",
    time: "3h ago",
    avatar: "AR",
    unread: 0,
    online: false
  }
];

export const dummyMessages = {
  1: [
    {
      id: 1,
      sender: "Sarah Chen",
      avatar: "SC",
      message: "Hey team! I've been analyzing the user feedback from last quarter.",
      time: "10:30 AM",
      isOwn: false
    },
    {
      id: 2,
      sender: "You",
      avatar: "ME",
      message: "That's great! What are the key insights?",
      time: "10:32 AM",
      isOwn: true
    },
    {
      id: 3,
      sender: "Alex Rodriguez",
      avatar: "AR",
      message: "I'm particularly interested in the mobile experience feedback.",
      time: "10:35 AM",
      isOwn: false
    },
    {
      id: 4,
      sender: "Sarah Chen",
      avatar: "SC",
      message: "Users are loving the new onboarding flow! 89% completion rate vs 67% before. Mobile experience scored 4.2/5, up from 3.1.",
      time: "10:37 AM",
      isOwn: false
    },
    {
      id: 5,
      sender: "You",
      avatar: "ME",
      message: "Wow, that's a significant improvement! Should we schedule a deep dive session?",
      time: "10:39 AM",
      isOwn: true
    },
    {
      id: 6,
      sender: "Alex Rodriguez",
      avatar: "AR",
      message: "Absolutely. Let's also discuss how this impacts our Q1 roadmap.",
      time: "10:41 AM",
      isOwn: false
    }
  ],
  2: [
    {
      id: 1,
      sender: "Sarah Chen",
      avatar: "SC",
      message: "Hi! I've completed the user research analysis. The findings are quite interesting.",
      time: "9:15 AM",
      isOwn: false
    },
    {
      id: 2,
      sender: "You",
      avatar: "ME",
      message: "That's fantastic! I'm excited to see what you discovered.",
      time: "9:18 AM",
      isOwn: true
    },
    {
      id: 3,
      sender: "Sarah Chen",
      avatar: "SC",
      message: "The key insight is that users want more personalization options. 78% said they'd use custom themes if available.",
      time: "9:20 AM",
      isOwn: false
    },
    {
      id: 4,
      sender: "You",
      avatar: "ME",
      message: "Interesting! That could be a great feature for our next sprint. Do you have the full report ready?",
      time: "9:25 AM",
      isOwn: true
    }
  ],
  3: [
    {
      id: 1,
      sender: "Mike Johnson",
      avatar: "MJ",
      message: "The login hotfix has been deployed successfully. All systems are green now.",
      time: "2:30 PM",
      isOwn: false
    },
    {
      id: 2,
      sender: "You",
      avatar: "ME",
      message: "Great work! How long did it take to identify the root cause?",
      time: "2:32 PM",
      isOwn: true
    },
    {
      id: 3,
      sender: "Lisa Wang",
      avatar: "LW",
      message: "About 45 minutes. The issue was in the authentication middleware - a race condition.",
      time: "2:35 PM",
      isOwn: false
    },
    {
      id: 4,
      sender: "Mike Johnson",
      avatar: "MJ",
      message: "We've also added additional monitoring to catch similar issues early.",
      time: "2:37 PM",
      isOwn: false
    },
    {
      id: 5,
      sender: "You",
      avatar: "ME",
      message: "Perfect! Let's document this for the team retrospective.",
      time: "2:40 PM",
      isOwn: true
    }
  ],
  4: [
    {
      id: 1,
      sender: "Emma Davis",
      avatar: "ED",
      message: "This week's campaign metrics are looking amazing! Our CTR is up 34%.",
      time: "11:00 AM",
      isOwn: false
    },
    {
      id: 2,
      sender: "You",
      avatar: "ME",
      message: "That's incredible! What's driving the improvement?",
      time: "11:02 AM",
      isOwn: true
    },
    {
      id: 3,
      sender: "Tom Wilson",
      avatar: "TW",
      message: "The new A/B test on email subject lines is performing really well.",
      time: "11:05 AM",
      isOwn: false
    },
    {
      id: 4,
      sender: "Emma Davis",
      avatar: "ED",
      message: "Exactly! The personalized subject lines are getting 2.3x more opens than generic ones.",
      time: "11:07 AM",
      isOwn: false
    },
    {
      id: 5,
      sender: "You",
      avatar: "ME",
      message: "Should we roll this out to all campaigns now?",
      time: "11:10 AM",
      isOwn: true
    },
    {
      id: 6,
      sender: "Tom Wilson",
      avatar: "TW",
      message: "I think we should wait one more week to gather more data, but it's looking very promising!",
      time: "11:12 AM",
      isOwn: false
    }
  ],
  5: [
    {
      id: 1,
      sender: "Alex Rodriguez",
      avatar: "AR",
      message: "Hey! Thanks for the detailed feedback on the design mockups. Really helpful insights.",
      time: "4:15 PM",
      isOwn: false
    },
    {
      id: 2,
      sender: "You",
      avatar: "ME",
      message: "You're welcome! The new layout looks much cleaner. I especially like the navigation improvements.",
      time: "4:18 PM",
      isOwn: true
    },
    {
      id: 3,
      sender: "Alex Rodriguez",
      avatar: "AR",
      message: "I'm glad you noticed that! I spent a lot of time refining the user flow. The new sidebar should make navigation much more intuitive.",
      time: "4:20 PM",
      isOwn: false
    },
    {
      id: 4,
      sender: "You",
      avatar: "ME",
      message: "Definitely! When do you think we can start user testing on these designs?",
      time: "4:25 PM",
      isOwn: true
    },
    {
      id: 5,
      sender: "Alex Rodriguez",
      avatar: "AR",
      message: "I should have the interactive prototypes ready by Friday. We could start testing early next week.",
      time: "4:27 PM",
      isOwn: false
    }
  ]
};

export const aiSuggestions = {
  summary: "This conversation covers user feedback analysis showing significant improvements: onboarding completion increased from 67% to 89%, and mobile experience rating improved from 3.1 to 4.2/5. The team is planning a deep dive session to discuss Q1 roadmap implications.",
  smartReplies: [
    "Great work on these improvements! When would be a good time for the deep dive?",
    "These metrics look fantastic. Should we share this with the leadership team?",
    "I'd love to see the detailed breakdown by user segment."
  ],
  icebreakers: [
    "Hi! I'm excited to collaborate on this project. What's the first priority we should tackle together?",
    "Hey there! I've been looking forward to working with you. How's your week going so far?",
    "Hello! I'd love to get your perspective on the current project scope. Got a few minutes to chat?"
  ]
};