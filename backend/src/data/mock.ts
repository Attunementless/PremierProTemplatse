// In-memory mock storage for templates and user data
// Ready for future database integration

interface User {
  id: string;
  email: string;
  name: string;
  savedTemplates: string[];
}

interface Template {
  id: string;
  title: string;
  category: string;
  tags: string[];
  isFree: boolean;
  price: number;
  downloads: number;
  thumbnail: string;
  description: string;
  author: string;
  rating: number;
}

interface UserSession {
  id: string;
  email: string;
  token: string;
  createdAt: Date;
}

// Mock templates data
export const mockTemplates: Template[] = [
  {
    id: "1",
    title: "Modern Opener Transitions",
    category: "Transitions",
    tags: ["modern", "opener", "smooth"],
    isFree: true,
    price: 0,
    downloads: 12450,
    thumbnail: "/templates/modern-opener.jpg",
    description: "Sleek 4K transitions perfect for modern video projects. Includes 25+ transition effects.",
    author: "Studio Pro",
    rating: 4.8,
  },
  {
    id: "2",
    title: "Cinematic Color Grading Pack",
    category: "Color Grading",
    tags: ["cinematic", "color", "professional"],
    isFree: false,
    price: 29.99,
    downloads: 8932,
    thumbnail: "/templates/color-grading.jpg",
    description: "Professional color grading presets for cinematic looks. 15 LUTs included.",
    author: "Color Master",
    rating: 4.9,
  },
  {
    id: "3",
    title: "Dynamic Title Generator",
    category: "Titles",
    tags: ["titles", "dynamic", "generator"],
    isFree: false,
    price: 19.99,
    downloads: 15680,
    thumbnail: "/templates/title-generator.jpg",
    description: "Customizable title animations with text effects. Perfect for any content type.",
    author: "Motion Design Co",
    rating: 4.7,
  },
  {
    id: "4",
    title: "Social Media Pack",
    category: "Social Media",
    tags: ["social", "instagram", "tiktok"],
    isFree: true,
    price: 0,
    downloads: 22100,
    thumbnail: "/templates/social-pack.jpg",
    description: "Templates optimized for Instagram, TikTok, and YouTube Shorts. Full HD & 4K.",
    author: "Digital Creators",
    rating: 4.6,
  },
  {
    id: "5",
    title: "Glitch Effects Bundle",
    category: "Effects",
    tags: ["glitch", "effects", "artistic"],
    isFree: false,
    price: 24.99,
    downloads: 9450,
    thumbnail: "/templates/glitch-effects.jpg",
    description: "10 unique glitch effect presets. No plugins required, fully customizable.",
    author: "FX Masters",
    rating: 4.5,
  },
  {
    id: "6",
    title: "Corporate Presentation",
    category: "Corporate",
    tags: ["corporate", "professional", "business"],
    isFree: false,
    price: 34.99,
    downloads: 7320,
    thumbnail: "/templates/corporate-presentation.jpg",
    description: "Professional templates for business presentations. Includes 20+ scenes.",
    author: "Pro Business Templates",
    rating: 4.8,
  },
  {
    id: "7",
    title: "Wedding Highlights Template",
    category: "Wedding",
    tags: ["wedding", "highlights", "romantic"],
    isFree: false,
    price: 44.99,
    downloads: 5680,
    thumbnail: "/templates/wedding-highlights.jpg",
    description: "Beautiful wedding video template with emotional transitions and overlays.",
    author: "Wedding Videography Pro",
    rating: 4.9,
  },
  {
    id: "8",
    title: "YouTube Intro Blaster",
    category: "YouTube",
    tags: ["youtube", "intro", "gaming"],
    isFree: true,
    price: 0,
    downloads: 28450,
    thumbnail: "/templates/youtube-intro.jpg",
    description: "Eye-catching YouTube channel intros. 30 variations included.",
    author: "YouTube Masters",
    rating: 4.7,
  },
  {
    id: "9",
    title: "Motion Graphics Essentials",
    category: "Motion Graphics",
    tags: ["motion", "graphics", "animation"],
    isFree: false,
    price: 39.99,
    downloads: 11230,
    thumbnail: "/templates/motion-graphics.jpg",
    description: "Complete motion graphics pack with 50+ animated elements.",
    author: "Motion Studio",
    rating: 4.8,
  },
  {
    id: "10",
    title: "Gaming Stream Overlay Pack",
    category: "Gaming",
    tags: ["gaming", "twitch", "streaming"],
    isFree: true,
    price: 0,
    downloads: 18920,
    thumbnail: "/templates/gaming-overlay.jpg",
    description: "Professional streaming overlays for Twitch and YouTube Gaming.",
    author: "Game Studios",
    rating: 4.6,
  },
  {
    id: "11",
    title: "Real Estate Video Tour",
    category: "Real Estate",
    tags: ["real estate", "property", "tour"],
    isFree: false,
    price: 29.99,
    downloads: 4560,
    thumbnail: "/templates/real-estate.jpg",
    description: "Premium real estate tour templates with drone footage effects.",
    author: "Property Media Pro",
    rating: 4.7,
  },
  {
    id: "12",
    title: "Podcast Intro Kit",
    category: "Podcast",
    tags: ["podcast", "audio", "intro"],
    isFree: true,
    price: 0,
    downloads: 9870,
    thumbnail: "/templates/podcast-intro.jpg",
    description: "Professional podcast intro and outro templates. 20+ variations.",
    author: "Audio Creators",
    rating: 4.5,
  },
  {
    id: "13",
    title: "Music Video Pro",
    category: "Music",
    tags: ["music", "video", "rhythm"],
    isFree: false,
    price: 49.99,
    downloads: 6780,
    thumbnail: "/templates/music-video.jpg",
    description: "Sync-to-music templates with beat detection. Perfect for music videos.",
    author: "Music Pro Studios",
    rating: 4.9,
  },
  {
    id: "14",
    title: "News Broadcast Graphics",
    category: "Broadcast",
    tags: ["news", "broadcast", "graphics"],
    isFree: false,
    price: 54.99,
    downloads: 3420,
    thumbnail: "/templates/news-broadcast.jpg",
    description: "Professional news broadcast package with full animation suite.",
    author: "Broadcast Pro",
    rating: 4.8,
  },
  {
    id: "15",
    title: "Educational Whiteboard",
    category: "Education",
    tags: ["education", "whiteboard", "tutorial"],
    isFree: true,
    price: 0,
    downloads: 12340,
    thumbnail: "/templates/whiteboard.jpg",
    description: "Animated whiteboard templates for educational content.",
    author: "EdTech Studios",
    rating: 4.6,
  },
  {
    id: "16",
    title: "Fashion Show Sequence",
    category: "Fashion",
    tags: ["fashion", "style", "runway"],
    isFree: false,
    price: 39.99,
    downloads: 5120,
    thumbnail: "/templates/fashion-show.jpg",
    description: "Stylish fashion show templates with smooth transitions.",
    author: "Fashion Media",
    rating: 4.7,
  },
  {
    id: "17",
    title: "Travel Vlog Essentials",
    category: "Vlog",
    tags: ["travel", "vlog", "adventure"],
    isFree: true,
    price: 0,
    downloads: 19450,
    thumbnail: "/templates/travel-vlog.jpg",
    description: "Travel vlogging templates with map animations and transitions.",
    author: "Travel Creators",
    rating: 4.8,
  },
  {
    id: "18",
    title: "Science Documentary Pack",
    category: "Documentary",
    tags: ["documentary", "science", "educational"],
    isFree: false,
    price: 44.99,
    downloads: 4890,
    thumbnail: "/templates/science-doc.jpg",
    description: "Professional documentary templates for science content.",
    author: "Doc Masters",
    rating: 4.7,
  },
];

// In-memory storage
class MockStorage {
  private templates = mockTemplates;
  private users: Map<string, User> = new Map();
  private sessions: Map<string, UserSession> = new Map();

  // Template methods
  getAllTemplates(): Template[] {
    return this.templates;
  }

  getTemplateById(id: string): Template | undefined {
    return this.templates.find((t) => t.id === id);
  }

  // User methods
  createUser(email: string, name: string, password: string): User {
    const id = Math.random().toString(36).substr(2, 9);
    const user: User = {
      id,
      email,
      name,
      savedTemplates: [],
    };
    this.users.set(id, user);
    return user;
  }

  getUserByEmail(email: string): User | undefined {
    return Array.from(this.users.values()).find((u) => u.email === email);
  }

  getUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  // Saved templates
  getSavedTemplates(userId: string): Template[] {
    const user = this.users.get(userId);
    if (!user) return [];
    return this.templates.filter((t) => user.savedTemplates.includes(t.id));
  }

  saveTemplate(userId: string, templateId: string): boolean {
    const user = this.users.get(userId);
    if (!user) return false;
    if (!user.savedTemplates.includes(templateId)) {
      user.savedTemplates.push(templateId);
    }
    return true;
  }

  unsaveTemplate(userId: string, templateId: string): boolean {
    const user = this.users.get(userId);
    if (!user) return false;
    user.savedTemplates = user.savedTemplates.filter((id) => id !== templateId);
    return true;
  }

  // Session management
  createSession(userId: string): UserSession {
    const user = this.users.get(userId);
    if (!user) throw new Error('User not found');

    const token = Math.random().toString(36).substr(2);
    const session: UserSession = {
      id: userId,
      email: user.email,
      token,
      createdAt: new Date(),
    };
    this.sessions.set(token, session);
    return session;
  }

  getSessionByToken(token: string): UserSession | undefined {
    return this.sessions.get(token);
  }

  deleteSession(token: string): boolean {
    return this.sessions.delete(token);
  }
}

export const storage = new MockStorage();
