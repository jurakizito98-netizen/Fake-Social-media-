import React, { useState, useEffect } from 'react';
import { UserProfile, StoryHighlight, PostItem, SocialPlatform, PlatformType } from './types';
import InstagramMockup from './components/InstagramMockup';
import TwitterMockup from './components/TwitterMockup';
import TikTokMockup from './components/TikTokMockup';
import YouTubeMockup from './components/YouTubeMockup';
import LinkedInMockup from './components/LinkedInMockup';
import LinktreeMockup from './components/LinktreeMockup';
import UniversalMockup from './components/UniversalMockup';
import DMsSimulator from './components/DMsSimulator';
import { ALL_PLATFORMS } from './data/platforms';
import { 
  Sparkles, 
  Smartphone, 
  Settings, 
  Image as ImageIcon, 
  Plus, 
  Trash2, 
  Globe, 
  Instagram, 
  Twitter, 
  Youtube, 
  Linkedin, 
  Link2, 
  User, 
  TrendingUp, 
  BarChart, 
  RotateCcw, 
  Clock, 
  Maximize, 
  Minimize, 
  FileCheck,
  CheckCircle,
  HelpCircle,
  Video,
  Download,
  Flame,
  ArrowRight
} from 'lucide-react';

const PRESETS = {
  aesthetic: {
    displayName: 'Aria Sterling',
    handle: '@aria_sterling',
    bio: "Visual storyteller & interior designer.\nSavoring raw linen, soft tones, and shadows.\n📍 Paris, France",
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
    coverUrl: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600',
    followers: '248K',
    following: '381',
    postsCount: '9',
    isVerified: true,
    jobTitle: 'Senior Brand Architect',
    location: 'Paris, France',
    likesCount: '4.8M',
    subscribersUrl: '',
    subscribersCount: '248K subscribers',
    themeColor: '#e0b2a5',
    linktreeLinks: [
      { id: '1', label: 'View Premium Portfolio', url: 'https://portfolio.ariasterling.com', clickCount: 142 },
      { id: '2', label: 'Cozy Living Newsletter Signup', url: 'https://finethings.substack.com', clickCount: 89 },
      { id: '3', label: 'Etsy Contemporary Goods shop', url: 'https://etsy.com/shop/ariasterling', clickCount: 231 }
    ],
    highlights: [
      { id: 'h1', title: 'Aesthetic', mediaUrl: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=150', mediaType: 'image' as const },
      { id: 'h2', title: 'Studio', mediaUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=150', mediaType: 'image' as const },
      { id: 'h3', title: 'Cafe Vibes', mediaUrl: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=150', mediaType: 'image' as const }
    ],
    posts: [
      { id: 'p1', caption: 'Chasing geometry, morning coffee, and raw textures. The desk is ready.', mediaUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500', mediaType: 'image' as const, likes: '4.2K', commentsCount: '89', date: '3h ago' },
      { id: 'p2', caption: 'Quiet corners in the city. Warm wood, soft shadows and early afternoon sunshine.', mediaUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500', mediaType: 'image' as const, likes: '3.1K', commentsCount: '54', date: '1d ago' },
      { id: 'p3', caption: 'Balanced palettes. Minimal art book, linen fabric specs, and clean porcelain.', mediaUrl: 'https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=500', mediaType: 'image' as const, likes: '5.4K', commentsCount: '120', date: '3d ago' },
      { id: 'p4', caption: 'Workspace layout draft. Focusing purely on negative space and clean visual hierarchies.', mediaUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=500', mediaType: 'image' as const, likes: '2.9K', commentsCount: '34', date: '4d ago' }
    ]
  },
  cyberpunk: {
    displayName: 'Zero Null',
    handle: '@anomaly_null',
    bio: "Subverting monolithic compilers inside dystopian subnets.\n⚡ Hardware debugger // Dark Web Architect\n📍 Neo-Tokyo",
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
    coverUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?w=600',
    followers: '10.2K',
    following: '84',
    postsCount: '6',
    isVerified: true,
    jobTitle: 'Autonomous Subnet Architect',
    location: 'Neo-Tokyo',
    likesCount: '48.5K',
    subscribersUrl: '',
    subscribersCount: '10.2K subscribers',
    themeColor: '#00ffbf',
    linktreeLinks: [
      { id: '1', label: 'Decentralized Repository / Codes', url: 'https://github.com/anomaly-null-kernel', clickCount: 520 },
      { id: '2', label: 'Encrypted Secure Message Server', url: 'https://signal.me/add-secure-null', clickCount: 301 }
    ],
    highlights: [
      { id: 'h1', title: 'Subnet', mediaUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?w=150', mediaType: 'image' as const },
      { id: 'h2', title: 'TermKey', mediaUrl: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=150', mediaType: 'image' as const }
    ],
    posts: [
      { id: 'p1', caption: 'Compiling kernel drafts at midnight under flickering vapor tubes.', mediaUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?w=500', mediaType: 'image' as const, likes: '1.2K', commentsCount: '43', date: '4h ago' },
      { id: 'p2', caption: 'Hardware debugging complete. Monolithic relays have been reconfigured.', mediaUrl: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500', mediaType: 'image' as const, likes: '2.4K', commentsCount: '98', date: '2d ago' },
      { id: 'p3', caption: 'Reflections from the nocturnal commute. Tokyo grid coordinates live.', mediaUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=500', mediaType: 'image' as const, likes: '3.8K', commentsCount: '150', date: '5d ago' }
    ]
  },
  cafeblogger: {
    displayName: 'Evelyn Finch',
    handle: '@evelyn_finch',
    bio: "Savoring slow mornings, warm cinnamon, and flat whites.\n📖 Travel essayist // Morning archivist.\n🌱 Planting seedlings.",
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300',
    coverUrl: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600',
    followers: '56.4K',
    following: '502',
    postsCount: '12',
    isVerified: false,
    jobTitle: 'Narrative Essayist',
    location: 'Portland, Oregon',
    likesCount: '120.4K',
    subscribersUrl: '',
    subscribersCount: '56.4K subscribers',
    themeColor: '#fbebbf',
    linktreeLinks: [
      { id: '1', label: 'Read My Journal Entries', url: 'https://finchjournal.substack.com', clickCount: 844 },
      { id: '2', label: 'Cafe Travel Guide Map Pack', url: 'https://google.com/maps/finch-cafes', clickCount: 651 },
      { id: '3', label: 'Order Hand-bound Journals', url: 'https://finchbindery.com', clickCount: 412 }
    ],
    highlights: [
      { id: 'h1', title: 'Slow Brew', mediaUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=150', mediaType: 'image' as const },
      { id: 'h2', title: 'Bookshelf', mediaUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=150', mediaType: 'image' as const }
    ],
    posts: [
      { id: 'p1', caption: 'Decided to write in prose today. Warm porcelain and vanilla beans. Cozy cafe sunshine.', mediaUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500', mediaType: 'image' as const, likes: '4.8K', commentsCount: '122', date: '2h ago' },
      { id: 'p2', caption: 'Morning rituals. Fresh pages, black ink, and golden sun dust.', mediaUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500', mediaType: 'image' as const, likes: '3.9K', commentsCount: '78', date: 'Yesterday' },
      { id: 'p3', caption: 'Slowing down. Watching rain drizzle against ancient glass panes.', mediaUrl: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=500', mediaType: 'image' as const, likes: '6.2K', commentsCount: '210', date: '3d ago' }
    ]
  }
};

export default function App() {
  const [activePlatform, setActivePlatform] = useState<PlatformType>('instagram');
  const [profile, setProfile] = useState<UserProfile>({
    displayName: 'Aria Sterling',
    handle: '@aria_sterling',
    bio: "Visual storyteller & interior designer.\nSavoring raw linen, soft tones, and shadows.\n📍 Paris, France",
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
    coverUrl: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600',
    followers: '248K',
    following: '381',
    postsCount: '4',
    isVerified: true,
    jobTitle: 'Senior Brand Architect',
    location: 'Paris, France',
    likesCount: '150K',
    subscribersUrl: '',
    subscribersCount: '248K subscribers',
    themeColor: '#e0b2a5',
    linktreeLinks: [
      { id: '1', label: 'View Premium Portfolio', url: 'https://portfolio.ariasterling.com', clickCount: 142 },
      { id: '2', label: 'Cozy Living Newsletter Signup', url: 'https://finethings.substack.com', clickCount: 89 },
      { id: '3', label: 'Etsy Contemporary Goods shop', url: 'https://etsy.com/shop/ariasterling', clickCount: 231 }
    ]
  });

  const [highlights, setHighlights] = useState<StoryHighlight[]>([
    { id: 'h1', title: 'Aesthetic', mediaUrl: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=150', mediaType: 'image' },
    { id: 'h2', title: 'Studio', mediaUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=150', mediaType: 'image' },
    { id: 'h3', title: 'Cafe Vibes', mediaUrl: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=150', mediaType: 'image' }
  ]);

  const [posts, setPosts] = useState<PostItem[]>(PRESETS.aesthetic.posts);

  // UI state managers
  const [controlTab, setControlTab] = useState<'platform' | 'profile' | 'content' | 'linktree'>('platform');
  const [bioTopic, setBioTopic] = useState('');
  const [bioTone, setBioTone] = useState('creative');
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);

  const [postGeneratorTheme, setPostGeneratorTheme] = useState('');
  const [isGeneratingPosts, setIsGeneratingPosts] = useState(false);

  const [deviceScale, setDeviceScale] = useState<number>(1);
  const [searchPlatformText, setSearchPlatformText] = useState('');
  const [fallbackMessage, setFallbackMessage] = useState<string | null>(null);
  const [deviceView, setDeviceView] = useState<'profile' | 'dms'>('profile');

  // New item creators
  const [newHighlightTitle, setNewHighlightTitle] = useState('');
  const [newPostCaption, setNewPostCaption] = useState('');
  const [newPostLikes, setNewPostLikes] = useState('100');
  const [newPostComments, setNewPostComments] = useState('12');

  const [linktreeLabel, setLinktreeLabel] = useState('');
  const [linktreeUrl, setLinktreeUrl] = useState('');

  // Stock Photo Mapper Helper
  const getStockPhotoUrl = (prompt: string, idx: number) => {
    const search = prompt.toLowerCase();
    
    if (search.includes('desk') || search.includes('workspace') || search.includes('laptop') || search.includes('setup')) {
      const setups = [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=500',
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500',
        'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500'
      ];
      return setups[idx % setups.length];
    }
    if (search.includes('cafe') || search.includes('coffee') || search.includes('cup')) {
      const cafes = [
        'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500',
        'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=500',
        'https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=500',
        'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500'
      ];
      return cafes[idx % cafes.length];
    }
    if (search.includes('nature') || search.includes('plant') || search.includes('forest')) {
      const plants = [
        'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=500',
        'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=500',
        'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=500'
      ];
      return plants[idx % plants.length];
    }
    if (search.includes('city') || search.includes('tokyo') || search.includes('cyberpunk') || search.includes('neon')) {
      const neon = [
        'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?w=500',
        'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=500',
        'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500'
      ];
      return neon[idx % neon.length];
    }
    
    const defaults = [
      'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=500',
      'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500',
      'https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=500',
      'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?w=500'
    ];
    return defaults[idx % defaults.length];
  };

  // Preset clickers
  const loadPreset = (presetKey: 'aesthetic' | 'cyberpunk' | 'cafeblogger') => {
    const selected = PRESETS[presetKey];
    setProfile({
      displayName: selected.displayName,
      handle: selected.handle,
      bio: selected.bio,
      avatarUrl: selected.avatarUrl,
      coverUrl: selected.coverUrl,
      followers: selected.followers,
      following: selected.following,
      postsCount: selected.postsCount,
      isVerified: selected.isVerified,
      jobTitle: selected.jobTitle,
      location: selected.location,
      likesCount: selected.likesCount,
      subscribersUrl: '',
      subscribersCount: selected.subscribersCount,
      themeColor: selected.themeColor,
      linktreeLinks: selected.linktreeLinks
    });
    setHighlights(selected.highlights);
    setPosts(selected.posts);
    showNotice(`Successfully loaded: "${selected.displayName}" complete preset theme!`);
  };

  const showNotice = (msg: string) => {
    setFallbackMessage(msg);
    setTimeout(() => {
      setFallbackMessage(null);
    }, 4000);
  };

  useEffect(() => {
    setDeviceView('profile');
  }, [activePlatform]);

  // Generate Bio via Gemini backend
  const handleGenerateBio = async () => {
    setIsGeneratingBio(true);
    try {
      const response = await fetch('/api/generate-bio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform: activePlatform,
          topic: bioTopic || 'Minimal photographer and developer',
          tone: bioTone
        })
      });
      const data = await response.json();
      if (data.text) {
        setProfile(prev => ({ ...prev, bio: data.text }));
        showNotice('Successfully generated personalized creative bio with Gemini 3.5 Flash!');
      } else if (data.error) {
        showNotice(`Error: ${data.error}`);
      }
    } catch (err: any) {
      showNotice(`Failed to connect to generator api: ${err.message || err}`);
    } finally {
      setIsGeneratingBio(false);
    }
  };

  // Generate Feed Content Package via Gemini backend
  const handleGeneratePostsPack = async () => {
    setIsGeneratingPosts(true);
    try {
      const response = await fetch('/api/generate-posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform: activePlatform,
          theme: postGeneratorTheme || 'Minimal creative workspace architecture',
          count: 6
        })
      });
      const data = await response.json();
      if (data.posts && Array.isArray(data.posts)) {
        const mapped: PostItem[] = data.posts.map((p: any, idx: number) => ({
          id: `p-ai-${idx}-${Date.now()}`,
          caption: p.caption,
          likes: p.likes ? String(p.likes) : '2.4K',
          commentsCount: p.commentsCount ? String(p.commentsCount) : '89',
          mediaUrl: getStockPhotoUrl(p.imagePrompt || p.caption, idx),
          mediaType: 'image',
          date: p.date || '3d ago'
        }));
        setPosts(mapped);
        setProfile(prev => ({ ...prev, postsCount: String(mapped.length) }));
        showNotice('Generated custom thematic posts draft bundle with Gemini stock mapping!');
      } else if (data.error) {
        showNotice(`Error: ${data.error}`);
      }
    } catch (err: any) {
      showNotice(`Failed to retrieve post streams: ${err.message}`);
    } finally {
      setIsGeneratingPosts(false);
    }
  };

  // Manual image loader converters
  const handleBannerFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProfile(prev => ({ ...prev, coverUrl: url }));
      showNotice('Uploaded banner background successfully.');
    }
  };

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProfile(prev => ({ ...prev, avatarUrl: url }));
      showNotice('Uploaded profile avatar successfully.');
    }
  };

  // Story Highlight adding
  const handleAddHighlight = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const title = newHighlightTitle.trim() || 'Highlight';
      const item: StoryHighlight = {
        id: `h-${Date.now()}`,
        title,
        mediaUrl: url,
        mediaType: file.type.startsWith('video') ? 'video' : 'image'
      };
      setHighlights(prev => [...prev, item]);
      setNewHighlightTitle('');
      showNotice('Added story highlight circle!');
    }
  };

  // Grid Post content adding
  const handleAddPostItem = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const freshPost: PostItem = {
        id: `p-${Date.now()}`,
        caption: newPostCaption || 'Aesthetic mockup visual drafted in design studio.',
        mediaUrl: url,
        mediaType: file.type.startsWith('video') ? 'video' : 'image',
        likes: newPostLikes || '120',
        commentsCount: newPostComments || '14',
        date: 'Today'
      };
      setPosts(prev => [freshPost, ...prev]);
      setNewPostCaption('');
      setProfile(prev => ({ ...prev, postsCount: String(posts.length + 1) }));
      showNotice('Successfully added fresh post item to your draft feed matrix!');
    }
  };

  // Linktree specific interactions
  const handleAddLinktreeLink = () => {
    if (!linktreeLabel.trim()) return;
    const newL = {
      id: `lkt-${Date.now()}`,
      label: linktreeLabel,
      url: linktreeUrl || 'https://myprofile.bio',
      clickCount: 0
    };
    setProfile(prev => ({
      ...prev,
      linktreeLinks: [...(prev.linktreeLinks || []), newL]
    }));
    setLinktreeLabel('');
    setLinktreeUrl('');
    showNotice('Added click-tracked list asset link!');
  };

  const handleRemoveLinktreeLink = (id: string) => {
    setProfile(prev => ({
      ...prev,
      linktreeLinks: (prev.linktreeLinks || []).filter(l => l.id !== id)
    }));
    showNotice('Detached link item.');
  };

  const handleLinkClickMetricIncrement = (linkId: string) => {
    setProfile(prev => ({
      ...prev,
      linktreeLinks: (prev.linktreeLinks || []).map(l => 
        l.id === linkId ? { ...l, clickCount: l.clickCount + 1 } : l
      )
    }));
    showNotice('Incremented simulated web link tracker counter 🔥');
  };

  // Post remover
  const handleRemovePost = (id: string) => {
    setPosts(prev => {
      const filtered = prev.filter(p => p.id !== id);
      setProfile(prev => ({ ...prev, postsCount: String(filtered.length) }));
      return filtered;
    });
    showNotice('Draft post item successfully deleted.');
  };

  const handleRemoveHighlight = (id: string) => {
    setHighlights(prev => prev.filter(h => h.id !== id));
    showNotice('Story highlight removed.');
  };

  // Search platform filtering
  const defaultPlatformIDs = [
    'instagram', 'twitter', 'tiktok', 'youtube', 'linkedin', 'threads', 
    'bereal', 'pinterest', 'linktree', 'facebook', 'discord', 'reddit'
  ];

  const isSearching = searchPlatformText.trim().length > 0;

  const filteredPlatforms = isSearching
    ? ALL_PLATFORMS.filter(p => 
        p.name.toLowerCase().includes(searchPlatformText.toLowerCase()) ||
        p.description.toLowerCase().includes(searchPlatformText.toLowerCase()) ||
        (p.category && p.category.toLowerCase().includes(searchPlatformText.toLowerCase()))
      )
    : ALL_PLATFORMS.filter(p => defaultPlatformIDs.includes(p.id));

  const selectedPlatformMeta = ALL_PLATFORMS.find(p => p.id === activePlatform) || ALL_PLATFORMS[0];
  const hasCustomMockup = ['instagram', 'twitter', 'tiktok', 'youtube', 'linkedin', 'linktree'].includes(activePlatform);

  return (
    <div className="min-h-screen bg-[#07090e] text-[#f1f3f9] selection:bg-indigo-500 selection:text-white relative overflow-hidden font-sans flex flex-col">
      {/* Visual Ambient Background glow lights */}
      <div className="absolute top-[-10%] left-[5%] w-[400px] h-[400px] bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[450px] h-[450px] bg-[#fe016a]/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Primary Header Segment */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/40 backdrop-blur z-50 sticky top-0 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-[#fe016a] flex items-center justify-center font-bold text-[22px] text-white shadow-lg">
            🎭
          </div>
          <div>
            <h1 className="text-[17px] font-bold tracking-tight text-white flex items-center gap-1.5 leading-none">
              Social Studio <span className="text-[10px] bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full border border-indigo-500/30">Mockup Engine</span>
            </h1>
            <p className="text-[11.5px] text-zinc-500 mt-1">Design, edit and fine-tune premium real-time social profiles</p>
          </div>
        </div>

        {/* Preset selections */}
        <div className="hidden md:flex items-center gap-2">
          <span className="text-[11px] text-zinc-400 font-semibold uppercase tracking-wider mr-1">Presets:</span>
          <button 
            onClick={() => loadPreset('aesthetic')}
            className="text-[11.5px] bg-[#121620] hover:bg-zinc-800 text-zinc-300 px-3 py-1.5 rounded-lg border border-zinc-800 transition flex items-center gap-1"
          >
            🌸 Aesthetic Muse
          </button>
          <button 
            onClick={() => loadPreset('cyberpunk')}
            className="text-[11.5px] bg-[#121620] hover:bg-zinc-800 text-zinc-300 px-3 py-1.5 rounded-lg border border-zinc-800 transition flex items-center gap-1"
          >
            ⚡ Terminal Null
          </button>
          <button 
            onClick={() => loadPreset('cafeblogger')}
            className="text-[11.5px] bg-[#121620] hover:bg-zinc-800 text-zinc-300 px-3 py-1.5 rounded-lg border border-zinc-800 transition flex items-center gap-1"
          >
            📖 Slow Brew Cafe
          </button>
        </div>
      </header>

      {/* Main Studio Sidebar & Simulator Display Split */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Control Center */}
        <section id="control_panel" className="lg:col-span-7 bg-[#0b0e14]/90 border border-zinc-800/80 rounded-2xl shadow-xl overflow-hidden self-stretch flex flex-col">
          {/* Studio Tab bar */}
          <div className="flex border-b border-zinc-800/90 bg-zinc-950/25 p-1">
            <button
              onClick={() => setControlTab('platform')}
              className={`flex-1 py-3 text-[12.5px] font-bold rounded-xl transition flex items-center justify-center gap-1.5 ${
                controlTab === 'platform' ? 'bg-[#1b2230] text-indigo-400 border-b border-indigo-500/50' : 'text-zinc-400 hover:text-white'
              }`}
            >
              📱 Platforms
            </button>
            <button
              onClick={() => setControlTab('profile')}
              className={`flex-1 py-3 text-[12.5px] font-bold rounded-xl transition flex items-center justify-center gap-1.5 ${
                controlTab === 'profile' ? 'bg-[#1b2230] text-indigo-400 border-b border-indigo-500/50' : 'text-zinc-400 hover:text-white'
              }`}
            >
              👤 Profile & Bio AI
            </button>
            <button
              onClick={() => setControlTab('content')}
              className={`flex-1 py-3 text-[12.5px] font-bold rounded-xl transition flex items-center justify-center gap-1.5 ${
                controlTab === 'content' ? 'bg-[#1b2230] text-indigo-400 border-b border-indigo-500/50' : 'text-zinc-400 hover:text-white'
              }`}
            >
              🎞️ Story & Posts
            </button>
            {activePlatform === 'linktree' && (
              <button
                onClick={() => setControlTab('linktree')}
                className={`flex-1 py-3 text-[12.5px] font-bold rounded-xl transition flex items-center justify-center gap-1.5 ${
                  controlTab === 'linktree' ? 'bg-[#1b2230] text-[#4ade80] border-b border-[#4ade80]/50' : 'text-zinc-400 hover:text-[#4ade80]'
                }`}
              >
                🌲 Links Tree
              </button>
            )}
          </div>

          <div className="p-5 flex-1 overflow-y-auto max-h-[720px] scrollbar-thin">
            
            {/* TAB 1: Platform Hub selection */}
            {controlTab === 'platform' && (
              <div id="platforms_hub" className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-[14.5px] font-bold text-white tracking-snug flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-indigo-400" /> Select Target Interface Layout
                  </h2>
                  <span className="text-[11px] text-zinc-500">Instantaneous Swap rendering</span>
                </div>

                <div className="relative mb-2">
                  <input
                    type="text"
                    value={searchPlatformText}
                    onChange={(e) => setSearchPlatformText(e.target.value)}
                    placeholder="Search over 250 platforms (e.g. Spotify, Pinterest, deviantart, behance)..."
                    className="w-full bg-[#11131c] border border-zinc-800 rounded-xl px-4 py-3.5 text-[13px] text-white focus:outline-none focus:border-indigo-505 transition placeholder:text-zinc-500"
                  />
                </div>

                <div className="flex justify-between items-center bg-[#10141e]/80 border border-zinc-800/80 p-3 rounded-xl mb-4 text-[12px] text-zinc-400 select-none">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
                    <span>Database size: <strong className="text-white font-extrabold">250 Platforms</strong></span>
                  </div>
                  <div>
                    {searchPlatformText.trim().length > 0 ? (
                      <span className="text-[11px] bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-bold px-2.5 py-0.5 rounded-full">
                        Found {filteredPlatforms.length} matches
                      </span>
                    ) : (
                      <span className="text-[11px] bg-zinc-800/60 border border-zinc-700/50 text-zinc-300 font-bold px-2.5 py-0.5 rounded-full">
                        Showing 12 defaults
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredPlatforms.map((plat) => {
                    const isSelected = activePlatform === plat.id;
                    return (
                      <div
                        id={`platform_card_${plat.id}`}
                        key={plat.id}
                        onClick={() => {
                          setActivePlatform(plat.id);
                          showNotice(`Active UI mockup swapped to: ${plat.name}`);
                        }}
                        className={`p-4 rounded-xl border cursor-pointer transition flex gap-3.5 items-start ${
                          isSelected 
                            ? 'bg-[#121927] border-indigo-500/90 shadow-lg' 
                            : 'bg-[#0e1117] border-zinc-800/80 hover:border-zinc-700/80'
                        }`}
                      >
                        <div className="w-[42px] h-[42px] bg-zinc-950 rounded-xl flex items-center justify-center text-[22px] border border-zinc-800">
                          {plat.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-[13.5px] text-white my-0 leading-tight">{plat.name}</h3>
                            {isSelected && (
                              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            )}
                          </div>
                          <p className="text-[11.5px] text-zinc-400 mt-1 leading-normal">{plat.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Mobile Preset Helper in case screen too small */}
                <div className="block md:hidden bg-zinc-950/40 p-4 border border-zinc-800/60 rounded-xl mt-4">
                  <span className="text-[11px] text-zinc-400 font-bold block mb-2">Preset Quick Load:</span>
                  <div className="flex gap-2">
                    <button onClick={() => loadPreset('aesthetic')} className="bg-[#121620] px-3 py-1.5 text-[11px] font-medium text-white border border-zinc-850 rounded-lg">🌸 Aria Muse</button>
                    <button onClick={() => loadPreset('cyberpunk')} className="bg-[#121620] px-3 py-1.5 text-[11px] font-medium text-white border border-zinc-850 rounded-lg">⚡ Zero Null</button>
                    <button onClick={() => loadPreset('cafeblogger')} className="bg-[#121620] px-3 py-1.5 text-[11px] font-medium text-white border border-zinc-850 rounded-lg">📖 Slow Brew</button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: Profile configuration & AI Bios designer */}
            {controlTab === 'profile' && (
              <div id="profile_config" className="space-y-5">
                <div className="bg-[#121622] rounded-xl p-4 border border-indigo-500/20 shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white text-[13.5px] font-bold flex items-center gap-1">
                      <Sparkles className="w-4 h-4 text-amber-400" /> Gemini Bio Designer
                    </h3>
                    <span className="text-[10.5px] text-[#ae3efc] font-semibold uppercase">Powered by Flash</span>
                  </div>
                  <p className="text-[12px] text-zinc-400 mb-3.5">
                    Describe your page characteristics. Gemini 3.5 will write and optimize the perfect social bio instantly.
                  </p>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-[11px] text-zinc-400 font-semibold block mb-1">Bio Topic / Subject description</label>
                      <input
                        type="text"
                        value={bioTopic}
                        onChange={(e) => setBioTopic(e.target.value)}
                        placeholder="e.g., minimalist coffee blogger, high-tech autonomy coder..."
                        className="w-full bg-[#181d2a] border border-zinc-800 rounded-lg px-3 py-2 text-[12.5px] text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] text-zinc-400 font-semibold block mb-1">Tone selection</label>
                        <select
                          value={bioTone}
                          onChange={(e) => setBioTone(e.target.value)}
                          className="w-full bg-[#181d2a] border border-zinc-800 rounded-lg px-2.5 py-2 text-[12.5px] text-white focus:outline-none"
                        >
                          <option value="creative">Aesthetic & Creative</option>
                          <option value="professional">Corporate & Professional</option>
                          <option value="funny">Punchy & Sarcastic</option>
                          <option value="minimalist">Minimalist</option>
                        </select>
                      </div>
                      <div className="flex items-end">
                        <button
                          onClick={handleGenerateBio}
                          disabled={isGeneratingBio}
                          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg text-[12.5px] transition duration-200 disabled:opacity-50 flex items-center justify-center gap-1"
                        >
                          {isGeneratingBio ? (
                            <>
                              <Clock className="w-3.5 h-3.5 animate-spin" />
                              Designing...
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-3.5 h-3.5" />
                              Generate with AI
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Identity form fields */}
                <div className="bg-[#0e1117] rounded-xl p-4 border border-zinc-800/80 space-y-4">
                  <h3 className="text-white text-[13.5px] font-bold">Aesthetic Identity Config</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] text-zinc-400 font-medium block mb-1.5">Display Name</label>
                      <input
                        type="text"
                        value={profile.displayName}
                        onChange={(e) => setProfile(prev => ({ ...prev, displayName: e.target.value }))}
                        className="w-full bg-[#181d2a] border border-zinc-800 rounded-lg px-3 py-2 text-[12.5px] text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-zinc-400 font-medium block mb-1.5">Handle Unique ID</label>
                      <input
                        type="text"
                        value={profile.handle}
                        onChange={(e) => setProfile(prev => ({ ...prev, handle: e.target.value }))}
                        className="w-full bg-[#181d2a] border border-zinc-800 rounded-lg px-3 py-2 text-[12.5px] text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] text-zinc-400 font-medium block mb-1.5">Job Headline (for LinkedIn / Youtube)</label>
                      <input
                        type="text"
                        value={profile.jobTitle}
                        onChange={(e) => setProfile(prev => ({ ...prev, jobTitle: e.target.value }))}
                        className="w-full bg-[#181d2a] border border-zinc-800 rounded-lg px-3 py-2 text-[12.5px] text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-zinc-400 font-medium block mb-1.5">Location (for LinkedIn / Twitter)</label>
                      <input
                        type="text"
                        value={profile.location}
                        onChange={(e) => setProfile(prev => ({ ...prev, location: e.target.value }))}
                        className="w-full bg-[#181d2a] border border-zinc-800 rounded-lg px-3 py-2 text-[12.5px] text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] text-zinc-400 font-medium block mb-1.5">Profile Biography & Descriptive Summary</label>
                    <textarea
                      value={profile.bio}
                      rows={3}
                      onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
                      className="w-full bg-[#181d2a] border border-zinc-800 rounded-lg px-3 py-2 text-[12.5px] text-white resize-none focus:outline-none"
                    />
                  </div>

                  {/* Attachment Stream Assets buttons */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div>
                      <span className="text-[11px] text-zinc-400 font-medium block mb-1.5">Profile Avatar</span>
                      <div className="flex gap-2 items-center">
                        <img src={profile.avatarUrl} alt="prev" className="w-10 h-10 object-cover rounded-full border border-zinc-800" referrerPolicy="no-referrer" />
                        <label className="flex-1 bg-zinc-904 hover:bg-zinc-800 border border-zinc-850 py-2 rounded-lg text-zinc-300 font-semibold text-center text-[11.5px] cursor-pointer transition">
                          Upload avatar
                          <input type="file" accept="image/*" onChange={handleAvatarFileChange} className="hidden" />
                        </label>
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] text-zinc-400 font-medium block mb-1.5">Background Cover Banner</span>
                      <div className="flex gap-2 items-center">
                        <img src={profile.coverUrl} alt="prev" className="w-14 h-8 object-cover rounded border border-zinc-800" referrerPolicy="no-referrer" />
                        <label className="flex-1 bg-zinc-904 hover:bg-zinc-800 border border-zinc-850 py-2 rounded-lg text-zinc-300 font-semibold text-center text-[11.5px] cursor-pointer transition">
                          Upload banner cover
                          <input type="file" accept="image/*" onChange={handleBannerFileChange} className="hidden" />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Metrics configurations */}
                <div className="bg-[#0e1117] rounded-xl p-4 border border-zinc-800/80 space-y-4">
                  <h3 className="text-white text-[13.5px] font-bold">Metrics & Verification Token</h3>
                  
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-[11px] text-zinc-400 font-medium block mb-1">Followers Count</label>
                      <input
                        type="text"
                        value={profile.followers}
                        onChange={(e) => setProfile(prev => ({ ...prev, followers: e.target.value }))}
                        className="w-full bg-[#181d2a] border border-zinc-800 rounded-lg px-2.5 py-1.5 text-[12.5px] text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-zinc-400 font-medium block mb-1">Following Count</label>
                      <input
                        type="text"
                        value={profile.following}
                        onChange={(e) => setProfile(prev => ({ ...prev, following: e.target.value }))}
                        className="w-full bg-[#181d2a] border border-zinc-800 rounded-lg px-2.5 py-1.5 text-[12.5px] text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-zinc-400 font-medium block mb-1">Total Posts metric</label>
                      <input
                        type="text"
                        value={profile.postsCount}
                        onChange={(e) => setProfile(prev => ({ ...prev, postsCount: e.target.value }))}
                        className="w-full bg-[#181d2a] border border-zinc-800 rounded-lg px-2.5 py-1.5 text-[12.5px] text-white"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-zinc-850 pt-3">
                    <div>
                      <span className="text-[12.5px] font-bold text-zinc-200">Blue Verified Token Badging</span>
                      <p className="text-[11px] text-zinc-500">Apply verified check icon to mockup handles</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={profile.isVerified}
                        onChange={(e) => setProfile(prev => ({ ...prev, isVerified: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>

                  {activePlatform === 'linktree' && (
                    <div className="border-t border-zinc-850 pt-3">
                      <label className="text-[11px] text-zinc-400 font-medium block mb-1">Linktree Accent Accentuation ThemeColor</label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={profile.themeColor || '#4ade80'}
                          onChange={(e) => setProfile(prev => ({ ...prev, themeColor: e.target.value }))}
                          className="bg-transparent h-9 w-12 border border-zinc-800 rounded cursor-pointer"
                        />
                        <input
                          type="text"
                          value={profile.themeColor || '#4ade80'}
                          onChange={(e) => setProfile(prev => ({ ...prev, themeColor: e.target.value }))}
                          className="flex-1 bg-[#181d2a] border border-zinc-800 rounded-lg px-3 text-[12.5px] text-white"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: Story Highlights and Grid Posts drafting */}
            {controlTab === 'content' && (
              <div id="content_config" className="space-y-6">
                
                {/* AI Generative draft package */}
                <div className="bg-[#121622] rounded-xl p-4 border border-indigo-500/20 shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white text-[13.5px] font-bold flex items-center gap-1">
                      <TrendingUp className="w-4 h-4 text-emerald-400" /> Interactive Content Generator
                    </h3>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-semibold">Gemini Flash</span>
                  </div>
                  <p className="text-[11.5px] text-zinc-400 mb-3.5">
                    Generates a consistent set of 6 structured captioned posts aligned to your theme including likes count, hashtags, and stock matching overlays.
                  </p>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={postGeneratorTheme}
                      onChange={(e) => setPostGeneratorTheme(e.target.value)}
                      placeholder="e.g., cyber tech mood board, organic cozy slow winter mornings..."
                      className="flex-1 bg-[#181d2a] border border-zinc-800 rounded-lg px-3 py-2 text-[12.5px] text-white"
                    />
                    <button
                      onClick={handleGeneratePostsPack}
                      disabled={isGeneratingPosts}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-3 rounded-lg text-[12.5px] hover:scale-102 active:scale-98 transition duration-200 flex-shrink-0 flex items-center justify-center gap-1 disabled:opacity-50"
                    >
                      {isGeneratingPosts ? 'Structuring...' : 'AI Generate Pack'}
                    </button>
                  </div>
                </div>

                {/* Cover Highlighting tray circles (mainly Instagram) */}
                {activePlatform === 'instagram' && (
                  <div className="bg-[#0e1117] rounded-xl p-4 border border-zinc-800/80">
                    <h3 className="text-white text-[13.5px] font-bold mb-1">Highlights Story Setup</h3>
                    <p className="text-zinc-500 text-[11px] mb-3">Add circles displayed below follow parameters in Instagram skin.</p>
                    
                    <div className="flex flex-col md:flex-row gap-3 items-end bg-[#181d2a] p-3 rounded-lg border border-zinc-850">
                      <div className="flex-1 w-full">
                        <label className="text-[10px] text-zinc-450 block mb-1">Highlight title</label>
                        <input
                          type="text"
                          value={newHighlightTitle}
                          onChange={(e) => setNewHighlightTitle(e.target.value)}
                          placeholder="e.g. Travels"
                          className="w-full bg-zinc-950/80 border border-zinc-800 rounded px-2.5 py-1 text-[12px] text-white"
                        />
                      </div>
                      <label className="w-full md:w-auto bg-indigo-600/80 hover:bg-indigo-600 text-white font-semibold py-1.5 px-4 rounded text-[11.5px] text-center cursor-pointer transition">
                        Select story image & Add
                        <input type="file" accept="image/*" onChange={handleAddHighlight} className="hidden" />
                      </label>
                    </div>

                    {/* Active highlight scroll lists */}
                    <div className="flex gap-3 overflow-x-auto pt-4 border-t border-zinc-900 mt-4 h-[110px] items-center">
                      {highlights.map((h) => (
                        <div key={h.id} className="relative flex-shrink-0 group w-[65px] flex flex-col items-center">
                          <img src={h.mediaUrl} alt="high" className="w-[48px] h-[48px] object-cover rounded-full border border-zinc-800" referrerPolicy="no-referrer" />
                          <span className="text-[10px] text-zinc-400 mt-1 truncate max-w-[60px] text-center">{h.title}</span>
                          <button
                            onClick={() => handleRemoveHighlight(h.id)}
                            className="absolute -top-1 -right-1 bg-rose-600 text-white w-4 h-4 rounded-full flex items-center justify-center text-[8px] opacity-0 group-hover:opacity-100 transition shadow-lg"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Grid matrix Manual lists */}
                <div className="bg-[#0e1117] rounded-xl p-4 border border-zinc-800/80 space-y-4">
                  <div className="flex justify-between items-center bg-zinc-950/50 p-3 rounded-lg border border-zinc-850">
                    <div>
                      <h3 className="text-white text-[13px] font-bold">Add Manual Feed Draft</h3>
                      <p className="text-[10.5px] text-zinc-500">Draft your custom captions and metric variables.</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-[11px] text-zinc-400 block mb-1">Post Caption or Tweet text</label>
                      <textarea
                        value={newPostCaption}
                        onChange={(e) => setNewPostCaption(e.target.value)}
                        placeholder="Draft caption details or interactive hashtags..."
                        rows={2}
                        className="w-full bg-[#181d2a] border border-zinc-800 rounded-lg px-3 py-2 text-[12px] text-white resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] text-zinc-400 block mb-1">Simulated Likes (String value)</label>
                        <input
                          type="text"
                          value={newPostLikes}
                          onChange={(e) => setNewPostLikes(e.target.value)}
                          className="w-full bg-[#181d2a] border border-zinc-800 rounded-lg px-2.5 py-1.5 text-[12px] text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-zinc-400 block mb-1">Simulated Comments</label>
                        <input
                          type="text"
                          value={newPostComments}
                          onChange={(e) => setNewPostComments(e.target.value)}
                          className="w-full bg-[#181d2a] border border-zinc-800 rounded-lg px-2.5 py-1.5 text-[12px] text-white"
                        />
                      </div>
                    </div>

                    <div className="pt-1 select-none flex">
                      <label className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg text-[12px] text-center cursor-pointer shadow-lg transition">
                        Select Post Image/Video & Save Draft
                        <input type="file" accept="image/*,video/*" onChange={handleAddPostItem} className="hidden" />
                      </label>
                    </div>
                  </div>

                  {/* Draft lists with delete buttons */}
                  <div className="border-t border-zinc-900 pt-4 space-y-2.5">
                    <span className="text-[11px] text-zinc-500 font-bold block uppercase tracking-wider">Active Draft Media Stack ({posts.length})</span>
                    
                    <div className="grid grid-cols-1 gap-2 max-h-[220px] overflow-y-auto scrollbar-thin">
                      {posts.map((post) => (
                        <div key={post.id} className="flex gap-3 bg-[#11141c] p-2 rounded-lg border border-zinc-850 items-center justify-between group">
                          <img src={post.mediaUrl} alt="" className="w-10 h-10 object-cover rounded border border-zinc-800" referrerPolicy="no-referrer" />
                          <div className="flex-1 min-w-0">
                            <p className="text-[11.5px] text-zinc-200 truncate pr-4">{post.caption}</p>
                            <span className="text-[10px] text-zinc-400">👍 {post.likes} · 💬 {post.commentsCount}</span>
                          </div>
                          <button
                            onClick={() => handleRemovePost(post.id)}
                            className="text-zinc-500 hover:text-rose-500 p-1.5 rounded bg-zinc-900 group-hover:block transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 4: Linktree Custom link builder list */}
            {controlTab === 'linktree' && activePlatform === 'linktree' && (
              <div id="linktree_builder" className="space-y-4">
                <div className="bg-[#121622] rounded-xl p-4 border border-[#4ade80]/20 shadow-md">
                  <h3 className="text-white text-[13.5px] font-bold flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-[#4ade80]" /> Dynamic Linktree Links
                  </h3>
                  <p className="text-[11.5px] text-zinc-400 mt-1">
                    Manage link destination boxes. Clicking on the interactive simulation mock increment triggers simulated metrics!
                  </p>

                  <div className="space-y-3 mt-3">
                    <div>
                      <label className="text-[10.5px] text-zinc-400 block mb-1">Destination link label / Title</label>
                      <input
                        type="text"
                        value={linktreeLabel}
                        onChange={(e) => setLinktreeLabel(e.target.value)}
                        placeholder="e.g. Register for upcoming masterclass"
                        className="w-full bg-[#181d2a] border border-zinc-800 rounded-lg px-3 py-2 text-[12.5px] text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[10.5px] text-zinc-400 block mb-1">Web Address / URL destination</label>
                      <input
                        type="text"
                        value={linktreeUrl}
                        onChange={(e) => setLinktreeUrl(e.target.value)}
                        placeholder="https://portfolio.mywebsite.com"
                        className="w-full bg-[#181d2a] border border-zinc-800 rounded-lg px-3 py-2 text-[12.5px] text-white"
                      />
                    </div>
                    <button
                      onClick={handleAddLinktreeLink}
                      className="w-full bg-[#4ade80] hover:bg-[#22c55e] text-[#0b0c10] font-bold py-2 rounded-lg text-[12.5px] transition focus:outline-none"
                    >
                      Add Custom Action Link
                    </button>
                  </div>
                </div>

                {/* Editable items panel list */}
                <div className="bg-[#0e1117] rounded-xl p-4 border border-zinc-800/80 space-y-2.5">
                  <span className="text-[11.5px] text-zinc-400 block font-semibold uppercase">Added Action Panels ({profile.linktreeLinks?.length || 0})</span>
                  
                  <div className="space-y-2">
                    {profile.linktreeLinks?.map((link) => (
                      <div key={link.id} className="bg-[#121622] p-3 rounded-lg border border-zinc-850 flex items-center justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <h4 className="text-white font-semibold text-[12.5px] my-0 leading-tight truncate">{link.label}</h4>
                          <span className="text-[10.5px] text-zinc-400 truncate block mt-1">{link.url}</span>
                          <span className="text-[10px] text-[#4ade80] mt-0.5 inline-block font-semibold">🔥 {link.clickCount} Clicks</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleLinkClickMetricIncrement(link.id)}
                            className="p-1 px-2.5 text-[10.5px] bg-[#1a2333] hover:bg-[#23324d] text-zinc-200 hover:text-white rounded border border-zinc-800 transition"
                            title="Simulate user click"
                          >
                            +1 Click
                          </button>
                          <button
                            onClick={() => handleRemoveLinktreeLink(link.id)}
                            className="p-1.5 bg-zinc-950 hover:bg-rose-950 text-zinc-500 hover:text-rose-400 rounded transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Quick status message banner overlay bar at bottom of card */}
          {fallbackMessage && (
            <div className="bg-indigo-600 px-5 py-3 text-white text-[12.5px] font-semibold border-t border-indigo-700/80 flex items-center justify-between cursor-default animate-fade-in z-50">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4" />
                <span>{fallbackMessage}</span>
              </div>
            </div>
          )}

        </section>

        {/* Right Side: Immersive Simulated Hardware device mockup wrapper */}
        <section id="device_frame_viewer" className="lg:col-span-5 flex flex-col justify-start items-center relative gap-4">
          
          {/* Quick header bar above the phone mockup with DMs tab switcher */}
          <div className="w-full flex flex-col sm:flex-row gap-3 items-center justify-between px-1.5 py-1 text-[12px] text-zinc-400">
            <div className="flex items-center gap-2">
              <span className="text-[13px]">📸</span>
              <span className="font-semibold text-zinc-200 uppercase tracking-wider text-[11px]">{activePlatform} Skin</span>

              {/* High precision aesthetic selector switch for DMs simulator */}
              <div className="flex items-center gap-0.5 bg-zinc-950/90 border border-zinc-800/80 px-1 py-0.5 rounded-full text-zinc-300 ml-1.5">
                <button
                  type="button"
                  onClick={() => setDeviceView('profile')}
                  className={`px-3 py-1 text-[10.5px] font-bold rounded-full transition cursor-pointer select-none ${
                    deviceView === 'profile' 
                      ? 'bg-indigo-600/90 text-white shadow-sm' 
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Profile
                </button>
                <button
                  type="button"
                  onClick={() => setDeviceView('dms')}
                  className={`px-3 py-1 text-[10.5px] font-bold rounded-full transition cursor-pointer select-none flex items-center gap-1 ${
                    deviceView === 'dms' 
                      ? 'bg-indigo-600/90 text-white shadow-sm' 
                      : 'text-zinc-400 hover:text-white'
                  }`}
                  title="Simulate interactive private chat on this platform"
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-rose-500"></span>
                  </span>
                  <span>DMs Simulator</span>
                </button>
              </div>
            </div>
            
            {/* Zoom controls */}
            <div className="flex items-center gap-1 bg-zinc-950/80 border border-zinc-800/85 px-2 py-1 rounded-full text-zinc-300">
              <button 
                onClick={() => setDeviceScale(prev => Math.max(prev - 0.05, 0.75))} 
                className="w-5 h-5 rounded hover:bg-zinc-800 text-[12px] flex items-center justify-center font-bold"
                title="Zoom Out"
              >
                -
              </button>
              <span className="text-[10px] px-1 font-semibold">{Math.round(deviceScale * 100)}%</span>
              <button 
                onClick={() => setDeviceScale(prev => Math.min(prev + 0.05, 1.1))} 
                className="w-5 h-5 rounded hover:bg-zinc-800 text-[12px] flex items-center justify-center font-bold"
                title="Zoom In"
              >
                +
              </button>
            </div>
          </div>

          {/* Simulated Premium Phone bezel canvas */}
          <div 
            id="simulated_phone_wrapper"
            className="w-full max-w-[390px] bg-black border-4 border-zinc-810 rounded-[38px] relative overflow-hidden transition-all duration-300"
            style={{ 
              boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.95), 0 0 20px rgba(99, 102, 241, 0.15)',
              transform: `scale(${deviceScale})`,
              transformOrigin: 'top center',
              aspectRatio: '9 / 18.2'
            }}
          >
            
            {/* Real Hardware notch overlay */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[110px] h-[22px] bg-black rounded-b-2xl z-50 flex items-center justify-center ">
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-950 border border-zinc-900 ml-4 flex-shrink-0" />
              <div className="w-14 h-1.5 rounded-full bg-zinc-950 ml-auto mr-4 flex-shrink-0" />
            </div>

            {/* Dynamic UI time indicators and network status mock line inside viewport */}
            <div className="h-6 w-full bg-zinc-500/0 absolute top-0 left-0 z-40 px-6 pt-1 flex justify-between text-[11px] font-bold text-white tracking-tight leading-none">
              <span>08:16</span>
              <div className="flex gap-1.5 items-center">
                <span>5G</span>
                {/* Simulated battery level bar icon */}
                <div className="w-[18px] h-2.5 border border-white-30 rounded-sm p-[1px] flex justify-start items-center">
                  <div className="w-[85%] h-full bg-white rounded-2xs" />
                </div>
              </div>
            </div>

            {/* Scroll Container carrying our active social markup */}
            <div className="w-full h-full pt-6 overflow-y-auto scrollbar-none bg-[#090b0e]">
              
              {deviceView === 'dms' ? (
                <DMsSimulator 
                  platform={selectedPlatformMeta}
                  profile={profile}
                  onBack={() => setDeviceView('profile')}
                />
              ) : (
                <>
                  {/* Swap template according to layoutState */}
                  {activePlatform === 'instagram' && (
                    <InstagramMockup 
                      profile={profile} 
                      highlights={highlights} 
                      posts={posts} 
                      onDMClick={() => setDeviceView('dms')}
                    />
                  )}

                  {activePlatform === 'twitter' && (
                    <TwitterMockup 
                      profile={profile} 
                      posts={posts} 
                      onDMClick={() => setDeviceView('dms')}
                    />
                  )}

                  {activePlatform === 'tiktok' && (
                    <TikTokMockup 
                      profile={profile} 
                      posts={posts} 
                      onDMClick={() => setDeviceView('dms')}
                    />
                  )}

                  {activePlatform === 'youtube' && (
                    <YouTubeMockup 
                      profile={profile} 
                      posts={posts} 
                      onDMClick={() => setDeviceView('dms')}
                    />
                  )}

                  {activePlatform === 'linkedin' && (
                    <LinkedInMockup 
                      profile={profile} 
                      posts={posts} 
                      onDMClick={() => setDeviceView('dms')}
                    />
                  )}

                  {activePlatform === 'linktree' && (
                    <LinktreeMockup 
                      profile={profile} 
                      onLinkClick={handleLinkClickMetricIncrement} 
                      onDMClick={() => setDeviceView('dms')}
                    />
                  )}

                  {!hasCustomMockup && (
                    <UniversalMockup 
                      platform={selectedPlatformMeta}
                      profile={profile}
                      posts={posts}
                    />
                  )}
                </>
              )}

            </div>
          </div>
          
          {/* Quick instructions indicator details */}
          <div className="text-center text-[11px] text-zinc-500 leading-normal max-w-[280px]">
            💡 Clicking destination elements or links on the phone preview updates counters immediately.
          </div>

        </section>

      </main>

      {/* Aesthetic layout footer credentials */}
      <footer className="mt-auto border-t border-zinc-800/60 bg-zinc-950/20 py-4 text-center text-[12px] text-zinc-500 z-50">
        Social Studio Profile Simulator • Created in Cloud Native AI Workspace
      </footer>
    </div>
  );
}
