import React, { useState } from 'react';
import { UserProfile, PostItem, SocialPlatform } from '../types';
import { Heart, MessageCircle, Share2, ShieldCheck, Sparkles, UserPlus, FileText, BarChart2 } from 'lucide-react';

interface UniversalMockupProps {
  platform: SocialPlatform;
  profile: UserProfile;
  posts: PostItem[];
}

export default function UniversalMockup({ platform, profile, posts }: UniversalMockupProps) {
  const [activeTab, setActiveTab] = useState<'feed' | 'about'>('feed');

  // Safely grab brand colors
  const brandBg = platform.brandColor || '#111520';
  const textCol = platform.textColor || '#ffffff';

  // Quick helper to determine if we should render dark or light text overlays
  const isLightBrandColor = (hex: string) => {
    const color = hex.replace('#', '');
    if (color.length !== 6) return false;
    const r = parseInt(color.substring(0, 2), 16);
    const g = parseInt(color.substring(2, 4), 16);
    const b = parseInt(color.substring(4, 6), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128; // Returns true if the background is light
  };

  const hasLightBg = isLightBrandColor(brandBg);
  const actionButtonTextClass = hasLightBg ? 'text-black' : 'text-white';

  return (
    <div id={`universal_mock_${platform.id}`} className="bg-[#0b0d13] text-zinc-100 w-full rounded-3xl overflow-hidden shadow-2xl border border-zinc-850 text-[14px] font-sans select-none pb-6">
      
      {/* Visual Platform Header Banner */}
      <div className="relative h-[110px] w-full bg-zinc-950 overflow-hidden">
        {/* Banner image or elegant platform gradient */}
        {profile.coverUrl ? (
          <img src={profile.coverUrl} className="w-full h-full object-cover opacity-55" alt="cover" referrerPolicy="no-referrer" />
        ) : (
          <div 
            className="w-full h-full opacity-40 transition-all duration-300"
            style={{
              background: `linear-gradient(135deg, ${brandBg} 0%, #000000 100%)`
            }}
          />
        )}
        
        {/* Platform identity tag on top right */}
        <div 
          className="absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 shadow-lg border border-white/10"
          style={{ backgroundColor: brandBg, color: textCol }}
        >
          <span>{platform.icon}</span>
          <span>{platform.name}</span>
        </div>
      </div>

      {/* Avatar & Profile Meta */}
      <div className="px-4 relative -mt-[42px] mb-4">
        <div className="flex items-end justify-between">
          <div className="relative">
            <div 
              className="w-[86px] h-[86px] rounded-2xl p-[3px] shadow-xl relative"
              style={{ background: `linear-gradient(135deg, ${brandBg} 0%, #1e293b 100%)` }}
            >
              <div className="w-full h-full rounded-xl bg-[#0b0d13] p-[2px]">
                <img
                  src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                  alt="avatar"
                  className="w-full h-full object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            {profile.isVerified && (
              <span className="absolute -bottom-1.5 -right-1.5 bg-blue-500 text-white rounded-full p-1 border-2 border-[#0b0d13]" title="Verified Creator">
                <ShieldCheck className="w-4 h-4 fill-current" />
              </span>
            )}
          </div>

          {/* Followers stats row */}
          <div className="flex-1 flex justify-around text-center ml-2 pt-10">
            <div>
              <div className="font-bold text-[14.5px] text-white">{profile.followers || '12K'}</div>
              <div className="text-[10px] text-zinc-400 font-medium">Followers</div>
            </div>
            <div>
              <div className="font-bold text-[14.5px] text-white">{profile.postsCount || posts.length}</div>
              <div className="text-[10px] text-zinc-400 font-medium">Items</div>
            </div>
            <div>
              <div className="font-bold text-[14.5px] text-white">{profile.likesCount || '48K'}</div>
              <div className="text-[10px] text-zinc-400 font-medium">Appreciations</div>
            </div>
          </div>
        </div>

        {/* Profile Details Block */}
        <div className="mt-3">
          <div className="flex items-center gap-1.5">
            <h2 className="font-extrabold text-[16px] text-white leading-snug">{profile.displayName}</h2>
            <span className="text-[11px] text-zinc-400 font-bold">{profile.handle}</span>
          </div>

          {profile.jobTitle && (
            <p className="text-zinc-400 text-[12px] font-semibold mt-0.5 flex items-center gap-1">
              <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ backgroundColor: brandBg }} />
              {profile.jobTitle} {profile.location ? `· ${profile.location}` : ''}
            </p>
          )}

          <p className="whitespace-pre-line text-zinc-250 text-[12.5px] mt-2.5 leading-relaxed bg-[#121622]/55 p-3 rounded-xl border border-zinc-900/60 font-sans">
            {profile.bio || `Welcome to my official ${platform.name} profile mockup layout hub!`}
          </p>

          {/* Action Row */}
          <div className="flex gap-2 mt-4">
            <button 
              className="flex-1 font-bold py-2 px-4 rounded-xl text-[12.5px] transition flex items-center justify-center gap-1.5 shadow-md active:scale-98"
              style={{ backgroundColor: brandBg, color: textCol }}
            >
              <UserPlus className="w-4 h-4" />
              <span>Connect on {platform.name}</span>
            </button>
            <button className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 py-2 px-3 rounded-xl transition duration-150 active:scale-95">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-900 bg-zinc-950/40 mt-3">
        <button
          onClick={() => setActiveTab('feed')}
          className={`flex-1 py-2.5 text-[12px] font-bold transition flex items-center justify-center gap-1.5 ${
            activeTab === 'feed' ? 'text-white border-b-2' : 'text-zinc-500 hover:text-zinc-305'
          }`}
          style={{ borderBottomColor: activeTab === 'feed' ? brandBg : 'transparent' }}
        >
          <BarChart2 className="w-3.5 h-3.5" />
          <span>Feed Showcase</span>
        </button>
        <button
          onClick={() => setActiveTab('about')}
          className={`flex-1 py-2.5 text-[12px] font-bold transition flex items-center justify-center gap-1.5 ${
            activeTab === 'about' ? 'text-white border-b-2' : 'text-zinc-500 hover:text-zinc-300'
          }`}
          style={{ borderBottomColor: activeTab === 'about' ? brandBg : 'transparent' }}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Platform Dossier</span>
        </button>
      </div>

      {/* Feed Showcase View */}
      {activeTab === 'feed' ? (
        <div className="p-3">
          {posts.length === 0 ? (
            <div className="py-12 text-center text-zinc-500">
              <Sparkles className="w-8 h-8 mx-auto mb-2 opacity-50" style={{ color: brandBg }} />
              <p className="text-[12px]">No post creations drafted! Tap the Story & Posts tab to populate items.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {posts.map((post) => (
                <div key={post.id} className="bg-[#121622] rounded-xl overflow-hidden border border-zinc-900 shadow-md flex flex-col">
                  {/* Media Content */}
                  <div className="relative aspect-video bg-zinc-950">
                    <img 
                      src={post.mediaUrl} 
                      alt="post" 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                    {post.date && (
                      <span className="absolute top-2 right-2 bg-black/70 text-zinc-300 text-[10px] px-2 py-0.5 rounded-full backdrop-blur-xs font-semibold">
                        {post.date}
                      </span>
                    )}
                  </div>
                  
                  {/* Text Capsule */}
                  <div className="p-3 flex-1 flex flex-col justify-between">
                    <p className="text-[12px] text-zinc-200 leading-normal mb-3 font-light font-sans">{post.caption}</p>
                    
                    {/* Feed Interactions row */}
                    <div className="flex items-center justify-between pt-2 border-t border-zinc-900 text-zinc-400 text-[11px] font-mono">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 hover:text-pink-500 transition cursor-pointer">
                          <Heart className="w-3.5 h-3.5 text-zinc-500" />
                          <span>{post.likes}</span>
                        </span>
                        <span className="flex items-center gap-1 hover:text-indigo-400 transition cursor-pointer">
                          <MessageCircle className="w-3.5 h-3.5 text-zinc-500" />
                          <span>{post.commentsCount}</span>
                        </span>
                      </div>
                      <div className="text-[10px] text-zinc-500 font-sans flex items-center gap-1">
                        <span>{platform.icon}</span>
                        <span className="uppercase tracking-wider font-bold text-[9px]">{platform.name} Feed</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* About Platform/Dossier Information */
        <div id="platform_dossier" className="p-4 space-y-4">
          <div className="bg-[#121622] p-3 rounded-xl border border-zinc-900">
            <h3 className="font-bold text-[13px] text-white mb-1.5 flex items-center gap-1.5">
              <span>{platform.icon}</span> About {platform.name}
            </h3>
            <p className="text-[12px] text-zinc-300 leading-relaxed">
              {platform.description}
            </p>
          </div>

          <div className="bg-[#121622] p-3 rounded-xl border border-zinc-900 space-y-2 text-[11.5px]">
            <div className="flex justify-between border-b border-zinc-900 pb-1.5">
              <span className="text-zinc-500">System Tag</span>
              <span className="text-zinc-300 font-mono font-bold text-[10.5px] bg-zinc-900 px-2 py-0.5 rounded-md border border-zinc-800">{platform.id}</span>
            </div>
            <div className="flex justify-between border-b border-zinc-900 pb-1.5">
              <span className="text-zinc-500">Category Group</span>
              <span className="text-zinc-300 font-medium">{platform.category || 'Niche Social'}</span>
            </div>
            <div className="flex justify-between border-b border-zinc-900 pb-1.5">
              <span className="text-zinc-500">Brand Color Hex</span>
              <span className="font-mono text-zinc-300 flex items-center gap-1.5">
                <span className="inline-block w-2.5 h-2.5 rounded-full border border-white-15" style={{ backgroundColor: brandBg }} />
                <span>{brandBg.toUpperCase()}</span>
              </span>
            </div>
            <div className="flex justify-between pt-0.5">
              <span className="text-zinc-500">Simulate Connection Status</span>
              <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">Operational</span>
            </div>
          </div>

          <div className="text-center py-2 text-[10.5px] text-zinc-650 leading-normal">
            This high-contrast mockup dynamically renders assets based on platform styling profiles. Toggle themes, generate bios and draft simulated captions anytime!
          </div>
        </div>
      )}

    </div>
  );
}
